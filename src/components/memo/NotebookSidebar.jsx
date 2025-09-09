import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, Archive, Calendar, Clock, FileText } from 'lucide-react';

const NotebookSidebar = ({ notebooks, currentNotebook, onSelectNotebook }) => {
  const getNotebookIcon = (type) => {
    switch (type) {
      case 'diary': return '📔';
      case 'work': return '💼';
      case 'study': return '📚';
      case 'personal': return '🔒';
      case 'research': return '🔬';
      case 'ideas': return '💡';
      default: return '📓';
    }
  };

  const getNotebookStats = (notebook) => {
    // This would be calculated from actual notes in a real implementation
    return {
      noteCount: notebook.noteCount || 0,
      lastUpdated: notebook.lastUpdated || new Date()
    };
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-6">
        <div className="space-y-3">
          {notebooks.map((notebook) => {
            const stats = getNotebookStats(notebook);
            const isSelected = currentNotebook?.id === notebook.id;
            
            return (
              <motion.button
                key={notebook.id}
                onClick={() => onSelectNotebook(notebook)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 group ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-white/30 shadow-lg'
                    : 'hover:bg-white/10 border border-white/10 hover:border-white/20'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-3">
                  <div className={`text-2xl p-2 rounded-lg ${
                    isSelected 
                      ? 'bg-white/20 border border-white/30' 
                      : 'bg-white/10 border border-white/20 group-hover:bg-white/20'
                  }`}>
                    {getNotebookIcon(notebook.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`font-semibold truncate ${
                      isSelected ? 'text-white' : 'text-white/90 group-hover:text-white'
                    }`}>
                      {notebook.name}
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-white/60 flex items-center">
                        <FileText size={12} className="mr-1" />
                        {stats.noteCount} 篇笔记
                      </span>
                      {notebook.isPinned && (
                        <Star size={14} className="text-yellow-400 fill-current" />
                      )}
                    </div>
                  </div>
                </div>
                
                {notebook.description && (
                  <div className="mt-3 text-xs text-white/50 line-clamp-2 bg-white/5 p-2 rounded-lg border border-white/10">
                    {notebook.description}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-6 border-t border-white/10">
        <h4 className="text-sm font-semibold text-white/80 mb-4 flex items-center">
          <Calendar size={16} className="mr-2 text-blue-400" />
          快速访问
        </h4>
        <div className="space-y-2">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full text-left p-3 rounded-xl hover:bg-white/10 text-white/80 hover:text-white text-sm flex items-center space-x-3 transition-all duration-200 border border-white/10 hover:border-white/20 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all duration-200">
              <Star size={14} className="text-white" />
            </div>
            <span className="font-medium">收藏的笔记</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full text-left p-3 rounded-xl hover:bg-white/10 text-white/80 hover:text-white text-sm flex items-center space-x-3 transition-all duration-200 border border-white/10 hover:border-white/20 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all duration-200">
              <Clock size={14} className="text-white" />
            </div>
            <span className="font-medium">最近编辑</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full text-left p-3 rounded-xl hover:bg-white/10 text-white/80 hover:text-white text-sm flex items-center space-x-3 transition-all duration-200 border border-white/10 hover:border-white/20 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all duration-200">
              <Archive size={14} className="text-white" />
            </div>
            <span className="font-medium">已归档</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default NotebookSidebar;