export default async function handler(req, res) {
  const { searchParams } = new URL(req.url, `https://${req.headers.host}`);

  const target = new URL('https://www.freetogame.com/api' + (req.query?.path || '/games'));
  searchParams.forEach((value, key) => {
    if (key !== 'path') target.searchParams.set(key, value);
  });

  try {
    const response = await fetch(target.toString(), {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json();
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    res.status(response.status).json(data);
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch from FreeToGame API' });
  }
}