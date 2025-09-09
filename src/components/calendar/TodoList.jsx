import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Trash2, Clock, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const TodoList = ({ selectedDate, habits = [] }) => {
  const [todos, setTodos] = useState([
    { id: 1, text: '完成项目报告', completed: false, priority: 'high' },
    { id: 2, text: '健身30分钟', completed: true, priority: 'medium' },
    { id: 3, text: '阅读技术文章', completed: false, priority: 'low' },
    { id: 4, text: '整理工作台', completed: false, priority: 'medium' }
  ]);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      const todo = {
        id: Date.now(),
        text: newTodo.trim(),
        completed: false,
        priority: 'medium'
      };
      setTodos([...todos, todo]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return '高';
      case 'medium': return '中';
      case 'low': return '低';
      default: return '中';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">待办事项</h2>
          <p className="text-sm text-gray-500">
            {format(selectedDate, 'M月d日', { locale: zhCN })}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Clock size={16} className="text-gray-400" />
          <span className="text-sm text-gray-500">
            {todos.filter(t => !t.completed).length} 项待完成
          </span>
        </div>
      </div>

      {/* 添加新待办 */}
      <form onSubmit={addTodo} className="mb-6">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="添加新的待办事项..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </form>

      {/* 待办列表 */}
      <div className="space-y-3">
        <AnimatePresence>
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all ${
                todo.completed 
                  ? 'bg-gray-50 border-gray-200' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  todo.completed
                    ? 'bg-primary-600 border-primary-600'
                    : 'border-gray-300 hover:border-primary-400'
                }`}
              >
                {todo.completed && <Check size={12} className="text-white" />}
              </button>
              
              <span className={`flex-1 text-sm ${
                todo.completed ? 'text-gray-500 line-through' : 'text-gray-700'
              }`}>
                {todo.text}
              </span>
              
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(todo.priority)}`}>
                  {getPriorityLabel(todo.priority)}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 今日习惯 */}
      {format(selectedDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd') && habits.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h3 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
            <span className="text-lg mr-2">🎯</span>
            今日习惯进度
          </h3>
          <div className="space-y-2">
            {habits.map((habit) => (
              <div key={habit.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">
                    {habit.category === '健康' ? '💪' : 
                     habit.category === '学习' ? '📚' : 
                     habit.category === '工作' ? '💼' : '🏠'}
                  </span>
                  <span className="text-sm text-gray-700">{habit.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`w-3 h-3 rounded-full ${
                    habit.completedToday ? 'bg-green-500' : 'bg-gray-300'
                  }`}></span>
                  <span className={`text-xs ${
                    habit.completedToday ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {habit.completedToday ? '已完成' : '待完成'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-center">
            <div className="text-sm text-gray-600">
              完成进度: {habits.filter(h => h.completedToday).length}/{habits.length} 
              ({Math.round((habits.filter(h => h.completedToday).length / habits.length) * 100)}%)
            </div>
          </div>
        </div>
      )}

      {/* 统计信息 */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-500">
          <span>总计: {todos.length} 项</span>
          <span>已完成: {todos.filter(t => t.completed).length} 项</span>
          <span>完成率: {Math.round((todos.filter(t => t.completed).length / todos.length) * 100)}%</span>
        </div>
      </div>
    </div>
  );
};

export default TodoList;
