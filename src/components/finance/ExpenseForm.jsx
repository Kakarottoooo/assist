import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, Camera, X, Zap } from 'lucide-react';

const ExpenseForm = ({ categories, onSubmit, onCancel, initialExpense = null }) => {
  const [formData, setFormData] = useState({
    amount: '',
    merchant: '',
    category: '',
    notes: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'cash'
  });
  const [isAutoDetecting, setIsAutoDetecting] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  useEffect(() => {
    if (initialExpense) {
      setFormData({
        ...initialExpense,
        date: new Date(initialExpense.date).toISOString().split('T')[0]
      });
    }
  }, [initialExpense]);

  // 智能分类算法
  const autoDetectCategory = (merchant, notes) => {
    const text = `${merchant} ${notes}`.toLowerCase();
    
    // 餐饮关键词
    const foodKeywords = ['餐厅', '饭店', '咖啡', '奶茶', '快餐', '外卖', '肯德基', '麦当劳', '星巴克', '美团', '饿了么', '餐', '饭', '食', '吃'];
    // 交通关键词
    const transportKeywords = ['滴滴', '出租车', '地铁', '公交', '加油', '停车', '高速', '机票', '火车', '汽车', '交通'];
    // 购物关键词
    const shoppingKeywords = ['淘宝', '天猫', '京东', '超市', '商场', '服装', '化妆品', '电器', '数码', '购物'];
    // 娱乐关键词
    const entertainmentKeywords = ['电影', '游戏', 'KTV', '酒吧', '健身', '运动', '旅游', '景点', '门票', '娱乐'];
    // 医疗关键词
    const healthKeywords = ['医院', '药店', '体检', '医疗', '药品', '诊所', '牙科', '眼科'];
    // 教育关键词
    const educationKeywords = ['培训', '课程', '学费', '书籍', '教育', '学习', '考试'];
    // 生活缴费关键词
    const utilitiesKeywords = ['水费', '电费', '燃气', '物业', '网费', '话费', '缴费', '充值'];

    if (foodKeywords.some(keyword => text.includes(keyword))) return 'food';
    if (transportKeywords.some(keyword => text.includes(keyword))) return 'transport';
    if (shoppingKeywords.some(keyword => text.includes(keyword))) return 'shopping';
    if (entertainmentKeywords.some(keyword => text.includes(keyword))) return 'entertainment';
    if (healthKeywords.some(keyword => text.includes(keyword))) return 'health';
    if (educationKeywords.some(keyword => text.includes(keyword))) return 'education';
    if (utilitiesKeywords.some(keyword => text.includes(keyword))) return 'utilities';
    
    return 'other';
  };

  const handleMerchantChange = (value) => {
    setFormData(prev => ({ ...prev, merchant: value }));
    
    // 自动分类
    if (value.length > 2) {
      setIsAutoDetecting(true);
      setTimeout(() => {
        const detectedCategory = autoDetectCategory(value, formData.notes);
        setFormData(prev => ({ ...prev, category: detectedCategory }));
        setIsAutoDetecting(false);
      }, 500);
    }
  };

  const handleNotesChange = (value) => {
    setFormData(prev => ({ ...prev, notes: value }));
    
    // 如果商家名称已存在，重新进行分类
    if (formData.merchant.length > 2) {
      const detectedCategory = autoDetectCategory(formData.merchant, value);
      setFormData(prev => ({ ...prev, category: detectedCategory }));
    }
  };

  // 模拟图片上传和OCR识别
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedImage(URL.createObjectURL(file));
      setIsAutoDetecting(true);
      
      // 模拟OCR处理
      setTimeout(() => {
        // 模拟识别结果
        const mockOCRResults = [
          { merchant: '星巴克咖啡', amount: '32.00', category: 'food' },
          { merchant: '中石化加油站', amount: '200.00', category: 'transport' },
          { merchant: '天猫超市', amount: '89.50', category: 'shopping' },
          { merchant: '万达影城', amount: '45.00', category: 'entertainment' }
        ];
        
        const randomResult = mockOCRResults[Math.floor(Math.random() * mockOCRResults.length)];
        setFormData(prev => ({
          ...prev,
          merchant: randomResult.merchant,
          amount: randomResult.amount,
          category: randomResult.category
        }));
        setIsAutoDetecting(false);
      }, 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && formData.merchant) {
      onSubmit({
        ...formData,
        amount: parseFloat(formData.amount),
        date: new Date(formData.date),
        id: initialExpense?.id || Date.now()
      });
    }
  };

  const getCategoryInfo = (categoryId) => {
    return categories.find(cat => cat.id === categoryId) || categories.find(cat => cat.id === 'other');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {initialExpense ? '编辑支出' : '记录支出'}
        </h3>
        <button
          onClick={onCancel}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 图片上传 */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
          {uploadedImage ? (
            <div className="relative">
              <img src={uploadedImage} alt="Receipt" className="w-full h-32 object-cover rounded" />
              <button
                type="button"
                onClick={() => setUploadedImage(null)}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                <X size={12} />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center cursor-pointer">
              <Upload size={24} className="text-gray-400 mb-2" />
              <span className="text-sm text-gray-500">上传小票/发票 (可选)</span>
              <span className="text-xs text-gray-400 mt-1">支持自动识别金额和商家</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* 金额 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">金额 *</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">¥</span>
            <input
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        {/* 商家/描述 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">商家/描述 *</label>
          <input
            type="text"
            value={formData.merchant}
            onChange={(e) => handleMerchantChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="例如：星巴克、中石化加油站"
            required
          />
        </div>

        {/* 分类 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            分类
            {isAutoDetecting && (
              <span className="ml-2 inline-flex items-center text-xs text-primary-600">
                <Zap size={12} className="mr-1" />
                智能识别中...
              </span>
            )}
          </label>
          <div className="grid grid-cols-4 gap-2">
            {categories.map((category) => {
              const isSelected = formData.category === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, category: category.id }))}
                  className={`p-3 rounded-lg border transition-all ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-lg mb-1">{category.icon}</div>
                  <div className="text-xs font-medium">{category.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 备注 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">备注 (可选)</label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleNotesChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="添加更多描述信息..."
            rows="2"
          />
        </div>

        {/* 日期和支付方式 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">支付方式</label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="cash">现金</option>
              <option value="card">银行卡</option>
              <option value="alipay">支付宝</option>
              <option value="wechat">微信支付</option>
              <option value="other">其他</option>
            </select>
          </div>
        </div>

        {/* 按钮 */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            取消
          </button>
          <button
            type="submit"
            disabled={!formData.amount || !formData.merchant}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {initialExpense ? '更新' : '保存'}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default ExpenseForm;