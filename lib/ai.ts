const AI_BASE_URL = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
const AI_API_KEY = process.env.OPENAI_API_KEY || "";
const AI_MODEL = process.env.AI_MODEL || "gpt-4o";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function callAI(messages: ChatMessage[], temperature = 0.3): Promise<string> {
  if (!AI_API_KEY) {
    return simulateAI(messages);
  }
  const res = await fetch(`${AI_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${AI_API_KEY}` },
    body: JSON.stringify({ model: AI_MODEL, messages, temperature }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`AI API error: ${res.status} ${err}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

function simulateAI(messages: ChatMessage[]): string {
  const last = messages[messages.length - 1]?.content || "";
  if (last.includes("tech") || last.includes("platform") || last.includes("technology")) {
    return JSON.stringify({
      options: [
        { name: "Vue3 + Vite + TypeScript", stack: ["Vue3","Pinia","Vue Router","Vite","TypeScript"], scenario: "Web管理后台，团队熟悉Vue", advantages: ["上手快","生态成熟","Pinia状态管理简洁"], risks: ["SSR需Nuxt","大型项目需规范约束"], recommendation: "高" },
        { name: "React + Next.js + TypeScript", stack: ["React","Next.js","Zustand","TypeScript"], scenario: "内容站/SEO需求强，团队熟悉React", advantages: ["SSR/SSG内置","生态丰富","部署灵活"], risks: ["学习曲线较陡","RSC心智模型复杂"], recommendation: "中高" },
        { name: "Taro + React + TypeScript", stack: ["Taro","React","TypeScript","Tailwind CSS"], scenario: "微信小程序为主，未来需跨端", advantages: ["跨端能力强","React生态","社区活跃"], risks: ["复杂场景需适配","调试链路较复杂"], recommendation: "中" },
      ],
    });
  }
  if (last.includes("requirement") || last.includes("需求")) {
    return JSON.stringify({
      structured: {
        functionalGoals: "根据原始需求提取的功能目标",
        pages: ["涉及页面列表"],
        components: ["涉及组件列表"],
        apis: ["涉及接口列表"],
        permissions: ["涉及权限列表"],
        states: ["涉及状态列表"],
        exceptions: ["异常场景列表"],
        boundaries: ["边界条件列表"],
      },
      questions: ["待确认问题1", "待确认问题2"],
    });
  }
  if (last.includes("task") || last.includes("拆解") || last.includes("breakdown")) {
    return JSON.stringify({
      tasks: [
        { title: "页面开发", taskType: "page", priority: "high", description: "根据需求开发相关页面" },
        { title: "组件开发", taskType: "component", priority: "high", description: "开发所需UI组件" },
        { title: "接口对接", taskType: "api", priority: "medium", description: "对接后端接口" },
        { title: "状态管理", taskType: "state", priority: "medium", description: "实现相关状态管理逻辑" },
        { title: "单元测试", taskType: "test", priority: "medium", description: "编写单元测试用例" },
        { title: "文档更新", taskType: "doc", priority: "low", description: "更新需求历史和变更日志" },
      ],
    });
  }
  return "已收到请求，正在处理中。";
}