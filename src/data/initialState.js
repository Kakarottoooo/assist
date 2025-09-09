// 初始状态数据 - 应用启动时的默认状态

import { mockHabits, mockGoals, mockEvents, mockTodos, mockNetworkNodes, mockNetworkEdges, mockChatMessages, mockUser, mockStats } from './mockData';

// 应用初始状态
export const initialState = {
  // 用户信息
  user: mockUser,
  
  // 习惯数据
  habits: {
    items: mockHabits,
    loading: false,
    error: null,
    filters: {
      category: 'all',
      status: 'all',
      search: ''
    }
  },
  
  // 目标数据
  goals: {
    items: mockGoals,
    loading: false,
    error: null,
    filters: {
      category: 'all',
      priority: 'all',
      status: 'all',
      search: ''
    }
  },
  
  // 日历数据
  calendar: {
    events: mockEvents,
    todos: mockTodos,
    loading: false,
    error: null,
    selectedDate: new Date(),
    view: 'month',
    filters: {
      category: 'all',
      priority: 'all'
    }
  },
  
  // 关系网络数据
  network: {
    nodes: mockNetworkNodes,
    edges: mockNetworkEdges,
    loading: false,
    error: null,
    selectedNode: null,
    viewMode: '3d',
    filters: {
      category: 'all',
      search: ''
    }
  },
  
  // 聊天数据
  chat: {
    messages: mockChatMessages,
    loading: false,
    error: null,
    isTyping: false
  },
  
  // 统计数据
  stats: mockStats,
  
  // 应用设置
  settings: {
    theme: 'light',
    language: 'zh-CN',
    notifications: true,
    timezone: 'Asia/Shanghai',
    autoSave: true,
    dataSync: false
  },
  
  // UI状态
  ui: {
    sidebarOpen: false,
    modalOpen: false,
    currentView: 'chat',
    loading: false,
    notifications: [],
    toast: null
  }
};

// 本地存储键名
export const storageKeys = {
  USER_DATA: 'personal_assistant_user_data',
  HABITS: 'personal_assistant_habits',
  GOALS: 'personal_assistant_goals',
  EVENTS: 'personal_assistant_events',
  TODOS: 'personal_assistant_todos',
  NETWORK: 'personal_assistant_network',
  CHAT: 'personal_assistant_chat',
  SETTINGS: 'personal_assistant_settings',
  STATS: 'personal_assistant_stats'
};

// 默认设置
export const defaultSettings = {
  theme: 'light',
  language: 'zh-CN',
  notifications: true,
  timezone: 'Asia/Shanghai',
  autoSave: true,
  dataSync: false,
  reminderTime: '09:00',
  weekStart: 1, // 0 = 周日, 1 = 周一
  dateFormat: 'yyyy-MM-dd',
  timeFormat: 'HH:mm'
};

// 默认习惯模板
export const defaultHabitTemplates = [
  {
    name: '每天阅读',
    description: '阅读30分钟',
    category: '学习',
    frequency: '每天',
    reminderTime: '20:00'
  },
  {
    name: '健身运动',
    description: '运动30分钟',
    category: '健康',
    frequency: '每天',
    reminderTime: '18:00'
  },
  {
    name: '冥想',
    description: '冥想10分钟',
    category: '健康',
    frequency: '每天',
    reminderTime: '07:00'
  },
  {
    name: '写日记',
    description: '记录每日感悟',
    category: '生活',
    frequency: '每天',
    reminderTime: '21:00'
  },
  {
    name: '整理工作台',
    description: '清理桌面和文件',
    category: '工作',
    frequency: '每周',
    reminderTime: '17:00'
  }
];

// 默认目标模板
export const defaultGoalTemplates = [
  {
    title: '学习新技能',
    description: '掌握一项新技能',
    category: '学习',
    priority: 'medium',
    deadline: '2024-12-31'
  },
  {
    title: '健身目标',
    description: '建立健身习惯',
    category: '健康',
    priority: 'high',
    deadline: '2024-06-30'
  },
  {
    title: '阅读目标',
    description: '每月阅读一本书',
    category: '学习',
    priority: 'low',
    deadline: '2024-12-31'
  }
];

// 默认事件模板
export const defaultEventTemplates = [
  {
    title: '团队会议',
    description: '讨论项目进度',
    category: '工作',
    priority: 'high',
    duration: 60
  },
  {
    title: '健身时间',
    description: '有氧运动',
    category: '健康',
    priority: 'medium',
    duration: 30
  },
  {
    title: '阅读时间',
    description: '阅读技术书籍',
    category: '学习',
    priority: 'low',
    duration: 30
  }
];

// 默认网络节点模板
export const defaultNetworkTemplates = [
  {
    name: '朋友',
    category: '朋友',
    description: '添加朋友联系人'
  },
  {
    name: '同事',
    category: '同事',
    description: '添加工作同事'
  },
  {
    name: '家人',
    category: '家人',
    description: '添加家庭成员'
  },
  {
    name: '同学',
    category: '同学',
    description: '添加同学联系人'
  }
];

// 数据验证规则
export const validationRules = {
  habit: {
    name: {
      required: true,
      minLength: 2,
      maxLength: 50
    },
    description: {
      maxLength: 200
    },
    reminderTime: {
      pattern: /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/
    }
  },
  goal: {
    title: {
      required: true,
      minLength: 2,
      maxLength: 100
    },
    description: {
      maxLength: 500
    },
    deadline: {
      required: true,
      future: true
    }
  },
  event: {
    title: {
      required: true,
      minLength: 2,
      maxLength: 100
    },
    description: {
      maxLength: 500
    },
    date: {
      required: true
    },
    time: {
      pattern: /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/
    }
  },
  network: {
    name: {
      required: true,
      minLength: 2,
      maxLength: 50
    },
    email: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    phone: {
      pattern: /^1[3-9]\d{9}$/
    }
  }
};

// 错误消息
export const errorMessages = {
  required: '此字段为必填项',
  minLength: (min) => `最少需要${min}个字符`,
  maxLength: (max) => `最多允许${max}个字符`,
  invalidEmail: '请输入有效的邮箱地址',
  invalidPhone: '请输入有效的手机号码',
  invalidTime: '请输入有效的时间格式 (HH:MM)',
  futureDate: '请选择未来的日期',
  networkError: '网络连接错误，请稍后重试',
  saveError: '保存失败，请重试',
  loadError: '加载失败，请刷新页面重试',
  deleteError: '删除失败，请重试',
  validationError: '数据验证失败，请检查输入'
};

// 成功消息
export const successMessages = {
  habitCreated: '习惯创建成功',
  habitUpdated: '习惯更新成功',
  habitDeleted: '习惯删除成功',
  goalCreated: '目标创建成功',
  goalUpdated: '目标更新成功',
  goalDeleted: '目标删除成功',
  eventCreated: '事件创建成功',
  eventUpdated: '事件更新成功',
  eventDeleted: '事件删除成功',
  contactAdded: '联系人添加成功',
  contactUpdated: '联系人更新成功',
  contactDeleted: '联系人删除成功',
  dataSaved: '数据保存成功',
  dataExported: '数据导出成功',
  dataImported: '数据导入成功',
  settingsSaved: '设置保存成功'
};

// 信息消息
export const infoMessages = {
  noData: '暂无数据',
  noResults: '没有找到匹配的结果',
  loading: '加载中...',
  saving: '保存中...',
  deleting: '删除中...',
  syncing: '同步中...',
  backupCreated: '备份已创建',
  backupRestored: '备份已恢复',
  dataCleared: '数据已清空'
};

// 本地存储配置
export const storageConfig = {
  maxSize: 10 * 1024 * 1024, // 10MB
  backupInterval: 24 * 60 * 60 * 1000, // 24小时
  maxBackups: 7, // 保留7天的备份
  compression: true,
  encryption: false
};

// 网络配置
export const networkConfig = {
  timeout: 10000, // 10秒
  retries: 3,
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json'
  }
};

// 通知配置
export const notificationConfig = {
  position: 'top-right',
  duration: 5000,
  maxVisible: 5,
  sound: true,
  vibration: true
};

// 主题配置
export const themeConfig = {
  light: {
    primary: '#3b82f6',
    secondary: '#6b7280',
    background: '#ffffff',
    surface: '#f9fafb',
    text: '#111827',
    border: '#e5e7eb'
  },
  dark: {
    primary: '#60a5fa',
    secondary: '#9ca3af',
    background: '#111827',
    surface: '#1f2937',
    text: '#f9fafb',
    border: '#374151'
  }
};

// 语言配置
export const languageConfig = {
  'zh-CN': {
    name: '简体中文',
    flag: '🇨🇳',
    direction: 'ltr'
  },
  'en-US': {
    name: 'English',
    flag: '🇺🇸',
    direction: 'ltr'
  }
};

// 时区配置
export const timezoneConfig = {
  'Asia/Shanghai': {
    name: '中国标准时间',
    offset: '+08:00'
  },
  'UTC': {
    name: '协调世界时',
    offset: '+00:00'
  },
  'America/New_York': {
    name: '美国东部时间',
    offset: '-05:00'
  }
};
