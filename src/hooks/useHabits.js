import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useHabits = () => {
  const [habits, setHabits] = useState([
    {
      id: '1',
      name: '每天阅读30分钟',
      description: '阅读技术书籍或文章',
      category: '学习',
      frequency: '每天',
      reminderTime: '20:00',
      currentStreak: 5,
      bestStreak: 12,
      completedDays: 15,
      totalDays: 20,
      completedToday: false,
      active: true,
      createdAt: new Date('2024-01-01')
    },
    {
      id: '2',
      name: '健身30分钟',
      description: '有氧运动或力量训练',
      category: '健康',
      frequency: '每天',
      reminderTime: '18:00',
      currentStreak: 3,
      bestStreak: 8,
      completedDays: 12,
      totalDays: 20,
      completedToday: true,
      active: true,
      createdAt: new Date('2024-01-01')
    },
    {
      id: '3',
      name: '整理工作台',
      description: '清理桌面和整理文件',
      category: '工作',
      frequency: '每周',
      reminderTime: '17:00',
      currentStreak: 2,
      bestStreak: 4,
      completedDays: 8,
      totalDays: 12,
      completedToday: false,
      active: true,
      createdAt: new Date('2024-01-01')
    }
  ]);

  const addHabit = useCallback((habitData) => {
    const newHabit = {
      id: uuidv4(),
      name: habitData.name,
      description: habitData.description || '',
      category: habitData.category || '其他',
      frequency: habitData.frequency || '每天',
      reminderTime: habitData.reminderTime || null,
      currentStreak: 0,
      bestStreak: 0,
      completedDays: 0,
      totalDays: 0,
      completedToday: false,
      active: true,
      createdAt: new Date(),
      ...habitData
    };

    setHabits(prev => [...prev, newHabit]);
    return newHabit;
  }, []);

  const updateHabit = useCallback((habitId, updates) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const updatedHabit = { ...habit, ...updates };
        
        // 如果标记为完成，更新连续天数和统计数据
        if (updates.completedToday && !habit.completedToday) {
          updatedHabit.completedDays += 1;
          updatedHabit.totalDays += 1;
          updatedHabit.currentStreak += 1;
          
          if (updatedHabit.currentStreak > updatedHabit.bestStreak) {
            updatedHabit.bestStreak = updatedHabit.currentStreak;
          }
        }
        
        // 如果取消完成，减少连续天数
        if (updates.completedToday === false && habit.completedToday) {
          updatedHabit.completedDays -= 1;
          updatedHabit.currentStreak = Math.max(0, updatedHabit.currentStreak - 1);
        }
        
        return updatedHabit;
      }
      return habit;
    }));
  }, []);

  const deleteHabit = useCallback((habitId) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId));
  }, []);

  const toggleHabitActive = useCallback((habitId) => {
    setHabits(prev => prev.map(habit => 
      habit.id === habitId ? { ...habit, active: !habit.active } : habit
    ));
  }, []);

  const resetHabitStreak = useCallback((habitId) => {
    setHabits(prev => prev.map(habit => 
      habit.id === habitId ? { ...habit, currentStreak: 0 } : habit
    ));
  }, []);

  const getHabitsByCategory = useCallback((category) => {
    return habits.filter(habit => habit.category === category);
  }, [habits]);

  const getActiveHabits = useCallback(() => {
    return habits.filter(habit => habit.active);
  }, [habits]);

  const getCompletedToday = useCallback(() => {
    return habits.filter(habit => habit.completedToday);
  }, [habits]);

  const getHabitStats = useCallback(() => {
    const totalHabits = habits.length;
    const activeHabits = habits.filter(h => h.active).length;
    const completedToday = habits.filter(h => h.completedToday).length;
    const averageStreak = habits.length > 0 
      ? Math.round(habits.reduce((acc, h) => acc + h.currentStreak, 0) / habits.length)
      : 0;
    const bestStreak = habits.length > 0 
      ? Math.max(...habits.map(h => h.bestStreak || 0))
      : 0;

    return {
      totalHabits,
      activeHabits,
      completedToday,
      averageStreak,
      bestStreak
    };
  }, [habits]);

  const getCategoryStats = useCallback(() => {
    return habits.reduce((acc, habit) => {
      acc[habit.category] = (acc[habit.category] || 0) + 1;
      return acc;
    }, {});
  }, [habits]);

  const getStreakStats = useCallback(() => {
    const streaks = habits.map(h => h.currentStreak);
    const activeStreaks = streaks.filter(s => s > 0);
    
    return {
      totalStreaks: streaks.length,
      activeStreaks: activeStreaks.length,
      averageStreak: activeStreaks.length > 0 
        ? Math.round(activeStreaks.reduce((acc, s) => acc + s, 0) / activeStreaks.length)
        : 0,
      longestStreak: streaks.length > 0 ? Math.max(...streaks) : 0
    };
  }, [habits]);

  const markAllCompleted = useCallback(() => {
    setHabits(prev => prev.map(habit => ({
      ...habit,
      completedToday: true,
      completedDays: habit.completedDays + (habit.completedToday ? 0 : 1),
      totalDays: habit.totalDays + (habit.completedToday ? 0 : 1),
      currentStreak: habit.completedToday ? habit.currentStreak : habit.currentStreak + 1,
      bestStreak: habit.completedToday ? habit.bestStreak : 
        Math.max(habit.bestStreak, habit.currentStreak + 1)
    })));
  }, []);

  const resetDailyProgress = useCallback(() => {
    setHabits(prev => prev.map(habit => ({
      ...habit,
      completedToday: false
    })));
  }, []);

  return {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitActive,
    resetHabitStreak,
    getHabitsByCategory,
    getActiveHabits,
    getCompletedToday,
    getHabitStats,
    getCategoryStats,
    getStreakStats,
    markAllCompleted,
    resetDailyProgress
  };
};
