import { useState, useEffect } from 'react';

// Simple encryption/decryption for sensitive data
const encryptData = (data, key = 'memo-app-key') => {
  try {
    const jsonString = JSON.stringify(data);
    const encrypted = btoa(jsonString); // Simple base64 encoding for demo
    return encrypted;
  } catch (error) {
    console.error('Encryption failed:', error);
    return null;
  }
};

const decryptData = (encryptedData, key = 'memo-app-key') => {
  try {
    const decrypted = atob(encryptedData); // Simple base64 decoding for demo
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Decryption failed:', error);
    return null;
  }
};

export const useMemoData = () => {
  const [notebooks, setNotebooks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [userProfile, setUserProfile] = useState({});

  // Load data from localStorage on mount
  useEffect(() => {
    loadData();
  }, []);

  // Auto-save data when state changes
  useEffect(() => {
    saveData();
  }, [notebooks, notes, tags, userProfile]);

  const loadData = () => {
    try {
      // Load notebooks
      const savedNotebooks = localStorage.getItem('memo-notebooks');
      if (savedNotebooks) {
        const decrypted = decryptData(savedNotebooks);
        if (decrypted) {
          setNotebooks(decrypted);
        } else {
          initializeDefaultData();
        }
      } else {
        initializeDefaultData();
      }

      // Load notes
      const savedNotes = localStorage.getItem('memo-notes');
      if (savedNotes) {
        const decrypted = decryptData(savedNotes);
        if (decrypted) {
          setNotes(decrypted);
          updateTagsFromNotes(decrypted);
        }
      }

      // Load user profile
      const savedProfile = localStorage.getItem('memo-user-profile');
      if (savedProfile) {
        const decrypted = decryptData(savedProfile);
        if (decrypted) {
          setUserProfile(decrypted);
        }
      }
    } catch (error) {
      console.error('Failed to load memo data:', error);
      initializeDefaultData();
    }
  };

  const saveData = () => {
    try {
      if (notebooks.length > 0) {
        const encrypted = encryptData(notebooks);
        if (encrypted) {
          localStorage.setItem('memo-notebooks', encrypted);
        }
      }

      if (notes.length > 0) {
        const encrypted = encryptData(notes);
        if (encrypted) {
          localStorage.setItem('memo-notes', encrypted);
        }
      }

      if (Object.keys(userProfile).length > 0) {
        const encrypted = encryptData(userProfile);
        if (encrypted) {
          localStorage.setItem('memo-user-profile', encrypted);
        }
      }
    } catch (error) {
      console.error('Failed to save memo data:', error);
    }
  };

  const initializeDefaultData = () => {
    const defaultNotebooks = [
      {
        id: 'default-1',
        name: '我的第一个笔记本',
        type: 'personal',
        description: '开始记录您的想法和经历',
        createdAt: new Date().toISOString(),
        isPinned: false,
        noteCount: 0,
        lastUpdated: new Date().toISOString()
      },
      {
        id: 'work-notebook',
        name: '工作笔记',
        type: 'work',
        description: '记录工作相关的想法和任务',
        createdAt: new Date().toISOString(),
        isPinned: false,
        noteCount: 0,
        lastUpdated: new Date().toISOString()
      },
      {
        id: 'learning-notebook',
        name: '学习笔记',
        type: 'study',
        description: '记录学习心得和知识点',
        createdAt: new Date().toISOString(),
        isPinned: false,
        noteCount: 0,
        lastUpdated: new Date().toISOString()
      }
    ];

    setNotebooks(defaultNotebooks);

    // Add some sample notes
    const sampleNotes = [
      {
        id: 'sample-1',
        notebookId: 'default-1',
        title: '欢迎使用备忘录',
        content: `# 欢迎使用备忘录系统！

这是您的第二大脑，用来记录和组织所有重要的想法、知识和经历。

## 功能特点
- **富文本编辑**: 支持 Markdown 语法
- **智能标签**: AI 自动分类和标记
- **知识图谱**: 可视化笔记之间的关联
- **AI 分析**: 深度了解您的思维模式

开始您的知识管理之旅吧！`,
        tags: ['欢迎', '指南', '开始'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isPinned: false,
        isArchived: false
      },
      {
        id: 'sample-2',
        notebookId: 'work-notebook',
        title: '项目管理心得',
        content: `# 项目管理的关键要素

## 沟通的重要性
有效的团队沟通是项目成功的基石。定期的站会和状态更新可以确保团队同步。

## 时间管理
- 设定清晰的里程碑
- 使用甘特图跟踪进度
- 留出缓冲时间应对突发情况

## 风险管控
提前识别潜在风险，制定应对策略。`,
        tags: ['工作', '项目管理', '团队', '沟通'],
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        isPinned: false,
        isArchived: false
      },
      {
        id: 'sample-3',
        notebookId: 'learning-notebook',
        title: 'React Hooks 学习笔记',
        content: `# React Hooks 深入理解

## useState
状态管理的基础 Hook，用于在函数组件中添加状态。

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect
处理副作用的 Hook，相当于类组件中的生命周期方法。

## 自定义 Hooks
可以将组件逻辑提取到可重用的函数中。`,
        tags: ['学习', '技术', 'React', '编程'],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        isPinned: true,
        isArchived: false
      }
    ];

    setNotes(sampleNotes);
    updateTagsFromNotes(sampleNotes);
  };

  const updateTagsFromNotes = (notesList) => {
    const allTags = new Set();
    notesList.forEach(note => {
      note.tags.forEach(tag => allTags.add(tag));
    });
    setTags(Array.from(allTags));
  };

  const addNotebook = (name, type = 'personal', description = '') => {
    const newNotebook = {
      id: `notebook-${Date.now()}`,
      name,
      type,
      description,
      createdAt: new Date().toISOString(),
      isPinned: false,
      noteCount: 0,
      lastUpdated: new Date().toISOString()
    };

    setNotebooks(prev => [...prev, newNotebook]);
    return newNotebook;
  };

  const addNote = (noteData) => {
    const newNote = {
      id: `note-${Date.now()}`,
      notebookId: noteData.notebookId,
      title: noteData.title || '无标题',
      content: noteData.content || '',
      tags: autoGenerateTags(noteData.title, noteData.content),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: false,
      isArchived: false,
      ...noteData
    };

    setNotes(prev => {
      const updated = [...prev, newNote];
      updateTagsFromNotes(updated);
      return updated;
    });

    // Update notebook note count
    setNotebooks(prev => prev.map(notebook => 
      notebook.id === noteData.notebookId 
        ? { ...notebook, noteCount: notebook.noteCount + 1, lastUpdated: new Date().toISOString() }
        : notebook
    ));

    return newNote;
  };

  const updateNote = (noteId, updates) => {
    setNotes(prev => {
      const updated = prev.map(note =>
        note.id === noteId
          ? {
              ...note,
              ...updates,
              tags: updates.tags || autoGenerateTags(updates.title, updates.content),
              updatedAt: new Date().toISOString()
            }
          : note
      );
      updateTagsFromNotes(updated);
      return updated;
    });

    // Update user profile based on note content
    updateUserProfile(notes.find(note => note.id === noteId), updates);
  };

  const deleteNote = (noteId) => {
    const noteToDelete = notes.find(note => note.id === noteId);
    if (noteToDelete) {
      setNotes(prev => {
        const updated = prev.filter(note => note.id !== noteId);
        updateTagsFromNotes(updated);
        return updated;
      });

      // Update notebook note count
      setNotebooks(prev => prev.map(notebook => 
        notebook.id === noteToDelete.notebookId 
          ? { ...notebook, noteCount: Math.max(0, notebook.noteCount - 1) }
          : notebook
      ));
    }
  };

  const autoGenerateTags = (title, content) => {
    const text = `${title} ${content}`.toLowerCase();
    const autoTags = [];

    // Predefined tag patterns
    const tagPatterns = {
      '工作': ['工作', '项目', '会议', '任务', '客户', '业务', '管理', '团队', '公司'],
      '学习': ['学习', '课程', '知识', '技能', '书籍', '教程', '研究', '考试', '培训'],
      '技术': ['技术', '编程', '代码', '开发', '软件', '算法', '数据', '系统', 'API'],
      '生活': ['家庭', '朋友', '健康', '运动', '旅游', '美食', '电影', '音乐', '购物'],
      '想法': ['想法', '思考', '灵感', '创意', '观点', '感悟', '反思', '计划'],
      '心得': ['经验', '心得', '总结', '收获', '教训', '感受', '体会', '启发']
    };

    Object.entries(tagPatterns).forEach(([tag, keywords]) => {
      if (keywords.some(keyword => text.includes(keyword))) {
        autoTags.push(tag);
      }
    });

    // Extract potential custom tags from content
    const hashtagMatches = content.match(/#[\u4e00-\u9fa5a-zA-Z0-9]+/g);
    if (hashtagMatches) {
      hashtagMatches.forEach(match => {
        const tag = match.slice(1); // Remove #
        if (!autoTags.includes(tag)) {
          autoTags.push(tag);
        }
      });
    }

    return autoTags;
  };

  const searchNotes = (query, options = {}) => {
    if (!query.trim()) return notes;

    const searchTerms = query.toLowerCase().split(' ');
    
    return notes.filter(note => {
      const searchText = `${note.title} ${note.content}`.toLowerCase();
      const tagText = note.tags.join(' ').toLowerCase();
      
      const matchesText = searchTerms.every(term =>
        searchText.includes(term) || tagText.includes(term)
      );

      const matchesNotebook = !options.notebookId || note.notebookId === options.notebookId;
      const matchesTags = !options.tags || options.tags.every(tag => note.tags.includes(tag));

      return matchesText && matchesNotebook && matchesTags;
    });
  };

  const getRelatedNotes = (noteId) => {
    const targetNote = notes.find(note => note.id === noteId);
    if (!targetNote) return [];

    return notes
      .filter(note => note.id !== noteId)
      .map(note => {
        let score = 0;
        
        // Tag similarity
        const sharedTags = note.tags.filter(tag => targetNote.tags.includes(tag));
        score += sharedTags.length * 3;

        // Content similarity (simple keyword matching)
        const targetWords = targetNote.content.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        const noteWords = note.content.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        const sharedWords = targetWords.filter(word => noteWords.includes(word));
        score += sharedWords.length;

        return { ...note, similarityScore: score };
      })
      .filter(note => note.similarityScore > 0)
      .sort((a, b) => b.similarityScore - a.similarityScore)
      .slice(0, 5);
  };

  const updateUserProfile = (oldNote, newNote) => {
    // Simple user profiling based on note content and patterns
    const content = newNote.content || oldNote?.content || '';
    const tags = newNote.tags || oldNote?.tags || [];

    setUserProfile(prev => {
      const updated = { ...prev };
      
      // Update interests based on tags
      if (!updated.interests) updated.interests = {};
      tags.forEach(tag => {
        updated.interests[tag] = (updated.interests[tag] || 0) + 1;
      });

      // Update writing patterns
      if (!updated.writingPatterns) updated.writingPatterns = {};
      updated.writingPatterns.totalWords = (updated.writingPatterns.totalWords || 0) + content.split(' ').length;
      updated.writingPatterns.lastActivity = new Date().toISOString();

      // Update skills based on content
      if (!updated.skills) updated.skills = [];
      const skillKeywords = {
        '项目管理': ['项目', '管理', '团队', '计划'],
        '编程': ['代码', '编程', '开发', '算法'],
        '设计': ['设计', '界面', 'UI', 'UX'],
        '数据分析': ['数据', '分析', '统计', '图表']
      };

      Object.entries(skillKeywords).forEach(([skill, keywords]) => {
        if (keywords.some(keyword => content.toLowerCase().includes(keyword))) {
          if (!updated.skills.includes(skill)) {
            updated.skills.push(skill);
          }
        }
      });

      return updated;
    });
  };

  const getUserProfile = () => {
    return {
      ...userProfile,
      totalNotes: notes.length,
      totalNotebooks: notebooks.length,
      mostUsedTags: tags.slice(0, 10),
      createdAt: userProfile.createdAt || new Date().toISOString()
    };
  };

  const getKnowledgeGraph = () => {
    const nodes = [];
    const links = [];

    // Add note nodes
    notes.forEach(note => {
      nodes.push({
        id: note.id,
        type: 'note',
        title: note.title,
        tags: note.tags,
        content: note.content
      });
    });

    // Add tag nodes
    const tagCounts = {};
    notes.forEach(note => {
      note.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });

    Object.entries(tagCounts).forEach(([tag, count]) => {
      if (count > 1) {
        nodes.push({
          id: `tag-${tag}`,
          type: 'tag',
          title: tag,
          count
        });
      }
    });

    // Create links
    notes.forEach(note1 => {
      notes.forEach(note2 => {
        if (note1.id !== note2.id) {
          const sharedTags = note1.tags.filter(tag => note2.tags.includes(tag));
          if (sharedTags.length > 0) {
            links.push({
              source: note1.id,
              target: note2.id,
              strength: sharedTags.length,
              type: 'note-note'
            });
          }
        }
      });

      // Link notes to tags
      note1.tags.forEach(tag => {
        if (tagCounts[tag] > 1) {
          links.push({
            source: note1.id,
            target: `tag-${tag}`,
            strength: 1,
            type: 'note-tag'
          });
        }
      });
    });

    return { nodes, links };
  };

  // Function to save chat conversation to memo
  const saveChatToMemo = (chatData) => {
    const { messages, summary, title } = chatData;
    
    // Generate content from chat messages
    let content = `# ${title || 'AI 对话记录'}\n\n`;
    content += `**时间**: ${new Date().toLocaleString('zh-CN')}\n\n`;
    
    if (summary) {
      content += `## 对话摘要\n${summary}\n\n`;
    }
    
    content += `## 对话详情\n\n`;
    messages.forEach((message, index) => {
      const role = message.role === 'user' ? '**用户**' : '**AI**';
      content += `### ${role}\n${message.content}\n\n`;
    });

    // Auto-generate tags based on chat content
    const autoTags = autoGenerateTags(title || '', content);
    autoTags.push('AI对话');

    // Find or create "AI 对话" notebook
    let chatNotebook = notebooks.find(nb => nb.name === 'AI 对话');
    if (!chatNotebook) {
      chatNotebook = addNotebook('AI 对话', 'ai-chat', '保存的 AI 聊天记录');
    }

    // Create the note
    const note = addNote({
      notebookId: chatNotebook.id,
      title: title || `AI 对话 - ${new Date().toLocaleDateString('zh-CN')}`,
      content,
      tags: autoTags
    });

    return note;
  };

  return {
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
    getKnowledgeGraph,
    saveChatToMemo
  };
};