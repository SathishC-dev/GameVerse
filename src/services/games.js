import { apiGet } from './api';

/**
 * Get all games, optionally filtered/sorted.
 * @param {{ platform?: 'pc'|'browser'|'all', category?: string, sortBy?: 'popularity'|'release-date'|'alphabetical'|'relevance' }} [options]
 */
export function getAllGames({ platform, category, sortBy } = {}) {
  return apiGet('/games', {
    platform,
    category,
    'sort-by': sortBy,
  });
}

/**
 * Get a single game's full details by id.
 * @param {string|number} id
 */
export function getGameDetails(id) {
  return apiGet('/game', { id });
}

/** Convenience: games for a given platform. */
export function getGamesByPlatform(platform) {
  return apiGet('/games', { platform });
}

/** Convenience: games sorted a given way. */
export function getGamesSorted(sortBy) {
  return apiGet('/games', { 'sort-by': sortBy });
}

/** Convenience: games within a category. */
export function getGamesByCategory(category) {
  return apiGet('/games', { category });
}

/** Advanced filter endpoint: tag + platform. */
export function getFilteredGames({ tag, platform } = {}) {
  return apiGet('/filter', { tag, platform });
}
