"use client";
import { demoAgentRuns } from "@/lib/demo-data";

export default function AgentsPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Agent Runs</p>
          <h1>智能体运行记录</h1>
          <p className="description">记录每次智能体的输入、输出、状态、耗时和失败原因，便于审计与重试。</p>
        </div>
      </header>
      <section className="card">
        <table className="table">
          <thead><tr><th>运行 ID</th><th>智能体</th><th>项目</th><th>摘要</th><th>状态</th><th>耗时</th></tr></thead>
          <tbody>{demoAgentRuns.map((run) => <tr key={run.id}><td>{run.id}</td><td>{run.agentType}</td><td>{run.projectName}</td><td>{run.summary}</td><td><span className="badge">{run.status}</span></td><td>{run.duration}</td></tr>)}</tbody>
        </table>
      </section>
    </>
  );
}