import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { platform, projectType, constraints } = body;
    if (!platform) {
      return NextResponse.json({ error: "platform is required" }, { status: 400 });
    }
    const systemPrompt = `你是技术规划智能体。根据项目平台和约束，推荐 2-3 套前端技术方案。
输出 JSON 数组：
[
  {
    "name": "方案名称",
    "stack": ["技术1", "技术2"],
    "scenario": "适用场景",
    "advantages": ["优点1"],
    "risks": ["风险1"],
    "recommendation": "高|中|低"
  }
]
只输出 JSON，不要其他内容。`;
    const userPrompt = `目标平台：${platform}\n项目类型：${projectType || "未指定"}\n约束：${JSON.stringify(constraints || {})}`;
    const result = await callAI([{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }]);
    try {
      const parsed = JSON.parse(result);
      return NextResponse.json({ success: true, options: parsed });
    } catch {
      return NextResponse.json({ success: true, raw: result });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
