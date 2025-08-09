
import fetch from "node-fetch";
export default async function handler(req, res) {
  const URL = "https://aps.aibm.space/webhook/sheet5";
  try {
    const r = await fetch(URL, { method: req.method || "GET", headers: { "Content-Type": "application/json" }, body: JSON.stringify(req.body || {}) });
    const data = await r.text();
    return res.status(200).send(data);
  } catch(e) {
    return res.status(500).json({ error: String(e) });
  }
}
