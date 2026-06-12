# AI 前端研发流水线平台

V1 MVP 目标是跑通“项目创建 → 技术选型 → 需求解析 → 任务拆解 → 代码方案 → 文档归档”的最小闭环。

## 项目用途

本平台是 AI IDE 的研发流程中枢，用于把前端开发从需求到上线标准化、自动化和可追溯化。

它不替代 Cursor、Codex、Trae、Copilot 等 AI IDE，而是为 AI IDE 提供已确认的项目档案、技术选型、需求分析、方案设计、测试报告和上线清单。

## 当前骨架

- `app/`：Next.js App Router 页面。
- `app/projects`：项目中心，负责项目档案创建。
- `app/tech-selection`：技术选型对话与候选方案确认。
- `app/requirements`：需求录入、结构化模板与历史记录。
- `app/tasks`：任务拆解与研发任务管理。
- `app/standards`：规范中心，展示技术、代码、UI、测试和发布规范。
- `app/guides`：使用指南，说明 AI IDE 启动方式和旧项目接入流程。
- `app/agents`：智能体运行记录。
- `lib/types.ts`：核心领域类型。
- `lib/demo-data.ts`：V1 原型演示数据。
- `prisma/schema.prisma`：V1 数据模型草案。
- `docs/`：平台规范、使用指南与阶段设计文档。

## 环境要求

推荐使用 Node.js 20 LTS。

建议版本：

```bash
node >= 20.11.0 <23
npm >= 10
```

推荐版本：Node.js 22.22.3 LTS（Jod）。

说明：Next.js 14 支持 Node.js 18.17+，但本项目面向后续 Prisma、AI 调用和生产部署扩展，项目约束为 Node.js 20.11+ 到 22 LTS，不建议使用 Node.js 23 或更高的非 LTS 运行时。

## 推荐启动

```bash
npm install
npm run dev
```

如使用数据库：

```bash
copy .env.example .env
npx prisma generate
npx prisma migrate dev
```

## 常用命令

```bash
npm run dev        # 启动开发服务
npm run build      # 构建生产版本
npm run start      # 启动生产服务
npm run lint       # 运行 ESLint
npm run typecheck  # 运行 TypeScript 类型检查
```

## V1 暂不包含

- 自动创建 Git 分支。
- 自动提交代码或发起 PR。
- Docker 沙箱执行。
- 自动部署上线。
- 完整 RAG 知识库。

## Build Status

- Build: PASSING
- Pages: 11
- API Routes: 5
- Dependencies: Installed
- Last verified: 2026-06-12


