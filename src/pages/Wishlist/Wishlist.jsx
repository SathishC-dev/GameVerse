import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import GameCard from '../../components/GameCard/GameCard';

export default function Wishlist() {
  const { items } = useWishlist();

  return (
    <main className="wrap">
      <div className="page-head">
        <h1>Your Wishlist</h1>
        <p>{items.length} title{items.length === 1 ? '' : 's'} saved. Wishlist data lives in this browser only.</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any game to save it here.</p>
          <Link to="/browse" className="btn btn-primary" style={{ marginTop: 16 }}>Browse Games</Link>
        </div>
      ) : (
        <section className="section">
          <div className="game-grid">
            {items.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
