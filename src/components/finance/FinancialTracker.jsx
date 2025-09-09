import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Calendar, BarChart3, History, Filter, Upload, Receipt } from 'lucide-react';
import ExpenseForm from './ExpenseForm';
import FinancialCharts from './FinancialCharts';
import FinancialCalendar from './FinancialCalendar';
import ExpenseHistory from './ExpenseHistory';
import { useFinancialData } from '../../hooks/useFinancialData';

const FinancialTracker = () => {
  const { 
    expenses, 
    addExpense, 
    updateExpense, 
    deleteExpense, 
    getTotalSpent, 
    getSpentByCategory,
    getSpentByDate 
  } = useFinancialData();
  
  const [view, setView] = useState('overview'); // overview, calendar, charts, history
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filterCategory, setFilterCategory] = useState('all');

  const today = new Date();
  const todaySpent = getSpentByDate(today);
  const thisMonthSpent = getTotalSpent('month');
  const categoryData = getSpentByCategory();

  const categories = [
    { id: 'food', label: '餐饮', icon: '🍽️', color: 'bg-red-500' },
    { id: 'transport', label: '交通', icon: '🚗', color: 'bg-blue-500' },
    { id: 'shopping', label: '购物', icon: '🛍️', color: 'bg-purple-500' },
    { id: 'entertainment', label: '娱乐', icon: '🎬', color: 'bg-green-500' },
    { id: 'health', label: '医疗', icon: '🏥', color: 'bg-pink-500' },
    { id: 'education', label: '教育', icon: '📚', color: 'bg-indigo-500' },
    { id: 'utilities', label: '生活缴费', icon: '⚡', color: 'bg-yellow-500' },
    { id: 'other', label: '其他', icon: '📦', color: 'bg-gray-500' }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* 头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">💰 财务追踪</h1>
            <p className="text-gray-500">智能记账，洞察消费</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>记一笔</span>
          </button>
        </div>

        {/* 快速统计 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">今日支出</p>
                <p className="text-2xl font-bold">¥{todaySpent.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📅</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">本月支出</p>
                <p className="text-2xl font-bold">¥{thisMonthSpent.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">记录笔数</p>
                <p className="text-2xl font-bold">{expenses.length}</p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <Receipt size={24} />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">日均支出</p>
                <p className="text-2xl font-bold">
                  ¥{expenses.length > 0 ? (getTotalSpent('all') / Math.max(1, Math.ceil((Date.now() - Math.min(...expenses.map(e => new Date(e.date).getTime()))) / (1000 * 60 * 60 * 24)))).toFixed(2) : '0.00'}
                </p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
            </div>
          </div>
        </div>

        {/* 导航标签 */}
        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
          {[
            { id: 'overview', label: '概览', icon: BarChart3 },
            { id: 'calendar', label: '日历', icon: Calendar },
            { id: 'charts', label: '图表', icon: BarChart3 },
            { id: 'history', label: '历史', icon: History }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setView(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                  view === tab.id
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 主要内容 */}
      <AnimatePresence mode="wait">
        {view === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            <div className="lg:col-span-2">
              <FinancialCharts 
                expenses={expenses} 
                categories={categories}
                categoryData={categoryData}
              />
            </div>
            <div>
              <ExpenseHistory 
                expenses={expenses.slice(0, 10)} 
                categories={categories}
                onEdit={updateExpense}
                onDelete={deleteExpense}
                compact={true}
              />
            </div>
          </motion.div>
        )}

        {view === 'calendar' && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <FinancialCalendar 
              expenses={expenses}
              categories={categories}
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
            />
          </motion.div>
        )}

        {view === 'charts' && (
          <motion.div
            key="charts"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <FinancialCharts 
              expenses={expenses} 
              categories={categories}
              categoryData={categoryData}
              detailed={true}
            />
          </motion.div>
        )}

        {view === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ExpenseHistory 
              expenses={expenses} 
              categories={categories}
              onEdit={updateExpense}
              onDelete={deleteExpense}
              filterCategory={filterCategory}
              onFilterChange={setFilterCategory}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 添加支出模态框 */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-md mx-4">
            <ExpenseForm
              categories={categories}
              onSubmit={(expense) => {
                addExpense(expense);
                setShowAddForm(false);
              }}
              onCancel={() => setShowAddForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancialTracker;