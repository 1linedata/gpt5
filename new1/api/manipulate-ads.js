
import fetch from "node-fetch";
export default async function handler(req, res) {
  const MANIPULATE_ADS_WEBHOOK_URL = "https://aps.aibm.space/webhook/sheet4";
  try {
    const body = req.body || {};
    const r = await fetch(MANIPULATE_ADS_WEBHOOK_URL, {
      method: req.method || "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    });
    const data = await r.text();
    return res.status(200).send(data);
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
