import React from 'react';
import { motion } from 'framer-motion';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  addDays
} from 'date-fns';
import { zhCN } from 'date-fns/locale';

const CalendarGrid = ({ currentDate, selectedDate, onDateSelect, view, habits = [] }) => {
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getDayClasses = (day) => {
    const baseClasses = 'h-12 flex items-center justify-center text-sm font-medium rounded-lg cursor-pointer transition-colors';
    
    if (!isSameMonth(day, currentDate)) {
      return `${baseClasses} text-gray-300`;
    }
    
    if (isToday(day)) {
      return `${baseClasses} bg-primary-600 text-white hover:bg-primary-700`;
    }
    
    if (isSameDay(day, selectedDate)) {
      return `${baseClasses} bg-primary-100 text-primary-700 border-2 border-primary-300`;
    }
    
    return `${baseClasses} text-gray-700 hover:bg-gray-100`;
  };

  const getAchievementIndicators = (day) => {
    if (!isSameMonth(day, currentDate)) return null;
    
    const dayString = format(day, 'yyyy-MM-dd');
    const indicators = [];
    
    // 获取本地存储的数据
    const pomodoroData = JSON.parse(localStorage.getItem('pomodoroSessionHistory') || '[]');
    const disciplineData = JSON.parse(localStorage.getItem('selfDisciplineData') || '{}');
    
    // 检查番茄钟完成
    const dayPomodoros = pomodoroData.filter(session => {
      if (!session.startTime) return false;
      const sessionDate = format(new Date(session.startTime), 'yyyy-MM-dd');
      return sessionDate === dayString && session.completed && session.type === 'work';
    });
    
    if (dayPomodoros.length > 0) {
      indicators.push(
        <div key="pomodoro" className="w-2 h-2 bg-red-500 rounded-full mr-1" title={`${dayPomodoros.length} 个番茄钟`}></div>
      );
    }
    
    // 检查戒色成功
    const disciplineHistory = disciplineData.streakHistory || [];
    const dayDiscipline = disciplineHistory.find(record => record.date === dayString);
    
    if (dayDiscipline && dayDiscipline.status === 'success') {
      indicators.push(
        <div key="discipline" className="w-2 h-2 bg-purple-500 rounded-full mr-1" title="自律成功"></div>
      );
    }
    
    // 检查习惯完成
    const completedHabits = habits.filter(habit => {
      // 这里可以检查习惯在特定日期的完成状态
      // 由于没有日期特定的数据，我们只检查今天的状态
      if (isSameDay(day, new Date()) && habit.completedToday) {
        return true;
      }
      return false;
    });
    
    if (completedHabits.length > 0 && isSameDay(day, new Date())) {
      indicators.push(
        <div key="habits" className="w-2 h-2 bg-green-500 rounded-full mr-1" title={`${completedHabits.length} 个习惯完成`}></div>
      );
    }
    
    if (indicators.length > 0) {
      return (
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex">
          {indicators}
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* 星期标题 */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {weekDays.map((day) => (
          <div
            key={day}
            className="h-10 flex items-center justify-center text-sm font-medium text-gray-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* 日期网格 */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <motion.div
            key={index}
            className="relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className={getDayClasses(day)}
              onClick={() => onDateSelect(day)}
            >
              {format(day, 'd')}
            </div>
            {getAchievementIndicators(day)}
          </motion.div>
        ))}
      </div>

      {/* 今日成就预览 */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          {format(selectedDate, 'M月d日', { locale: zhCN })} 的成就
        </h3>
        <div className="space-y-2">
          {(() => {
            const dayString = format(selectedDate, 'yyyy-MM-dd');
            const achievements = [];
            
            // 获取番茄钟数据
            const pomodoroData = JSON.parse(localStorage.getItem('pomodoroSessionHistory') || '[]');
            const dayPomodoros = pomodoroData.filter(session => {
              if (!session.startTime) return false;
              const sessionDate = format(new Date(session.startTime), 'yyyy-MM-dd');
              return sessionDate === dayString && session.completed && session.type === 'work';
            });
            
            if (dayPomodoros.length > 0) {
              achievements.push(
                <div key="pomodoro" className="flex items-center space-x-2 text-sm">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-gray-600">完成 {dayPomodoros.length} 个番茄钟</span>
                  <span className="text-gray-400">🍅</span>
                </div>
              );
            }
            
            // 获取戒色数据
            const disciplineData = JSON.parse(localStorage.getItem('selfDisciplineData') || '{}');
            const disciplineHistory = disciplineData.streakHistory || [];
            const dayDiscipline = disciplineHistory.find(record => record.date === dayString);
            
            if (dayDiscipline && dayDiscipline.status === 'success') {
              achievements.push(
                <div key="discipline" className="flex items-center space-x-2 text-sm">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-600">自律成功</span>
                  <span className="text-gray-400">🛡️</span>
                </div>
              );
            }
            
            // 获取习惯完成数据
            const completedHabits = habits.filter(habit => {
              if (isSameDay(selectedDate, new Date()) && habit.completedToday) {
                return true;
              }
              return false;
            });
            
            if (completedHabits.length > 0 && isSameDay(selectedDate, new Date())) {
              achievements.push(
                <div key="habits" className="flex items-center space-x-2 text-sm">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">完成 {completedHabits.length} 个习惯</span>
                  <span className="text-gray-400">🎯</span>
                </div>
              );
            }
            
            if (achievements.length === 0) {
              return (
                <div className="text-center py-4 text-gray-500">
                  <span className="text-2xl">📅</span>
                  <p className="text-sm mt-1">这一天还没有记录的成就</p>
                </div>
              );
            }
            
            return achievements;
          })()}
        </div>
      </div>
    </div>
  );
};

export default CalendarGrid;
