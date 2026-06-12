export type Platform =
  | "web-admin"
  | "h5"
  | "wechat-miniprogram"
  | "alipay-miniprogram"
  | "app-webview"
  | "multi-platform"
  | "desktop"
  | "browser-extension"
  | "data-screen"
  | "website";

export type ProjectStatus = "draft" | "active" | "archived";

export interface ProjectRecord {
  id: string;
  name: string;
  description: string;
  targetPlatform: Platform;
  businessType: string;
  techStack: string;
  teamPreference: string;
  hasRepo: boolean;
  hasDesign: boolean;
  hasApiDoc: boolean;
  needTest: boolean;
  needCICD: boolean;
  needGrayscale: boolean;
  status: ProjectStatus;
  createdAt?: string;
  updatedAt: string;
}

export type RequirementStatus = "draft" | "parsed" | "confirmed" | "in-progress" | "testing" | "completed" | "released" | "archived";

export interface RequirementRecord {
  id: string;
  projectId?: string;
  title: string;
  module: string;
  type: "new" | "change" | "remove" | "fix";
  status: RequirementStatus;
  updatedAt: string;
}

export type AgentType =
  | "coordinator"
  | "tech-planner"
  | "requirement-parser"
  | "requirement-historian"
  | "task-breakdown"
  | "developer"
  | "reviewer"
  | "tester"
  | "documenter" | "orchestrator-agent"
  | "release-checker";

export interface AgentRunRecord {
  id: string;
  agentType: AgentType;
  projectName: string;
  status: "success" | "running" | "failed";
  summary: string;
  duration: string;
  createdAt?: string;
}

export type TaskType = "page" | "component" | "api" | "state" | "style" | "test" | "doc" | "config" | "build" | "fix";
export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "pending" | "in-progress" | "review" | "testing" | "completed";

export interface TaskRecord {
  id: string;
  requirementId: string;
  title: string;
  taskType: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  assignedAgent: AgentType;
  dependencies: string[];
  description: string;
  createdAt?: string;
}

export interface TechOption {
  name: string;
  stack: string[];
  scenario: string;
  advantages: string[];
  risks: string[];
  recommendation: string;
}


export interface ProjectBrief {
  id: string;
  name: string;
  description?: string;
  targetPlatform: string;
  businessType: string;
  projectType?: string;
  techStack: string;
  status: ProjectStatus;
  repoUrl?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}
