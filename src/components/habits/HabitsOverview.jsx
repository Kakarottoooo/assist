import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, TrendingUp, Calendar, Target, Clock, Shield } from 'lucide-react';
import HabitCard from './HabitCard';
import HabitAnalytics from './HabitAnalytics';
import PomodoroTimer from './PomodoroTimer';
import SelfDisciplineTracker from './SelfDisciplineTracker';
import CalendarView from '../calendar/CalendarView';
import { useHabits } from '../../hooks/useHabits';

const HabitsOverview = () => {
  const { habits, addHabit, updateHabit, deleteHabit } = useHabits();
  const [view, setView] = useState('calendar'); // calendar, analytics, pomodoro, discipline
  const [showAddForm, setShowAddForm] = useState(false);

  const totalHabits = habits.length;
  const activeHabits = habits.filter(h => h.active).length;
  const completedToday = habits.filter(h => h.completedToday).length;
  const streakAverage = habits.length > 0 
    ? Math.round(habits.reduce((acc, h) => acc + h.currentStreak, 0) / habits.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* 头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">习惯监测</h1>
            <p className="text-gray-500">追踪和培养您的日常习惯</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setView('calendar')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                view === 'calendar' 
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/30' 
                  : 'bg-black/20 border border-white/20 text-white hover:bg-black/30'
              }`}
            >
              <Calendar size={16} />
              <span>日历</span>
            </button>
            <button
              onClick={() => setView('pomodoro')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                view === 'pomodoro' 
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/25 border border-red-400/30' 
                  : 'bg-black/20 border border-white/20 text-white hover:bg-black/30'
              }`}
            >
              <span className="text-lg">🍅</span>
              <span>番茄钟</span>
            </button>
            <button
              onClick={() => setView('discipline')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                view === 'discipline' 
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25 border border-purple-400/30' 
                  : 'bg-black/20 border border-white/20 text-white hover:bg-black/30'
              }`}
            >
              <Shield size={16} />
              <span>戒色追踪</span>
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>添加习惯</span>
            </button>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">总习惯</p>
                <p className="text-2xl font-bold">{totalHabits}</p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <Target size={24} />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">活跃习惯</p>
                <p className="text-2xl font-bold">{activeHabits}</p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <TrendingUp size={24} />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">今日完成</p>
                <p className="text-2xl font-bold">{completedToday}</p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <Calendar size={24} />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">平均连续</p>
                <p className="text-2xl font-bold">{streakAverage}天</p>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <span className="text-xl">🔥</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 主要内容 */}
      <AnimatePresence mode="wait">
        {view === 'calendar' && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CalendarView habits={habits} />
          </motion.div>
        )}
        
        
        {view === 'pomodoro' && (
          <motion.div
            key="pomodoro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <PomodoroTimer />
          </motion.div>
        )}
        
        {view === 'discipline' && (
          <motion.div
            key="discipline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <SelfDisciplineTracker />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 添加习惯模态框 */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">添加新习惯</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">习惯名称</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="例如：每天阅读30分钟"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">目标频率</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option>每天</option>
                  <option>每周</option>
                  <option>每月</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">提醒时间</label>
                <input
                  type="time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  添加
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitsOverview;
