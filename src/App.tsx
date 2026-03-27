import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import CollectionPage from './pages/CollectionPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="bg-surface font-body text-on-surface">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/collection/:category" element={<CollectionPage />} />
        </Routes>
        <Footer />
        
        {/* Floating Quick Action (Mobile Only) */}
        <button className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-white rounded-full flex items-center justify-center editorial-shadow z-50 transition-transform active:scale-90 shadow-lg shadow-primary/30">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </button>
      </div>
    </BrowserRouter>
  );
}

export default App;
