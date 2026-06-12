"use client";
import { demoTechOptions } from "@/lib/demo-data";

export default function TechSelectionPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Technical Decision</p>
          <h1>技术选型对话</h1>
          <p className="description">技术规划智能体先识别平台和约束，再输出候选方案，最终由开发者确认技术栈。</p>
        </div>
      </header>
      <section className="grid grid-2">
        <div className="card"><h2>对话确认问题</h2><div className="timeline"><div className="timeline-item"><strong>目标平台</strong><p className="description">Web、H5、小程序、App WebView、多端、桌面端还是插件？</p></div><div className="timeline-item"><strong>业务形态</strong><p className="description">后台、官网、商城、营销页、工具应用、数据大屏？</p></div><div className="timeline-item"><strong>团队约束</strong><p className="description">更熟悉 Vue、React、原生小程序，还是已有公司组件库？</p></div><div className="timeline-item"><strong>工程约束</strong><p className="description">是否需要 SEO、跨端、CI/CD、测试、监控、灰度发布？</p></div></div></div>
        <div className="card"><h2>确认单草稿</h2><div className="field"><label>最终技术栈</label><input defaultValue="Next.js + TypeScript + PostgreSQL + Prisma" /></div><div className="field" style={{ marginTop: 12 }}><label>选择原因</label><textarea defaultValue="适合快速完成 V1 MVP，降低前后端集成成本，后续可拆分独立智能体服务。" /></div><button className="button" type="button">确认并生成 technical-selection.md</button></div>
      </section>
      <section className="card" style={{ marginTop: 18 }}><h2>候选方案</h2><div className="grid grid-2">{demoTechOptions.map((option) => <article className="option-card" key={option.name}><h3>{option.name}</h3><p className="description">{option.scenario}</p><p><strong>技术组成：</strong>{option.stack.join(" / ")}</p><p><strong>优点</strong></p><ul>{option.advantages.map((item) => <li key={item}>{item}</li>)}</ul><p><strong>风险</strong></p><ul>{option.risks.map((item) => <li key={item}>{item}</li>)}</ul><span className="badge">推荐度：{option.recommendation}</span></article>)}</div></section>
    </>
  );
}
