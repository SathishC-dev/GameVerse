// Base wrapper around the FreeToGame public API.
// Docs: https://www.freetogame.com/api-doc
//
// Requests are routed through our own /api/games serverless function
// (see /api/games.js at the project root) instead of calling
// freetogame.com directly from the browser, since that API fails/CORS-blocks
// when called client-side from a deployed (non-localhost) origin.

export const BASE_URL = '/api/games?path=';

/**
 * Generic GET helper.
 * @param {string} path - path appended to the FreeToGame API, e.g. '/games'
 * @param {Record<string, string|number|undefined>} [params] - query params
 */
export async function apiGet(path, params = {}) {
  const url = new URL(BASE_URL + encodeURIComponent(path), window.location.origin);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const res = await fetch(url.toString(), {
    headers: { Accept: 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`FreeToGame API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}