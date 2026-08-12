# GameVerse — Free Game Store

A full React (Vite) implementation of the GameVerse design, wired up to the
live [FreeToGame API](https://www.freetogame.com/api-doc). The original
visual design (colors, fonts, spacing, `radius: 0` aesthetic) is preserved
exactly — `src/styles/base.css` is the original stylesheet copied verbatim,
class for class. `src/styles/extend.css` only *adds* rules for new screens
(Browse filters, Game Details, Play Zone, etc.) using the same design tokens;
nothing in the original CSS was changed.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's inside

- **Home** — hero, featured categories, trending games (live, sorted by
  popularity), new releases (live, sorted by release date), promo banner,
  news, newsletter form.
- **Browse** — full catalog with platform / category / sort filters and
  "load more" pagination, all backed by `GET /api/games`.
- **Categories** — the full FreeToGame category taxonomy as clickable cards.
- **Game Details** (`/game/:id`) — full profile via `GET /api/game?id=`,
  including screenshots and minimum system requirements.
- **Search** — debounced client-side search across titles/genres/descriptions.
- **Wishlist** — heart any game card to save it; persisted to
  `localStorage`, no login required.
- **Play Zone** — four playable mini-games built with plain React + Canvas:
  Snake, Tic Tac Toe, Dino Runner, Flappy Bird.
- **About**, **404** — static pages matching the design language.

## Project structure

```
src/
├── components/     Navbar, Footer, HeroBanner, GameCard, FeaturedGames,
│                   TrendingGames, CategoryCard, SearchBar, WishlistButton,
│                   PlayZoneCard, LoadingSkeleton
├── pages/          Home, Browse, Categories, GameDetails, Search,
│                   Wishlist, PlayZone, About, NotFound
├── mini-games/      Snake, TicTacToe, DinoRunner, FlappyBird
├── services/        api.js, games.js, categories.js, search.js
├── hooks/           useFetch.js, useDebounce.js
├── context/         WishlistContext.jsx
├── utils/           format.js
├── routes/          AppRoutes.jsx
├── styles/          base.css (original, untouched), extend.css (additive)
├── App.jsx
└── main.jsx
```

## Notes

- The FreeToGame API has no free-text search endpoint or category-count
  endpoint, so `Search` filters the full catalog client-side, and
  `services/categories.js` defines the static (but accurate) list of
  category slugs the API accepts.
- Star ratings aren't provided by the API, so `GameCard` derives a
  deterministic 4.0–4.9 display rating from each game's id, purely to match
  the original card design — swap this out if you wire up real reviews.
