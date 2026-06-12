import Link from "next/link";
import { StatCard } from "@/components/StatCard";
import { demoAgentRuns, demoProjects, demoRequirements } from "@/lib/demo-data";

const phases = ["项目创建", "技术选型确认", "需求结构化", "任务拆解", "代码方案与评审", "历史归档"];

export default function HomePage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">V1 MVP</p>
          <h1>AI 前端研发流水线平台</h1>
          <p className="description">先跑通“项目创建 → 技术选型 → 需求解析 → 任务拆解 → 代码方案 → 文档归档”的最小闭环。</p>
        </div>
        <Link className="button" href="/projects">创建项目档案</Link>
      </header>
      <section className="grid grid-3">
        <StatCard label="项目档案" value={String(demoProjects.length)} description="记录平台、业务类型、技术栈和规范入口。" />
        <StatCard label="需求记录" value={String(demoRequirements.length)} description="强制沉淀需求历史和变更脉络。" />
        <StatCard label="智能体运行" value={String(demoAgentRuns.length)} description="追踪每次 AI 调用的输入、输出和结果。" />
      </section>
      <section className="grid grid-2" style={{ marginTop: 18 }}>
        <div className="card">
          <h2>V1 流程</h2>
          <div className="timeline">
            {phases.map((phase, index) => (
              <div className="timeline-item" key={phase}>
                <strong>{index + 1}. {phase}</strong>
                <p className="description">该阶段要求结构化输出，并进入人工确认或归档。</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h2>当前执行建议</h2>
          <p className="description">第一阶段优先完善项目创建页和技术选型对话页，让技术栈由开发者通过对话确认，而不是平台固定预设。</p>
          <Link className="button secondary" href="/tech-selection">查看技术选型流程</Link>
        </div>
      </section>
    </>
  );
}
