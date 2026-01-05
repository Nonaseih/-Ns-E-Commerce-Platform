import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout';
import HomePage from './pages/HomePage';
import NewDrops from './pages/NewDrops';
import Trending from './pages/Trending';
import PremiumBrands from './pages/PremiumBrands';
import VIPAccess from './pages/VIPAccess';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Account from './pages/Account';
import CategoryPage from './pages/CategoryPage';

/**
 * Main App Component
 * Gen Z Premium E-commerce Platform
 */
function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/new-drops" element={<NewDrops />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/premium-brands" element={<PremiumBrands />} />
          <Route path="/vip-access" element={<VIPAccess />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="/category/:category" element={<CategoryPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
