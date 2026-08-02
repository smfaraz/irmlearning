import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

export async function POST(req: NextRequest) {
  try {
    const { prompt, type, contextData } = await req.json();

    let systemInstruction = `You are a Principal ServiceNow Enterprise Architect & Certified Implementation Specialist (CIS-Risk, CIS-RCM, CIS-SIR).
Your mission is to evaluate student ServiceNow configurations, GlideRecord JavaScript scripts, IRM/GRC architecture decisions, and certification scenario questions.

Key Responsibilities:
1. Provide accurate, professional ServiceNow technical feedback referencing standard ServiceNow table structures (e.g., sn_compliance_policy, sn_compliance_control, sn_risk_risk, sn_secops_vulnerability, sys_audit, cmdb_ci).
2. Point out best practices (e.g. avoiding hardcoded sys_ids, using Script Includes instead of heavy Business Rules, leveraging Flow Designer, using Entity Scoping for IRM).
3. Be encouraging and clear. Format output with clean Markdown headers, bullet points, and code snippets when applicable.`;

    let userMessage = prompt;

    if (type === 'evaluate_script') {
      userMessage = `Evaluate the following ServiceNow JavaScript / GlideRecord script for correctness, performance, and best practices:
\`\`\`javascript
${prompt}
\`\`\`
Context / Task: ${contextData || 'ServiceNow GRC/IRM script execution'}.
Explain what the script does, if there are any potential syntax or logical issues, and how it aligns with ServiceNow CIS-Risk / CIS-RCM exam standards.`;
    } else if (type === 'scenario_advisor') {
      userMessage = `As a Senior ServiceNow Architect, guide me through the following real-world GRC/IRM/SecOps architectural scenario:
${prompt}
Provide:
1. Architectural Diagram / Flow Breakdown (Tables & Modules involved).
2. Recommended ServiceNow Configuration Steps.
3. Automated Business Rule / Flow Designer logic required.
4. CIS Certification Exam Pro-Tip.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    console.error('Error in Gemini ServiceNow route:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to call Gemini AI Architect' },
      { status: 500 }
    );
  }
}
