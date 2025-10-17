
# 灵犀医保前端项目

## 项目介绍
灵犀医保是一个医疗报销管理系统前端项目，基于Next.js 13构建，提供医疗报销申请、查询、管理等功能。

## 技术栈
- **框架**: Next.js 13 (App Router)
- **语言**: TypeScript
- **UI组件库**: Radix UI
- **样式解决方案**: CSS Modules
- **表单处理**: React Hook Form
- **状态管理**: React Context API
- **HTTP请求**: Axios

## 项目结构
```
├── app/                  # Next.js 13 App Router
│   ├── admin/            # 管理员相关页面
│   ├── login/            # 登录页面
│   ├── reimbursement-upload/  # 报销上传页面
│   └── layout.tsx        # 根布局
├── components/           # 通用组件
│   ├── ui/               # UI组件库
│   ├── file-upload-zone.tsx
│   ├── receipt-upload-form.tsx
│   └── navigation.tsx
├── backend/              # 后端服务（可选部署）
│   ├── controllers/      # 控制器
│   ├── models/           # 数据模型
│   ├── routes/           # 路由配置
│   └── app.js            # 后端入口
├── hooks/                # 自定义Hooks
├── lib/                  # 工具函数
└── public/               # 静态资源
```

## 开发环境配置

### 前置要求
- Node.js 18.x 或更高版本
- npm 或 yarn 或 pnpm

### 安装依赖
```bash
# 使用npm
npm install

# 或使用yarn
yarn install

# 或使用pnpm
pnpm install
```

### 启动开发服务器
```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

开发服务器将在 http://localhost:3000 启动。

## 与后端协作

### 后端服务配置
项目包含一个内置的后端服务，位于 `backend/` 目录下。

#### 启动后端服务
```bash
cd backend
npm install
node app.js
```

后端服务将在 http://localhost:3002 启动。

### API 接口说明

#### 认证相关
- **登录**: POST /api/auth/login
- **登出**: POST /api/auth/logout
- **刷新Token**: POST /api/auth/refresh

#### 报销相关
- **提交报销**: POST /api/claims/submit
- **获取报销列表**: GET /api/claims/list
- **获取报销详情**: GET /api/claims/detail/:id
- **OCR识别**: POST /api/ocr/recognize

### 环境变量配置
在项目根目录创建 `.env.local` 文件，配置以下环境变量：

```
# 后端API基础URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:3002

# 其他环境变量...
```

## 测试账号

### 管理员账号
- **用户名**: 12345
- **密码**: admin123

### 普通用户账号
- **用户名**: test123
- **密码**: test123

## 构建和部署

### 构建生产版本
```bash
npm run build
# 或
yarn build
# 或
pnpm build
```

### 部署选项

#### Vercel部署（推荐）
1. 注册/登录 Vercel 账号
2. 导入 GitHub 仓库
3. 配置环境变量
4. 等待自动部署完成

#### Netlify部署
1. 注册/登录 Netlify 账号
2. 连接 GitHub 仓库
3. 配置构建命令为 `npm run build`，发布目录为 `out`
4. 部署网站

#### 传统服务器部署
1. 构建项目：`npm run build`
2. 导出静态文件：`npm run export`
3. 将 `out` 目录部署到Web服务器

## 代码规范
- 使用 TypeScript 进行类型检查
- 遵循 React 函数式组件开发模式
- 使用 ESLint 和 Prettier 保持代码风格一致

## 贡献指南
1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 许可证
MIT