# MindMesh - 个人知识图谱应用

> Your Ideas. Connected.

AI 驱动的个人知识图谱产品，将您的笔记、文档和想法连接成一个可视化的知识网络。

## 项目概述

MindMesh MVP 版本是一个基于 Next.js 的全栈应用，包含以下核心功能：

### 已实现功能

1. **用户认证**
   - 用户注册/登录
   - JWT Token 管理
   - 状态持久化

2. **知识图谱可视化**
   - 交互式力导向布局
   - 节点拖拽、缩放、筛选
   - 节点详情面板
   - 节点类型颜色区分

3. **文档管理**
   - 文档列表展示
   - 搜索和过滤
   - 文档预览
   - 来源标识（Notion/Dropbox/本地）

4. **AI 洞察面板**
   - 关联发现推荐
   - 文档摘要
   - 建议阅读
   - 互动问答

5. **语义搜索**
   - 自然语言搜索
   - 关键词高亮
   - 搜索建议
   - 键盘导航

## 技术栈

- **前端框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **可视化**: Canvas 2D (自定义力导向图)
- **图标**: Lucide React

## 项目结构

```
mindmesh/
├── src/
│   ├── app/
│   │   ├── globals.css      # 全局样式
│   │   ├── layout.tsx       # 根布局
│   │   └── page.tsx         # 首页
│   ├── components/
│   │   ├── AuthScreen.tsx   # 登录/注册页面
│   │   ├── Dashboard.tsx    # 主仪表盘
│   │   ├── Header.tsx       # 顶部导航
│   │   ├── Sidebar.tsx      # 侧边栏
│   │   ├── KnowledgeGraph.tsx  # 知识图谱可视化
│   │   ├── SearchModal.tsx  # 搜索弹窗
│   │   ├── DocumentList.tsx # 文档列表
│   │   └── InsightsPanel.tsx # AI洞察面板
│   ├── lib/
│   │   ├── store.ts         # Zustand 状态管理
│   │   └── utils.ts         # 工具函数
│   └── types/
│       └── index.ts         # TypeScript 类型定义
├── public/                   # 静态资源
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.js
└── README.md
```

## 运行项目

### 前置要求

- Node.js 20+
- npm 或 pnpm

### 安装依赖

```bash
cd mindmesh
npm install
# 或使用 pnpm
pnpm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

## 使用说明

### 登录/注册

1. 打开应用后会看到登录页面
2. 输入邮箱和密码（任意格式，MVP 版本不做真实验证）
3. 点击登录即可进入主界面

### 知识图谱

- **缩放**: 鼠标滚轮
- **平移**: 拖拽画布
- **选择**: 点击节点查看详情
- **工具栏**: 右上角有缩放、重置视图按钮

### 文档管理

- 点击左侧导航栏 "Documents" 切换到文档视图
- 支持搜索和状态过滤
- 点击文档可预览内容

### AI 洞察

- 点击左侧导航栏 "AI Insights" 查看 AI 推荐
- 支持标记已读、忽略操作

### 搜索

- 点击顶部搜索栏或按 `⌘K` 打开搜索
- 输入自然语言查询
- 使用上下箭头选择，Enter 确认

## 后续迭代

根据 PRD 文档，MVP 之后的版本将添加：

- [ ] Notion/Google Docs/Dropbox OAuth 集成
- [ ] 真实后端 API (Node.js + PostgreSQL + Neo4j)
- [ ] 邮件同步
- [ ] 语音转写
- [ ] 离线模式
- [ ] 协作共享

## 许可证

MIT License
