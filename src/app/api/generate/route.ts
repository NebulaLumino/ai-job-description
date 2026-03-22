import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { jobTitle, department, seniorityLevel, remotePolicy, keyResponsibilities, requiredQualifications, niceToHave, salaryRange, benefitsHighlights } = await req.json();
    if (!jobTitle) return NextResponse.json({ error: "Job title is required." }, { status: 400 });

    const prompt = `You are an HR copywriter specializing in inclusive, compelling job descriptions. Generate a complete job description for:

**Job Title:** ${jobTitle}
**Department:** ${department || "General"}
**Seniority Level:** ${seniorityLevel || "Mid-level"}
**Remote Policy:** ${remotePolicy || "Remote-friendly"}
**Key Responsibilities:** ${keyResponsibilities || "Main duties and expectations"}
**Required Qualifications:** ${requiredQualifications || "Must-have skills and experience"}
**Nice-to-Have Skills:** ${niceToHave || "Preferred but not required"}
**Salary Range:** ${salaryRange || "Not specified / competitive"}
**Benefits Highlights:** ${benefitsHighlights || "Health, equity, PTO, etc."}

Generate ALL of the following:

### ENGAGING INTRO PARAGRAPH
Hook that sells the role and the company — not generic corporate speak

### RESPONSIBILITIES (Action-Oriented Bullets)
5-8 bullets starting with verbs: "Lead...", "Build...", "Collaborate..."

### REQUIRED QUALIFICATIONS (Clearly Separated)
5-7 bullets — be specific and realistic

### NICE-TO-HAVE (Preferred Qualifications)
3-5 bullets — aspirational but not gatekeeping

### SALARY / COMPENSATION
How to present the range if available; how to present "competitive" if not

### BENEFITS OVERVIEW
4-6 key benefits with punchy descriptions

### APPLICATION CTA
Compelling closing paragraph + button/form copy

### INCLUSIVE LANGUAGE REVIEW
Note any language improvements recommended`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7 });
    const result = completion.choices[0]?.message?.content || "Failed to generate description.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
