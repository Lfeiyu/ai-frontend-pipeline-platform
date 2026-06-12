"use client";
import { useState } from "react";
import Link from "next/link";
import { demoProjects } from "@/lib/demo-data";

const PLATFORMS = [
  { value: "web-admin", label: "Web 管理后台" },
  { value: "h5", label: "H5 移动页" },
  { value: "wechat-miniprogram", label: "微信小程序" },
  { value: "alipay-miniprogram", label: "支付宝小程序" },
  { value: "app-webview", label: "App 内嵌 WebView" },
  { value: "multi-platform", label: "多端应用" },
  { value: "desktop", label: "桌面端 (Electron/Tauri)" },
  { value: "browser-extension", label: "浏览器插件" },
  { value: "data-screen", label: "数据大屏" },
  { value: "website", label: "官网/内容站" },
];

const initialForm = {
  name: "",
  platform: "web-admin",
  projectType: "",
  teamPreference: "",
  description: "",
  hasRepo: false,
  hasDesign: false,
  hasApiDoc: false,
  needTest: true,
  needCICD: false,
  needGrayscale: false,
};

export default function ProjectsPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Project Center</p>
          <h1>项目中心</h1>
          <p className="description">建立项目档案，记录目标平台、业务类型、团队偏好、资料状态和最终技术栈。</p>
        </div>
      </header>

      <section className="grid grid-2">
        <div className="card">
          <h2>{submitted ? "档案已保存" : "创建项目档案"}</h2>
          {submitted ? (
            <div>
              <p className="description" style={{ color: "#059669", marginBottom: 16 }}>
                项目档案已保存，接下来需要确认技术选型。
              </p>
              <div className="card" style={{ background: "#f0fdf4", marginBottom: 16 }}>
                <h3>档案摘要</h3>
                <p><strong>项目名称：</strong>{form.name}</p>
                <p><strong>目标平台：</strong>{PLATFORMS.find((p) => p.value === form.platform)?.label}</p>
                <p><strong>项目类型：</strong>{form.projectType}</p>
                <p><strong>团队偏好：</strong>{form.teamPreference || "未指定"}</p>
                <p><strong>项目描述：</strong>{form.description}</p>
              </div>
              <Link className="button" href="/tech-selection">进入技术选型确认</Link>
            </div>
          ) : (
            <form
              className="form-grid"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              <div className="field">
                <label>项目名称 *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="例如：会员运营后台"
                />
              </div>
              <div className="field">
                <label>目标平台 *</label>
                <select
                  value={form.platform}
                  onChange={(e) => updateField("platform", e.target.value)}
                >
                  {PLATFORMS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>项目类型</label>
                <input
                  value={form.projectType}
                  onChange={(e) => updateField("projectType", e.target.value)}
                  placeholder="后台 / 商城 / 官网 / 数据大屏"
                />
              </div>
              <div className="field">
                <label>团队技术偏好</label>
                <input
                  value={form.teamPreference}
                  onChange={(e) => updateField("teamPreference", e.target.value)}
                  placeholder="Vue / React / 原生小程序 / 无偏好"
                />
              </div>
              <div className="field full">
                <label>项目描述</label>
                <textarea
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="描述业务目标、主要用户、交付周期和关键限制。"
                  rows={4}
                />
              </div>
              <div className="field full" style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input type="checkbox" checked={form.hasRepo} onChange={(e) => updateField("hasRepo", e.target.checked)} /> 已有代码仓库
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input type="checkbox" checked={form.hasDesign} onChange={(e) => updateField("hasDesign", e.target.checked)} /> 已有 UI 设计稿
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input type="checkbox" checked={form.hasApiDoc} onChange={(e) => updateField("hasApiDoc", e.target.checked)} /> 已有接口文档
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input type="checkbox" checked={form.needTest} onChange={(e) => updateField("needTest", e.target.checked)} /> 需要测试体系
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input type="checkbox" checked={form.needCICD} onChange={(e) => updateField("needCICD", e.target.checked)} /> 需要 CI/CD
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input type="checkbox" checked={form.needGrayscale} onChange={(e) => updateField("needGrayscale", e.target.checked)} /> 需要灰度发布
                </label>
              </div>
              <div className="field full">
                <button className="button" type="submit">
                  保存档案并进入技术选型
                </button>
              </div>
            </form>
          )}
        </div>
        <div className="card">
          <h2>已有项目</h2>
          <table className="table">
            <thead>
              <tr>
                <th>项目</th>
                <th>平台</th>
                <th>技术栈</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {demoProjects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <strong>{project.name}</strong>
                    <br />
                    <span className="description">{project.businessType}</span>
                  </td>
                  <td>{project.targetPlatform}</td>
                  <td>{project.techStack}</td>
                  <td>
                    <span className="badge">{project.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
