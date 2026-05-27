function extract(text, tag) {
  const match = text.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
  return match?.[1]?.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "") || "";
}

function decodeXml(value = "") {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", "\"")
    .replaceAll("&#39;", "'");
}

function stripHtml(value = "") {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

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

export default async function handler(req, res) {
  const query =
    req.query?.q ||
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

    res.status(200).json({ sources, notes });
  } catch (error) {
    res.status(502).json({
      error: "Research unavailable",
      message: error.message,
      sources: [],
      notes: "",
    });
  }
}
