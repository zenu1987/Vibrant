import React from 'react';
import { Link } from 'react-router-dom';

export default function SeasonalEssentials() {
  return (
    <section className="py-16 px-6 bg-surface-container-low">
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-12 mt-16 text-left">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight mb-2">Seasonal Essentials</h2>
          <p className="text-on-surface-variant max-w-md">High-end style meeting everyday value. Curated for the modern rhythm.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[800px]">
          {/* Large Feature */}
          <Link className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl bg-surface cursor-pointer ring-offset-4 hover:ring-2 hover:ring-primary/20 transition-all" to="/collection">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqYa1T8K5HPxEAAoFi4wf-A_4MeDZxaSHu0DxFLBtWNySACobqD1va4hxYPRbGCWpeaIPRS-FvZNwEogdrnYmdvyqKqGqc2PIhgJ0Kmy08M4UAumcx-70-FFd0elZGJ-UczuEPecDgNY3ZTEY1FHXCtsaCg6gdJ8yLRFveNMKBnVLvGesC_Jni-gQUEv7rcXtoaTRDrYG-0SIubPgdrDC-gxLqCBLUbPX2D5wpyRWXYmAi-m1HJt1AtMPO1YrVCS0vr9hEeZY8Yjc" 
              alt="Majestic Bridal Ensemble" 
            />
            <div className="absolute bottom-0 left-0 p-8">
              <h3 className="font-headline text-3xl font-bold text-white drop-shadow-md">Majestic Bridal Ensemble</h3>
              <div className="mt-4 text-white font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Explore <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </Link>

          {/* Side Card Top */}
          <Link className="md:col-span-2 relative group overflow-hidden rounded-3xl bg-surface cursor-pointer ring-offset-4 hover:ring-2 hover:ring-primary/20 transition-all" to="/collection">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC04b4ti5V6MolUILtp5xmjOIcqSGOmZxKHsjZUFc8br24L3CJTifrJrxCy4L4Q8CY-L2ZQRaApkMkwCKAkuePLZr1mRxaae8iPCeOk_gAPpStJZbopOIHTl8qdXQctg7gc17_idOC4QL8DCzejFw2P6bHt8jo3w2_B1oEgn4aREdPgjW0nJF9A-hE47lqm0CnYTs1yN6Vo9hbAOpdRyD5j5qPOtqUtyR4kn3nbJh2YjxAA9sYEq2-G8rZAzQACn2oZBwrfhUoMhig" 
              alt="Lawn Suit" 
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="text-center p-6 border border-white/30 backdrop-blur-sm rounded-2xl scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                <h3 className="font-headline text-2xl font-bold text-white mb-2">Lawn Suit with Floral Embroidery</h3>
              </div>
            </div>
          </Link>

          {/* Side Card Bottom Left */}
          <Link className="relative group overflow-hidden rounded-3xl bg-surface cursor-pointer ring-offset-4 hover:ring-2 hover:ring-primary/20 transition-all" to="/collection">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUX-iQATckjaXicmjJGcuJ_aC9UJbdSviivibIaRMqiOe33x0oS6RNJ_MTzJvovjN8DAHIKtl4vHKTgTYVwCx2IB7EuXzIsOhbswDn-aNcqZ2DXvzwCd_A4wOTstSRCuAJqf8kXBqUIOQChC8n_BVwOYh2-wT1abdzFQAmrkoLQlO59Z7KiJcRVWNwtJ3J7jNeyvNkh2U1b9F8rI2AeIbtL0qyJlvafsw_MGJJb4apsj9_aWCPYHbh6dwIRrbA52TV6QynGdDwh5U" 
              alt="Lace-Trimmed Kurta" 
            />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">New</span>
              <h4 className="font-bold text-white mt-2">Lace-Trimmed Kurta</h4>
            </div>
          </Link>

          {/* Side Card Bottom Right */}
          <Link className="relative group overflow-hidden rounded-3xl bg-surface cursor-pointer ring-offset-4 hover:ring-2 hover:ring-primary/20 transition-all" to="/collection">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCewXIvYjc5omTnGEJ5iVF52SQRNHKjMOwx87csq4UQUmX4AjCfUMV8flnARqTNAJzMA5NMhCYGCbt9wOnm30f8HKQZu-OM4hB9mEReKrkAnhYgX_JWxgpuxlo1WVHA6--FHw3u0OKK3N7K8H1nS9oWOHwL2EKsc7M2Ao_Tm2mGm5WJyyVeBahYPr3RhiLRPubO7WcUBZfmH1kMZLH-mGupoehiRnYhgwCg8gPkwfYuWhSe89h-ldohZX1oNEAnF-U6J5iCMiKJMxQ" 
              alt="Formal Pret" 
            />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="bg-secondary text-on-secondary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Flash Sale</span>
              <h4 className="font-bold text-white mt-2">Metallic Formal Pret</h4>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
