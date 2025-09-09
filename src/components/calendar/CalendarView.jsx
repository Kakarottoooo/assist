import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import CalendarGrid from './CalendarGrid';
import TodoList from './TodoList';
import HabitAnalytics from '../habits/HabitAnalytics';
import { format, addMonths, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const CalendarView = ({ habits = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('month'); // month, week, day

  const goToPreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* 日历头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">日历</h1>
            <div className="flex items-center space-x-2">
              <button
                onClick={goToPreviousMonth}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-lg font-semibold text-gray-700 min-w-[120px] text-center">
                {format(currentDate, 'yyyy年 M月', { locale: zhCN })}
              </h2>
              <button
                onClick={goToNextMonth}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={goToToday}
              className="px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              今天
            </button>
            <button className="btn-primary flex items-center space-x-2">
              <Plus size={16} />
              <span>添加事件</span>
            </button>
          </div>
        </div>

        {/* 视图切换 */}
        <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          {[
            { id: 'month', label: '月' },
            { id: 'week', label: '周' },
            { id: 'day', label: '日' }
          ].map((viewOption) => (
            <button
              key={viewOption.id}
              onClick={() => setView(viewOption.id)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                view === viewOption.id
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {viewOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* 日历主体 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 日历网格 */}
        <div className="lg:col-span-2">
          <CalendarGrid
            currentDate={currentDate}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            view={view}
            habits={habits}
          />
        </div>

        {/* 待办事项 */}
        <div className="lg:col-span-1">
          <TodoList selectedDate={selectedDate} habits={habits} />
        </div>
      </div>

      {/* 分析统计 */}
      <div className="mt-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">📊 习惯分析统计</h2>
          <p className="text-gray-500">深入了解您的习惯养成进度</p>
        </div>
        <HabitAnalytics habits={habits} />
      </div>
    </div>
  );
};

export default CalendarView;
