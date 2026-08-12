import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getGamesSorted } from '../../services/games';
import GameCard from '../GameCard/GameCard';
import LoadingSkeleton from '../LoadingSkeleton/LoadingSkeleton';

export default function TrendingGames({ limit = 5 }) {
  const { data, loading, error } = useFetch(() => getGamesSorted('popularity'), []);

  return (
    <section className="section" id="trending" aria-label="Trending games">
      <div className="section-head">
        <h2 className="section-title">Trending Games</h2>
        <Link to="/browse?sort=popularity" className="view-all">
          View All
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {loading && <LoadingSkeleton count={limit} />}

      {error && (
        <div className="empty-state">
          <h3>Couldn't load trending games</h3>
          <p>{error.message}</p>
        </div>
      )}

      {data && (
        <div className="game-grid">
          {data.slice(0, limit).map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </section>
  );
}
