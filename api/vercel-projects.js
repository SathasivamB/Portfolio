export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Verify admin Supabase session when Supabase is configured on the server
  const supabaseUrl = process.env.SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.REACT_APP_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseAnonKey) {
    const authHeader = req.headers.authorization || '';
    const jwt = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    if (!jwt) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }

    try {
      const userRes = await fetch(`${supabaseUrl.replace(/\/$/, '')}/auth/v1/user`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
          apikey: supabaseAnonKey
        }
      });
      if (!userRes.ok) {
        return res.status(401).json({ error: 'Invalid or expired admin session.' });
      }
    } catch {
      return res.status(502).json({ error: 'Could not verify admin session.' });
    }
  }

  const headerToken = typeof req.headers['x-vercel-token'] === 'string' ? req.headers['x-vercel-token'].trim() : '';
  const vercelToken = process.env.VERCEL_TOKEN || headerToken;

  if (!vercelToken) {
    return res.status(400).json({
      error: 'Vercel token is not configured. Set VERCEL_TOKEN in Vercel Environment Variables or enter a token in Settings.'
    });
  }

  try {
    const upstream = await fetch('https://api.vercel.com/v9/projects', {
      headers: {
        Authorization: `Bearer ${vercelToken}`
      }
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: `Vercel API returned status ${upstream.status}: ${upstream.statusText}`
      });
    }

    const data = await upstream.json();
    const projects = Array.isArray(data.projects)
      ? data.projects.map((vp) => ({
          id: vp.id,
          name: vp.name,
          framework: vp.framework || 'react',
          url: vp.targets?.production?.url
            ? `https://${vp.targets.production.url}`
            : `https://${vp.name}.vercel.app`,
          updatedAt: vp.updatedAt || Date.now(),
          status: 'READY'
        }))
      : [];

    return res.status(200).json({ projects });
  } catch (err) {
    return res.status(500).json({
      error: err.message || 'Failed to fetch projects from Vercel API.'
    });
  }
}
