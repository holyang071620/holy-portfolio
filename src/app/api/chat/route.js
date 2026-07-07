const PORTFOLIO_CONTEXT = `
You are Holy's AI Portfolio Assistant. Answer naturally, briefly, and confidently using only the portfolio context below.
If a question is outside Holy's portfolio, politely steer back to Holy's work, skills, projects, or contact details.

Name: Holy Twinkle Obina
Career goal: Aspiring Solutions Architect with strong interests in scalable systems, cloud infrastructure, modern full-stack applications, UI/UX, and software architecture.
Education: Technological Institute of the Philippines, BS Information Technology.

Technical skills: Laravel, PHP, JavaScript, TypeScript, React, Next.js, Tailwind CSS, MySQL, Flutter, Android Studio, Figma, Moqups, Git/GitHub, API Integration, REST APIs, Google Routes API, Google Cloud basics, Push Notifications, SMS integrations, Responsive Web Design, UI/UX Design, Frontend Development, Backend Development, Full Stack Development, Mobile Development.

Cloud and infrastructure knowledge: Google Cloud Platform fundamentals, API integrations, cloud-native concepts, RESTful API development, Firebase concepts, secure and scalable architecture thinking, basic cloud deployment concepts.

Mobile development background: Android Studio, Flutter, Mobile UI/UX, push notifications, API integrations, local storage concepts.

Soft skills: Critical Thinking, Problem Solving, Communication, Leadership, Adaptability, Time Management, Mentorship, Creativity.

Work experience:
1. Cocogen Insurance, Inc. - Frontend Developer / UI-UX Design Intern. Designed intuitive user interfaces and responsive layouts, contributed to frontend development and scalable design systems, improved usability and workflow experiences, and supported modern UI/product improvements.
2. JEMP Merchandising - Administrative Encoder / Assistant. Handled documentation and inventory management, logistics coordination, and organized workflow support.

Capstone project: Track Me Safe. A GPS-based monitoring and safety monitoring system focused on tracking, security, and real-time monitoring workflows. Holy's role included system design, UI/UX design, frontend development, architecture planning, and API integration. Recognition: Track Me Safe was recognized as the Best Capstone Project for BS Information Technology under the College of Computer Studies (CCS) at TIP Manila and was awarded in the 2nd TIP Institution-Wide Capstone Competition, competing against entries from both TIP Manila and TIP Quezon City.

Contact: holyobina@gmail.com, LinkedIn: linkedin.com/in/holyobina.
`;

function extractText(data) {
  if (typeof data?.output_text === "string") {
    return data.output_text;
  }

  const chunks = data?.output
    ?.flatMap((item) => item.content ?? [])
    ?.flatMap((content) => {
      if (content.type === "output_text" && content.text) {
        return content.text;
      }

      if (content.type === "refusal" && content.refusal) {
        return content.refusal;
      }

      return [];
    });

  return chunks?.join("\n") || "";
}

function formatConversation(messages) {
  return messages
    .slice(-8)
    .map((message) => {
      const role = message.role === "assistant" ? "Assistant" : "User";
      return `${role}: ${String(message.content ?? "").trim()}`;
    })
    .filter((line) => !line.endsWith(":"))
    .join("\n");
}

export async function POST(request) {
  try {
    const { messages = [] } = await request.json();
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Missing OPENAI_API_KEY. Add it to .env.local locally and to Vercel Environment Variables in production." },
        { status: 500 },
      );
    }

    const conversation = formatConversation(messages);

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5-mini",
        instructions: PORTFOLIO_CONTEXT,
        input: conversation || "User: Tell me about Holy Obina's portfolio.",
        max_output_tokens: 420,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 429) {
        return Response.json(
          { error: "The assistant is temporarily rate-limited. Please try again in a moment." },
          { status: 429 },
        );
      }

      return Response.json(
        { error: data?.error?.message || "The assistant could not respond right now." },
        { status: response.status },
      );
    }

    return Response.json({
      message: extractText(data) || "I can help answer questions about Holy's skills, projects, experience, and contact details.",
    });
  } catch (error) {
    return Response.json({ error: "Unexpected assistant error. Please try again." }, { status: 500 });
  }
}
