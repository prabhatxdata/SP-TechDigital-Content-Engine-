import express from "express";
import "dotenv/config";
import { createServer as createViteServer } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 5173;
const isProduction = process.env.NODE_ENV === "production";

app.use(express.json({ limit: "1mb" }));

app.get("/api/research", async (req, res) => {
  const query =
    req.query.q ||
    "AI automation small business digital marketing Google Business Profile WhatsApp Business India SMB";

  try {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-IN&gl=IN&ceid=IN:en`;
    const response = await fetch(url, {
      headers: { "User-Agent": "SPTechDigitalContentEngine/1.0" },
    });

    if (!response.ok) {
      throw new Error(`Research request failed: ${response.status}`);
    }

    const xml = await response.text();
    const sources = parseNewsItems(xml).slice(0, 5);
    const notes = sources
      .map((source, index) => `${index + 1}. ${source.title} - ${source.summary}`)
      .join("\n");

    res.json({ sources, notes });
  } catch (error) {
    res.status(502).json({
      error: "Research unavailable",
      message: error.message,
      sources: [],
      notes: "",
    });
  }
});

app.post("/api/generate", async (req, res) => {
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
      res.json({ generated: true, provider: "OpenAI", content });
      return;
    } catch (error) {
      errors.push(`OpenAI: ${error.message}`);
    }
  }

  if (process.env.GEMINI_API_KEY) {
    try {
      const content = await generateWithGemini(process.env.GEMINI_API_KEY, prompt);
      res.json({ generated: true, provider: "Gemini", content });
      return;
    } catch (error) {
      errors.push(`Gemini: ${error.message}`);
    }
  }

  res.status(400).json({
    generated: false,
    message: errors.length > 0 ? errors.join(" | ") : "No AI API key is configured.",
  });
});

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
              "You write practical, concise social media content for an Indian SMB digital growth and AI automation agency. Keep output ready to post. Avoid hype, fake claims, and location lock-in.",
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

app.post("/api/save-record", async (req, res) => {
  const webhookUrl = process.env.SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    res.status(400).json({
      saved: false,
      message: "SHEETS_WEBHOOK_URL is not configured.",
    });
    return;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const text = await response.text();

    if (!response.ok) {
      throw new Error(text || `Google Sheets webhook failed: ${response.status}`);
    }

    res.json({ saved: true, response: text });
  } catch (error) {
    res.status(502).json({
      saved: false,
      message: error.message,
    });
  }
});

if (isProduction) {
  app.use(express.static(path.join(__dirname, "dist")));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"));
  });
} else {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

app.listen(port, "127.0.0.1", () => {
  console.log(`SP TechDigital Content Engine running at http://127.0.0.1:${port}`);
});

function parseNewsItems(xml) {
  const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  return itemMatches.map((match) => {
    const item = match[1];
    const title = decodeXml(extract(item, "title"));
    const link = decodeXml(extract(item, "link"));
    const pubDate = decodeXml(extract(item, "pubDate"));
    const description = stripHtml(decodeXml(extract(item, "description")));
    return {
      title,
      url: link,
      summary: description || pubDate || "Recent update found through live research.",
      publishedAt: pubDate,
    };
  });
}

function extract(text, tag) {
  const match = text.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
  return match?.[1]?.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "") || "";
}

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", "\"")
    .replaceAll("&#39;", "'");
}

function stripHtml(value) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
