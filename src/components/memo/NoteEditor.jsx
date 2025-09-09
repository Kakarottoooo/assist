import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Quote, 
  Code, 
  Link,
  Image,
  Table,
  Hash,
  Save,
  X,
  Tag,
  Plus,
  Minus,
  Eye,
  Edit
} from 'lucide-react';

const NoteEditor = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [tags, setTags] = useState(note?.tags || []);
  const [newTag, setNewTag] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const contentRef = useRef(null);

  // Auto-save functionality
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (title.trim() || content.trim()) {
        handleSave(false); // Auto-save without closing
      }
    }, 3000);

    return () => clearTimeout(autoSaveTimer);
  }, [title, content, tags]);

  const handleSave = (shouldClose = true) => {
    const noteData = {
      title: title.trim() || '无标题',
      content: content.trim(),
      tags: tags,
      updatedAt: new Date().toISOString()
    };
    
    onSave(noteData);
    if (shouldClose) {
      onCancel();
    }
  };

  const insertFormatting = (format) => {
    const textarea = contentRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    let replacement = '';

    switch (format) {
      case 'bold':
        replacement = `**${selectedText || '粗体文本'}**`;
        break;
      case 'italic':
        replacement = `*${selectedText || '斜体文本'}*`;
        break;
      case 'underline':
        replacement = `<u>${selectedText || '下划线文本'}</u>`;
        break;
      case 'code':
        replacement = `\`${selectedText || '代码'}\``;
        break;
      case 'quote':
        replacement = `> ${selectedText || '引用文本'}`;
        break;
      case 'link':
        replacement = `[${selectedText || '链接文本'}](URL)`;
        break;
      case 'list':
        replacement = `- ${selectedText || '列表项'}`;
        break;
      case 'ordered-list':
        replacement = `1. ${selectedText || '编号列表项'}`;
        break;
      case 'h1':
        replacement = `# ${selectedText || '标题 1'}`;
        break;
      case 'h2':
        replacement = `## ${selectedText || '标题 2'}`;
        break;
      case 'h3':
        replacement = `### ${selectedText || '标题 3'}`;
        break;
      case 'table':
        replacement = `| 列1 | 列2 | 列3 |\n|-----|-----|-----|\n| 内容 | 内容 | 内容 |`;
        break;
      default:
        replacement = selectedText;
    }

    const newContent = 
      textarea.value.substring(0, start) + 
      replacement + 
      textarea.value.substring(end);
    
    setContent(newContent);
    
    // Set cursor position after insertion
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + replacement.length,
        start + replacement.length
      );
    }, 0);
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const renderPreview = () => {
    let html = content;
    
    // Convert markdown-like syntax to HTML
    html = html
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 rounded">$1</code>')
      .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-gray-300 pl-4 italic">$1</blockquote>')
      .replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold mb-4">$1</h1>')
      .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold mb-3">$1</h2>')
      .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold mb-2">$1</h3>')
      .replace(/^- (.+)$/gm, '<li class="ml-4">• $1</li>')
      .replace(/^\d+\. (.+)$/gm, '<li class="ml-4">$1</li>')
      .replace(/\n/g, '<br>');

    return { __html: html };
  };

  const toolbarButtons = [
    { icon: Bold, action: () => insertFormatting('bold'), tooltip: '粗体 (**文本**)' },
    { icon: Italic, action: () => insertFormatting('italic'), tooltip: '斜体 (*文本*)' },
    { icon: Underline, action: () => insertFormatting('underline'), tooltip: '下划线' },
    { icon: Code, action: () => insertFormatting('code'), tooltip: '代码 (`代码`)' },
    { icon: Quote, action: () => insertFormatting('quote'), tooltip: '引用 (> 文本)' },
    { icon: Link, action: () => insertFormatting('link'), tooltip: '链接 ([文本](URL))' },
    { icon: List, action: () => insertFormatting('list'), tooltip: '无序列表 (- 文本)' },
    { icon: ListOrdered, action: () => insertFormatting('ordered-list'), tooltip: '有序列表 (1. 文本)' },
    { icon: Hash, action: () => insertFormatting('h1'), tooltip: '标题 (# 文本)' },
    { icon: Table, action: () => insertFormatting('table'), tooltip: '表格' }
  ];

  return (
    <div className="flex-1 glass-card border border-white/20 rounded-2xl flex flex-col overflow-hidden">
      {/* Editor Header */}
      <div className="p-8 border-b border-white/10 bg-gradient-to-r from-blue-500/5 to-purple-600/5">
        <div className="flex items-center justify-between mb-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="请输入笔记标题..."
            className="text-3xl font-bold text-gradient bg-transparent border-none outline-none flex-1 placeholder-white/40"
          />
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPreview(!isPreview)}
              className={`p-3 rounded-xl transition-all duration-300 border ${
                isPreview 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white border-white/30 shadow-lg' 
                  : 'text-white/70 hover:text-white hover:bg-white/10 border-white/20'
              }`}
              title={isPreview ? '编辑模式' : '预览模式'}
            >
              {isPreview ? <Edit size={20} /> : <Eye size={20} />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSave(true)}
              className="glass-button px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 border border-white/20 flex items-center space-x-2 font-medium"
            >
              <Save size={18} />
              <span>保存笔记</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCancel}
              className="p-3 text-white/70 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 rounded-xl transition-all duration-300 border border-white/20"
              title="取消编辑"
            >
              <X size={20} />
            </motion.button>
          </div>
        </div>

        {/* Tags */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            {tags.map(tag => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white/90 rounded-xl text-sm font-medium border border-white/20 group"
              >
                <Tag size={14} className="mr-2 text-blue-400" />
                {tag}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeTag(tag)}
                  className="ml-2 text-white/60 hover:text-red-400 transition-colors"
                >
                  <Minus size={14} />
                </motion.button>
              </motion.span>
            ))}
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTag()}
                placeholder="添加标签..."
                className="px-4 py-2 text-sm glass-input border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={addTag}
                disabled={!newTag.trim()}
                className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
                title="添加标签"
              >
                <Plus size={16} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        {!isPreview && (
          <div className="flex items-center space-x-2 p-4 bg-black/20 backdrop-blur-sm rounded-xl border border-white/10">
            {toolbarButtons.map((button, index) => {
              const Icon = button.icon;
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={button.action}
                  className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 border border-white/10 hover:border-white/20 group"
                  title={button.tooltip}
                >
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Editor Content */}
      <div className="flex-1 p-8">
        {isPreview ? (
          <div 
            className="prose prose-invert max-w-none text-white/90 leading-relaxed"
            style={{ fontSize: '16px', lineHeight: '1.8' }}
            dangerouslySetInnerHTML={renderPreview()}
          />
        ) : (
          <textarea
            ref={contentRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="在这里开始您的创作...

支持 Markdown 语法:
**粗体文本** *斜体文本* `代码段落`
> 引用内容
# 一级标题
## 二级标题
- 无序列表
1. 有序列表

开始记录您的想法和灵感..."
            className="w-full h-full resize-none border-none outline-none text-white/90 leading-relaxed placeholder-white/40 bg-transparent"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', fontSize: '16px', lineHeight: '1.8' }}
          />
        )}
      </div>

      {/* Footer Info */}
      <div className="px-8 py-4 bg-black/20 backdrop-blur-sm border-t border-white/10 text-sm text-white/60 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>字数: {content.length.toLocaleString()}</span>
          </span>
          <span className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span>实时保存</span>
          </span>
        </div>
        <div className="flex items-center space-x-2 text-white/50">
          <span>上次保存: {new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;