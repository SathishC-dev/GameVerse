import { Link } from 'react-router-dom';

const ICONS = {
  sparkle: <path d="m12 2 2.4 6.5L21 9l-5 4.6L17.5 21 12 17.3 6.5 21 8 13.6 3 9l6.6-.5z" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></>,
  shield: <path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6z" />,
  swords: <path d="M13 2 3 14h7l-1 8 10-12h-7z" />,
  bolt: <path d="M13 2 3 14h7l-1 8 10-12h-7z" />,
  racing: <><path d="M5 17h14M6 17V9l1-4h10l1 4v8M9 17v3M15 17v3" /><circle cx="7.5" cy="13" r="1" /><circle cx="16.5" cy="13" r="1" /></>,
  fist: <path d="m3 20 6-11 4 7 3-5 5 9z" />,
  sports: <><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18" /></>,
  card: <path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6" />,
  star: <path d="m12 2 2.9 6 6.6.7-5 4.4 1.4 6.4L12 16.6 6.1 19.5l1.4-6.4-5-4.4L9.1 8Z" />,
  users: <><circle cx="9" cy="8" r="3" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><circle cx="17" cy="8" r="3" opacity="0.6" /></>,
  action: <path d="M13 2 3 14h7l-1 8 10-12h-7z" />,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m14.5 9.5-2 5-5 2 2-5z" /></>,
  orbit: <><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="9" ry="4" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  tent: <path d="M12 4 3 20h18L12 4ZM8 20l4-10 4 10" />,
  skull: <><circle cx="12" cy="10" r="7" /><path d="M9 21v-3M15 21v-3M9 10h.01M15 10h.01" /></>,
  tower: <path d="M6 20V10l6-6 6 6v10M10 20v-6h4v6" />,
  ghost: <path d="M5 20V11a7 7 0 0 1 14 0v9l-2.5-2-2.5 2-2-2-2 2-2.5-2Z" />,
};

export default function CategoryCard({ category, count }) {
  return (
    <Link to={`/browse?category=${category.slug}`} className="cat-card">
      <div className="cat-icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {ICONS[category.icon] || ICONS.star}
        </svg>
      </div>
      <span className="cat-name">{category.name}</span>
      {count !== undefined && <span className="cat-count">{count} games</span>}
    </Link>
  );
}
