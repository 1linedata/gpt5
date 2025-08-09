
import fetch from "node-fetch";
export default async function handler(req, res) {
  // Hardcoded API key and endpoints (as requested)
  const GEMINI_API_KEY = "AIzaSyBkgWH8kU3wh5aV4U1a9d0DAHU1HEngZLA";
  // We'll call the external webhook for chat generation (simulate)
  const CHAT_WEBHOOK_URL = "https://aps.aibm.space/webhook/sheet3";
  try {
    const body = req.body || {};
    // Forward the request to the webhook and return the response directly
    const r = await fetch(CHAT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await r.text();
    // Return raw text to frontend
    return res.status(200).send(data);
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
