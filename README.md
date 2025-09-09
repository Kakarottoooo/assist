# Personal Assistant App

一个功能全面的个人助手应用，集成了聊天、日历、目标管理、3D关系网络可视化、习惯追踪等功能。

## 功能特性

- 🤖 **智能聊天**: AI驱动的对话界面
- 📅 **日历管理**: 事件安排和待办事项
- 🎯 **目标追踪**: 个人目标设定和进度管理
- 🌐 **关系网络**: 3D可视化的人际关系网络
- 📊 **习惯监测**: 习惯养成和数据分析
- 📱 **PWA支持**: 移动端友好的渐进式Web应用

## 技术栈

- **前端框架**: React 18
- **路由**: React Router DOM
- **样式**: Tailwind CSS
- **3D渲染**: Three.js + React Three Fiber
- **动画**: Framer Motion
- **图标**: Lucide React
- **日期处理**: date-fns

## 项目结构

```
personal-assistant-app/
├── public/                 # 静态资源
├── src/
│   ├── components/         # React组件
│   │   ├── common/        # 通用组件
│   │   ├── chat/          # 聊天相关
│   │   ├── calendar/      # 日历相关
│   │   ├── goals/         # 目标管理
│   │   ├── network/       # 3D关系网络
│   │   └── habits/        # 习惯监测
│   ├── hooks/             # 自定义Hook
│   ├── services/          # API和数据服务
│   ├── styles/            # 样式文件
│   ├── utils/             # 工具函数
│   └── data/              # 模拟数据
```

## 安装和运行

1. 安装依赖:
```bash
npm install
```

2. 启动开发服务器:
```bash
npm start
```

3. 构建生产版本:
```bash
npm run build
```

## 开发指南

- 使用 `npm start` 启动开发服务器
- 使用 `npm test` 运行测试
- 使用 `npm run build` 构建生产版本

## 贡献

欢迎提交Issue和Pull Request来改进这个项目。

## 许可证

MIT License
