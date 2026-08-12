import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import AppRoutes from './routes/AppRoutes';
import { WishlistProvider } from './context/WishlistContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <WishlistProvider>
      <ScrollToTop />
      <Navbar />
      <AppRoutes />
      <Footer />
    </WishlistProvider>
  );
}
