
<div align="center">

# 灵犀医保 · LingXi Medical Insurance

[![Next.js](https://img.shields.io/badge/Next.js-13+-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-18+-3C873A?logo=node.js)](https://nodejs.org/)
[![CI](https://img.shields.io/badge/CI-ready-blue)](#)

</div>

--
 简体中文 | [English](#english)

## 介绍
灵犀医保是一个医疗报销管理系统的前端与简易后端示例，基于 Next.js 13 App Router 构建，提供报销申请、凭证上传、进度查询与管理等功能。内置 `backend/` 便于本地联调。

## 技术栈
- 框架: Next.js 13 (App Router)
- 语言: TypeScript
- UI: Radix UI
- 样式: CSS Modules
- 表单: React Hook Form
- 状态: React Context API
- 网络: Axios

## 项目结构
```
├── app/                      # Next.js 13 App Router
│   ├── admin/                # 管理员页面
│   ├── login/                # 登录
│   ├── reimbursement-upload/ # 报销上传
│   └── layout.tsx            # 根布局
├── components/               # 通用组件
│   ├── ui/
│   ├── file-upload-zone.tsx
│   ├── receipt-upload-form.tsx
│   └── navigation.tsx
├── backend/                  # 简易后端
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── app.js
├── hooks/
├── lib/
└── public/
```

## 快速开始
1) 环境要求
- Node.js 18+，包管理器可选 npm/yarn/pnpm

2) 安装与运行
```bash
# 安装依赖
pnpm install # 或 npm install / yarn install

# 启动前端
pnpm dev # 默认 http://localhost:3000
```

3) 本地后端（可选）
```bash
cd backend
npm install
node app.js # 默认 http://localhost:3002
```

## API（示例）
- 认证: POST /api/auth/login, POST /api/auth/logout, POST /api/auth/refresh
- 报销: POST /api/claims/submit, GET /api/claims/list, GET /api/claims/detail/:id, POST /api/ocr/recognize

4) 环境变量
在项目根目录创建 `.env.local`：
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3002
```

## 测试账号（示例）
- 管理员: 12345 / admin123
- 普通用户: test123 / test123

## 构建与部署
- Vercel：导入 GitHub 仓库，配置环境变量，自动部署
- Netlify：构建命令 `npm run build`，发布目录 `out`
- 传统：`npm run build && npm run export` 后部署 `out/`

## 代码规范
- 使用 TypeScript 进行类型检查
- 遵循 React 函数式组件开发模式
- 使用 ESLint 和 Prettier 保持代码风格一致

## 常用脚本
```bash
pnpm dev        # 本地开发
pnpm build      # 生产构建
pnpm start      # 生产运行（需要预构建）
```

## 贡献
欢迎 PR：创建分支 -> 提交更改 -> 发起 Pull Request。

## 许可证
MIT

---

## English

### Overview
LingXi Medical Insurance is a Next.js 13 (App Router) based front-end with a simple optional backend under `backend/` for local integration. It covers reimbursement submission, receipt uploads, tracking, and admin management.

### Tech Stack
- Framework: Next.js 13
- Language: TypeScript
- UI: Radix UI
- Styling: CSS Modules
- Forms: React Hook Form
- State: React Context API
- HTTP: Axios

### Quick Start
```bash
# install deps
pnpm install # or npm install / yarn install

# run frontend
pnpm dev # http://localhost:3000

# optional backend
cd backend && npm install && node app.js # http://localhost:3002
```

Create `.env.local` at repo root:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3002
```

### Project Structure
See the tree above for folders and key files.

### Scripts
```bash
pnpm dev
pnpm build
pnpm start
```

### API (Examples)
- Auth: POST /api/auth/login, POST /api/auth/logout, POST /api/auth/refresh
- Claims: POST /api/claims/submit, GET /api/claims/list, GET /api/claims/detail/:id, POST /api/ocr/recognize

### Deployment
- Vercel/Netlify or export static `out/` after `build` + `export`.

### Contributing
Fork, branch, commit, and open a PR.

### License
MIT