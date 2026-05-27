export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ saved: false, message: "Method not allowed." });
    return;
  }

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

    res.status(200).json({ saved: true, response: text });
  } catch (error) {
    res.status(502).json({
      saved: false,
      message: error.message,
    });
  }
}
