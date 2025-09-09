import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Tag, Star, Archive, Trash2, Edit } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const NoteList = ({ notes, currentNote, viewMode, onSelectNote, onDeleteNote }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '今天';
    if (diffDays === 2) return '昨天';
    if (diffDays <= 7) return `${diffDays} 天前`;
    
    return format(date, 'M月d日', { locale: zhCN });
  };

  const truncateContent = (content, maxLength = 150) => {
    // Remove HTML tags and get plain text
    const plainText = content.replace(/<[^>]*>/g, '').replace(/[*_`#>\-]/g, '');
    return plainText.length > maxLength 
      ? plainText.slice(0, maxLength) + '...'
      : plainText;
  };

  const handleDelete = (e, noteId) => {
    e.stopPropagation();
    if (window.confirm('确定要删除这个笔记吗？')) {
      onDeleteNote(noteId);
    }
  };

  if (notes.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center p-12">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow">
            <Edit size={32} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-gradient mb-2">还没有笔记</h3>
          <p className="text-white/60 text-lg">开始创建您的第一篇笔记吧</p>
        </div>
      </div>
    );
  }

  if (viewMode === 'grid') {
    return (
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AnimatePresence>
            {notes.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4 }}
                className={`glass-card border rounded-2xl p-6 cursor-pointer transition-all duration-300 group ${
                  currentNote?.id === note.id 
                    ? 'border-white/30 shadow-xl bg-gradient-to-br from-blue-500/10 to-purple-600/10' 
                    : 'border-white/20 hover:border-white/40 hover:shadow-lg'
                }`}
                onClick={() => onSelectNote(note)}
              >
                {/* Note Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className={`font-bold line-clamp-2 flex-1 text-lg ${
                    currentNote?.id === note.id ? 'text-gradient' : 'text-white group-hover:text-gradient'
                  }`}>
                    {note.title}
                  </h3>
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {note.isPinned && (
                      <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                        <Star size={12} className="text-white fill-current" />
                      </div>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => handleDelete(e, note.id)}
                      className="p-2 text-white/60 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all duration-200 border border-white/20"
                      title="删除笔记"
                    >
                      <Trash2 size={14} />
                    </motion.button>
                  </div>
                </div>

                {/* Note Content Preview */}
                <div className="text-sm text-white/70 mb-4 line-clamp-4 leading-relaxed">
                  {truncateContent(note.content)}
                </div>

                {/* Note Tags */}
                {note.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {note.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white/80 rounded-lg text-xs font-medium border border-white/20"
                      >
                        #{tag}
                      </span>
                    ))}
                    {note.tags.length > 3 && (
                      <span className="px-3 py-1.5 bg-white/10 text-white/60 rounded-lg text-xs font-medium border border-white/20">
                        +{note.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}

                {/* Note Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="flex items-center text-xs text-white/50 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                    <Clock size={12} className="mr-2" />
                    {formatDate(note.updatedAt)}
                  </span>
                  <span className="text-xs text-white/50 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                    {note.content.length.toLocaleString()} 字
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="flex-1 overflow-y-auto">
      <AnimatePresence>
        {notes.map((note, index) => (
          <motion.div
            key={note.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ x: 4 }}
            className={`border-b border-white/10 p-6 cursor-pointer transition-all duration-300 group ${
              currentNote?.id === note.id 
                ? 'bg-gradient-to-r from-blue-500/10 to-purple-600/10 border-white/20 shadow-lg' 
                : 'hover:bg-white/5'
            }`}
            onClick={() => onSelectNote(note)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                {/* Note Title */}
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className={`font-bold truncate flex-1 text-lg ${
                    currentNote?.id === note.id ? 'text-gradient' : 'text-white group-hover:text-gradient'
                  }`}>
                    {note.title}
                  </h3>
                  {note.isPinned && (
                    <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Star size={12} className="text-white fill-current" />
                    </div>
                  )}
                </div>

                {/* Note Content Preview */}
                <p className="text-sm text-white/70 line-clamp-2 mb-3 leading-relaxed">
                  {truncateContent(note.content, 100)}
                </p>

                {/* Note Meta */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center text-xs text-white/50 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                      <Clock size={12} className="mr-2" />
                      {formatDate(note.updatedAt)}
                    </span>
                    <span className="text-xs text-white/50 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                      {note.content.length.toLocaleString()} 字
                    </span>
                  </div>

                  {/* Tags */}
                  {note.tags.length > 0 && (
                    <div className="flex items-center space-x-2">
                      <Tag size={14} className="text-blue-400" />
                      <span className="text-xs text-white/60 bg-gradient-to-r from-blue-500/20 to-purple-600/20 px-3 py-1.5 rounded-lg border border-white/20">
                        {note.tags.slice(0, 2).join(', ')}
                        {note.tags.length > 2 && '...'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 ml-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectNote(note);
                  }}
                  className="p-2 text-white/60 hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200 border border-white/20"
                  title="编辑笔记"
                >
                  <Edit size={16} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => handleDelete(e, note.id)}
                  className="p-2 text-white/60 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all duration-200 border border-white/20"
                  title="删除笔记"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NoteList;