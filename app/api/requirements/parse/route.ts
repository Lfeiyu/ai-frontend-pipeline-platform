import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { rawContent, projectContext } = body;
    if (!rawContent) {
      return NextResponse.json({ error: "rawContent is required" }, { status: 400 });
    }
    const systemPrompt = `你是需求解析智能体。将用户输入的自然语言需求转为结构化需求文档。
输出 JSON 格式：
{
  "title": "需求标题",
  "module": "所属模块",
  "requirementType": "新增|修改|删除|修复",
  "functionalGoals": ["功能目标1"],
  "pages": ["涉及页面"],
  "components": ["涉及组件"],
  "apis": ["涉及接口"],
  "permissions": ["涉及权限"],
  "states": ["涉及状态"],
  "errorScenarios": ["异常场景"],
  "edgeCases": ["边界条件"],
  "unresolvedQuestions": ["待确认问题"]
}
只输出 JSON，不要其他内容。`;
    const userPrompt = `项目上下文：${JSON.stringify(projectContext || {})}\n\n原始需求：${rawContent}`;
    const result = await callAI([{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }]);
    try {
      const parsed = JSON.parse(result);
      return NextResponse.json({ success: true, structured: parsed });
    } catch {
      return NextResponse.json({ success: true, raw: result });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
