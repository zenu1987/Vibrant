import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900 mt-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8 py-12 max-w-screen-2xl mx-auto">
        <div className="col-span-2 md:col-span-1">
          <div className="text-lg font-bold text-slate-900 dark:text-white mb-6">Vibrant Editorial</div>
          <p className="text-sm text-slate-500 max-w-xs">Redefining high-end value through the lens of a kinetic lifestyle. Established 2024.</p>
          <div className="flex gap-4 mt-6">
            <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-primary">language</span>
            <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-primary">share</span>
            <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-primary">mail</span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white mb-2">Shopping</span>
          <a className="text-slate-500 hover:text-slate-900 text-sm transition-opacity" href="#">Customer Support</a>
          <a className="text-slate-500 hover:text-slate-900 text-sm transition-opacity" href="#">Shipping</a>
          <a className="text-slate-500 hover:text-slate-900 text-sm transition-opacity" href="#">Returns</a>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white mb-2">Legal</span>
          <a className="text-slate-500 hover:text-slate-900 text-sm transition-opacity" href="#">Privacy Policy</a>
          <a className="text-slate-500 hover:text-slate-900 text-sm transition-opacity" href="#">Size Guide</a>
          <a className="text-slate-500 hover:text-slate-900 text-sm transition-opacity" href="#">Terms of Use</a>
        </div>
        <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white">Newsletter</span>
          <p className="text-xs text-slate-500">Subscribe for early access to drops.</p>
          <div className="flex">
            <input 
              className="bg-white border-none p-2 text-xs rounded-l-lg w-full focus:ring-1 focus:ring-primary outline-none" 
              placeholder="Email Address" 
              type="email"
            />
            <button className="bg-primary text-white px-4 py-2 rounded-r-lg text-xs font-bold">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-screen-2xl mx-auto px-8 py-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-xs text-slate-400">© 2024 Vibrant Editorial. Kinetic Lookbook Series.</span>
        <div className="flex gap-6 items-center">
          <span className="text-[10px] font-bold text-slate-400">VISA</span>
          <span className="text-[10px] font-bold text-slate-400">MASTERCARD</span>
          <span className="text-[10px] font-bold text-slate-400">APPLE PAY</span>
        </div>
      </div>
    </footer>
  );
}
