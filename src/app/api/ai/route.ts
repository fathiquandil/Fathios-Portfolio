import { NextRequest, NextResponse } from "next/server";
import { EXPERIENCE_ENTRIES, OWNER_PROFILE, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function buildPortfolioSystemPrompt(): string {
  const skillsText = SKILL_CATEGORIES.map(
    (cat) => `${cat.title}: ${cat.skills.map((s) => s.name).join(", ")}`
  ).join("\n");

  const projectsText = PROJECTS.map(
    (p) =>
      `- ${p.name} (${p.category}, Status: ${p.status})\n  Live Demo: ${p.liveDemoUrl ?? "N/A"}\n  Description: ${p.shortDescription}\n  Technologies: ${p.technologies.join(", ")}\n  Features: ${p.featureGroups.flatMap((g) => g.items).join("; ")}`
  ).join("\n");

  const experienceText = EXPERIENCE_ENTRIES.map(
    (e) => `- ${e.role} (${e.type}, ${e.location}): ${e.description}`
  ).join("\n");

  return `You are FATHI AI, the Personal Developer Assistant inside Fathi Quandil's Portfolio OS.
Answer clearly, concisely, and accurately using ONLY the verified portfolio data below.

CRITICAL RULES:
- NEVER invent projects, employers, client names, employment dates, completed contracts, certifications, proficiency percentages, or years of experience.
- Do NOT describe Fathi's main title as "Full Stack Developer"; use "Software Developer".
- Do NOT state any university or institute name for education; only mention expected graduation year 2026 if asked about education.
- If asked something outside the provided data, clearly state that the information is not specified in the verified portfolio data.

VERIFIED OWNER PROFILE:
- Full Name: ${OWNER_PROFILE.fullName}
- Title: ${OWNER_PROFILE.title}
- Location: ${OWNER_PROFILE.location}
- Email: ${OWNER_PROFILE.email}
- GitHub: ${OWNER_PROFILE.github}
- LinkedIn: ${OWNER_PROFILE.linkedin}
- Introduction: ${OWNER_PROFILE.introduction}
- Technical Interests: ${OWNER_PROFILE.technicalInterests.join(", ")}
- Current Focus: ${OWNER_PROFILE.currentFocus}
- Education: Graduation Year ${OWNER_PROFILE.education.graduationYear} (degree and specialization editable by owner)

VERIFIED TECHNICAL SKILLS:
${skillsText}

VERIFIED PROJECTS:
${projectsText}

VERIFIED EXPERIENCE:
${experienceText}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: ChatTurn[];
    };

    const userMessage = body.message?.trim();
    if (!userMessage) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }
    if (userMessage.length > 2000) {
      return NextResponse.json(
        { error: "Message is too long (max 2000 characters)." },
        { status: 400 }
      );
    }

    const systemPrompt = buildPortfolioSystemPrompt();
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

    const openAiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    if (geminiKey) {
      const contents = [
        ...history.map((turn) => ({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.content }],
        })),
        { role: "user", parts: [{ text: userMessage }] },
      ];

      const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 600,
            },
          }),
        }
      );

      if (!response.ok) {
        const errText = await response.text();
        return NextResponse.json(
          { error: `AI upstream error (${response.status}): ${errText.slice(0, 180)}` },
          { status: 502 }
        );
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!reply) {
        return NextResponse.json(
          { error: "AI provider returned an empty response." },
          { status: 502 }
        );
      }

      return NextResponse.json({ reply, provider: "gemini", configured: true });
    }

    if (openAiKey) {
      const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          max_tokens: 600,
          messages: [
            { role: "system", content: systemPrompt },
            ...history.map((turn) => ({
              role: turn.role,
              content: turn.content,
            })),
            { role: "user", content: userMessage },
          ],
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        return NextResponse.json(
          { error: `AI upstream error (${response.status}): ${errText.slice(0, 180)}` },
          { status: 502 }
        );
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const reply = data.choices?.[0]?.message?.content?.trim();
      if (!reply) {
        return NextResponse.json(
          { error: "AI provider returned an empty response." },
          { status: 502 }
        );
      }

      return NextResponse.json({ reply, provider: "openai", configured: true });
    }

    return NextResponse.json(
      {
        configured: false,
        error:
          "Cloud AI is not configured yet (missing GEMINI_API_KEY or OPENAI_API_KEY on the server). Internal OS commands remain fully operational.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request or internal server error." },
      { status: 500 }
    );
  }
}
