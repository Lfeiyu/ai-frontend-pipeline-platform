"use client";
import { useState } from "react";
import Link from "next/link";

interface ParsedRequirement {
  id: string;
  title: string;
  module: string;
  type: string;
  status: string;
  rawContent: string;
  functions: string[];
  pages: string[];
  apis: string[];
  edgeCases: string[];
  questions: string[];
}

const demoParsed: ParsedRequirement = {
  id: "REQ-001",
  title: "新增手机号验证码登录",
  module: "登录模块",
  type: "新增",
  status: "待确认",
  rawContent: "用户希望在登录页面增加手机号验证码登录方式，作为现有账号密码登录的补充。",
  functions: ["手机号输入", "验证码发送", "验证码校验", "验证码登录"],
  pages: ["登录页"],
  apis: ["/api/auth/send-code", "/api/auth/login-by-code"],
  edgeCases: ["验证码错误", "验证码过期", "频繁发送限制", "手机号格式校验"],
  questions: ["验证码有效期多久？", "同一手机号每日发送上限？", "是否需要图形验证码防刷？"],
};

export default function RequirementsPage() {
  const [raw, setRaw] = useState("");
  const [parsed, setParsed] = useState<ParsedRequirement | null>(null);
  const [loading, setLoading] = useState(false);

  const handleParse = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/requirements/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: raw }),
      });
      const data = await res.json();
      setParsed(data.parsed || demoParsed);
    } catch {
      setParsed(demoParsed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Requirement Center</p>
          <h1>需求中心</h1>
          <p className="description">输入自然语言需求，AI 智能体将其解析为结构化需求文档，包括功能点、页面、接口和异常场景。</p>
        </div>
      </header>
      <section className="grid grid-2">
        <div className="card">
          <h2>输入需求</h2>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder="描述需求，例如：用户希望在登录页增加手机号验证码登录方式..."
            rows={6}
          />
          <button className="button" onClick={handleParse} disabled={loading || !raw.trim()} style={{ marginTop: 12 }}>
            {loading ? "解析中..." : "AI 解析需求"}
          </button>
        </div>
        <div className="card">
          <h2>结构化需求</h2>
          {parsed ? (
            <div>
              <p><strong>需求 ID：</strong>{parsed.id}</p>
              <p><strong>标题：</strong>{parsed.title}</p>
              <p><strong>所属模块：</strong>{parsed.module}</p>
              <p><strong>类型：</strong>{parsed.type}</p>
              <p><strong>功能点：</strong>{parsed.functions.join("、")}</p>
              <p><strong>涉及页面：</strong>{parsed.pages.join("、")}</p>
              <p><strong>涉及接口：</strong>{parsed.apis.join("、")}</p>
              <p><strong>异常场景：</strong>{parsed.edgeCases.join("、")}</p>
              <h3 style={{ marginTop: 12 }}>待确认问题</h3>
              <ul>{parsed.questions.map((q, i) => <li key={i}>{q}</li>)}</ul>
              <button className="button secondary" style={{ marginTop: 12 }}>确认需求并拆解任务</button>
            </div>
          ) : (
            <p className="description">在左侧输入需求后点击解析，AI 将生成结构化需求文档。</p>
          )}
        </div>
      </section>
    </>
  );
}
