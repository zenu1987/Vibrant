import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      {/* 1. Hero Section */}
      <section className="relative h-screen w-full flex items-center px-8 md:px-24 bg-surface-container-low overflow-hidden snap-start snap-always">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="Stunning model in a deep emerald green flowing silk dress"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZXyIpHTNzUZ5BtbkiFzlHjZd0ehGqEFW77S2H087ClAvqubDEfNY7f2B387eU7Y9TKdOnl9STJYYQWViaHfILoQi1ceyWWLChg0XO63UV2Kf1M46Rvh6cqcD5BCSfjMpI_pfjK-_c2IBNi5HVeFFd-3mlly8czac1bS5ESP62Lx9x8LV0iYOy6gXb-r77Fg3IuUw2wwYh9fRu46hkK7pKCU-U5x5YsJEs5q7rn_cNAgdgu4traWJ5lOTOTU31G9LX0ISAQ4OFJqc"
          />
          <div className="absolute inset-0 bg-black/5"></div>
        </div>
        <div className="relative z-10 max-w-lg">
          <span className="inline-block font-headline text-[9px] font-bold uppercase tracking-[0.3em] mb-4 text-secondary">Seasonal Drop</span>
          <h1 className="font-headline font-extrabold text-4xl md:text-6xl text-on-surface leading-tight tracking-tighter mb-6">
            Regal <br />
            <span className="text-primary italic">Emerald</span>
          </h1>
          <p className="text-[12px] text-on-surface-variant max-w-xs mb-8 leading-relaxed uppercase tracking-widest font-medium">Luxury redefined in timeless elegance</p>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/collection/luxury-silk')}
              className="px-6 py-2.5 bg-primary text-on-primary font-headline font-bold text-[10px] uppercase tracking-widest hover:opacity-90 transition-all"
            >
              Shop Collection
            </button>
            <button className="px-6 py-2.5 bg-white/80 text-primary font-headline font-bold text-[10px] uppercase tracking-widest border border-primary/10 hover:bg-white transition-all">
              View Film
            </button>
          </div>
        </div>
      </section>

      {/* 2. DRESSES (Fresh Florals) */}
      <section className="relative h-screen w-full flex items-center px-8 md:px-24 bg-white overflow-hidden snap-start snap-always">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="Pakistani female model wearing pastel floral lawn dress"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQRCgMll01qiDRX0kyn4wQiCuQRS1cvQWvUCVDlPuD7BxuD4YdpyZTzLtaOeBJnFAaBfO69WczPDLykIsbn9OWIfrRRZEsJDgDJgT-yfUi61KpsukjZcWxW1bGdsKJPYJiJvZ6g6Xzze7jXmW-0bS6D0OB5-pUo4K5tpC5xpJF1Hsw8lWbhh0yfOIs61n-9Pp6aYSuNmpuo9P2qGrgldQ1cwgr3p52q--BIee2ubV4TqFSRRMaL8Ye2X_DSZkTbCr7F1LrR-fD3uY"
          />
          <div className="absolute inset-0 bg-white/10"></div>
        </div>
        <div className="relative z-10 max-w-md">
          <h2 className="font-serif font-medium text-4xl md:text-5xl text-on-surface leading-tight mb-3">Fresh Florals</h2>
          <p className="text-[11px] text-on-surface-variant mb-8 uppercase tracking-[0.2em] font-medium leading-relaxed">Breezy styles for everyday grace</p>
          <button
            onClick={() => navigate('/collection/floral-collection')}
            className="px-10 py-3 bg-black text-white font-headline font-bold text-[10px] uppercase tracking-widest hover:bg-primary transition-colors duration-300"
          >
            Explore Dresses
          </button>
        </div>
      </section>

      {/* 3. PRET-A-PORTER (Modern Pret) */}
      <section className="relative h-screen w-full flex items-center px-8 md:px-24 bg-surface-container-low overflow-hidden snap-start snap-always">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="Pakistani female model in bright yellow pret outfit"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA464ar4FNSsN0ZsdSCY753b3F8SrDBNlBgEAJ3YA24v7dZwxrSDQTZORSYwdjhLWIied2vWc3f6v87-7gqbV6rBoMKuNtoQpWNam0bfddOvAa14m51PynxbTwvUMuoDXGlWE73FNCdAlZF_0cQnAK-zyeNESjCtHzswY9WpyLJkV4ZtM8MCwNVJKKKCdK_zwLTwCJbQ-s0LzAmgnqTmIx3TrzNjCoYLPqrnxsKISyPMWAv7B7lVngI4-_9HQ5VL3ZqelTendkmCvs"
          />
        </div>
        <div className="relative z-10 max-w-md">
          <h2 className="font-headline font-black text-4xl md:text-5xl text-on-surface leading-none tracking-tighter mb-4 uppercase">Modern Pret</h2>
          <p className="text-[11px] text-on-surface-variant mb-8 uppercase tracking-[0.2em] font-medium leading-relaxed">Effortless fashion for every day</p>
          <button
            onClick={() => navigate('/collection/modern-pret')}
            className="px-10 py-3 bg-primary text-on-primary font-headline font-bold text-[10px] uppercase tracking-widest hover:bg-on-background transition-colors duration-300"
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* 4. EID LUXE */}
      <section className="relative h-screen w-full flex items-center px-8 md:px-24 bg-[#f8f5f2] overflow-hidden snap-start snap-always">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="Pakistani female model wearing embroidered Eid luxury outfit"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuChLiZ-RrTbbkmGQqnq6tY91lowCrwcux5jEs_v7_jNoCqTBZ8Eon5OHAMgzNo0-qE8TTQERn4Nl7sLt9F0KJeVFsrM0_3dSySwujofUCLL7AcfOxGbE6_cJ8NvEIJpHrr05bAIrQFSjv1xnjRn02EPtJIMLz33oosuxEwmFHVCyd6Bi9pnuF2GiZK9dGy14iGJCHqPzxr4ERnJEDM9HwlxtVCFIE2o29xyvluvMIbrc4dHN9ZhMC8N9vXx-1hB___chcEZ0Fbkh00"
          />
          <div className="absolute inset-0 bg-[#c0a080]/5"></div>
        </div>
        <div className="relative z-10 max-w-md">
          <h2 className="font-serif font-medium text-4xl md:text-5xl text-on-surface leading-tight mb-3">Eid Luxe</h2>
          <p className="text-[11px] text-on-surface-variant mb-8 uppercase tracking-[0.2em] font-medium leading-relaxed">Celebrate in refined sophistication</p>
          <button
            onClick={() => navigate('/collection/eid-luxe')}
            className="px-10 py-3 border border-secondary text-secondary font-headline font-bold text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-white transition-all duration-300"
          >
            View Collection
          </button>
        </div>
      </section>

      {/* Custom Footer Snapping */}
      <div className="snap-start">
        <footer className="bg-white text-slate-600 py-20 border-t border-surface-container-high">
          <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="md:col-span-1">
              <div className="text-[14px] font-black tracking-tighter text-blue-700 mb-6 uppercase font-headline">
                THE VIBRANT EDITORIAL
              </div>
              <p className="text-[10px] mb-6 leading-relaxed uppercase tracking-widest">
                Redefining modern fashion with an editorial lens. Quality, culture, and style intertwined.
              </p>
              <div className="flex gap-4">
                <a className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center hover:bg-primary transition-colors group" href="#">
                  <span className="material-symbols-outlined text-xs group-hover:text-on-primary">alternate_email</span>
                </a>
                <a className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center hover:bg-primary transition-colors group" href="#">
                  <span className="material-symbols-outlined text-xs group-hover:text-on-primary">public</span>
                </a>
                <a className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center hover:bg-primary transition-colors group" href="#">
                  <span className="material-symbols-outlined text-xs group-hover:text-on-primary">share</span>
                </a>
              </div>
            </div>
            <div>
              <h5 className="text-on-surface font-headline font-bold mb-6 text-[10px] uppercase tracking-[0.3em]">Shopping</h5>
              <ul className="space-y-4 text-[10px] uppercase tracking-widest font-medium">
                <li><Link className="hover:text-primary transition-colors" to="/collection">Women's Collection</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/collection">Men's Wardrobe</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/collection">Festive Specials</Link></li>
                <li><Link className="hover:text-primary transition-colors" to="/collection">New Arrivals</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-on-surface font-headline font-bold mb-6 text-[10px] uppercase tracking-[0.3em]">Assistance</h5>
              <ul className="space-y-4 text-[10px] uppercase tracking-widest font-medium">
                <li><a className="hover:text-primary transition-colors" href="#">Shipping Info</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Return Policy</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Size Guide</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-on-surface font-headline font-bold mb-6 text-[10px] uppercase tracking-[0.3em]">Newsletter</h5>
              <p className="text-[10px] mb-4 uppercase tracking-widest">Join our editorial list for early access.</p>
              <div className="flex overflow-hidden border border-slate-100">
                <input className="bg-slate-50 border-none text-[10px] flex-grow focus:ring-0 px-4 py-2 uppercase tracking-widest" placeholder="EMAIL" type="email" />
                <button className="bg-black text-white px-6 py-2 font-bold text-[10px] uppercase tracking-widest">Join</button>
              </div>
            </div>
          </div>
          <div className="max-w-[1440px] mx-auto px-8 mt-20 pt-8 border-t border-slate-50 text-[8px] uppercase tracking-[0.3em] text-center text-slate-400">
            © 2024 THE VIBRANT EDITORIAL. ALL RIGHTS RESERVED.
          </div>
        </footer>
      </div>

      {/* Contextual FAB */}
      <button className="fixed bottom-12 right-12 w-10 h-10 bg-primary text-on-primary shadow-2xl flex items-center justify-center z-40 md:flex hidden hover:scale-105 transition-transform active:scale-90">
        <span className="material-symbols-outlined text-lg">chat</span>
      </button>

      {/* Bottom Navigation Bar (Mobile only) */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 backdrop-blur-xl z-50 border-t border-slate-100 shadow-sm md:hidden">
        <Link className="flex flex-col items-center justify-center text-blue-700 px-3 py-1" to="/">
          <span className="material-symbols-outlined text-xl">storefront</span>
          <span className="font-body text-[8px] font-bold uppercase tracking-widest mt-0.5">Shop</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-slate-400" to="/collection">
          <span className="material-symbols-outlined text-xl">grid_view</span>
          <span className="font-body text-[8px] font-bold uppercase tracking-widest mt-0.5">Menu</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-slate-400" to="/favorites">
          <span className="material-symbols-outlined text-xl">favorite</span>
          <span className="font-body text-[8px] font-bold uppercase tracking-widest mt-0.5">Saved</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-slate-400" to="/cart">
          <span className="material-symbols-outlined text-xl">shopping_cart</span>
          <span className="font-body text-[8px] font-bold uppercase tracking-widest mt-0.5">Bag</span>
        </Link>
      </nav>
    </div>
  );
};

export default Home;
