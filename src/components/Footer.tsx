import React from 'react';
import { useLocation, Link } from 'react-router-dom';

export default function Footer() {
  const location = useLocation();

  // Hide global footer on checkout page to retain minimalism
  if (location.pathname === '/checkout') return null;

  return (
    <footer className="bg-white py-12 px-4 md:px-8 border-t border-outline font-sans">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div>
          <Link to="/" className="text-2xl font-black mb-4 uppercase block outline-none">RYVA</Link>
          <p className="text-zinc-500 text-xs max-w-xs leading-relaxed">© 2024 RYVA. ALL RIGHTS RESERVED.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:gap-16 text-xs text-zinc-500">
          <div className="space-y-3">
            <Link className="block hover:text-black transition-colors" to="#">Sustainability</Link>
            <Link className="block hover:text-black transition-colors" to="#">Shipping &amp; Returns</Link>
            <Link className="block hover:text-black transition-colors" to="#">Privacy Policy</Link>
          </div>
          <div className="space-y-3">
            <Link className="block hover:text-black transition-colors" to="#">Size Guide</Link>
            <Link className="block hover:text-black transition-colors" to="#">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
