import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Target, Award, Clock } from 'lucide-react';

const HabitAnalytics = ({ habits }) => {
  // 计算统计数据
  const totalHabits = habits.length;
  const activeHabits = habits.filter(h => h.active).length;
  const completedToday = habits.filter(h => h.completedToday).length;
  const averageStreak = habits.length > 0 
    ? Math.round(habits.reduce((acc, h) => acc + h.currentStreak, 0) / habits.length)
    : 0;
  const bestStreak = habits.length > 0 
    ? Math.max(...habits.map(h => h.bestStreak || 0))
    : 0;
  
  // 番茄钟统计
  const totalPomodoroSessions = habits.reduce((acc, h) => acc + (h.pomodoroSessions || 0), 0);
  const totalFocusTime = totalPomodoroSessions * 25; // 每个番茄钟25分钟
  const habitsWithPomodoro = habits.filter(h => h.pomodoroSessions && h.pomodoroSessions > 0).length;

  // 按分类统计
  const categoryStats = habits.reduce((acc, habit) => {
    acc[habit.category] = (acc[habit.category] || 0) + 1;
    return acc;
  }, {});

  // 生成模拟的周数据
  const weeklyData = [
    { day: '周一', completed: 5, total: 7 },
    { day: '周二', completed: 6, total: 7 },
    { day: '周三', completed: 4, total: 7 },
    { day: '周四', completed: 7, total: 7 },
    { day: '周五', completed: 5, total: 7 },
    { day: '周六', completed: 3, total: 7 },
    { day: '周日', completed: 6, total: 7 }
  ];

  return (
    <div className="space-y-6">
      {/* 概览统计 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">总习惯数</p>
              <p className="text-2xl font-bold text-gray-900">{totalHabits}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">活跃习惯</p>
              <p className="text-2xl font-bold text-gray-900">{activeHabits}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">今日完成</p>
              <p className="text-2xl font-bold text-gray-900">{completedToday}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">最佳连续</p>
              <p className="text-2xl font-bold text-gray-900">{bestStreak}天</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Award className="text-yellow-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* 分类分布 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">习惯分类分布</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(categoryStats).map(([category, count]) => (
            <div key={category} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">
                  {category === '健康' ? '💪' : 
                   category === '学习' ? '📚' : 
                   category === '工作' ? '💼' : '🏠'}
                </span>
                <div>
                  <p className="font-medium text-gray-900">{category}</p>
                  <p className="text-sm text-gray-500">{count} 个习惯</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">{count}</p>
                <p className="text-xs text-gray-500">
                  {Math.round((count / totalHabits) * 100)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 本周完成情况 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">本周完成情况</h3>
        <div className="space-y-4">
          {weeklyData.map((day, index) => (
            <div key={day.day} className="flex items-center space-x-4">
              <div className="w-16 text-sm font-medium text-gray-700">{day.day}</div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    className="bg-primary-600 h-3 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(day.completed / day.total) * 100}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  />
                </div>
              </div>
              <div className="w-20 text-right">
                <span className="text-sm font-medium text-gray-900">
                  {day.completed}/{day.total}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 成就统计 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">成就统计</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
            <div className="text-3xl mb-2">🔥</div>
            <p className="text-lg font-bold text-gray-900">{averageStreak}</p>
            <p className="text-sm text-gray-600">平均连续天数</p>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-lg font-bold text-gray-900">
              {habits.length > 0 ? Math.round(habits.reduce((acc, h) => acc + (h.completedDays || 0), 0) / habits.length) : 0}
            </p>
            <p className="text-sm text-gray-600">平均完成天数</p>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-lg font-bold text-gray-900">
              {habits.length > 0 ? Math.round(habits.reduce((acc, h) => {
                const rate = h.totalDays > 0 ? (h.completedDays / h.totalDays) * 100 : 0;
                return acc + rate;
              }, 0) / habits.length) : 0}%
            </p>
            <p className="text-sm text-gray-600">平均完成率</p>
          </div>
        </div>
      </div>

      {/* 番茄钟统计 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">🍅 番茄钟统计</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
            <div className="text-3xl mb-2">🍅</div>
            <p className="text-lg font-bold text-gray-900">{totalPomodoroSessions}</p>
            <p className="text-sm text-gray-600">总番茄钟数</p>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
            <div className="text-3xl mb-2">⏰</div>
            <p className="text-lg font-bold text-gray-900">{totalFocusTime}</p>
            <p className="text-sm text-gray-600">专注分钟数</p>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg">
            <div className="text-3xl mb-2">📊</div>
            <p className="text-lg font-bold text-gray-900">{habitsWithPomodoro}</p>
            <p className="text-sm text-gray-600">使用番茄钟的习惯</p>
          </div>
        </div>
        
        {totalPomodoroSessions > 0 && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Clock size={16} className="text-blue-600" />
              <span className="text-sm font-medium text-blue-800">番茄钟效率</span>
            </div>
            <p className="text-sm text-blue-700 mt-1">
              平均每个习惯使用 {Math.round(totalPomodoroSessions / habitsWithPomodoro)} 个番茄钟
            </p>
          </div>
        )}
      </div>

      {/* 建议和改进 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">个性化建议</h3>
        <div className="space-y-3">
          {averageStreak < 3 && (
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
              <span className="text-yellow-600">💡</span>
              <div>
                <p className="text-sm font-medium text-yellow-800">连续天数较低</p>
                <p className="text-sm text-yellow-700">建议设定更小的目标，逐步建立习惯</p>
              </div>
            </div>
          )}
          
          {completedToday < totalHabits * 0.5 && (
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <span className="text-blue-600">📅</span>
              <div>
                <p className="text-sm font-medium text-blue-800">今日完成率较低</p>
                <p className="text-sm text-blue-700">尝试在固定时间完成习惯，提高一致性</p>
              </div>
            </div>
          )}
          
          {totalPomodoroSessions === 0 && (
            <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
              <span className="text-orange-600">🍅</span>
              <div>
                <p className="text-sm font-medium text-orange-800">尝试番茄工作法</p>
                <p className="text-sm text-orange-700">使用番茄钟可以提高专注力和效率</p>
              </div>
            </div>
          )}
          
          <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
            <span className="text-green-600">🎉</span>
            <div>
              <p className="text-sm font-medium text-green-800">保持良好势头</p>
              <p className="text-sm text-green-700">您正在建立良好的习惯，继续保持！</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitAnalytics;
