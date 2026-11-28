// Asks the portal to start a Razorpay payment for this client's plan. The amount comes from the portal. No Razorpay key is stored here.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const base = String(process.env.ASTRAVA_API_URL || '').replace(/\/$/, '');
  const key = process.env.ASTRAVA_APP_KEY;
  if (!base || !key) return res.status(500).json({ error: 'Site settings missing: add ASTRAVA_API_URL and ASTRAVA_APP_KEY in Vercel.' });
  try {
    const r = await fetch(`${base}/api/app/pay`, { method: 'POST', headers: { 'x-app-key': key }, signal: AbortSignal.timeout(55000) });
    const data = await r.json().catch(() => ({}));
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: 'Could not reach the portal. If it was asleep, wait a minute and try again.' });
  }
};
