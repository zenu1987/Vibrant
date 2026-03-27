import React from 'react';

export default function ValueFashion() {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="relative rounded-[3rem] bg-gradient-to-br from-primary to-primary-dim p-12 md:p-24 flex flex-col md:flex-row items-center gap-12 editorial-shadow">
          <div className="md:w-1/2 text-white">
            <h2 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-none">
              The Luxury Pret <br/> Collection
            </h2>
            <p className="text-on-primary/80 text-lg mb-10 max-w-sm">Minimalist elegance with high-fashion impact.</p>
            <div className="grid grid-cols-2 gap-8 border-t border-white/20 pt-8">
              <div>
                <div className="text-3xl font-extrabold text-tertiary-container">100%</div>
                <div className="text-xs uppercase font-bold tracking-widest opacity-70">Organic Cotton</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-tertiary-container">$29+</div>
                <div className="text-xs uppercase font-bold tracking-widest opacity-70">Premium Tiers</div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 rotate-3 translate-x-4">
              <img 
                className="rounded-xl w-full h-auto shadow-2xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1dzgLoRQCSDy6PPO7SNQiMCm8QYBy3RRYSba5IF4NZues8VCrPb7KFA2IJfUAQRJvn2ibqDqgDm2GERr5k1Z0ZrXQJw6Q72q5tyWJBn1kufbA0aClN-KiVQOsmSvCibFOj013nvvmr2XRmRCXVlzfCecyqBJF3TM1UH1XBYF0NkgRC2JgIjcjpDc04mYFm7x01Mhc5czHqs8mro2oWGueEdgJvoaFGE7aN45VGSypKNE830QCk05i317DHHwVwW5gRxSQuJYJWDw" 
                alt="Luxury Pret Collection" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
