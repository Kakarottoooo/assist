import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  BookOpen, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Star,
  Archive,
  Tag,
  Brain,
  Network,
  Clock,
  Edit,
  Trash2,
  FolderPlus
} from 'lucide-react';
import NotebookSidebar from './NotebookSidebar';
import NoteEditor from './NoteEditor';
import NoteList from './NoteList';
import KnowledgeGraph from './KnowledgeGraph';
import AIKnowledgeAnalyzer from './AIKnowledgeAnalyzer';
import { useMemoData } from '../../hooks/useMemoData';

const MemoSystem = () => {
  const {
    notebooks,
    notes,
    tags,
    addNotebook,
    addNote,
    updateNote,
    deleteNote,
    searchNotes,
    getRelatedNotes,
    getUserProfile,
    getKnowledgeGraph
  } = useMemoData();

  const [view, setView] = useState('notes'); // notes, graph, profile
  const [currentNotebook, setCurrentNotebook] = useState(null);
  const [currentNote, setCurrentNote] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [viewMode, setViewMode] = useState('list'); // list, grid
  const [showNewNotebookForm, setShowNewNotebookForm] = useState(false);
  const [newNotebookName, setNewNotebookName] = useState('');

  // Initialize with default notebook
  useEffect(() => {
    if (notebooks.length > 0 && !currentNotebook) {
      setCurrentNotebook(notebooks[0]);
    }
  }, [notebooks, currentNotebook]);

  // Filter notes based on current notebook, search, and tags
  const filteredNotes = notes.filter(note => {
    const matchesNotebook = !currentNotebook || note.notebookId === currentNotebook.id;
    const matchesSearch = !searchTerm || 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.every(tag => note.tags.includes(tag));
    
    return matchesNotebook && matchesSearch && matchesTags;
  });

  const handleCreateNotebook = () => {
    if (newNotebookName.trim()) {
      const notebook = addNotebook(newNotebookName.trim());
      setCurrentNotebook(notebook);
      setNewNotebookName('');
      setShowNewNotebookForm(false);
    }
  };

  const handleCreateNote = () => {
    if (currentNotebook) {
      const note = addNote({
        notebookId: currentNotebook.id,
        title: '新建笔记',
        content: '',
        tags: []
      });
      setCurrentNote(note);
      setIsEditing(true);
    }
  };

  const handleSelectNote = (note) => {
    setCurrentNote(note);
    setIsEditing(false);
  };

  const handleSaveNote = (noteData) => {
    if (currentNote) {
      updateNote(currentNote.id, noteData);
      setCurrentNote({ ...currentNote, ...noteData });
      setIsEditing(false);
    }
  };

  const handleDeleteNote = (noteId) => {
    deleteNote(noteId);
    if (currentNote && currentNote.id === noteId) {
      setCurrentNote(null);
    }
  };

  const handleTagClick = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="glass-card rounded-2xl border border-white/20 p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-glow">
                <BookOpen className="text-white" size={28} />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-success rounded-full flex items-center justify-center border-2 border-white">
                <Brain className="text-white" size={12} />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gradient mb-2">第二大脑</h1>
              <p className="text-white/70 text-lg">智能知识管理系统</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowNewNotebookForm(true)}
              className="glass-button px-6 py-3 border border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl"
              title="新建笔记本"
            >
              <FolderPlus size={20} className="text-white/80" />
              <span className="ml-2 text-white/90 font-medium">新建笔记本</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
            <Search size={20} className="text-white/50" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索笔记、标签或内容..."
            className="w-full pl-12 pr-6 py-4 glass-input border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300"
          />
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <kbd className="px-2 py-1 text-xs font-semibold text-white/60 bg-white/10 border border-white/20 rounded">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-xl p-2 border border-white/10">
          {[
            { id: 'notes', label: '笔记', icon: List, gradient: 'from-blue-500 to-blue-600' },
            { id: 'graph', label: '知识图谱', icon: Network, gradient: 'from-purple-500 to-purple-600' },
            { id: 'profile', label: 'AI 洞察', icon: Brain, gradient: 'from-emerald-500 to-emerald-600' }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = view === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setView(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 relative overflow-hidden ${
                  isActive
                    ? `bg-gradient-to-r ${tab.gradient} text-white shadow-lg shadow-${tab.gradient.split('-')[1]}-500/25 border border-white/20`
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/50"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="glass-card border border-white/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm font-medium">笔记总数</p>
                <p className="text-2xl font-bold text-white">{notes.length}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <BookOpen size={20} className="text-white" />
              </div>
            </div>
          </div>
          
          <div className="glass-card border border-white/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm font-medium">笔记本</p>
                <p className="text-2xl font-bold text-white">{notebooks.length}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Archive size={20} className="text-white" />
              </div>
            </div>
          </div>
          
          <div className="glass-card border border-white/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm font-medium">活跃标签</p>
                <p className="text-2xl font-bold text-white">{tags.length}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Tag size={20} className="text-white" />
              </div>
            </div>
          </div>
          
          <div className="glass-card border border-white/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm font-medium">今日编辑</p>
                <p className="text-2xl font-bold text-white">
                  {notes.filter(note => {
                    const today = new Date().toDateString();
                    const noteDate = new Date(note.updatedAt).toDateString();
                    return today === noteDate;
                  }).length}
                </p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Clock size={20} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="h-[calc(100vh-20rem)] flex space-x-6">
        {/* Sidebar */}
        <div className="w-80 glass-card border border-white/20 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white mb-4">笔记本</h2>

          </div>

          <NotebookSidebar
            notebooks={notebooks}
            currentNotebook={currentNotebook}
            onSelectNotebook={setCurrentNotebook}
          />

          {/* Tags Section */}
          {tags.length > 0 && (
            <div className="p-6 border-t border-white/10">
              <h3 className="text-sm font-semibold text-white/80 mb-3">热门标签</h3>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 8).map(tag => (
                  <button
                    key={tag}
                    onClick={() => handleTagClick(tag)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                      selectedTags.includes(tag)
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg border border-white/20'
                        : 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/10 hover:border-white/20'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
                {tags.length > 8 && (
                  <button className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/5 text-white/50 border border-white/10">
                    +{tags.length - 8}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Notes List */}
        {view === 'notes' && (
          <div className="w-80 glass-card border border-white/20 rounded-2xl mr-6 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-white text-lg">
                  {currentNotebook?.name || '所有笔记'} 
                  <span className="ml-2 px-2 py-1 bg-white/10 text-white/70 text-sm rounded-lg border border-white/20">({filteredNotes.length})</span>
                </h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                    className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg border border-white/20 transition-all duration-200"
                    title={viewMode === 'list' ? '网格视图' : '列表视图'}
                  >
                    {viewMode === 'list' ? <Grid size={18} /> : <List size={18} />}
                  </button>
                  <button
                    onClick={handleCreateNote}
                    className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 border border-white/20"
                    disabled={!currentNotebook}
                    title="新建笔记"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
            
            <NoteList
              notes={filteredNotes}
              currentNote={currentNote}
              viewMode={viewMode}
              onSelectNote={handleSelectNote}
              onDeleteNote={handleDeleteNote}
            />
          </div>
        )}

        {/* Editor/Content Area */}
        <div className="flex-1 flex flex-col">
          {view === 'notes' && (
            <>
              {currentNote ? (
                isEditing ? (
                  <NoteEditor
                    note={currentNote}
                    onSave={handleSaveNote}
                    onCancel={() => setIsEditing(false)}
                  />
                ) : (
                  <div className="flex-1 glass-card border border-white/20 rounded-2xl overflow-hidden">
                    {/* Note Header */}
                    <div className="p-8 border-b border-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <h1 className="text-3xl font-bold text-gradient mb-3">{currentNote.title}</h1>
                          <div className="flex items-center space-x-6 text-sm text-white/70">
                            <span className="flex items-center bg-white/10 px-3 py-2 rounded-lg border border-white/20">
                              <Clock size={16} className="mr-2" />
                              {new Date(currentNote.updatedAt).toLocaleString('zh-CN')}
                            </span>
                            {currentNote.tags.length > 0 && (
                              <div className="flex items-center space-x-2">
                                <Tag size={16} className="text-white/60" />
                                {currentNote.tags.map(tag => (
                                  <span key={tag} className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white/90 rounded-lg text-xs font-medium border border-white/20">
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="glass-button px-6 py-3 border border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl flex items-center space-x-2"
                        >
                          <Edit size={18} className="text-white/80" />
                          <span className="text-white/90 font-medium">编辑</span>
                        </button>
                      </div>
                    </div>

                    {/* Note Content */}
                    <div className="p-8">
                      <div 
                        dangerouslySetInnerHTML={{ __html: currentNote.content }}
                        className="prose prose-invert max-w-none text-white/90 leading-relaxed"
                        style={{ fontSize: '16px', lineHeight: '1.7' }}
                      />
                    </div>

                    {/* Related Notes */}
                    {(() => {
                      const relatedNotes = getRelatedNotes(currentNote.id);
                      if (relatedNotes.length === 0) return null;
                      
                      return (
                        <div className="p-8 border-t border-white/10">
                          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                            <Network size={20} className="mr-2 text-purple-400" />
                            相关笔记
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {relatedNotes.map(note => (
                              <motion.button
                                key={note.id}
                                onClick={() => handleSelectNote(note)}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="p-6 glass-card border border-white/20 rounded-xl hover:border-white/40 hover:bg-white/10 transition-all duration-300 text-left group"
                              >
                                <div className="font-semibold text-white group-hover:text-gradient transition-colors">{note.title}</div>
                                <div className="text-sm text-white/60 mt-2 line-clamp-2">
                                  {note.content.replace(/<[^>]*>/g, '').slice(0, 100)}...
                                </div>
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )
              ) : (
                <div className="flex-1 glass-card border border-white/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center p-12">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                      <BookOpen size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gradient mb-3">选择一个笔记开始阅读</h3>
                    <p className="text-white/60 mb-8 text-lg">或者创建一个新笔记开始记录想法</p>
                    <button
                      onClick={handleCreateNote}
                      className="glass-button px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 border border-white/20 font-medium text-lg"
                      disabled={!currentNotebook}
                    >
                      <Plus size={20} className="mr-2" />
                      创建新笔记
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {view === 'graph' && (
            <div className="glass-card border border-white/20 rounded-2xl overflow-hidden">
              <KnowledgeGraph 
                notes={notes}
                onSelectNote={handleSelectNote}
              />
            </div>
          )}

          {view === 'profile' && (
            <div className="glass-card border border-white/20 rounded-2xl overflow-hidden">
              <AIKnowledgeAnalyzer 
                notes={notes}
                userProfile={getUserProfile()}
              />
            </div>
          )}
        </div>
      </div>
      </div>

      {/* New Notebook Modal */}
      <AnimatePresence>
        {showNewNotebookForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card border border-white/30 rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <FolderPlus size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gradient">创建新笔记本</h3>
                  <p className="text-white/60 text-sm">组织您的知识和想法</p>
                </div>
              </div>
              
              <input
                type="text"
                value={newNotebookName}
                onChange={(e) => setNewNotebookName(e.target.value)}
                placeholder="请输入笔记本名称..."
                className="w-full px-4 py-4 glass-input border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300 mb-6"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && handleCreateNotebook()}
              />
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowNewNotebookForm(false)}
                  className="px-6 py-3 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 rounded-xl border border-white/20"
                >
                  取消
                </button>
                <button
                  onClick={handleCreateNotebook}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 border border-white/20 font-medium"
                  disabled={!newNotebookName.trim()}
                >
                  创建笔记本
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MemoSystem;