export default async function handler(req, res) {
  try {
    const response = await fetch("https://the-roofers-desk-api.com/v1/claims", {
      headers: {
        Authorization: `Bearer ${process.env.PARTNER_API_KEY}`,
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "Upstream API error" });
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
