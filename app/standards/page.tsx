"use client";
import Link from "next/link";

const standards = [
  { id: "tech", title: "技术规范", description: "项目技术栈、目录结构、依赖版本、架构边界", file: "technical-selection-template.md" },
  { id: "ui", title: "UI 规范", description: "颜色体系、字体间距、组件样式、交互状态、空状态与加载态", file: "ui-guidelines.md" },
  { id: "code", title: "代码规范", description: "命名规则、组件拆分、Hooks/Composables 规范、接口封装", file: "coding-standards.md" },
  { id: "test", title: "测试规范", description: "单测/E2E/契约测试要求、覆盖率门槛、测试文件命名", file: "testing-standards.md" },
  { id: "release", title: "发布规范", description: "构建验证、人工验收、CI/CD、灰度与回滚流程", file: "release-process.md" },
  { id: "agent", title: "智能体规则", description: "AGENTS.md 执行约束、角色职责边界、质量门禁", file: "AGENTS.md" },
];

export default function StandardsPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Standards Center</p>
          <h1>规范中心</h1>
          <p className="description">每个项目的规范文件是智能体执行的法律。确认后写入，后续 AI 必须遵守。</p>
        </div>
      </header>
      <section className="grid grid-3">
        {standards.map((s) => (
          <article className="card" key={s.id}>
            <h3>{s.title}</h3>
            <p className="description">{s.description}</p>
            <p style={{ marginTop: 8, fontSize: 13, color: "#888" }}>文件: docs/{s.file}</p>
            <Link className="button secondary" href={`/api/standards/${s.id}`} style={{ marginTop: 8 }}>查看模板</Link>
          </article>
        ))}
      </section>
    </>
  );
}
