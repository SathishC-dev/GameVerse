import { apiGet } from './api';
import { getAllGames } from './games';

/**
 * FreeToGame has no free-text search endpoint, so we fetch the full
 * (relevance sorted) catalog once and filter client-side by title/genre.
 * @param {string} query
 */
export async function searchGames(query) {
  const games = await getAllGames({ sortBy: 'relevance' });
  const q = query.trim().toLowerCase();
  if (!q) return games;

  return games.filter((game) =>
    game.title?.toLowerCase().includes(q) ||
    game.genre?.toLowerCase().includes(q) ||
    game.short_description?.toLowerCase().includes(q)
  );
}

/**
 * Advanced filter: combine a tag (category) with a platform via
 * GET /api/filter?tag=&platform=
 */
export function advancedFilter({ tag, platform } = {}) {
  return apiGet('/filter', { tag, platform });
}
