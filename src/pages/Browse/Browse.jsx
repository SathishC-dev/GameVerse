import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getAllGames } from '../../services/games';
import { getCategories } from '../../services/categories';
import GameCard from '../../components/GameCard/GameCard';
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton';

const PAGE_SIZE = 15;

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const platform = searchParams.get('platform') || 'all';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'relevance';
  const [visible, setVisible] = useState(PAGE_SIZE);

  const { data, loading, error } = useFetch(
    () => getAllGames({ platform, category: category || undefined, sortBy: sort }),
    [platform, category, sort]
  );

  const categories = useMemo(() => getCategories(), []);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
    setVisible(PAGE_SIZE);
  }

  return (
    <main className="wrap">
      <div className="page-head">
        <h1>Browse Games</h1>
        <p>Every free-to-play title on GameVerse, filterable by platform, category, and sort order — live from the FreeToGame catalog.</p>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <label htmlFor="platform-filter">Platform</label>
          <select id="platform-filter" value={platform} onChange={(e) => updateParam('platform', e.target.value)}>
            <option value="all">All Platforms</option>
            <option value="pc">PC</option>
            <option value="browser">Browser</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>
          <select id="category-filter" value={category} onChange={(e) => updateParam('category', e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-filter">Sort By</label>
          <select id="sort-filter" value={sort} onChange={(e) => updateParam('sort', e.target.value)}>
            <option value="relevance">Relevance</option>
            <option value="popularity">Popularity</option>
            <option value="release-date">Release Date</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>
      </div>

      {loading && <LoadingSkeleton count={PAGE_SIZE} />}

      {error && (
        <div className="empty-state">
          <h3>Couldn't load games</h3>
          <p>{error.message}</p>
        </div>
      )}

      {data && data.length === 0 && (
        <div className="empty-state">
          <h3>No games matched these filters</h3>
          <p>Try a different platform, category, or sort order.</p>
        </div>
      )}

      {data && data.length > 0 && (
        <>
          <div className="game-grid">
            {data.slice(0, visible).map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
          {visible < data.length && (
            <div className="load-more-wrap">
              <button type="button" className="btn btn-secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Load More ({data.length - visible} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
