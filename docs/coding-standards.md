# 代码规范

本文件定义 AI 前端研发流水线平台生成的所有前端项目必须遵守的代码规范。

## 1. 命名规范

- 文件名：kebab-case，如 user-profile.tsx
- 组件名：PascalCase，如 UserProfile
- 函数/变量：camelCase，如 getUserInfo
- 常量：UPPER_SNAKE_CASE，如 MAX_RETRY_COUNT
- CSS 类名：BEM 或 kebab-case，如 user-profile__avatar--active
- 接口/类型：PascalCase + I前缀可选，如 UserProfile 或 IUserProfile

## 2. 目录结构规范

每个生成的前端项目应遵循以下结构：

\\\
src/
  api/          # 接口请求层
  assets/       # 静态资源
  components/   # 通用组件
  composables/  # Vue Composables / React Hooks
  layouts/      # 布局组件
  pages/        # 页面组件（如使用 Next.js 则用 app/ 目录）
  router/       # 路由配置
  stores/       # 状态管理（Pinia / Zustand）
  styles/       # 全局样式
  types/        # 全局类型定义
  utils/        # 工具函数
\\\

## 3. 组件规范

- 每个组件只做一件事。
- Props 必须有 TypeScript 类型定义。
- 组件内部逻辑通过 Hooks/Composables 抽离。
- 样式优先使用 CSS Modules 或 Scoped CSS。
- 公共组件必须编写 JSDoc 注释。

## 4. 接口层规范

- 统一通过 api/ 目录封装请求。
- 使用统一的请求客户端，封装 baseURL、鉴权、错误处理、重试。
- 接口返回值必须用 TypeScript 类型约束。
- 错误处理统一在客户端层处理，页面层只处理业务逻辑。

## 5. 状态管理规范

- 客户端状态：Pinia / Zustand。
- 服务端状态：TanStack Query / SWR。
- 全局状态最小化，优先局部状态。
- 状态变更必须可追踪。

## 6. 测试规范

- 单元测试覆盖率不低于 80%。
- 核心链路必须有 E2E 测试。
- 测试文件与源文件同目录，命名为 *.test.ts 或 *.spec.ts。

## 7. 提交规范

- feat: 新增功能
- fix: 修复缺陷
- refactor: 重构
- docs: 文档变更
- style: 样式调整
- test: 测试变更
- chore: 构建/工具变更

## 8. 安全规范

- 禁止在代码中硬编码密钥、Token。
- 用户输入必须校验和转义。
- 接口请求必须鉴权。
- 敏感数据禁止存储在 localStorage。
