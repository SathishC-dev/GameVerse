/**
 * Renders `count` skeleton placeholders shaped like `.game-card` so
 * layout doesn't shift once real data arrives.
 */
export default function LoadingSkeleton({ count = 10, variant = 'game-grid' }) {
  const items = Array.from({ length: count });

  if (variant === 'release-grid') {
    return (
      <div className="release-grid">
        {items.map((_, i) => (
          <div className="release-card skeleton-card" key={i}>
            <div className="release-media skeleton" />
            <div className="release-body">
              <div className="skeleton skeleton-line short" />
              <div className="skeleton skeleton-line" style={{ width: '70%' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="game-grid">
      {items.map((_, i) => (
        <div className="game-card skeleton-card" key={i}>
          <div className="game-cover skeleton-cover skeleton" />
          <div className="game-meta">
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line" style={{ width: '80%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
