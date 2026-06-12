import type { AgentRunRecord, ProjectBrief, RequirementRecord, TechOption } from "./types";

export const demoProjects: ProjectBrief[] = [
  {
    id: "proj-001",
    name: "AI 前端研发流水线平台",
    description: "用于管理项目创建、技术选型、需求解析、任务拆解和 AI 代码评审的研发平台。",
    targetPlatform: "web-admin",
    businessType: "研发效能平台",
    techStack: "Next.js + TypeScript + PostgreSQL + Prisma",
    status: "active",
    updatedAt: "2026-06-11",
  },
];

export const demoTechOptions: TechOption[] = [
  {
    name: "Next.js 全栈 MVP 方案",
    scenario: "适合快速验证平台型产品，前后端一体，页面、接口和 AI 调用可在一个工程内完成。",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "OpenAI/Claude API"],
    advantages: ["开发速度快", "部署简单", "类型系统统一", "适合 V1 MVP"],
    risks: ["复杂任务调度能力有限", "后期可能需要拆分独立后端服务"],
    recommendation: "high",
  },
  {
    name: "前后端分离扩展方案",
    scenario: "适合后续引入复杂 RAG、任务队列、Docker 沙箱和多智能体并发调度。",
    stack: ["React/Next.js", "FastAPI", "PostgreSQL", "Redis/Celery", "Qdrant/pgvector"],
    advantages: ["AI 编排扩展性强", "Python 生态适合文档处理", "适合复杂任务执行"],
    risks: ["开发成本更高", "接口和部署复杂度增加"],
    recommendation: "medium",
  },
];

export const demoRequirements: RequirementRecord[] = [
  {
    id: "REQ-20260611-001",
    title: "创建项目档案与技术选型确认流程",
    module: "项目中心 / 技术选型中心",
    type: "new",
    status: "confirmed",
    updatedAt: "2026-06-11",
  },
];

export const demoAgentRuns: AgentRunRecord[] = [
  {
    id: "RUN-001",
    agentType: "tech-planner",
    projectName: "AI 前端研发流水线平台",
    status: "success",
    summary: "已生成 V1 技术选型候选方案与确认单字段。",
    duration: "12s",
  },
  {
    id: "RUN-002",
    agentType: "orchestrator-agent",
    projectName: "AI 前端研发流水线平台",
    status: "running",
    summary: "正在检查第一阶段项目创建与技术选型流程完整性。",
    duration: "进行中",
  },
];
