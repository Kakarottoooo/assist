// 模拟数据 - 用于开发和测试

// 模拟用户数据
export const mockUser = {
  id: 'user-1',
  name: '张三',
  email: 'zhangsan@example.com',
  avatar: 'https://via.placeholder.com/150',
  preferences: {
    theme: 'light',
    language: 'zh-CN',
    notifications: true,
    timezone: 'Asia/Shanghai'
  },
  stats: {
    totalHabits: 5,
    totalGoals: 3,
    totalEvents: 12,
    streakDays: 7
  }
};

// 模拟习惯数据
export const mockHabits = [
  {
    id: 'habit-1',
    name: '每天阅读30分钟',
    description: '阅读技术书籍或文章',
    category: '学习',
    frequency: '每天',
    reminderTime: '20:00',
    currentStreak: 5,
    bestStreak: 12,
    completedDays: 15,
    totalDays: 20,
    completedToday: false,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'habit-2',
    name: '健身30分钟',
    description: '有氧运动或力量训练',
    category: '健康',
    frequency: '每天',
    reminderTime: '18:00',
    currentStreak: 3,
    bestStreak: 8,
    completedDays: 12,
    totalDays: 20,
    completedToday: true,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'habit-3',
    name: '整理工作台',
    description: '清理桌面和整理文件',
    category: '工作',
    frequency: '每周',
    reminderTime: '17:00',
    currentStreak: 2,
    bestStreak: 4,
    completedDays: 8,
    totalDays: 12,
    completedToday: false,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'habit-4',
    name: '冥想10分钟',
    description: '静心冥想，放松身心',
    category: '健康',
    frequency: '每天',
    reminderTime: '07:00',
    currentStreak: 7,
    bestStreak: 15,
    completedDays: 18,
    totalDays: 20,
    completedToday: true,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'habit-5',
    name: '写日记',
    description: '记录每日思考和感悟',
    category: '生活',
    frequency: '每天',
    reminderTime: '21:00',
    currentStreak: 1,
    bestStreak: 6,
    completedDays: 10,
    totalDays: 20,
    completedToday: false,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
];

// 模拟目标数据
export const mockGoals = [
  {
    id: 'goal-1',
    title: '学习React高级特性',
    description: '掌握React Hooks、Context API和性能优化',
    category: '学习',
    priority: 'high',
    progress: 75,
    deadline: '2024-03-15',
    completed: false,
    milestones: [
      { id: 'm1', title: '完成Hooks学习', completed: true },
      { id: 'm2', title: '掌握Context API', completed: true },
      { id: 'm3', title: '学习性能优化', completed: false }
    ]
  },
  {
    id: 'goal-2',
    title: '完成健身目标',
    description: '每周健身3次，每次30分钟',
    category: '健康',
    priority: 'medium',
    progress: 60,
    deadline: '2024-04-01',
    completed: false,
    milestones: [
      { id: 'm1', title: '建立健身习惯', completed: true },
      { id: 'm2', title: '提高运动强度', completed: false },
      { id: 'm3', title: '达到目标体重', completed: false }
    ]
  },
  {
    id: 'goal-3',
    title: '阅读12本书',
    description: '每月阅读1本技术书籍',
    category: '学习',
    priority: 'low',
    progress: 25,
    deadline: '2024-12-31',
    completed: false,
    milestones: [
      { id: 'm1', title: '完成第一季度目标', completed: true },
      { id: 'm2', title: '完成第二季度目标', completed: false },
      { id: 'm3', title: '完成年度目标', completed: false }
    ]
  }
];

// 模拟事件数据
export const mockEvents = [
  {
    id: 'event-1',
    title: '团队会议',
    description: '讨论项目进度和下一步计划',
    date: '2024-01-15',
    time: '14:00',
    duration: 60,
    category: '工作',
    priority: 'high',
    completed: false,
    location: '会议室A'
  },
  {
    id: 'event-2',
    title: '健身时间',
    description: '30分钟有氧运动',
    date: '2024-01-15',
    time: '18:00',
    duration: 30,
    category: '健康',
    priority: 'medium',
    completed: false,
    location: '健身房'
  },
  {
    id: 'event-3',
    title: '阅读时间',
    description: '阅读技术书籍30分钟',
    date: '2024-01-15',
    time: '20:00',
    duration: 30,
    category: '学习',
    priority: 'low',
    completed: false,
    location: '家里'
  },
  {
    id: 'event-4',
    title: '朋友聚会',
    description: '与老朋友聚餐聊天',
    date: '2024-01-16',
    time: '19:00',
    duration: 120,
    category: '社交',
    priority: 'medium',
    completed: false,
    location: '餐厅'
  }
];

// 模拟待办事项数据
export const mockTodos = [
  {
    id: 'todo-1',
    title: '完成项目报告',
    description: '整理本周工作内容',
    date: '2024-01-15',
    priority: 'high',
    completed: false,
    category: '工作'
  },
  {
    id: 'todo-2',
    title: '整理工作台',
    description: '清理桌面和文件',
    date: '2024-01-15',
    priority: 'medium',
    completed: false,
    category: '工作'
  },
  {
    id: 'todo-3',
    title: '购买生日礼物',
    description: '为朋友准备生日礼物',
    date: '2024-01-16',
    priority: 'medium',
    completed: false,
    category: '生活'
  },
  {
    id: 'todo-4',
    title: '预约医生',
    description: '预约年度体检',
    date: '2024-01-17',
    priority: 'low',
    completed: false,
    category: '健康'
  }
];

// 模拟关系网络数据
export const mockNetworkNodes = [
  {
    id: '1',
    name: '张三',
    category: '朋友',
    connections: 5,
    email: 'zhangsan@example.com',
    phone: '13800138001',
    frequency: 5,
    avatar: '😊'
  },
  {
    id: '2',
    name: '李四',
    category: '同事',
    connections: 3,
    email: 'lisi@example.com',
    phone: '13800138002',
    frequency: 4,
    avatar: '👨‍💼'
  },
  {
    id: '3',
    name: '王五',
    category: '家人',
    connections: 8,
    email: 'wangwu@example.com',
    phone: '13800138003',
    frequency: 5,
    avatar: '👨‍👩‍👧‍👦'
  },
  {
    id: '4',
    name: '赵六',
    category: '同学',
    connections: 2,
    email: 'zhaoliu@example.com',
    phone: '13800138004',
    frequency: 3,
    avatar: '🎓'
  },
  {
    id: '5',
    name: '钱七',
    category: '朋友',
    connections: 4,
    email: 'qianqi@example.com',
    phone: '13800138005',
    frequency: 4,
    avatar: '🤝'
  },
  {
    id: '6',
    name: '孙八',
    category: '同事',
    connections: 6,
    email: 'sunba@example.com',
    phone: '13800138006',
    frequency: 4,
    avatar: '💼'
  },
  {
    id: '7',
    name: '周九',
    category: '家人',
    connections: 7,
    email: 'zhoujiu@example.com',
    phone: '13800138007',
    frequency: 5,
    avatar: '❤️'
  },
  {
    id: '8',
    name: '吴十',
    category: '同学',
    connections: 3,
    email: 'wushi@example.com',
    phone: '13800138008',
    frequency: 2,
    avatar: '📚'
  },
  {
    id: '9',
    name: '郑十一',
    category: '邻居',
    connections: 1,
    email: 'zhengshiyi@example.com',
    phone: '13800138009',
    frequency: 2,
    avatar: '🏠'
  },
  {
    id: '10',
    name: '王十二',
    category: '合作伙伴',
    connections: 4,
    email: 'wangshier@example.com',
    phone: '13800138010',
    frequency: 3,
    avatar: '🤝'
  },
  {
    id: '11',
    name: '刘十三',
    category: '朋友',
    connections: 3,
    email: 'liushisan@example.com',
    phone: '13800138011',
    frequency: 4,
    avatar: '😄'
  },
  {
    id: '12',
    name: '陈十四',
    category: '同事',
    connections: 5,
    email: 'chenshisi@example.com',
    phone: '13800138012',
    frequency: 4,
    avatar: '👔'
  }
];

export const mockNetworkEdges = [
  { source: '1', target: '2', strength: 2, category: '朋友', type: 'mutual' },
  { source: '1', target: '3', strength: 3, category: '家人', type: 'direct' },
  { source: '1', target: '4', strength: 1, category: '同学', type: 'direct' },
  { source: '1', target: '5', strength: 2, category: '朋友', type: 'mutual' },
  { source: '2', target: '3', strength: 1, category: '同事', type: 'direct' },
  { source: '2', target: '6', strength: 2, category: '同事', type: 'mutual' },
  { source: '3', target: '7', strength: 3, category: '家人', type: 'direct' },
  { source: '4', target: '8', strength: 1, category: '同学', type: 'direct' },
  { source: '5', target: '11', strength: 2, category: '朋友', type: 'mutual' },
  { source: '6', target: '12', strength: 2, category: '同事', type: 'mutual' },
  { source: '7', target: '3', strength: 3, category: '家人', type: 'direct' },
  { source: '9', target: '1', strength: 1, category: '邻居', type: 'direct' },
  { source: '10', target: '2', strength: 2, category: '合作伙伴', type: 'mutual' },
  { source: '11', target: '5', strength: 2, category: '朋友', type: 'mutual' },
  { source: '12', target: '6', strength: 2, category: '同事', type: 'mutual' }
];

// 模拟聊天消息数据
export const mockChatMessages = [
  {
    id: 'msg-1',
    content: '您好！我是您的AI助手，有什么可以帮助您的吗？',
    sender: 'assistant',
    timestamp: '2024-01-15T10:00:00Z',
    type: 'text'
  },
  {
    id: 'msg-2',
    content: '我想设定一个学习目标',
    sender: 'user',
    timestamp: '2024-01-15T10:01:00Z',
    type: 'text'
  },
  {
    id: 'msg-3',
    content: '很好的想法！设定学习目标可以帮助您更好地规划时间。我建议您：\n1. 设定具体的学习内容\n2. 制定时间计划\n3. 设定可衡量的目标\n4. 定期回顾进度\n\n您想学习什么内容呢？',
    sender: 'assistant',
    timestamp: '2024-01-15T10:01:30Z',
    type: 'text'
  }
];

// 模拟统计数据
export const mockStats = {
  habits: {
    total: 5,
    active: 5,
    completedToday: 2,
    averageStreak: 3.6,
    bestStreak: 12
  },
  goals: {
    total: 3,
    active: 3,
    completed: 0,
    averageProgress: 53.3
  },
  events: {
    total: 4,
    today: 3,
    upcoming: 1,
    completed: 0
  },
  network: {
    totalContacts: 5,
    totalConnections: 6,
    averageDegree: 2.4,
    density: 0.6
  }
};

// 模拟周数据
export const mockWeeklyData = [
  { day: '周一', habits: 4, goals: 2, events: 2 },
  { day: '周二', habits: 3, goals: 1, events: 1 },
  { day: '周三', habits: 5, goals: 3, events: 3 },
  { day: '周四', habits: 4, goals: 2, events: 2 },
  { day: '周五', habits: 3, goals: 1, events: 1 },
  { day: '周六', habits: 2, goals: 0, events: 0 },
  { day: '周日', habits: 3, goals: 1, events: 1 }
];

// 模拟月数据
export const mockMonthlyData = [
  { month: '1月', habits: 85, goals: 45, events: 120 },
  { month: '2月', habits: 78, goals: 52, events: 98 },
  { month: '3月', habits: 92, goals: 38, events: 145 },
  { month: '4月', habits: 88, goals: 41, events: 112 },
  { month: '5月', habits: 95, goals: 47, events: 128 },
  { month: '6月', habits: 82, goals: 43, events: 105 }
];

// 模拟成就数据
export const mockAchievements = [
  {
    id: 'ach-1',
    title: '习惯养成者',
    description: '连续完成习惯7天',
    icon: '🔥',
    unlocked: true,
    unlockedAt: '2024-01-10T00:00:00Z'
  },
  {
    id: 'ach-2',
    title: '目标达成者',
    description: '完成第一个目标',
    icon: '🎯',
    unlocked: false,
    progress: 75
  },
  {
    id: 'ach-3',
    title: '社交达人',
    description: '添加10个联系人',
    icon: '👥',
    unlocked: false,
    progress: 50
  }
];

// 模拟通知数据
export const mockNotifications = [
  {
    id: 'notif-1',
    title: '习惯提醒',
    message: '该进行健身了！',
    type: 'habit',
    read: false,
    timestamp: '2024-01-15T18:00:00Z'
  },
  {
    id: 'notif-2',
    title: '目标更新',
    message: '您的学习目标进度已达到75%',
    type: 'goal',
    read: true,
    timestamp: '2024-01-15T16:30:00Z'
  },
  {
    id: 'notif-3',
    title: '事件提醒',
    message: '30分钟后有团队会议',
    type: 'event',
    read: false,
    timestamp: '2024-01-15T13:30:00Z'
  }
];
