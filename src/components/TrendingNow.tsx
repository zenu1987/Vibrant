import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { insforge, Product } from '../lib/insforge';

export default function TrendingNow() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      const { data, error } = await insforge.database
        .from('products')
        .select('*')
        .limit(4);
      
      if (data) {
        setProducts(data);
      }
      setLoading(false);
    };
    fetchTrending();
  }, []);

  if (loading) return null;

  return (
    <section className="pb-24 px-6">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-headline text-3xl font-extrabold tracking-tight">Trending Now</h2>
          <Link className="text-primary font-bold hover:underline underline-offset-8 transition-all" to="/collection">View All</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {products.map((product) => (
            <Link key={product.id} className="flex flex-col group cursor-pointer" to={`/product/${product.id}`}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src={product.image_url} 
                  alt={product.name} 
                />
                {product.is_sale && (
                  <span className="absolute top-4 left-4 bg-secondary text-white text-[10px] font-bold px-2 py-1 rounded">SALE</span>
                )}
                <button className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="material-symbols-outlined text-primary text-xl">add</span>
                </button>
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-on-surface">{product.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="font-extrabold text-lg">
                    ${(product.is_sale ? product.sale_price : product.price)?.toLocaleString()}
                  </span>
                  {product.is_sale && (
                    <span className="text-on-surface-variant text-sm line-through">
                      ${product.price.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
