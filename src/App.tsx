import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import CollectionPage from './pages/CollectionPage';
import Login from './pages/Login';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import { Toaster } from 'react-hot-toast';
import { useLocation } from 'react-router-dom';
import MobileBottomNav from './components/MobileBottomNav';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isCheckout = location.pathname === '/checkout';
  const isLogin = location.pathname === '/login';
  const hideGlobalLayout = isCheckout || isLogin;

  return (
    <div className="bg-surface font-body text-on-surface">
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#FFFFFF',
            color: '#000000',
            borderRadius: '12px',
            border: '1px solid #000000',
            fontSize: '11px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            padding: '16px 24px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          },
          success: {
            iconTheme: {
              primary: 'transparent',
              secondary: '#000000',
            },
          },
          error: {
            iconTheme: {
              primary: 'transparent',
              secondary: '#000000',
            },
          },
        }}
      />
      {!hideGlobalLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/collection/:category" element={<CollectionPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
      {!hideGlobalLayout && <Footer />}
      {!hideGlobalLayout && <MobileBottomNav />}

      {/* Floating Quick Action (Mobile Only) */}
      {!hideGlobalLayout && (
        <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-white rounded-full flex items-center justify-center editorial-shadow z-50 transition-transform active:scale-90 shadow-lg shadow-primary/30">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </button>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}



export default App;
