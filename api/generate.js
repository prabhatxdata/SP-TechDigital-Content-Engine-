async function generateWithOpenAI(apiKey, prompt) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "You write practical, concise social media content for Indian SMB digital growth, AI education, founder, developer, and business profiles. Keep output ready to post. Avoid hype, fake claims, and location lock-in.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || `OpenAI request failed: ${response.status}`);
  }

  return data.output_text || "";
}

async function generateWithGemini(apiKey, prompt) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 900,
        },
      }),
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || `Gemini request failed: ${response.status}`);
  }

  return data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim() || "";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ generated: false, message: "Method not allowed." });
    return;
  }

  const { profile, category, platform, notes, freeDraft } = req.body || {};
  const platformName = platform === "instagram" ? "Instagram" : "LinkedIn";
  const prompt = `Brand: ${profile?.brandName}
Profile type: ${profile?.type || ""}
Positioning: ${profile?.positioning}
Audience: ${profile?.audience}
Services: ${profile?.services}
Expertise: ${profile?.expertise || ""}
Content focus: ${profile?.contentFocus || ""}
Tone: ${profile?.tone}
CTA: ${profile?.cta}
Mention rule: ${profile?.mentionRule || ""}
Avoid topics/style: ${profile?.avoid || ""}
Platform: ${platformName}
Category: ${category}
Fresh notes: ${notes || "None"}
Free draft baseline:
${freeDraft || ""}

Improve this into a stronger ${platformName} post.

Rules:
- Keep it concise and informative.
- Use platform-appropriate structure.
- LinkedIn: professional founder tone, compact insight, 3-4 scannable points, soft CTA.
- Instagram: short caption, visual-first hook, CTA, and useful hashtags.
- Use tasteful icon markers only where helpful.
- Do not mention that AI wrote it.
- Do not include autoposting claims.`;

  const errors = [];

  if (process.env.OPENAI_API_KEY) {
    try {
      const content = await generateWithOpenAI(process.env.OPENAI_API_KEY, prompt);
      res.status(200).json({ generated: true, provider: "OpenAI", content });
      return;
    } catch (error) {
      errors.push(`OpenAI: ${error.message}`);
    }
  }

  if (process.env.GEMINI_API_KEY) {
    try {
      const content = await generateWithGemini(process.env.GEMINI_API_KEY, prompt);
      res.status(200).json({ generated: true, provider: "Gemini", content });
      return;
    } catch (error) {
      errors.push(`Gemini: ${error.message}`);
    }
  }

  res.status(400).json({
    generated: false,
    message: errors.length > 0 ? errors.join(" | ") : "No AI API key is configured.",
  });
}
