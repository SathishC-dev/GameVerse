import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getGamesSorted } from '../../services/games';
import LoadingSkeleton from '../LoadingSkeleton/LoadingSkeleton';
import { coverPalette, formatDate } from '../../utils/format';

export default function FeaturedGames({ limit = 3 }) {
  const { data, loading, error } = useFetch(() => getGamesSorted('release-date'), []);

  return (
    <section className="section" aria-label="New releases">
      <div className="section-head">
        <h2 className="section-title">New Releases</h2>
      </div>

      {loading && <LoadingSkeleton count={limit} variant="release-grid" />}

      {error && (
        <div className="empty-state">
          <h3>Couldn't load new releases</h3>
          <p>{error.message}</p>
        </div>
      )}

      {data && (
        <div className="release-grid">
          {data.slice(0, limit).map((game) => {
            const [c1, c2] = coverPalette(game.title);
            return (
              <article className="release-card" key={game.id}>
                <Link to={`/game/${game.id}`}>
                  <div className="release-media" style={{ '--c1': c1, '--c2': c2 }}>
                    {game.thumbnail && (
                      <img
                        src={game.thumbnail}
                        alt={game.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    )}
                    <span className="new-badge">NEW</span>
                  </div>
                  <div className="release-body">
                    <div className="release-row">
                      <span className="release-tag">{game.genre}</span>
                      <span className="release-date">Released {formatDate(game.release_date)}</span>
                    </div>
                    <div className="release-title">{game.title}</div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
