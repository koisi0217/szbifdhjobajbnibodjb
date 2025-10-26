export default async function handler(req, res) {
  const { user_id } = req.query;

  if (!user_id) {
    return res.status(400).json({ error: "missing user_id" });
  }

  try {
    const response = await fetch(`https://www.mirrativ.com/api/user/profile?user_id=${user_id}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/json",
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: `Mirrativ returned ${response.status}`,
        body: await response.text(),
      });
    }

    const data = await response.json();
    res.setHeader("Access-Control-Allow-Origin", "*"); // CORSを許可
    res.setHeader("Cache-Control", "public, max-age=10"); // キャッシュ（10秒）
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "failed to fetch from Mirrativ", details: err.message });
  }
}
