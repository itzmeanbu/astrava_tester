// Asks the Astrava portal "is this client paid or locked?". The secret app key lives ONLY here (Vercel settings), never in the web page.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const base = String(process.env.ASTRAVA_API_URL || '').replace(/\/$/, '');
  const key = process.env.ASTRAVA_APP_KEY;
  if (!base || !key) return res.status(500).json({ error: 'Site settings missing: add ASTRAVA_API_URL and ASTRAVA_APP_KEY in Vercel.' });
  try {
    const r = await fetch(`${base}/api/app/status`, { headers: { 'x-app-key': key }, signal: AbortSignal.timeout(55000) });
    const data = await r.json().catch(() => ({}));
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: 'Could not reach the portal. If it was asleep, wait a minute and try again.' });
  }
};
