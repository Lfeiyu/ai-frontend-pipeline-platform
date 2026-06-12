import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { requirementTitle, requirementContent, techStack } = body;

    if (!requirementTitle || !requirementContent) {
      return NextResponse.json({ error: "requirementTitle and requirementContent are required" }, { status: 400 });
    }

    const systemPrompt = `你是一个前端开发任务拆解专家。根据需求和技术栈，将需求拆解为可执行的开发任务。

每个任务必须包含：
- title: 任务标题
- taskType: 页面/组件/接口/状态/样式/测试/文档/配置/修复
- priority: 高/中/低
- description: 详细描述
- dependencies: 依赖的其他任务ID（可选）

输出JSON格式：
{
  "tasks": [
    {
      "id": "TASK-001",
      "title": "...",
      "taskType": "...",
      "priority": "...",
      "description": "...",
      "dependencies": []
    }
  ]
}

技术栈：${techStack || "待确认"}`;

    const userPrompt = `需求标题：${requirementTitle}\n\n需求内容：\n${requirementContent}`;

    const result = await callAI([{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }]);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
