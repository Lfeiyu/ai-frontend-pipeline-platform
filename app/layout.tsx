import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 前端研发流水线平台",
  description: "项目创建、技术选型、需求解析、任务拆解与 AI 评审的研发流水线平台。",
};

const navItems = [
  { href: "/", label: "总览" },
  { href: "/projects", label: "项目中心" },
  { href: "/tech-selection", label: "技术选型" },
  { href: "/requirements", label: "需求中心" },
  { href: "/guides", label: "使用指南" },
  { href: "/agents", label: "智能体运行" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="shell">
          <aside className="sidebar">
            <div className="brand">
              <h1 className="brand-title">AI 前端研发流水线</h1>
              <p className="brand-subtitle">V1 MVP 控制台</p>
            </div>
            <nav className="nav">
              {navItems.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
            </nav>
          </aside>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
