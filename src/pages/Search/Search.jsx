import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../../components/SearchBar/SearchBar';
import GameCard from '../../components/GameCard/GameCard';
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton';
import { useDebounce } from '../../hooks/useDebounce';
import { searchGames } from '../../services/search';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const debouncedQuery = useDebounce(query, 350);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setSearchParams(debouncedQuery ? { q: debouncedQuery } : {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    searchGames(debouncedQuery)
      .then((data) => { if (!cancelled) setResults(data); })
      .catch((err) => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [debouncedQuery]);

  return (
    <main className="wrap">
      <div className="page-head">
        <h1>Search</h1>
        <p>Search across every title, genre, and description in the GameVerse catalog.</p>
      </div>

      <div className="search-page-bar">
        <SearchBar value={query} onChange={setQuery} placeholder="Search by title, genre, or keyword…" autoFocus />
      </div>

      {loading && <LoadingSkeleton count={10} />}

      {error && (
        <div className="empty-state">
          <h3>Search failed</h3>
          <p>{error.message}</p>
        </div>
      )}

      {!loading && results && results.length === 0 && (
        <div className="empty-state">
          <h3>No games found{debouncedQuery ? ` for "${debouncedQuery}"` : ''}</h3>
          <p>Try a broader term, or browse by category instead.</p>
        </div>
      )}

      {!loading && results && results.length > 0 && (
        <div className="game-grid">
          {results.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </main>
  );
}
