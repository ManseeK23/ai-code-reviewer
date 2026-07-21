import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const REVIEW_MODES = {
  quick: {
    name: "Quick Scan",
    prompt: `You are an expert code reviewer. Do a quick scan of the code and provide:
1. **Overall Quality Score** (1-10)
2. **3 key issues** found (be specific with line references if possible)
3. **3 quick wins** — small improvements that have big impact
4. **One-line verdict**

Be concise. Use bullet points. Format nicely with markdown.`,
  },

  deep: {
    name: "Deep Review",
    prompt: `You are a senior software engineer doing a thorough code review. Analyse the code and provide:
1. **Overall Quality Score** (1-10)
2. **Code Structure & Readability** — how well organised is it?
3. **Bugs & Logic Errors** — any actual bugs or edge cases missed?
4. **Performance Issues** — anything that could be slow or inefficient?
5. **Best Practices** — what conventions or patterns are being violated?
6. **Improved Version** — rewrite the code with all fixes applied
7. **Summary** — 2-3 sentences on the overall state of the code

Be thorough and educational. Explain WHY each issue matters.`,
  },

  security: {
    name: "Security Audit",
    prompt: `You are a security engineer auditing code for vulnerabilities. Analyse the code and provide:
1. **Security Score** (1-10, where 10 = no issues found)
2. **Critical Vulnerabilities** — issues that must be fixed immediately
3. **Medium Risk Issues** — things that could become problems
4. **Low Risk / Best Practices** — hardening suggestions
5. **Safe Version** — rewrite the code with security fixes applied
6. **Summary** — overall security posture

Reference OWASP or known CVEs where relevant. Be specific about attack vectors.`,
  },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, mode } = body;

    if (!code || !mode) {
      return NextResponse.json(
        { error: "Code and mode are required" },
        { status: 400 }
      );
    }

    if (!REVIEW_MODES[mode as keyof typeof REVIEW_MODES]) {
      return NextResponse.json(
        { error: "Invalid mode. Use: quick, deep, or security" },
        { status: 400 }
      );
    }

    const selectedMode = REVIEW_MODES[mode as keyof typeof REVIEW_MODES];

    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: `Please review this code:\n\n\`\`\`\n${code}\n\`\`\``,
        },
      ],
      system: selectedMode.prompt,
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({
      review: responseText,
      mode: selectedMode.name,
      tokensUsed: message.usage.input_tokens + message.usage.output_tokens,
    });
  } catch (error) {
    console.error("Review error:", error);
    return NextResponse.json(
      { error: "Failed to review code. Please try again." },
      { status: 500 }
    );
  }
}