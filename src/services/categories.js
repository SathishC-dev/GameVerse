// FreeToGame's API does not expose a "list categories" endpoint, so the
// catalog of browsable categories (matching ?category= values it accepts)
// is defined here. Icons reuse the same stroke-based SVG language as the
// rest of the design.

export const CATEGORIES = [
  { slug: 'mmorpg', name: 'MMORPG', icon: 'sparkle' },
  { slug: 'shooter', name: 'Shooter', icon: 'target' },
  { slug: 'strategy', name: 'Strategy', icon: 'shield' },
  { slug: 'moba', name: 'MOBA', icon: 'swords' },
  { slug: 'battle-royale', name: 'Battle Royale', icon: 'bolt' },
  { slug: 'racing', name: 'Racing', icon: 'racing' },
  { slug: 'fighting', name: 'Fighting', icon: 'fist' },
  { slug: 'sports', name: 'Sports', icon: 'sports' },
  { slug: 'card', name: 'Card Game', icon: 'card' },
  { slug: 'fantasy', name: 'Fantasy', icon: 'star' },
  { slug: 'social', name: 'Social', icon: 'users' },
  { slug: 'action', name: 'Action', icon: 'action' },
  { slug: 'action-rpg', name: 'Action RPG', icon: 'compass' },
  { slug: 'mmofps', name: 'MMOFPS', icon: 'target' },
  { slug: 'mmotps', name: 'MMOTPS', icon: 'target' },
  { slug: 'anime', name: 'Anime', icon: 'star' },
  { slug: 'space', name: 'Space', icon: 'orbit' },
  { slug: 'open-world', name: 'Open World', icon: 'globe' },
  { slug: 'survival', name: 'Survival', icon: 'tent' },
  { slug: 'pvp', name: 'PvP', icon: 'swords' },
  { slug: 'pve', name: 'PvE', icon: 'shield' },
  { slug: 'zombie', name: 'Zombie', icon: 'skull' },
  { slug: 'tower-defense', name: 'Tower Defense', icon: 'tower' },
  { slug: 'horror', name: 'Horror', icon: 'ghost' },
  { slug: 'military', name: 'Military', icon: 'shield' },
];

export function getCategories() {
  return CATEGORIES;
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}
