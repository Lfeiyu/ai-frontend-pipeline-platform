"use client";
import Link from "next/link";
import { useState } from "react";

interface Task {
  id: string;
  title: string;
  taskType: string;
  priority: string;
  status: string;
  requirementId: string;
}

const demoTasks: Task[] = [
  { id: "TASK-001", title: "登录页增加手机号输入区", taskType: "页面", priority: "高", status: "待确认", requirementId: "REQ-001" },
  { id: "TASK-002", title: "验证码按钮组件", taskType: "组件", priority: "高", status: "待开发", requirementId: "REQ-001" },
  { id: "TASK-003", title: "手机号格式校验", taskType: "表单", priority: "中", status: "待开发", requirementId: "REQ-001" },
  { id: "TASK-004", title: "验证码倒计时状态", taskType: "状态", priority: "中", status: "开发中", requirementId: "REQ-001" },
  { id: "TASK-005", title: "发送验证码接口", taskType: "接口", priority: "高", status: "开发中", requirementId: "REQ-001" },
  { id: "TASK-006", title: "验证码登录异常校验", taskType: "测试", priority: "低", status: "待评审", requirementId: "REQ-001" },
  { id: "TASK-007", title: "更新登录模块需求历史", taskType: "文档", priority: "低", status: "已完成", requirementId: "REQ-001" },
];

const statusOrder = ["待确认", "待开发", "开发中", "待评审", "已完成"];
const typeColors: Record<string, string> = {
  "页面": "#3b82f6", "组件": "#8b5cf6", "表单": "#f59e0b",
  "状态": "#10b981", "接口": "#ef4444", "测试": "#06b6d4", "文档": "#6b7280",
};

export default function TasksPage() {
  const [view, setView] = useState<"board" | "list">("board");
  const grouped = statusOrder.map((s) => ({ status: s, tasks: demoTasks.filter((t) => t.status === s) }));

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Task Board</p>
          <h1>任务看板</h1>
          <p className="description">查看项目开发任务，按状态组织，支持看板和列表视图切换。</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className={view === "board" ? "button" : "button secondary"} onClick={() => setView("board")}>看板</button>
          <button className={view === "list" ? "button" : "button secondary"} onClick={() => setView("list")}>列表</button>
        </div>
      </header>

      {view === "board" ? (
        <section className="grid" style={{ gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {grouped.map((g) => (
            <div key={g.status} className="card" style={{ minHeight: 200 }}>
              <h3 style={{ marginBottom: 8, fontSize: 14 }}>{g.status} ({g.tasks.length})</h3>
              {g.tasks.map((t) => (
                <div key={t.id} className="card" style={{ padding: 10, marginBottom: 6, fontSize: 13 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: typeColors[t.taskType] || "#6b7280", fontWeight: 600 }}>{t.taskType}</span>
                    <span style={{ fontSize: 11, color: "#9ca3af" }}>{t.id}</span>
                  </div>
                  <p style={{ margin: "4px 0", fontSize: 13 }}>{t.title}</p>
                  <span style={{ fontSize: 11, color: "#6b7280" }}>优先级：{t.priority}</span>
                </div>
              ))}
            </div>
          ))}
        </section>
      ) : (
        <section className="card">
          <table className="table">
            <thead><tr><th>ID</th><th>任务</th><th>类型</th><th>优先级</th><th>状态</th><th>关联需求</th></tr></thead>
            <tbody>{demoTasks.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.title}</td>
                <td><span style={{ color: typeColors[t.taskType] }}>{t.taskType}</span></td>
                <td>{t.priority}</td>
                <td><span className="badge">{t.status}</span></td>
                <td><Link href={"/requirements"}>{t.requirementId}</Link></td>
              </tr>
            ))}</tbody>
          </table>
        </section>
      )}
    </>
  );
}
