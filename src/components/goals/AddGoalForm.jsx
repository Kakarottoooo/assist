import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AddGoalForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '学习',
    priority: 'medium',
    deadline: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim() && formData.deadline) {
      onSubmit(formData);
    }
  };

  const categories = ['学习', '健康', '工作', '生活', '其他'];
  const priorities = [
    { value: 'high', label: '高', color: 'text-red-600' },
    { value: 'medium', label: '中', color: 'text-yellow-600' },
    { value: 'low', label: '低', color: 'text-green-600' }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 标题 */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          目标标题 *
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="输入您的目标标题..."
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>

      {/* 描述 */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          目标描述
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="详细描述您的目标..."
          rows={3}
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* 分类 */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          分类
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent [color-scheme:dark]"
          style={{ colorScheme: 'dark' }}
        >
          {categories.map(category => (
            <option key={category} value={category} className="bg-gray-800 text-white">
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* 优先级 */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          优先级
        </label>
        <div className="flex space-x-4">
          {priorities.map(priority => (
            <label key={priority.value} className="flex items-center space-x-2">
              <input
                type="radio"
                name="priority"
                value={priority.value}
                checked={formData.priority === priority.value}
                onChange={handleChange}
                className="text-blue-500 focus:ring-blue-500"
              />
              <span className={`text-sm text-white`}>
                {priority.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 截止日期 */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          截止日期 *
        </label>
        <input
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent [color-scheme:dark]"
          style={{ colorScheme: 'dark' }}
          required
        />
      </div>

      {/* 按钮 */}
      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-white bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
        >
          取消
        </button>
        <motion.button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          创建目标
        </motion.button>
      </div>
    </form>
  );
};

export default AddGoalForm;
