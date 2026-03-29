import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAppContext } from '../lib/AppContext';
import { useCartStore } from '../store/useCartStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { insforge } from '../lib/insforge';

export default function Navbar() {
  const { isLoggedIn } = useAppContext();
  const cartItems = useCartStore(state => state.items.reduce((total, item) => total + item.quantity, 0));
  const favoriteItems = useFavoritesStore(state => state.items.length);
  const navigate = useNavigate();
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await insforge.database.from('products').select('category');
      if (data) {
        const uniqueCategories = Array.from(new Set(data.map(p => p.category).filter(Boolean)));
        setCategories(uniqueCategories);
      }
    };
    fetchCategories();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl">
      <nav className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
        <Link className="text-2xl font-extrabold tracking-tighter text-slate-900 outline-none" to="/">Vibrant Editorial</Link>
        <div className="hidden md:flex items-center gap-8">
          <Link className="nav-link" to="/collection/new-in">New In</Link>
          <Link className="nav-link" to="/collection/floral-collection">Dress Collection</Link>
          <Link className="nav-link" to="/collection/eid-luxe">Eid Luxe</Link>
          <Link className="nav-link" to="/collection/modern-pret">Pret</Link>
          <Link className="nav-link" to="/collection/unstitched">Unstitched</Link>
          <Link className="text-blue-700 border-b-2 border-blue-700 pb-1 font-bold hover:text-blue-600 transition-colors duration-200" to="/collection">All</Link>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-full">
            <span className="material-symbols-outlined text-on-surface-variant text-xl">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 text-sm w-48 font-medium outline-none"
              placeholder="Search trends..."
              type="text"
            />
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/cart')}
              className="relative hover:text-blue-600 transition-transform active:scale-90"
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartItems}
                </span>
              )}
            </button>
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => navigate('/profile')}
                  className="hover:text-blue-600 transition-transform active:scale-90"
                >
                  <span className="material-symbols-outlined">person</span>
                </button>
                <button
                  onClick={() => navigate('/favorites')}
                  className="relative hover:text-blue-600 transition-transform active:scale-90"
                >
                  <span className="material-symbols-outlined">favorite</span>
                  {favoriteItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {favoriteItems}
                    </span>
                  )}
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="text-sm font-bold bg-primary text-on-primary px-6 py-2.5 rounded-full hover:shadow-lg transition-all active:scale-95"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
