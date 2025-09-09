import { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, startOfYear, endOfYear, isSameDay } from 'date-fns';

export const useFinancialData = () => {
  const [expenses, setExpenses] = useState([]);

  // 从 localStorage 加载数据
  useEffect(() => {
    const savedExpenses = localStorage.getItem('financialExpenses');
    if (savedExpenses) {
      try {
        const parsed = JSON.parse(savedExpenses);
        // 确保日期是 Date 对象
        const expensesWithDates = parsed.map(expense => ({
          ...expense,
          date: new Date(expense.date)
        }));
        setExpenses(expensesWithDates);
      } catch (error) {
        console.error('Error loading financial data:', error);
        // 如果数据损坏，使用示例数据
        initializeWithSampleData();
      }
    } else {
      // 初始化示例数据
      initializeWithSampleData();
    }
  }, []);

  // 保存数据到 localStorage
  const saveToStorage = (expenseList) => {
    try {
      localStorage.setItem('financialExpenses', JSON.stringify(expenseList));
    } catch (error) {
      console.error('Error saving financial data:', error);
    }
  };

  // 初始化示例数据
  const initializeWithSampleData = () => {
    const sampleExpenses = [
      {
        id: 1,
        amount: 32.5,
        merchant: '星巴克咖啡',
        category: 'food',
        notes: '早餐咖啡',
        date: new Date(),
        paymentMethod: 'alipay'
      },
      {
        id: 2,
        amount: 200.0,
        merchant: '中石化加油站',
        category: 'transport',
        notes: '汽车加油',
        date: new Date(Date.now() - 24 * 60 * 60 * 1000),
        paymentMethod: 'card'
      },
      {
        id: 3,
        amount: 89.9,
        merchant: '天猫超市',
        category: 'shopping',
        notes: '日用品采购',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        paymentMethod: 'alipay'
      },
      {
        id: 4,
        amount: 45.0,
        merchant: '万达影城',
        category: 'entertainment',
        notes: '看电影',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        paymentMethod: 'wechat'
      },
      {
        id: 5,
        amount: 120.0,
        merchant: '华润万家',
        category: 'food',
        notes: '超市购物',
        date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        paymentMethod: 'card'
      },
      {
        id: 6,
        amount: 25.0,
        merchant: '滴滴出行',
        category: 'transport',
        notes: '打车',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        paymentMethod: 'wechat'
      },
      {
        id: 7,
        amount: 299.0,
        merchant: '优衣库',
        category: 'shopping',
        notes: '买衣服',
        date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        paymentMethod: 'alipay'
      },
      {
        id: 8,
        amount: 68.8,
        merchant: '麦当劳',
        category: 'food',
        notes: '晚餐',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        paymentMethod: 'alipay'
      }
    ];
    
    setExpenses(sampleExpenses);
    saveToStorage(sampleExpenses);
  };

  // 添加支出
  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now() + Math.random(), // 确保唯一ID
      date: new Date(expense.date)
    };
    
    const updatedExpenses = [newExpense, ...expenses];
    setExpenses(updatedExpenses);
    saveToStorage(updatedExpenses);
  };

  // 更新支出
  const updateExpense = (updatedExpense) => {
    const updatedExpenses = expenses.map(expense =>
      expense.id === updatedExpense.id 
        ? { ...updatedExpense, date: new Date(updatedExpense.date) }
        : expense
    );
    setExpenses(updatedExpenses);
    saveToStorage(updatedExpenses);
  };

  // 删除支出
  const deleteExpense = (expenseId) => {
    const updatedExpenses = expenses.filter(expense => expense.id !== expenseId);
    setExpenses(updatedExpenses);
    saveToStorage(updatedExpenses);
  };

  // 获取总支出 (按时间范围)
  const getTotalSpent = (timeRange = 'all') => {
    const now = new Date();
    let filteredExpenses = expenses;

    switch (timeRange) {
      case 'today':
        filteredExpenses = expenses.filter(expense =>
          isSameDay(expense.date, now)
        );
        break;
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        filteredExpenses = expenses.filter(expense => expense.date >= weekAgo);
        break;
      case 'month':
        const monthStart = startOfMonth(now);
        const monthEnd = endOfMonth(now);
        filteredExpenses = expenses.filter(expense => 
          expense.date >= monthStart && expense.date <= monthEnd
        );
        break;
      case 'year':
        const yearStart = startOfYear(now);
        const yearEnd = endOfYear(now);
        filteredExpenses = expenses.filter(expense => 
          expense.date >= yearStart && expense.date <= yearEnd
        );
        break;
      default:
        // 'all' - 使用所有支出
        break;
    }

    return filteredExpenses.reduce((total, expense) => total + expense.amount, 0);
  };

  // 按分类获取支出
  const getSpentByCategory = (timeRange = 'all') => {
    const now = new Date();
    let filteredExpenses = expenses;

    switch (timeRange) {
      case 'today':
        filteredExpenses = expenses.filter(expense =>
          isSameDay(expense.date, now)
        );
        break;
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        filteredExpenses = expenses.filter(expense => expense.date >= weekAgo);
        break;
      case 'month':
        const monthStart = startOfMonth(now);
        const monthEnd = endOfMonth(now);
        filteredExpenses = expenses.filter(expense => 
          expense.date >= monthStart && expense.date <= monthEnd
        );
        break;
    }

    return filteredExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});
  };

  // 按日期获取支出
  const getSpentByDate = (date) => {
    return expenses
      .filter(expense => isSameDay(expense.date, date))
      .reduce((total, expense) => total + expense.amount, 0);
  };

  // 获取支出趋势数据
  const getSpendingTrend = (days = 30) => {
    const now = new Date();
    const trend = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayTotal = getSpentByDate(date);
      const dayExpenses = expenses.filter(expense => isSameDay(expense.date, date));
      
      trend.push({
        date,
        amount: dayTotal,
        count: dayExpenses.length,
        expenses: dayExpenses
      });
    }

    return trend;
  };

  // 获取支出统计
  const getStatistics = () => {
    const total = getTotalSpent('all');
    const thisMonth = getTotalSpent('month');
    const thisWeek = getTotalSpent('week');
    const today = getTotalSpent('today');
    
    const categoryData = getSpentByCategory('month');
    const topCategory = Object.entries(categoryData).reduce(
      (top, [category, amount]) => 
        amount > top.amount ? { category, amount } : top,
      { category: null, amount: 0 }
    );

    // 计算平均每日支出
    const daysWithExpenses = new Set(
      expenses.map(expense => format(expense.date, 'yyyy-MM-dd'))
    ).size;
    const averageDaily = daysWithExpenses > 0 ? total / daysWithExpenses : 0;

    return {
      total,
      thisMonth,
      thisWeek,
      today,
      averageDaily,
      totalTransactions: expenses.length,
      topCategory,
      categoryData
    };
  };

  return {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    getTotalSpent,
    getSpentByCategory,
    getSpentByDate,
    getSpendingTrend,
    getStatistics
  };
};