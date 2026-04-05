import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-slate-600 py-20 border-t border-surface-container-high">
      <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="md:col-span-1">
          <div className="text-[14px] font-black tracking-tighter text-black mb-6 uppercase font-headline">
            RYVA
          </div>
          <p className="text-[10px] mb-6 leading-relaxed uppercase tracking-widest">
            Redefining modern fashion with an editorial lens. Quality, culture, and style intertwined.
          </p>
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
          <ul className="space-y-4 text-[10px] uppercase tracking-widest font-medium text-zinc-500">
            <li><Link className="hover:text-black transition-colors" to="#">Sustainability</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">Shipping &amp; Returns</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">Privacy Policy</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">Size Guide</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">Contact Us</Link></li>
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
        © 2024 RYVA. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

export default Footer;
