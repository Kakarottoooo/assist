import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, PieChart, BarChart3, Calendar } from 'lucide-react';
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const FinancialCharts = ({ expenses, categories, categoryData, detailed = false }) => {
  const [chartType, setChartType] = useState('category'); // category, trend, weekly
  const [timeRange, setTimeRange] = useState('month'); // week, month, year

  // 按分类汇总数据
  const getCategoryChartData = () => {
    const total = Object.values(categoryData).reduce((sum, amount) => sum + amount, 0);
    return Object.entries(categoryData).map(([categoryId, amount]) => {
      const category = categories.find(c => c.id === categoryId);
      return {
        id: categoryId,
        label: category?.label || '其他',
        icon: category?.icon || '📦',
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
        color: category?.color || 'bg-gray-500'
      };
    }).filter(item => item.amount > 0);
  };

  // 获取趋势数据
  const getTrendData = () => {
    const now = new Date();
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365;
    const startDate = subDays(now, days - 1);
    
    const dayData = {};
    
    // 初始化所有日期
    for (let i = 0; i < days; i++) {
      const date = subDays(now, days - 1 - i);
      const dateKey = format(date, 'yyyy-MM-dd');
      dayData[dateKey] = { date, amount: 0, count: 0 };
    }
    
    // 填充实际数据
    expenses.forEach(expense => {
      const dateKey = format(new Date(expense.date), 'yyyy-MM-dd');
      if (dayData[dateKey]) {
        dayData[dateKey].amount += expense.amount;
        dayData[dateKey].count += 1;
      }
    });
    
    return Object.values(dayData);
  };

  // 获取本周数据
  const getWeeklyData = () => {
    const now = new Date();
    const weekStart = startOfWeek(now, { locale: zhCN });
    const weekEnd = endOfWeek(now, { locale: zhCN });
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });
    
    return weekDays.map(day => {
      const dayExpenses = expenses.filter(expense => 
        format(new Date(expense.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd')
      );
      const amount = dayExpenses.reduce((sum, expense) => sum + expense.amount, 0);
      
      return {
        day: format(day, 'EEEE', { locale: zhCN }),
        amount,
        count: dayExpenses.length
      };
    });
  };

  // 渲染饼图
  const renderPieChart = () => {
    const data = getCategoryChartData();
    const total = data.reduce((sum, item) => sum + item.amount, 0);
    
    if (data.length === 0) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <PieChart size={48} className="mx-auto mb-4 opacity-50" />
            <p>暂无支出数据</p>
          </div>
        </div>
      );
    }
    
    let currentAngle = 0;
    const radius = 80;
    const centerX = 120;
    const centerY = 120;
    
    return (
      <div className="flex items-center space-x-8">
        <div className="relative">
          <svg width="240" height="240" className="transform -rotate-90">
            {data.map((item, index) => {
              const angle = (item.percentage / 100) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + angle;
              
              const x1 = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
              const y1 = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
              const x2 = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
              const y2 = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
              
              const largeArcFlag = angle > 180 ? 1 : 0;
              
              const pathData = [
                `M ${centerX} ${centerY}`,
                `L ${x1} ${y1}`,
                `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                'Z'
              ].join(' ');
              
              currentAngle += angle;
              
              const colors = [
                '#ef4444', '#3b82f6', '#8b5cf6', '#10b981',
                '#f59e0b', '#ec4899', '#6366f1', '#6b7280'
              ];
              
              return (
                <motion.path
                  key={item.id}
                  d={pathData}
                  fill={colors[index % colors.length]}
                  stroke="white"
                  strokeWidth="2"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">¥{total.toFixed(2)}</div>
              <div className="text-sm text-gray-500">总支出</div>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          {data.map((item, index) => {
            const colors = [
              'bg-red-500', 'bg-blue-500', 'bg-purple-500', 'bg-green-500',
              'bg-yellow-500', 'bg-pink-500', 'bg-indigo-500', 'bg-gray-500'
            ];
            
            return (
              <div key={item.id} className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`}></div>
                <span className="text-lg">{item.icon}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                    <span className="text-sm text-gray-900 font-semibold">¥{item.amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-xs text-gray-500">{item.percentage.toFixed(1)}%</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 渲染趋势图
  const renderTrendChart = () => {
    const data = getTrendData();
    const maxAmount = Math.max(...data.map(d => d.amount), 1);
    
    return (
      <div className="space-y-4">
        <div className="h-64 flex items-end space-x-1">
          {data.map((item, index) => {
            const height = (item.amount / maxAmount) * 200;
            return (
              <motion.div
                key={index}
                className="flex-1 bg-primary-500 rounded-t relative group cursor-pointer"
                style={{ height: Math.max(height, 2) }}
                initial={{ height: 0 }}
                animate={{ height: Math.max(height, 2) }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {format(item.date, 'M月d日')}
                  <br />
                  ¥{item.amount.toFixed(2)}
                  <br />
                  {item.count} 笔
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>{format(data[0]?.date || new Date(), 'M月d日')}</span>
          <span>{format(data[data.length - 1]?.date || new Date(), 'M月d日')}</span>
        </div>
      </div>
    );
  };

  // 渲染本周数据
  const renderWeeklyChart = () => {
    const data = getWeeklyData();
    const maxAmount = Math.max(...data.map(d => d.amount), 1);
    
    return (
      <div className="space-y-4">
        <div className="h-64 flex items-end justify-between">
          {data.map((item, index) => {
            const height = (item.amount / maxAmount) * 200;
            return (
              <motion.div
                key={index}
                className="w-12 flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-xs text-gray-500 mb-2">
                  ¥{item.amount.toFixed(0)}
                </div>
                <div
                  className="w-8 bg-primary-500 rounded-t"
                  style={{ height: Math.max(height, 2) }}
                />
                <div className="text-xs text-gray-700 mt-2 font-medium">
                  {item.day}
                </div>
                <div className="text-xs text-gray-400">
                  {item.count}笔
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {detailed && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">支出分析</h3>
            <div className="flex space-x-2">
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="category">按分类</option>
                <option value="trend">趋势图</option>
                <option value="weekly">本周</option>
              </select>
              {chartType === 'trend' && (
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="week">最近7天</option>
                  <option value="month">最近30天</option>
                  <option value="year">最近365天</option>
                </select>
              )}
            </div>
          </div>
          
          {chartType === 'category' && renderPieChart()}
          {chartType === 'trend' && renderTrendChart()}
          {chartType === 'weekly' && renderWeeklyChart()}
        </div>
      )}
      
      {!detailed && (
        <>
          {/* 分类分布 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">支出分布</h3>
            {renderPieChart()}
          </div>
          
          {/* 本周趋势 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">本周支出</h3>
            {renderWeeklyChart()}
          </div>
        </>
      )}
    </div>
  );
};

export default FinancialCharts;