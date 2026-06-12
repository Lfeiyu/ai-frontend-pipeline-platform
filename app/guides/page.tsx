const aiIdeSteps = [
  {
    title: "1. 创建项目档案",
    description: "在平台记录业务类型、目标用户、仓库位置、当前技术栈和关键约束，作为 AI IDE 的基础上下文。",
  },
  {
    title: "2. 确认技术选型",
    description: "通过技术选型模块确认框架、状态管理、接口封装、UI 规范和数据库方案，避免 AI 自由发挥。",
  },
  {
    title: "3. 录入并确认需求",
    description: "每个新增、修改、修复或删除需求先进入开发 Loop，完成需求分析和人工确认后再进入方案设计。",
  },
  {
    title: "4. 输出 AI IDE 上下文",
    description: "把已确认需求、技术方案、文件变更清单和规范文档交给 Cursor、Codex、Trae 或 Copilot 执行代码开发。",
  },
  {
    title: "5. 回填测试与上线记录",
    description: "开发完成后回填变更清单、测试报告、构建结果、回滚方案和需求历史，形成可审计闭环。",
  },
];

const legacySteps = [
  "扫描目录结构、依赖、路由、组件库、接口封装和状态管理方式，形成项目体检结论。",
  "把旧项目现有约定补录为技术选型、代码规范、UI 规范和发布规范。",
  "整理历史需求、核心模块、关键业务流程和高风险技术债，建立最小可用项目档案。",
  "后续新需求必须通过平台开发 Loop，再把确认后的上下文交给 AI IDE 改代码。",
  "对重构和技术债治理采用小步增量方式，避免一次性大改破坏旧功能。",
];

const scenarios = [
  { title: "新项目启动", text: "先确认项目档案和技术选型，再让 AI IDE 根据已确认方案初始化工程。" },
  { title: "旧项目维护", text: "先补齐规范和模块边界，再让 AI IDE 按增量需求修改指定范围。" },
  { title: "Bug 修复", text: "先记录复现路径、影响范围和验收标准，再进入修复方案和测试报告。" },
  { title: "重构治理", text: "先拆分重构目标、风险和回滚方案，再按模块逐步执行。" },
  { title: "多人协作审计", text: "用需求历史、智能体运行记录和上线清单追踪每次变更责任链。" },
];

const promptTemplate = `你是本项目的 AI IDE 开发智能体。请严格遵守以下上下文：
1. 已确认需求：{粘贴平台输出的需求分析结果}
2. 已确认方案：{粘贴平台输出的技术方案}
3. 允许变更文件：{粘贴文件变更清单}
4. 必须遵守规范：docs/coding-standards.md、docs/ui-guidelines.md、docs/technical-selection.md
5. 禁止跳过测试说明，禁止修改未授权范围，完成后输出变更清单和验证结果。`;

export default function GuidesPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Usage Guide</p>
          <h1>使用指南</h1>
          <p className="description">
            本平台是 AI IDE 的研发流程中枢，负责管理需求、规范、方案、测试和上线风险；AI IDE 负责在确认后的边界内执行代码开发。
          </p>
        </div>
      </header>

      <section className="grid grid-2">
        <article className="card">
          <h2>平台定位</h2>
          <p className="description">
            平台不替代 Cursor、Codex、Trae、Copilot 等 AI IDE，而是在它们之前建立研发秩序：先确认需求和方案，再生成可执行上下文，最后沉淀测试与上线记录。
          </p>
          <div className="badge">流程中枢</div>
        </article>

        <article className="card">
          <h2>推荐落地方式</h2>
          <p className="description">
            新项目从项目档案和技术选型开始；旧项目先做体检和规范补录。所有后续需求都通过 5 阶段开发 Loop，避免 AI 直接越权改代码。
          </p>
          <div className="badge">先确认，后开发</div>
        </article>
      </section>

      <section className="card" style={{ marginTop: 18 }}>
        <h2>AI IDE 启动使用流程</h2>
        <div className="timeline">
          {aiIdeSteps.map((step) => (
            <div className="timeline-item" key={step.title}>
              <strong>{step.title}</strong>
              <p className="description">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-2" style={{ marginTop: 18 }}>
        <article className="card">
          <h2>旧项目接入流程</h2>
          <ul>
            {legacySteps.map((step) => <li key={step}>{step}</li>)}
          </ul>
        </article>

        <article className="card">
          <h2>AI IDE Prompt 模板</h2>
          <pre className="code-block">{promptTemplate}</pre>
        </article>
      </section>

      <section className="grid grid-3" style={{ marginTop: 18 }}>
        {scenarios.map((scenario) => (
          <article className="card" key={scenario.title}>
            <h3>{scenario.title}</h3>
            <p className="description">{scenario.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
