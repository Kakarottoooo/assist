// 应用常量定义

// 应用信息
export const APP_INFO = {
  name: '个人助手',
  version: '1.0.0',
  description: '智能个人助手应用，集成聊天、日历、目标管理、关系网络和习惯追踪功能',
  author: 'Personal Assistant Team',
  website: 'https://personal-assistant.app'
};

// 路由常量
export const ROUTES = {
  HOME: '/',
  CHAT: '/chat',
  CALENDAR: '/calendar',
  GOALS: '/goals',
  NETWORK: '/network',
  HABITS: '/habits'
};

// 导航菜单项
export const NAV_ITEMS = [
  {
    id: 'chat',
    label: '聊天',
    path: ROUTES.CHAT,
    icon: 'MessageCircle',
    description: '与AI助手对话'
  },
  {
    id: 'calendar',
    label: '日历',
    path: ROUTES.CALENDAR,
    icon: 'Calendar',
    description: '管理日程和事件'
  },
  {
    id: 'goals',
    label: '目标',
    path: ROUTES.GOALS,
    icon: 'Target',
    description: '设定和追踪目标'
  },
  {
    id: 'network',
    label: '关系网',
    path: ROUTES.NETWORK,
    icon: 'Network',
    description: '可视化人际关系'
  },
  {
    id: 'habits',
    label: '习惯',
    path: ROUTES.HABITS,
    icon: 'BarChart3',
    description: '追踪日常习惯'
  }
];

// 目标分类
export const GOAL_CATEGORIES = [
  { value: '学习', label: '学习', icon: '📚', color: 'blue' },
  { value: '健康', label: '健康', icon: '💪', color: 'green' },
  { value: '工作', label: '工作', icon: '💼', color: 'purple' },
  { value: '生活', label: '生活', icon: '🏠', color: 'orange' },
  { value: '财务', label: '财务', icon: '💰', color: 'yellow' },
  { value: '社交', label: '社交', icon: '👥', color: 'pink' },
  { value: '其他', label: '其他', icon: '🎯', color: 'gray' }
];

// 目标优先级
export const GOAL_PRIORITIES = [
  { value: 'high', label: '高', color: 'red', description: '重要且紧急' },
  { value: 'medium', label: '中', color: 'yellow', description: '重要但不紧急' },
  { value: 'low', label: '低', color: 'green', description: '不重要但紧急' }
];

// 习惯分类
export const HABIT_CATEGORIES = [
  { value: '健康', label: '健康', icon: '💪', color: 'green' },
  { value: '学习', label: '学习', icon: '📚', color: 'blue' },
  { value: '工作', label: '工作', icon: '💼', color: 'purple' },
  { value: '生活', label: '生活', icon: '🏠', color: 'orange' },
  { value: '其他', label: '其他', icon: '🎯', color: 'gray' }
];

// 习惯频率
export const HABIT_FREQUENCIES = [
  { value: 'daily', label: '每天', description: '每日执行' },
  { value: 'weekly', label: '每周', description: '每周执行' },
  { value: 'monthly', label: '每月', description: '每月执行' },
  { value: 'custom', label: '自定义', description: '自定义频率' }
];

// 关系网络分类
export const NETWORK_CATEGORIES = [
  { value: '朋友', label: '朋友', icon: '👥', color: 'blue' },
  { value: '家人', label: '家人', icon: '❤️', color: 'red' },
  { value: '同事', label: '同事', icon: '💼', color: 'green' },
  { value: '同学', label: '同学', icon: '🎓', color: 'yellow' },
  { value: '其他', label: '其他', icon: '👤', color: 'gray' }
];

// 事件分类
export const EVENT_CATEGORIES = [
  { value: '工作', label: '工作', icon: '💼', color: 'blue' },
  { value: '会议', label: '会议', icon: '🤝', color: 'purple' },
  { value: '学习', label: '学习', icon: '📚', color: 'green' },
  { value: '健身', label: '健身', icon: '💪', color: 'orange' },
  { value: '社交', label: '社交', icon: '🎉', color: 'pink' },
  { value: '其他', label: '其他', icon: '📅', color: 'gray' }
];

// 颜色主题
export const COLORS = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a'
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a'
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d'
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f'
  },
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d'
  }
};

// 状态常量
export const STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error'
};

// 消息类型
export const MESSAGE_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

// 本地存储键
export const STORAGE_KEYS = {
  APP_DATA: 'personal-assistant-data',
  USER_SETTINGS: 'user-settings',
  THEME: 'theme',
  LANGUAGE: 'language'
};

// 主题
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
};

// 语言
export const LANGUAGES = [
  { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
  { code: 'en-US', name: 'English', flag: '🇺🇸' }
];

// 默认设置
export const DEFAULT_SETTINGS = {
  theme: THEMES.LIGHT,
  language: 'zh-CN',
  notifications: true,
  autoSave: true,
  soundEnabled: false
};

// API端点
export const API_ENDPOINTS = {
  CHAT: '/api/chat',
  HABITS: '/api/habits',
  GOALS: '/api/goals',
  EVENTS: '/api/events',
  NETWORK: '/api/network',
  USER: '/api/user'
};

// 动画持续时间
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
};

// 分页设置
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50]
};

// 时间格式
export const TIME_FORMATS = {
  DATE: 'yyyy-MM-dd',
  TIME: 'HH:mm',
  DATETIME: 'yyyy-MM-dd HH:mm',
  FULL: 'yyyy-MM-dd HH:mm:ss'
};

// 文件类型
export const FILE_TYPES = {
  IMAGE: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  DOCUMENT: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  SPREADSHEET: ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
};

// 文件大小限制（字节）
export const FILE_SIZE_LIMITS = {
  IMAGE: 5 * 1024 * 1024, // 5MB
  DOCUMENT: 10 * 1024 * 1024, // 10MB
  GENERAL: 20 * 1024 * 1024 // 20MB
};

// 正则表达式
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^1[3-9]\d{9}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
};

// 错误消息
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '网络连接错误，请检查网络设置',
  SERVER_ERROR: '服务器错误，请稍后重试',
  VALIDATION_ERROR: '输入数据验证失败',
  UNAUTHORIZED: '未授权访问',
  NOT_FOUND: '资源未找到',
  TIMEOUT: '请求超时，请稍后重试'
};

// 成功消息
export const SUCCESS_MESSAGES = {
  SAVE_SUCCESS: '保存成功',
  DELETE_SUCCESS: '删除成功',
  UPDATE_SUCCESS: '更新成功',
  CREATE_SUCCESS: '创建成功'
};

// 提示消息
export const INFO_MESSAGES = {
  LOADING: '加载中...',
  SAVING: '保存中...',
  DELETING: '删除中...',
  UPDATING: '更新中...',
  CREATING: '创建中...'
};
