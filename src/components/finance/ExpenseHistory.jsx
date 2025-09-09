import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Edit, Trash2, Calendar, CreditCard } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import ExpenseForm from './ExpenseForm';

const ExpenseHistory = ({ 
  expenses, 
  categories, 
  onEdit, 
  onDelete, 
  filterCategory = 'all',
  onFilterChange,
  compact = false 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date'); // date, amount, category
  const [sortOrder, setSortOrder] = useState('desc'); // asc, desc
  const [editingExpense, setEditingExpense] = useState(null);
  const [dateFilter, setDateFilter] = useState('all'); // all, today, week, month
  const [amountFilter, setAmountFilter] = useState('all'); // all, low, medium, high

  // 过滤和排序逻辑
  const getFilteredAndSortedExpenses = () => {
    let filtered = [...expenses];

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(expense =>
        expense.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.notes?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 分类过滤
    if (filterCategory && filterCategory !== 'all') {
      filtered = filtered.filter(expense => expense.category === filterCategory);
    }

    // 日期过滤
    const now = new Date();
    if (dateFilter === 'today') {
      filtered = filtered.filter(expense => {
        const expenseDate = new Date(expense.date);
        return format(expenseDate, 'yyyy-MM-dd') === format(now, 'yyyy-MM-dd');
      });
    } else if (dateFilter === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(expense => new Date(expense.date) >= weekAgo);
    } else if (dateFilter === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(expense => new Date(expense.date) >= monthAgo);
    }

    // 金额过滤
    if (amountFilter === 'low') {
      filtered = filtered.filter(expense => expense.amount <= 100);
    } else if (amountFilter === 'medium') {
      filtered = filtered.filter(expense => expense.amount > 100 && expense.amount <= 500);
    } else if (amountFilter === 'high') {
      filtered = filtered.filter(expense => expense.amount > 500);
    }

    // 排序
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'amount':
          aValue = a.amount;
          bValue = b.amount;
          break;
        case 'category':
          aValue = categories.find(c => c.id === a.category)?.label || '';
          bValue = categories.find(c => c.id === b.category)?.label || '';
          break;
        case 'date':
        default:
          aValue = new Date(a.date);
          bValue = new Date(b.date);
          break;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  };

  const filteredExpenses = getFilteredAndSortedExpenses();

  const handleEdit = (expense) => {
    setEditingExpense(expense);
  };

  const handleEditSubmit = (updatedExpense) => {
    onEdit(updatedExpense);
    setEditingExpense(null);
  };

  const getPaymentMethodIcon = (method) => {
    switch (method) {
      case 'cash': return '💰';
      case 'card': return '💳';
      case 'alipay': return '📱';
      case 'wechat': return '💬';
      default: return '💳';
    }
  };

  const getPaymentMethodLabel = (method) => {
    switch (method) {
      case 'cash': return '现金';
      case 'card': return '银行卡';
      case 'alipay': return '支付宝';
      case 'wechat': return '微信支付';
      default: return '其他';
    }
  };

  if (compact) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">最近支出</h3>
        {filteredExpenses.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <span className="text-4xl mb-4 block">📝</span>
            <p>暂无支出记录</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredExpenses.slice(0, 5).map((expense) => {
              const category = categories.find(c => c.id === expense.category);
              return (
                <motion.div
                  key={expense.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{category?.icon || '📦'}</span>
                    <div>
                      <div className="font-medium text-gray-900">{expense.merchant}</div>
                      <div className="text-sm text-gray-500">
                        {format(new Date(expense.date), 'M月d日', { locale: zhCN })}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">¥{expense.amount.toFixed(2)}</div>
                    <div className="text-xs text-gray-500">{category?.label}</div>
                  </div>
                </motion.div>
              );
            })}
            {filteredExpenses.length > 5 && (
              <div className="text-center pt-2">
                <span className="text-sm text-gray-500">还有 {filteredExpenses.length - 5} 条记录...</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* 搜索和过滤 */}
      <div className="flex flex-col space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">支出历史</h3>
          <div className="text-sm text-gray-500">
            共 {filteredExpenses.length} 条记录
          </div>
        </div>
        
        {/* 搜索框 */}
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索商家、备注..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* 过滤器 */}
        <div className="flex flex-wrap gap-4">
          <select
            value={filterCategory}
            onChange={(e) => onFilterChange && onFilterChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">所有分类</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.icon} {category.label}
              </option>
            ))}
          </select>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">所有时间</option>
            <option value="today">今天</option>
            <option value="week">最近7天</option>
            <option value="month">最近30天</option>
          </select>

          <select
            value={amountFilter}
            onChange={(e) => setAmountFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">所有金额</option>
            <option value="low">≤¥100</option>
            <option value="medium">¥100-500</option>
            <option value="high">>¥500</option>
          </select>

          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [sort, order] = e.target.value.split('-');
              setSortBy(sort);
              setSortOrder(order);
            }}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="date-desc">最新优先</option>
            <option value="date-asc">最早优先</option>
            <option value="amount-desc">金额降序</option>
            <option value="amount-asc">金额升序</option>
            <option value="category-asc">分类排序</option>
          </select>
        </div>
      </div>

      {/* 支出列表 */}
      {filteredExpenses.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <span className="text-4xl mb-4 block">🔍</span>
          <p>没有找到匹配的记录</p>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {filteredExpenses.map((expense, index) => {
              const category = categories.find(c => c.id === expense.category);
              return (
                <motion.div
                  key={expense.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">{category?.icon || '📦'}</span>
                    <div>
                      <div className="font-semibold text-gray-900">{expense.merchant}</div>
                      <div className="flex items-center space-x-3 text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{format(new Date(expense.date), 'yyyy年M月d日', { locale: zhCN })}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <span>{getPaymentMethodIcon(expense.paymentMethod)}</span>
                          <span>{getPaymentMethodLabel(expense.paymentMethod)}</span>
                        </span>
                        <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                          {category?.label || '其他'}
                        </span>
                      </div>
                      {expense.notes && (
                        <div className="text-sm text-gray-600 mt-1">{expense.notes}</div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">¥{expense.amount.toFixed(2)}</div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handleEdit(expense)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="编辑"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => onDelete(expense.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="删除"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* 编辑模态框 */}
      {editingExpense && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-md mx-4">
            <ExpenseForm
              categories={categories}
              initialExpense={editingExpense}
              onSubmit={handleEditSubmit}
              onCancel={() => setEditingExpense(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseHistory;