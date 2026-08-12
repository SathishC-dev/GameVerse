import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';
import SearchBar from '../SearchBar/SearchBar';
import { useWishlist } from '../../context/WishlistContext';

export default function Navbar() {
  const { items } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="wrap nav-inner">
        <Link to="/" className="logo" aria-label="GameVerse home">
          <span className="logo-mark">G</span>
          GameVerse
        </Link>

        <nav className={`primary-nav${menuOpen ? ' open' : ''}`} aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Home
          </NavLink>
          <NavLink to="/browse" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Browse
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Categories
          </NavLink>
          <NavLink to="/play-zone" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Play Zone
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            About
          </NavLink>
        </nav>

        <div className="nav-actions">
          <SearchBar />
          <Link to="/wishlist" className="icon-btn" aria-label={`Wishlist (${items.length})`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </Link>
          <button className="avatar-btn" aria-label="Account">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </button>
          <button
            className="icon-btn menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            style={{ display: 'none' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
