import { useEffect, useState } from 'react';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import TrendingGames from '../../components/TrendingGames/TrendingGames';
import FeaturedGames from '../../components/FeaturedGames/FeaturedGames';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import { getCategories } from '../../services/categories';
import { getAllGames } from '../../services/games';
import { getGamingNews } from '../../services/news';
import { useWishlist } from '../../context/WishlistContext';

const FEATURED_CATEGORIES = getCategories().slice(0, 8);
const FALLBACK_MEDIA_COLORS = [
  { '--c1': '#5a1420', '--c2': '#0d0304' },
  { '--c1': '#c9a227', '--c2': '#191203' },
  { '--c1': '#6b3a12', '--c2': '#120a03' },
];

export default function Home() {
  const [featuredGame, setFeaturedGame] = useState(null);
  const [mustPlayGame, setMustPlayGame] = useState(null);
  const [promoGame, setPromoGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [news, setNews] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsError, setNewsError] = useState(null);
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    getAllGames({ sortBy: 'popularity' }).then((games) => {
      if (games && games.length > 0) {
        setFeaturedGame(games[0]);
        // Pick a different title for "Must Play of the Year" so it's not
        // just repeating the top banner. Falls back to games[0] if the
        // list only has one entry.
        setMustPlayGame(games[1] || games[0]);
        // And a third pick for the wishlist promo block below.
        setPromoGame(games[2] || games[0]);
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let cancelled = false;

    getGamingNews({ limit: 6 })
      .then((items) => {
        if (!cancelled) setNews(items);
      })
      .catch((err) => {
        if (!cancelled) setNewsError(err);
      })
      .finally(() => {
        if (!cancelled) setNewsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <main className="wrap">
        {!loading && featuredGame && (
          <HeroBanner
            image={featuredGame.thumbnail}
            badge="FEATURED TITLE"
            mediaTitle={featuredGame.title}
            mediaSubtitle={featuredGame.genre}
            eyebrow="Most Popular"
            heading={featuredGame.title}
            description={featuredGame.short_description}
            primaryCta={{ label: 'Play Now', to: `/game/${featuredGame.id}` }}
            secondaryCta={{ label: 'Learn More', to: '/about' }}
          />
        )}

        <section className="section" id="categories" aria-label="Featured categories">
          <div className="section-head">
            <h2 className="section-title">Featured Categories</h2>
          </div>
          <div className="cat-grid">
            {FEATURED_CATEGORIES.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </section>

        <TrendingGames limit={5} />
        <FeaturedGames limit={3} />

        {!loading && mustPlayGame && (
          <HeroBanner
            image={mustPlayGame.thumbnail}
            badge="MUST PLAY OF THE YEAR"
            mediaTitle={mustPlayGame.title}
            mediaSubtitle={mustPlayGame.genre}
            eyebrow="Must Play of the Year"
            heading={mustPlayGame.title}
            description={mustPlayGame.short_description}
            primaryCta={{ label: 'Play Now', to: `/game/${mustPlayGame.id}` }}
            secondaryCta={{ label: 'Learn More', to: '/about' }}
            headingLevel="h2"
          />
        )}

        {!loading && promoGame && (
          <section className="section">
            <div
              className="promo"
              style={
                promoGame.thumbnail
                  ? {
                      backgroundImage: `linear-gradient(rgba(10,10,10,0.55), rgba(10,10,10,0.85)), url(${promoGame.thumbnail})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }
                  : undefined
              }
            >
              <div className="promo-title">{promoGame.title}</div>
              <div className="promo-sub">{promoGame.genre}</div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => toggleWishlist(promoGame)}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill={isInWishlist(promoGame.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
                </svg>
                {isInWishlist(promoGame.id) ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </section>
        )}

        <section className="section" aria-label="Latest gaming news">
          <div className="section-head">
            <h2 className="section-title">Latest Gaming News</h2>
          </div>

          {newsLoading && (
            <div className="news-grid">
              {FALLBACK_MEDIA_COLORS.map((colors, i) => (
                <article className="news-card" key={i}>
                  <div className="news-media" style={colors} />
                  <div className="news-body">
                    <div className="news-title">Loading headlines…</div>
                    <p className="news-desc">Fetching the latest stories from IGN, PC Gamer, GameSpot and Eurogamer.</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!newsLoading && newsError && (
            <p className="news-desc">
              Couldn't load gaming news right now. Please try again later.
            </p>
          )}

          {!newsLoading && !newsError && (
            <div className="news-grid">
              {news.map((item, i) => (
                <article className="news-card" key={item.id}>
                  {item.image ? (
                    <div className="news-media">
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.remove();
                        }}
                      />
                    </div>
                  ) : (
                    <div className="news-media" style={FALLBACK_MEDIA_COLORS[i % FALLBACK_MEDIA_COLORS.length]} />
                  )}
                  <div className="news-body">
                    <div className="news-source">{item.source}</div>
                    <div className="news-title">{item.title}</div>
                    <p className="news-desc">{item.description}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="read-more">
                      Read More
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10" /></svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <Newsletter />
    </>
  );
}

function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      </div>
      <h2>Never Miss a New Release</h2>
      <p>Subscribe to our newsletter and get exclusive early access to game trials, pre-order bonuses, and special community events.</p>
      <form
        className="newsletter-form"
        onSubmit={(e) => {
          e.preventDefault();
          e.target.querySelector('input').value = '';
          alert('Thanks for subscribing!');
        }}
      >
        <input type="email" required placeholder="Enter your email address" aria-label="Email address" />
        <button type="submit" className="btn btn-primary">Subscribe Now</button>
      </form>
      <p className="newsletter-fine">
        By subscribing you agree to our <a href="#">Privacy Policy</a> and <a href="#">Terms of Service</a>
      </p>
    </section>
  );
}