import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit, Calendar, Target } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const GoalCard = ({ goal, onUpdateProgress, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localProgress, setLocalProgress] = useState(goal.progress);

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

  const getCategoryIcon = (category) => {
    switch (category) {
      case '学习': return '📚';
      case '健康': return '💪';
      case '工作': return '💼';
      case '生活': return '🏠';
      default: return '🎯';
    }
  };

  const handleProgressChange = (e) => {
    const newProgress = parseInt(e.target.value);
    setLocalProgress(newProgress);
  };

  const handleProgressSubmit = () => {
    onUpdateProgress(goal.id, localProgress);
    setIsEditing(false);
  };

  const daysUntilDeadline = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
      whileHover={{ y: -2 }}
    >
      {/* 头部 */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{getCategoryIcon(goal.category)}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{goal.title}</h3>
            <p className="text-sm text-gray-500">{goal.category}</p>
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
            onClick={() => onDelete(goal.id)}
            className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* 描述 */}
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{goal.description}</p>

      {/* 优先级和截止日期 */}
      <div className="flex items-center justify-between mb-4">
        <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(goal.priority)}`}>
          {getPriorityLabel(goal.priority)}优先级
        </span>
        <div className="flex items-center space-x-1 text-sm text-gray-500">
          <Calendar size={14} />
          <span>
            {daysUntilDeadline > 0 ? `还有 ${daysUntilDeadline} 天` : '已过期'}
          </span>
        </div>
      </div>

      {/* 进度条 */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">进度</span>
          <span className="text-sm text-gray-500">{goal.progress}%</span>
        </div>
        
        {isEditing ? (
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="100"
              value={localProgress}
              onChange={handleProgressChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
              >
                取消
              </button>
              <button
                onClick={handleProgressSubmit}
                className="px-3 py-1 text-sm bg-primary-600 text-white rounded hover:bg-primary-700"
              >
                保存
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-primary-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${goal.progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        )}
      </div>

      {/* 状态指示器 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Target size={16} className="text-gray-400" />
          <span className="text-sm text-gray-500">
            {goal.progress >= 100 ? '已完成' : '进行中'}
          </span>
        </div>
        {goal.progress >= 100 && (
          <span className="text-sm text-green-600 font-medium">🎉 恭喜完成！</span>
        )}
      </div>
    </motion.div>
  );
};

export default GoalCard;
