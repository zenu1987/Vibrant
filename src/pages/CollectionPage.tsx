import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { insforge, Product } from '../lib/insforge';
import { useAppContext } from '../lib/AppContext';
import { useCartStore } from '../store/useCartStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import toast from 'react-hot-toast';

const CollectionPage: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAppContext();
  const addItem = useCartStore(state => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [selectedSizes, setSelectedSizes] = useState<string[]>(searchParams.get('size')?.split(',').filter(Boolean) || []);
  const [selectedColors, setSelectedColors] = useState<string[]>(searchParams.get('color')?.split(',').filter(Boolean) || []);
  const [priceRange, setPriceRange] = useState<number>(Number(searchParams.get('price')) || 1000);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(searchParams.get('occasion')?.split(',').filter(Boolean) || []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProducts = async () => {
      setLoading(true);
      let query = insforge.database.from('products').select('*');

      if (category && category !== 'new-arrivals' && category !== 'sale') {
        // Simple slug to category name conversion
        const categoryName = category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        query = query.ilike('category', `%${categoryName}%`);
      }

      if (category === 'sale') {
        query = query.eq('is_sale', true);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching products:', error);
      } else if (data) {
        setAllProducts(data);
      }
      setLoading(false);
    };
    fetchProducts();
  }, [category]);

  useEffect(() => {
    let result = [...allProducts];

    if (selectedSizes.length > 0) {
      result = result.filter(p => p.size.some(s => selectedSizes.includes(s)));
    }

    if (selectedColors.length > 0) {
      result = result.filter(p => p.color.some(c => selectedColors.includes(c)));
    }

    result = result.filter(p => p.price <= priceRange || (p.is_sale && p.sale_price! <= priceRange));

    if (selectedOccasions.length > 0) {
      result = result.filter(p => selectedOccasions.includes(p.occasion));
    }

    setFilteredProducts(result);

    // Update URL params
    const params: Record<string, string> = {};
    if (selectedSizes.length > 0) params.size = selectedSizes.join(',');
    if (selectedColors.length > 0) params.color = selectedColors.join(',');
    if (priceRange < 1000) params.price = priceRange.toString();
    if (selectedOccasions.length > 0) params.occasion = selectedOccasions.join(',');
    setSearchParams(params, { replace: true });

  }, [allProducts, selectedSizes, selectedColors, priceRange, selectedOccasions, setSearchParams]);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  const toggleOccasion = (occasion: string) => {
    setSelectedOccasions(prev => prev.includes(occasion) ? prev.filter(o => o !== occasion) : [...prev, occasion]);
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]);
  };

  const COLOR_MAP: Record<string, string> = {
    'Emerald Green': '#045d4d',
    'Emerald': '#045d4d',
    'Maroon': '#800000',
    'Antique Gold': '#d4af37',
    'Gold': '#ffd700',
    'Black': '#000000',
    'White': '#ffffff'
  };

  const availableColorNames = Array.from(new Set(allProducts.flatMap(p => p.color || [])));

  const colors = availableColorNames.map(name => ({
    name,
    hex: COLOR_MAP[name] || name.toLowerCase().replace(/\s+/g, '')
  }));

  return (
    <main className="max-w-screen-2xl mx-auto px-6 mb-24">
      {/* Page Header */}
      <header className="mt-16 mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-on-surface leading-none max-w-3xl">
          {category ? category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'The Emerald'} <br /> <span className="text-primary">Curated Edit</span>
        </h1>
        <p className="mt-6 text-on-surface-variant text-lg max-w-xl font-medium">
          High-key essentials for the modern silhouette. Discover premium Pakistani artisanal pieces designed with regal movement and luxury comfort.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-10">
          {/* Size Filter */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-on-surface">Size</h3>
              {(selectedSizes.length > 0 || selectedColors.length > 0 || priceRange < 1000 || selectedOccasions.length > 0) && (
                <button
                  onClick={() => {
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setPriceRange(1000);
                    setSelectedOccasions([]);
                  }}
                  className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${selectedSizes.includes(size)
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </section>

          {/* Color Filter */}
          <section>
            <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-on-surface mb-6">Color</h3>
            <div className="grid grid-cols-5 gap-4">
              {colors.map(color => (
                <button
                  key={color.name}
                  onClick={() => toggleColor(color.name)}
                  title={color.name}
                  className={`w-8 h-8 rounded-full border border-outline-variant/20 transition-all ${selectedColors.includes(color.name)
                    ? 'ring-2 ring-primary ring-offset-2'
                    : 'hover:ring-2 hover:ring-primary/20'
                    }`}
                  style={{ backgroundColor: color.hex }}
                ></button>
              ))}
            </div>
          </section>

          {/* Price Range */}
          <section>
            <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-on-surface mb-6">Price Range: Up to ${priceRange}</h3>
            <input
              className="w-full accent-primary bg-surface-container-high h-1 rounded-full appearance-none mb-4 cursor-pointer"
              max="1000"
              min="0"
              step="10"
              type="range"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
            />
            <div className="flex justify-between text-xs font-bold text-on-surface-variant">
              <span>$0</span>
              <span>$1000+</span>
            </div>
          </section>

          {/* Occasion */}
          <section>
            <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-on-surface mb-6">Occasion</h3>
            <div className="space-y-3">
              {['Bridal Couture', 'Luxury Pret', 'Wedding Guest', 'Festive Wear'].map((occasion) => (
                <label key={occasion} className="flex items-center group cursor-pointer">
                  <input
                    checked={selectedOccasions.includes(occasion)}
                    onChange={() => toggleOccasion(occasion)}
                    className="w-5 h-5 rounded border-none bg-surface-container-low text-primary focus:ring-primary/20"
                    type="checkbox"
                  />
                  <span className="ml-3 text-sm font-medium text-on-surface-variant group-hover:text-on-surface transition-colors">{occasion}</span>
                </label>
              ))}
            </div>
          </section>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Sorting & Stats */}
          <div className="flex justify-between items-center mb-10 pb-6 border-b border-outline-variant/10">
            <span className="text-sm font-semibold text-on-surface-variant">
              {loading ? 'Curating collection...' : `Showing ${filteredProducts.length} editorial pieces`}
            </span>
            <button className="flex items-center text-sm font-bold text-primary group">
              Sort by: Newest
              <span className="material-symbols-outlined ml-1 text-sm group-hover:translate-y-0.5 transition-transform">expand_more</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
            {filteredProducts.map((product) => (
              <Link key={product.id} className="group relative" to={`/product/${product.id}`}>
                <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low rounded-2xl">
                  <img
                    className="w-full h-full object-cover transition-all duration-700 scale-100 group-hover:scale-105"
                    src={product.image_url}
                    alt={product.name}
                  />
                  {product.is_sale && (
                    <span className="absolute top-4 left-4 bg-secondary text-on-secondary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full z-10">
                      Sale -{Math.round((1 - product.sale_price! / product.price) * 100)}%
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (!isLoggedIn) navigate('/login');
                      else {
                        const currentlyFaved = isFavorite(product.id);
                        toggleFavorite(product);
                        if (!currentlyFaved) toast.success("Saved to favorites!");
                        else toast.success("Removed from favorites");
                      }
                    }}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-sm hover:scale-110 active:scale-95 transition-all z-10"
                  >
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: isFavorite(product.id) ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (!isLoggedIn) navigate('/login');
                        else {
                          addItem(product);
                          toast.success("Added to your collection!");
                        }
                      }}
                      className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold rounded-full text-sm flex items-center justify-center gap-2 shadow-xl"
                    >
                      <span className="material-symbols-outlined text-sm">shopping_bag</span>
                      Add to Collection
                    </button>
                  </div>
                </div>
                <div className="mt-6 space-y-1">
                  <div className="flex justify-between items-start">
                    <h2 className="font-headline text-lg font-bold text-on-surface tracking-tight">{product.name}</h2>
                    <div className="flex flex-col items-end">
                      <span className={`text-lg font-bold ${product.is_sale ? 'text-secondary' : 'text-primary'}`}>
                        ${(product.is_sale ? product.sale_price : product.price)?.toLocaleString()}
                      </span>
                      {product.is_sale && (
                        <span className="text-xs font-medium text-on-surface-variant line-through">
                          ${product.price.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-on-surface-variant">{product.description}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {!loading && filteredProducts.length > 0 && (
            <div className="mt-24 flex justify-center items-center gap-4">
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 rounded-full bg-primary text-on-primary font-bold">1</button>
              <button className="w-12 h-12 rounded-full text-on-surface-variant font-bold hover:bg-surface-container-low transition-colors">2</button>
              <button className="w-12 h-12 rounded-full text-on-surface-variant font-bold hover:bg-surface-container-low transition-colors">3</button>
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          )}
          {!loading && filteredProducts.length === 0 && (
            <div className="mt-24 text-center">
              <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">inventory_2</span>
              <h3 className="font-headline text-2xl font-bold text-on-surface">No pieces found</h3>
              <p className="mt-2 text-on-surface-variant">Try adjusting your filters or exploring another collection.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CollectionPage;
