import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

/**
 * Matches the original `.search-box` markup exactly. In the Navbar it
 * submits to /search?q=...; it can also be controlled externally
 * (e.g. from the Search page) via value/onChange props.
 */
export default function SearchBar({ value, onChange, placeholder = 'Search games…', autoFocus = false }) {
  const navigate = useNavigate();
  const [internalValue, setInternalValue] = useState('');
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  function handleChange(e) {
    const next = e.target.value;
    if (isControlled) {
      onChange?.(next);
    } else {
      setInternalValue(next);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isControlled) {
      navigate(`/search?q=${encodeURIComponent(currentValue)}`);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          placeholder={placeholder}
          aria-label="Search games"
          value={currentValue}
          onChange={handleChange}
          autoFocus={autoFocus}
        />
      </label>
    </form>
  );
}
