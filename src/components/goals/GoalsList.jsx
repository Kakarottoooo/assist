import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Filter, Search } from 'lucide-react';
import GoalCard from './GoalCard';
import AddGoalForm from './AddGoalForm';
import Modal from '../common/Modal';

const GoalsList = () => {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: '学习React高级特性',
      description: '掌握React Hooks、Context API和性能优化',
      category: '学习',
      priority: 'high',
      progress: 75,
      deadline: '2024-03-15',
      completed: false
    },
    {
      id: 2,
      title: '完成健身目标',
      description: '每周健身3次，每次30分钟',
      category: '健康',
      priority: 'medium',
      progress: 60,
      deadline: '2024-04-01',
      completed: false
    },
    {
      id: 3,
      title: '阅读12本书',
      description: '每月阅读1本技术书籍',
      category: '学习',
      priority: 'low',
      progress: 25,
      deadline: '2024-12-31',
      completed: false
    }
  ]);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const addGoal = (newGoal) => {
    const goal = {
      ...newGoal,
      id: Date.now(),
      progress: 0,
      completed: false
    };
    setGoals([...goals, goal]);
    setShowAddModal(false);
  };

  const updateGoalProgress = (id, progress) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, progress } : goal
    ));
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const filteredGoals = goals.filter(goal => {
    const matchesFilter = filter === 'all' || goal.category === filter;
    const matchesSearch = goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         goal.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = ['all', ...new Set(goals.map(goal => goal.category))];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* 头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">目标管理</h1>
            <p className="text-gray-500">设定和追踪您的个人目标</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>添加目标</span>
          </button>
        </div>

        {/* 搜索和筛选 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索目标..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? '全部分类' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">总目标</p>
              <p className="text-2xl font-bold text-gray-900">{goals.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-semibold">🎯</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">进行中</p>
              <p className="text-2xl font-bold text-gray-900">
                {goals.filter(g => !g.completed).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <span className="text-yellow-600 font-semibold">📈</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">已完成</p>
              <p className="text-2xl font-bold text-gray-900">
                {goals.filter(g => g.completed).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-semibold">✅</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">平均进度</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(goals.reduce((acc, goal) => acc + goal.progress, 0) / goals.length)}%
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 font-semibold">📊</span>
            </div>
          </div>
        </div>
      </div>

      {/* 目标列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredGoals.map((goal) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <GoalCard
                goal={goal}
                onUpdateProgress={updateGoalProgress}
                onDelete={deleteGoal}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 添加目标模态框 */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="添加新目标"
        size="lg"
      >
        <AddGoalForm onSubmit={addGoal} onCancel={() => setShowAddModal(false)} />
      </Modal>
    </div>
  );
};

export default GoalsList;
