/** "PC (Windows)" -> ["PC"], "PC (Windows), Web Browser" -> ["PC", "Browser"] */
export function platformTags(platformString = '') {
  const tags = [];
  const lower = platformString.toLowerCase();
  if (lower.includes('pc')) tags.push('PC');
  if (lower.includes('web') || lower.includes('browser')) tags.push('Browser');
  return tags.length ? tags : [platformString].filter(Boolean);
}

/** Deterministic pseudo-random gradient pair for a title, matching the
 * original design's `--c1/--c2` cover backgrounds. Used as a fallback
 * behind cover art / when an image hasn't loaded yet. */
const PALETTE = [
  ['#7a1f1f', '#160404'],
  ['#2c3630', '#0b0f0d'],
  ['#3a3a3a', '#0a0a0a'],
  ['#6b4a1e', '#140d04'],
  ['#233a2d', '#0a120d'],
  ['#5a1620', '#0d0304'],
  ['#241f3a', '#08060d'],
  ['#26262b', '#08080a'],
  ['#3a3428', '#0a0906'],
  ['#1c2e3d', '#040a0c'],
];

export function coverPalette(seed = '') {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return PALETTE[hash % PALETTE.length];
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function truncate(text = '', max = 120) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}
