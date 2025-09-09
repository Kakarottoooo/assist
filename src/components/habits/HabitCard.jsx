import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Edit, Trash2, Calendar, Target, Clock } from 'lucide-react';

const HabitCard = ({ habit, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleToggle = () => {
    onUpdate(habit.id, { completedToday: !habit.completedToday });
  };

  const getHabitIcon = (category) => {
    switch (category) {
      case '健康': return '💪';
      case '学习': return '📚';
      case '工作': return '💼';
      case '生活': return '🏠';
      default: return '🎯';
    }
  };

  const getStreakColor = (streak) => {
    if (streak >= 7) return 'text-green-600';
    if (streak >= 3) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getCompletionRate = () => {
    if (habit.totalDays === 0) return 0;
    return Math.round((habit.completedDays / habit.totalDays) * 100);
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
      whileHover={{ y: -2 }}
    >
      {/* 头部 */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{getHabitIcon(habit.category)}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{habit.name}</h3>
            <p className="text-sm text-gray-500">{habit.category}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(habit.id)}
            className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* 完成状态 */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">今日状态</span>
          <span className={`text-sm ${habit.completedToday ? 'text-green-600' : 'text-gray-500'}`}>
            {habit.completedToday ? '已完成' : '未完成'}
          </span>
        </div>
        
        <button
          onClick={handleToggle}
          className={`w-full py-3 rounded-lg border-2 transition-all ${
            habit.completedToday
              ? 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100'
              : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            {habit.completedToday ? (
              <>
                <Check size={20} />
                <span>已完成</span>
              </>
            ) : (
              <>
                <X size={20} />
                <span>标记完成</span>
              </>
            )}
          </div>
        </button>
      </div>

      {/* 统计信息 */}
      <div className="space-y-3">
        {/* 连续天数 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Target size={16} className="text-gray-400" />
            <span className="text-sm text-gray-600">连续天数</span>
          </div>
          <span className={`text-sm font-semibold ${getStreakColor(habit.currentStreak)}`}>
            {habit.currentStreak} 天
          </span>
        </div>

        {/* 完成率 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar size={16} className="text-gray-400" />
            <span className="text-sm text-gray-600">完成率</span>
          </div>
          <span className="text-sm font-semibold text-gray-900">
            {getCompletionRate()}%
          </span>
        </div>

        {/* 进度条 */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-primary-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${getCompletionRate()}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* 目标信息 */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">目标频率</span>
          <span className="text-gray-700">{habit.frequency}</span>
        </div>
        {habit.reminderTime && (
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-gray-500">提醒时间</span>
            <span className="text-gray-700">{habit.reminderTime}</span>
          </div>
        )}
      </div>

      {/* 番茄钟统计 */}
      {habit.pomodoroSessions && habit.pomodoroSessions > 0 && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock size={16} className="text-blue-600" />
              <span className="text-sm text-blue-800 font-medium">番茄钟</span>
            </div>
            <div className="text-sm text-blue-700">
              {habit.pomodoroSessions} 个会话
            </div>
          </div>
          <div className="mt-2 text-xs text-blue-600">
            专注时间: {habit.pomodoroSessions * 25} 分钟
          </div>
        </div>
      )}

      {/* 成就徽章 */}
      {habit.currentStreak >= 7 && (
        <div className="mt-4 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="text-yellow-600">🏆</span>
            <span className="text-sm text-yellow-800 font-medium">
              连续 {habit.currentStreak} 天！继续保持！
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default HabitCard;
