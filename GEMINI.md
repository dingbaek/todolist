# GEMINI.md - 个人效能管理 Web App 开发指南

## 1. 项目概述
本项目是一个响应式的个人效能管理 Web 应用。
*   **核心功能**: 每日待办管理、工作日志记录、定时提醒、基于 Gemini API 的周报自动生成。
*   **目标**: 提供一个跨平台的、现代化的个人生产力工具。

## 2. 核心技术栈
在生成代码或进行重构时，请严格遵守以下技术要求：
*   **框架**: Next.js (App Router, React)
*   **样式**: Tailwind CSS (移动端优先设计)
*   **图标**: Lucide-React
*   **数据库/ORM**: Prisma + SQLite (本地持久化)
*   **容器化**: Docker & Docker Compose
*   **AI SDK**: `@google/generative-ai`

## 3. 推荐模型配置
*   **复杂任务/重构**: `gemini-2.0-flash` (对应用户要求的 `gemini-3.1-pro` 逻辑级别)
*   **UI 生成/周报汇总**: `gemini-2.0-flash` (对应用户要求的 `gemini-3.1-flash` 逻辑级别)
*   **环境变量**: 确保 `.env.local` 包含 `GEMINI_API_KEY`。

## 4. 数据库模型 (Prisma Schema)
### Task (待办)
- `id`: String (UUID)
- `content`: String
- `remindTime`: DateTime (可选)
- `isCompleted`: Boolean (默认 false)
- `createdAt`: DateTime

### WorkLog (日志)
- `id`: String (UUID)
- `content`: String
- `createdAt`: DateTime

## 5. 开发规范
*   **Docker 优先**: 所有的运行和开发必须在 Docker 容器内进行。
*   **Server Actions**: 优先使用 Next.js Server Actions 处理 CRUD 逻辑。
*   **组件化**: 拆分 UI 为小型的、功能单一的组件。
*   **响应式布局**: PC 端分栏，移动端堆叠。
*   **健壮性**: AI 调用必须包含完善的错误处理逻辑。

## 6. 开发阶段计划
- **Phase 1**: 环境搭建 (Dockerfile, docker-compose.yml)
- **Phase 2**: 项目初始化与 Prisma Schema 部署
- **Phase 3**: 核心 CRUD 开发与响应式主页实现
- **Phase 4**: 浏览器定时提醒机制实现
- **Phase 5**: Gemini AI 周报生成页面集成

---
*本文件作为项目的最高指令准则，在后续的所有生成任务中需以此为上下文。*
