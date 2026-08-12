import { useWishlist } from '../../context/WishlistContext';

/**
 * Heart/wishlist toggle button, matches the original `.fav-btn` markup
 * exactly (same class, same icon), now wired to real state.
 */
export default function WishlistButton({ game }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const active = isInWishlist(game.id);

  return (
    <button
      type="button"
      className={`fav-btn${active ? ' active' : ''}`}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(game);
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
      </svg>
    </button>
  );
}
