// Live "Latest Gaming News" feed.
//
// Browsers can't fetch these publisher RSS feeds directly (no CORS headers),
// so each feed is routed through the free rss2json proxy, which converts
// RSS -> JSON and adds the necessary CORS headers. No API key required.
//
// GNews (https://gnews.io) is optional: it needs an API key, so it's only
// queried if VITE_GNEWS_API_KEY is set in your environment (see .env.example).

const RSS_TO_JSON_ENDPOINT = 'https://api.rss2json.com/v1/api.json';

const RSS_SOURCES = [
  { name: 'IGN', url: 'https://feeds.ign.com/ign/games' },
  { name: 'PC Gamer', url: 'https://www.pcgamer.com/rss/' },
  { name: 'GameSpot', url: 'https://www.gamespot.com/feeds/news/' },
  { name: 'Eurogamer', url: 'https://www.eurogamer.net/feed' },
];

const GNEWS_ENDPOINT = 'https://gnews.io/api/v4/search';
// Vite exposes only vars prefixed with VITE_ to client code.
const GNEWS_API_KEY = import.meta.env?.VITE_GNEWS_API_KEY;

/** Strip HTML tags/entities so RSS descriptions render as plain text. */
function stripHtml(html = '') {
  const text = html.replace(/<[^>]*>/g, ' ');
  const div = typeof document !== 'undefined' ? document.createElement('div') : null;
  if (div) {
    div.innerHTML = text;
    return div.textContent.replace(/\s+/g, ' ').trim();
  }
  return text.replace(/\s+/g, ' ').trim();
}

/** Pull the first <img> src out of an HTML blob, used as a thumbnail fallback. */
function extractImageFromHtml(html = '') {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : null;
}

async function fetchRssSource({ name, url }) {
  const proxyUrl = `${RSS_TO_JSON_ENDPOINT}?rss_url=${encodeURIComponent(url)}&count=10`;

  const res = await fetch(proxyUrl);
  if (!res.ok) {
    throw new Error(`${name} feed error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  if (data.status !== 'ok' || !Array.isArray(data.items)) {
    throw new Error(`${name} feed returned no items`);
  }

  return data.items.map((item) => ({
    id: item.guid || item.link,
    source: name,
    title: item.title,
    description: stripHtml(item.description || item.content || '').slice(0, 160),
    link: item.link,
    image: item.thumbnail || item.enclosure?.link || extractImageFromHtml(item.description || ''),
    publishedAt: item.pubDate ? new Date(item.pubDate) : null,
  }));
}

async function fetchGNews() {
  if (!GNEWS_API_KEY) return [];

  const url = new URL(GNEWS_ENDPOINT);
  url.searchParams.set('q', 'gaming');
  url.searchParams.set('lang', 'en');
  url.searchParams.set('max', '10');
  url.searchParams.set('apikey', GNEWS_API_KEY);

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`GNews error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return (data.articles || []).map((article) => ({
    id: article.url,
    source: article.source?.name || 'GNews',
    title: article.title,
    description: (article.description || '').slice(0, 160),
    link: article.url,
    image: article.image || null,
    publishedAt: article.publishedAt ? new Date(article.publishedAt) : null,
  }));
}

/**
 * Fetches and merges gaming headlines from IGN, PC Gamer, GameSpot,
 * Eurogamer, and (if configured) GNews.
 *
 * Individual source failures are swallowed so one dead feed doesn't take
 * down the whole section; only throws if every source fails.
 *
 * @param {{ limit?: number }} [options]
 * @returns {Promise<Array<{id:string,source:string,title:string,description:string,link:string,image:?string,publishedAt:?Date}>>}
 */
export async function getGamingNews({ limit = 6 } = {}) {
  const results = await Promise.allSettled([
    ...RSS_SOURCES.map(fetchRssSource),
    fetchGNews(),
  ]);

  const items = results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value);

  if (items.length === 0) {
    throw new Error('All gaming news sources failed to load');
  }

  // De-dupe (same story often gets syndicated) and sort newest first.
  const seen = new Set();
  const deduped = items.filter((item) => {
    const key = item.title?.trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  deduped.sort((a, b) => (b.publishedAt?.getTime() || 0) - (a.publishedAt?.getTime() || 0));

  return deduped.slice(0, limit);
}
