"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { demoProjects, demoRequirements, demoAgentRuns } from "@/lib/demo-data";

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  const project = demoProjects.find((p) => p.id === projectId);
  const requirements = demoRequirements.filter((r) => r.projectId === projectId);
  const agentRuns = demoAgentRuns.filter((a) => a.projectName === project?.name);

  if (!project) {
    return (
      <div className="card" style={{ marginTop: 24 }}>
        <h2>项目未找到</h2>
        <Link href="/projects">返回项目列表</Link>
      </div>
    );
  }

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Project Detail</p>
          <h1>{project.name}</h1>
          <p className="description">{project.businessType} · {project.targetPlatform} · {project.techStack}</p>
        </div>
        <Link className="button secondary" href="/projects">返回项目列表</Link>
      </header>

      <section className="grid grid-3">
        <div className="card"><StatCard label="需求数" value={String(requirements.length)} description="关联需求记录" /></div>
        <div className="card"><StatCard label="智能体运行" value={String(agentRuns.length)} description="关联智能体执行记录" /></div>
        <div className="card"><StatCard label="状态" value={project.status} description="当前项目状态" /></div>
      </section>

      <section className="grid grid-2" style={{ marginTop: 18 }}>
        <div className="card">
          <h2>项目信息</h2>
          <table className="table">
            <tbody>
              <tr><td><strong>项目名称</strong></td><td>{project.name}</td></tr>
              <tr><td><strong>目标平台</strong></td><td>{project.targetPlatform}</td></tr>
              <tr><td><strong>技术栈</strong></td><td>{project.techStack}</td></tr>
              <tr><td><strong>业务类型</strong></td><td>{project.businessType}</td></tr>
              <tr><td><strong>状态</strong></td><td><span className="badge">{project.status}</span></td></tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>需求历史</h2>
          {requirements.length === 0 ? (
            <p className="description">暂无关联需求</p>
          ) : (
            <table className="table">
              <thead><tr><th>ID</th><th>标题</th><th>状态</th></tr></thead>
              <tbody>{requirements.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.title}</td><td><span className="badge">{r.status}</span></td></tr>)}</tbody>
            </table>
          )}
          <Link className="button secondary" href="/requirements" style={{ marginTop: 12 }}>查看全部需求</Link>
        </div>
      </section>
    </>
  );
}

function StatCard({ label, value, description }: { label: string; value: string; description: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ fontSize: 28, fontWeight: 700, color: "#2563eb" }}>{value}</p>
      <p style={{ fontWeight: 600, fontSize: 14 }}>{label}</p>
      <p className="description">{description}</p>
    </div>
  );
}
