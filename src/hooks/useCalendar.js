import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format, addDays, isSameDay } from 'date-fns';

export const useCalendar = () => {
  const [events, setEvents] = useState([
    {
      id: '1',
      title: '团队会议',
      description: '讨论项目进度和下一步计划',
      date: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
      time: '14:00',
      duration: 60,
      category: '工作',
      priority: 'high',
      completed: false
    },
    {
      id: '2',
      title: '健身时间',
      description: '30分钟有氧运动',
      date: format(new Date(), 'yyyy-MM-dd'),
      time: '18:00',
      duration: 30,
      category: '健康',
      priority: 'medium',
      completed: false
    },
    {
      id: '3',
      title: '阅读时间',
      description: '阅读技术书籍30分钟',
      date: format(new Date(), 'yyyy-MM-dd'),
      time: '20:00',
      duration: 30,
      category: '学习',
      priority: 'low',
      completed: false
    }
  ]);

  const [todos, setTodos] = useState([
    {
      id: '1',
      title: '完成项目报告',
      description: '整理本周工作内容',
      date: format(new Date(), 'yyyy-MM-dd'),
      priority: 'high',
      completed: false
    },
    {
      id: '2',
      title: '整理工作台',
      description: '清理桌面和文件',
      date: format(new Date(), 'yyyy-MM-dd'),
      priority: 'medium',
      completed: false
    }
  ]);

  const addEvent = useCallback((eventData) => {
    const newEvent = {
      id: uuidv4(),
      ...eventData,
      completed: false
    };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  }, []);

  const updateEvent = useCallback((eventId, updates) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId ? { ...event, ...updates } : event
    ));
  }, []);

  const deleteEvent = useCallback((eventId) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
  }, []);

  const addTodo = useCallback((todoData) => {
    const newTodo = {
      id: uuidv4(),
      ...todoData,
      completed: false
    };
    setTodos(prev => [...prev, newTodo]);
    return newTodo;
  }, []);

  const updateTodo = useCallback((todoId, updates) => {
    setTodos(prev => prev.map(todo => 
      todo.id === todoId ? { ...todo, ...updates } : todo
    ));
  }, []);

  const deleteTodo = useCallback((todoId) => {
    setTodos(prev => prev.filter(todo => todo.id !== todoId));
  }, []);

  const getEventsForDate = useCallback((date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return events.filter(event => event.date === dateStr);
  }, [events]);

  const getTodosForDate = useCallback((date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return todos.filter(todo => todo.date === dateStr);
  }, [todos]);

  const getTodayEvents = useCallback(() => {
    return getEventsForDate(new Date());
  }, [getEventsForDate]);

  const getTodayTodos = useCallback(() => {
    return getTodosForDate(new Date());
  }, [getTodosForDate]);

  const getUpcomingEvents = useCallback((days = 7) => {
    const today = new Date();
    const upcoming = [];
    
    for (let i = 0; i < days; i++) {
      const date = addDays(today, i);
      const dateEvents = getEventsForDate(date);
      if (dateEvents.length > 0) {
        upcoming.push({
          date: format(date, 'yyyy-MM-dd'),
          events: dateEvents
        });
      }
    }
    
    return upcoming;
  }, [getEventsForDate]);

  const toggleEventCompletion = useCallback((eventId) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId ? { ...event, completed: !event.completed } : event
    ));
  }, []);

  const toggleTodoCompletion = useCallback((todoId) => {
    setTodos(prev => prev.map(todo => 
      todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const getEventStats = useCallback(() => {
    const totalEvents = events.length;
    const completedEvents = events.filter(event => event.completed).length;
    const todayEvents = getTodayEvents().length;
    const upcomingEvents = getUpcomingEvents(7).flatMap(day => day.events).length;

    return {
      totalEvents,
      completedEvents,
      todayEvents,
      upcomingEvents,
      completionRate: totalEvents > 0 ? Math.round((completedEvents / totalEvents) * 100) : 0
    };
  }, [events, getTodayEvents, getUpcomingEvents]);

  const getTodoStats = useCallback(() => {
    const totalTodos = todos.length;
    const completedTodos = todos.filter(todo => todo.completed).length;
    const todayTodos = getTodayTodos().length;
    const pendingTodos = totalTodos - completedTodos;

    return {
      totalTodos,
      completedTodos,
      todayTodos,
      pendingTodos,
      completionRate: totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0
    };
  }, [todos, getTodayTodos]);

  return {
    events,
    todos,
    addEvent,
    updateEvent,
    deleteEvent,
    addTodo,
    updateTodo,
    deleteTodo,
    getEventsForDate,
    getTodosForDate,
    getTodayEvents,
    getTodayTodos,
    getUpcomingEvents,
    toggleEventCompletion,
    toggleTodoCompletion,
    getEventStats,
    getTodoStats
  };
};
