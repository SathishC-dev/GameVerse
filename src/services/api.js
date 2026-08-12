// Base wrapper around the FreeToGame public API.
// Docs: https://www.freetogame.com/api-doc

export const BASE_URL = 'https://www.freetogame.com/api';

/**
 * Generic GET helper.
 * @param {string} path - path appended to BASE_URL, e.g. '/games'
 * @param {Record<string, string|number|undefined>} [params] - query params
 */
export async function apiGet(path, params = {}) {
  const url = new URL(BASE_URL + path);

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
