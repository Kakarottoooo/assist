# 个人助手应用 - 项目结构说明

## 项目概述

这是一个基于React 18的综合性个人助手应用，集成了聊天、日历、目标管理、关系网络可视化和习惯追踪等功能。

## 技术栈

- **前端框架**: React 18
- **路由**: React Router DOM v6
- **样式**: Tailwind CSS
- **3D渲染**: Three.js + React Three Fiber
- **动画**: Framer Motion
- **图标**: Lucide React
- **日期处理**: date-fns
- **工具库**: uuid

## 项目结构

```
personal-assistant-app/
├── public/                    # 静态资源
│   ├── index.html            # 主HTML文件
│   ├── manifest.json         # PWA配置
│   └── icons/                # 应用图标
├── src/                      # 源代码
│   ├── components/           # React组件
│   │   ├── common/           # 通用组件
│   │   │   ├── Button.jsx    # 按钮组件
│   │   │   ├── Card.jsx      # 卡片组件
│   │   │   ├── Modal.jsx     # 模态框组件
│   │   │   └── Navigation.jsx # 导航组件
│   │   ├── chat/             # 聊天相关组件
│   │   │   ├── ChatInterface.jsx # 聊天界面
│   │   │   ├── MessageBubble.jsx # 消息气泡
│   │   │   └── InputArea.jsx # 输入区域
│   │   ├── calendar/         # 日历相关组件
│   │   │   ├── CalendarView.jsx # 日历视图
│   │   │   ├── CalendarGrid.jsx # 日历网格
│   │   │   └── TodoList.jsx  # 待办事项列表
│   │   ├── goals/            # 目标管理组件
│   │   │   ├── GoalsList.jsx # 目标列表
│   │   │   ├── GoalCard.jsx  # 目标卡片
│   │   │   └── AddGoalForm.jsx # 添加目标表单
│   │   ├── network/          # 关系网络组件
│   │   │   ├── NetworkVisualization.jsx # 网络可视化
│   │   │   ├── NetworkNode.jsx # 网络节点
│   │   │   ├── NetworkCanvas.jsx # 网络画布
│   │   │   └── RelationshipStats.jsx # 关系统计
│   │   └── habits/           # 习惯追踪组件
│   │       ├── HabitsOverview.jsx # 习惯概览
│   │       ├── HabitCard.jsx # 习惯卡片
│   │       └── HabitAnalytics.jsx # 习惯分析
│   ├── hooks/                # 自定义React Hooks
│   │   ├── useChat.js        # 聊天Hook
│   │   ├── useNetwork.js     # 网络Hook
│   │   ├── useCalendar.js    # 日历Hook
│   │   └── useHabits.js      # 习惯Hook
│   ├── services/             # 服务层
│   │   ├── aiService.js      # AI服务
│   │   ├── dataService.js    # 数据服务
│   │   └── networkService.js # 网络分析服务
│   ├── styles/               # 样式文件
│   │   ├── globals.css       # 全局样式
│   │   ├── components.css    # 组件样式
│   │   └── animations.css    # 动画样式
│   ├── utils/                # 工具函数
│   │   ├── dateUtils.js      # 日期工具
│   │   ├── networkUtils.js   # 网络工具
│   │   └── constants.js      # 常量定义
│   ├── data/                 # 数据文件
│   │   ├── mockData.js       # 模拟数据
│   │   └── initialState.js   # 初始状态
│   ├── App.jsx               # 主应用组件
│   ├── index.js              # 应用入口
│   └── index.css             # 全局样式入口
├── package.json              # 项目配置
├── tailwind.config.js        # Tailwind配置
├── postcss.config.js         # PostCSS配置
└── README.md                 # 项目说明
```

## 核心功能模块

### 1. 聊天模块 (Chat)
- AI助手对话界面
- 消息历史记录
- 实时消息发送
- 智能回复生成

### 2. 日历模块 (Calendar)
- 月/周/日视图切换
- 事件管理
- 待办事项
- 日期导航

### 3. 目标管理 (Goals)
- 目标创建和编辑
- 进度追踪
- 里程碑管理
- 分类和优先级

### 4. 关系网络 (Network)
- 3D网络可视化
- 联系人管理
- 关系强度分析
- 网络统计

### 5. 习惯追踪 (Habits)
- 习惯创建和管理
- 连续天数统计
- 完成率分析
- 习惯模板

## 数据管理

### 本地存储
- 使用localStorage进行数据持久化
- 自动备份和恢复
- 数据导入/导出功能

### 状态管理
- 使用React Hooks进行状态管理
- 自定义Hooks封装业务逻辑
- 组件间状态共享

## 样式系统

### Tailwind CSS
- 响应式设计
- 自定义颜色主题
- 组件样式复用
- 动画和过渡效果

### 组件样式
- 统一的组件样式规范
- 可复用的样式类
- 主题切换支持

## 开发指南

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm start
```

### 构建生产版本
```bash
npm run build
```

### 运行测试
```bash
npm test
```

## 部署说明

### PWA支持
- 支持离线使用
- 可安装到桌面
- 推送通知

### 响应式设计
- 移动端适配
- 平板端优化
- 桌面端体验

## 项目特色

1. **模块化设计**: 清晰的组件结构和职责分离
2. **3D可视化**: 使用Three.js实现关系网络3D展示
3. **动画效果**: 丰富的交互动画和过渡效果
4. **数据持久化**: 完整的本地数据管理方案
5. **PWA支持**: 现代化的Web应用体验
6. **响应式布局**: 适配各种设备屏幕

## 扩展计划

- [ ] 用户认证系统
- [ ] 云端数据同步
- [ ] 更多AI功能
- [ ] 数据分析和报告
- [ ] 团队协作功能
- [ ] 移动端应用

## 贡献指南

1. Fork项目
2. 创建功能分支
3. 提交更改
4. 发起Pull Request

## 许可证

MIT License
