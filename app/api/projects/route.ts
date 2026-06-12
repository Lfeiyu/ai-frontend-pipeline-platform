import { NextResponse } from "next/server";

const projects = [
  { id: "1", name: "电商平台前端", platform: "Web", techStack: "Vue3+Vite+Pinia", status: "active", createdAt: "2026-06-01" },
  { id: "2", name: "员工管理小程序", platform: "WeChat Mini", techStack: "Taro+React", status: "active", createdAt: "2026-06-05" },
  { id: "3", name: "数据大屏", platform: "Web", techStack: "React+ECharts", status: "draft", createdAt: "2026-06-10" },
];

export async function GET() {
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const body = await request.json();
  const newProject = {
    id: String(projects.length + 1),
    name: body.name || "新项目",
    platform: body.platform || "Web",
    techStack: body.techStack || "待确认",
    status: "draft",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  projects.push(newProject);
  return NextResponse.json({ project: newProject }, { status: 201 });
}
