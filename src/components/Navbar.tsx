import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl">
      <nav className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
        <Link className="text-2xl font-extrabold tracking-tighter text-slate-900 outline-none" to="/">Vibrant Editorial</Link>
        <div className="hidden md:flex items-center gap-8">
          <Link className="text-slate-600 font-medium hover:text-blue-600 transition-colors duration-200" to="/collection">Categories</Link>
          <Link className="text-blue-700 border-b-2 border-blue-700 pb-1 font-bold hover:text-blue-600 transition-colors duration-200" to="/collection">Dress Collection</Link>
          <Link className="text-slate-600 font-medium hover:text-blue-600 transition-colors duration-200" to="/">Men</Link>
          <Link className="text-slate-600 font-medium hover:text-blue-600 transition-colors duration-200" to="/">Women</Link>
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
            <button className="hover:text-blue-600 transition-transform active:scale-90">
              <span className="material-symbols-outlined">person</span>
            </button>
            <button className="hover:text-blue-600 transition-transform active:scale-90">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <button className="relative hover:text-blue-600 transition-transform active:scale-90">
              <span className="material-symbols-outlined">shopping_bag</span>
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">3</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
