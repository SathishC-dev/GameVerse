import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import Browse from '../pages/Browse/Browse';
import Categories from '../pages/Categories/Categories';
import GameDetails from '../pages/GameDetails/GameDetails';
import Search from '../pages/Search/Search';
import Wishlist from '../pages/Wishlist/Wishlist';
import PlayZone from '../pages/PlayZone/PlayZone';
import About from '../pages/About/About';
import NotFound from '../pages/NotFound/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/game/:id" element={<GameDetails />} />
      <Route path="/search" element={<Search />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/play-zone" element={<PlayZone />} />
      <Route path="/play-zone/:slug" element={<PlayZone />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
