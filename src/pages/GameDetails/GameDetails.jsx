import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getGameDetails } from '../../services/games';
import WishlistButton from '../../components/WishlistButton/WishlistButton';
import { formatDate, platformTags } from '../../utils/format';


const heroStyles = `
/* ===== Hero banner layout ===== */

.details-hero {
  display: flex;
  width: 100%;
  height: 320px;
  background: #0a0a0a;
  border-radius: 0;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

/* LEFT: full-bleed image side */
.details-cover {
  position: relative;
  flex: 0 0 46%;
  overflow: hidden;
}

.details-cover-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.5s ease;
}

.details-cover:hover .details-cover-img {
  transform: scale(1.03);
}

/* dark gradient so overlaid text stays readable */
.details-cover-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.4) 30%,
    rgba(0, 0, 0, 0) 60%
  );
}

.details-cover-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(6px);
  color: #000;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 5px 10px;
  border-radius: 0;
  z-index: 2;
}

.details-cover-overlay {
  position: absolute;
  left: 20px;
  bottom: 20px;
  right: 20px;
  z-index: 2;
}

.details-cover-title {
  font-family: var(--font-heading);
  font-size: clamp(1.3rem, 2.4vw, 1.9rem);
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: #fff;
  margin: 0 0 4px;
  line-height: 1.15;
}

.details-cover-genre {
  display: block;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

/* RIGHT: content panel */
.details-panel {
  flex: 0 0 54%;
  background: linear-gradient(180deg, #0f0f0f 0%, #0a0a0a 100%);
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.details-panel-eyebrow {
  color: var(--text-muted, #888);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 10px;
}

.details-panel-title {
  font-family: var(--font-heading);
  font-size: clamp(1.3rem, 1.8vw, 1.7rem);
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: #fff;
  margin: 0 0 12px;
  line-height: 1.15;
}

.details-panel-desc {
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.88rem;
  line-height: 1.6;
  margin-bottom: 22px;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.details-panel-cta {
  display: flex;
  align-items: center;
  gap: 18px;
}

.btn-primary {
  transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
  border-radius: 0;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(255, 255, 255, 0.12);
}

.btn-link {
  color: #fff;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 0.03em;
  text-decoration: none;
  transition: opacity 0.2s ease;
  opacity: 0.8;
}

.btn-link:hover {
  opacity: 1;
  text-decoration: underline;
}

.details-hero {
  margin-top: 24px;
}

/* ===== Responsive: stack on smaller screens ===== */
@media (max-width: 900px) {
  .details-hero {
    flex-direction: column;
    height: auto;
    border-radius: 0;
  }

  .details-cover {
    flex: none;
    height: 42vh;
    min-height: 260px;
  }

  .details-panel {
    flex: none;
    padding: 28px 20px;
  }
}
`;


export default function GameDetails() {
  const { id } = useParams();
  const { data: game, loading, error } = useFetch(() => getGameDetails(id), [id]);


  if (loading) {
    return (
      <main className="wrap">
        <style>{heroStyles}</style>
        <div className="details-hero">
          <div className="details-cover skeleton" />
          <div className="details-body">
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line" style={{ width: '60%' }} />
            <div className="skeleton skeleton-line" style={{ width: '90%' }} />
          </div>
        </div>
      </main>
    );
  }


  if (error || !game || !game.id) {
    return (
      <main className="wrap">
        <div className="notfound">
          <div className="code">404</div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            Game Not Found
          </h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '42ch' }}>
            {error ? "Couldn't load this game right now. Please try again later." : "This title doesn't exist, or may have been removed from the catalog."}
          </p>
          <Link to="/browse" className="btn btn-primary" style={{ marginTop: 12 }}>Browse Games</Link>
        </div>
      </main>
    );
  }


  const tags = platformTags(game.platform);
  const reqs = game.minimum_system_requirements;
  // The API doesn't always populate every link field for every title, so
  // fall back through the alternatives rather than risk an href-less <a>
  // (which renders but silently does nothing when clicked).
  const playUrl = game.game_url || game.freetogame_profile_url || null;


  return (
    <main>
      <style>{heroStyles}</style>

      {/* HERO BANNER */}
      <div className="wrap">
        <div className="details-hero">
          <div className="details-cover">
            {game.thumbnail && (
              <img src={game.thumbnail} alt={game.title} className="details-cover-img" />
            )}
            <div className="details-cover-scrim" />

            <span className="details-cover-badge">Featured Title</span>

            <WishlistButton game={game} />

            <div className="details-cover-overlay">
              <h1 className="details-cover-title">{game.title}</h1>
              <span className="details-cover-genre">{game.genre}</span>
            </div>
          </div>

          <div className="details-panel">
            <span className="details-panel-eyebrow">Game Details</span>
            <h2 className="details-panel-title">{game.title}</h2>
            <p className="details-panel-desc">
              {game.description || game.short_description}
            </p>

            <div className="details-panel-cta">
              {playUrl ? (
                <a
                  href={playUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Play Now
                </a>
              ) : (
                <span className="btn btn-primary" aria-disabled="true" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                  Link Unavailable
                </span>
              )}
              <Link to="/browse" className="btn btn-link">Back to Browse</Link>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILS BODY */}
      <div className="wrap">
        <div className="details-specs">
          <div><strong>Publisher</strong>{game.publisher || '-'}</div>
          <div><strong>Developer</strong>{game.developer || '-'}</div>
          <div><strong>Release Date</strong>{formatDate(game.release_date)}</div>
          <div><strong>Platform</strong>{tags.length > 0 ? tags.join(', ') : (game.platform || '-')}</div>
        </div>

        {game.screenshots && game.screenshots.length > 0 && (
          <section className="section" aria-label="Screenshots">
            <div className="section-head">
              <h2 className="section-title">Screenshots</h2>
            </div>
            <div className="screenshot-grid">
              {game.screenshots.map((shot) => (
                <img key={shot.id} src={shot.image} alt={`${game.title} screenshot`} loading="lazy" />
              ))}
            </div>
          </section>
        )}

        {reqs && (
          <section className="section" aria-label="System requirements">
            <div className="section-head">
              <h2 className="section-title">System Requirements</h2>
            </div>
            <div className="reqs-grid">
              <div className="reqs-col">
                <h4>Minimum</h4>
                <p>
                  {reqs.os && `OS: ${reqs.os}\n`}
                  {reqs.processor && `Processor: ${reqs.processor}\n`}
                  {reqs.memory && `Memory: ${reqs.memory}\n`}
                  {reqs.graphics && `Graphics: ${reqs.graphics}\n`}
                  {reqs.storage && `Storage: ${reqs.storage}`}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}