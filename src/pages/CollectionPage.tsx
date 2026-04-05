import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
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

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>(category || 'ALL');
  const [priceRange, setPriceRange] = useState<string>('ALL');
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [selectedColor, setSelectedColor] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<string>('Newest');

  // Sync route category param changes to local filter
  useEffect(() => {
    setSelectedCategory(category || 'ALL');
  }, [category]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data, error } = await insforge.database.from('products').select('*');
        if (error) throw error;
        setAllProducts(data || []);
      } catch (err) {
        console.error('Error fetching products:', err);
        toast.error('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = [...allProducts];

    // Category Filter
    if (selectedCategory !== 'ALL') {
      result = result.filter(p => p.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory.toLowerCase().replace(/\s+/g, '-'));
    }

    // Color Filter
    if (selectedColor !== 'ALL') {
      result = result.filter(p => p.color && Array.isArray(p.color) && p.color.some(c => c.toLowerCase() === selectedColor.toLowerCase()));
    }

    // Size Filter
    if (selectedSize !== 'ALL') {
      result = result.filter(p => p.size && Array.isArray(p.size) && p.size.includes(selectedSize));
    }

    // Price Filter
    if (priceRange !== 'ALL') {
      const [min, max] = priceRange.split('-').map(v => parseInt(v.replace(/[^0-9]/g, '')));
      result = result.filter(p => {
        const pPrice = p.sale_price || p.price;
        if (max) return pPrice >= min && pPrice <= max;
        return pPrice >= min;
      });
    }

    // Search query from URL
    const query = searchParams.get('q');
    if (query) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Sorting
    if (sortOrder === 'Price: Low to High') {
      result.sort((a, b) => (a.sale_price || a.price) - (b.sale_price || b.price));
    } else if (sortOrder === 'Price: High to Low') {
      result.sort((a, b) => (b.sale_price || b.price) - (a.sale_price || a.price));
    } else if (sortOrder === 'Newest') {
      result.sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
    }

    setFilteredProducts(result);
  }, [allProducts, selectedCategory, selectedColor, selectedSize, priceRange, sortOrder, searchParams]);

  const uniqueCategories = useMemo(() => {
    const cats = Array.from(new Set(allProducts.map(p => p.category)));
    return cats;
  }, [allProducts]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <main className="max-w-[1600px] mx-auto px-8 pt-24 pb-20">
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-[11px] text-on-surface-variant mb-6">
        <Link className="hover:underline" to="/">Home</Link>
        <span className="text-[10px]">▶</span>
        <span className="text-on-surface uppercase tracking-wider">
          {selectedCategory === 'ALL' ? 'All Collections' : selectedCategory.replace(/-/g, ' ')}
        </span>
      </div>

      {/* Page Header & Filter Bar */}
      <div className="mb-12">
        <div className="flex flex-col items-center text-center mb-10">
          <h1 className="text-[32px] md:text-[40px] font-bold text-on-surface tracking-tight mb-2 capitalize">
            {selectedCategory === 'ALL' ? 'Our Collections' : selectedCategory.replace(/-/g, ' ')}
          </h1>
          <p className="text-[13px] text-on-surface-variant italic">
            {filteredProducts.length} Products found in this selection
          </p>
        </div>

        {/* Centered Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 py-8 border-y border-outline">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select min-w-[160px]"
            >
              <option value="ALL">ALL CATEGORIES</option>
              {uniqueCategories.map(cat => (
                <option key={cat} value={cat.toLowerCase().replace(/\s+/g, '-')}>{cat.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="filter-select min-w-[140px]"
            >
              <option value="ALL">PRICE RANGE</option>
              <option value="0-100">AED 0 - AED 100</option>
              <option value="100-200">AED 100 - AED 200</option>
              <option value="200-500">AED 200 - AED 500</option>
              <option value="500-10000">AED 500+</option>
            </select>
          </div>

          <div className="relative">
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="filter-select min-w-[120px]"
            >
              <option value="ALL">SIZE</option>
              <option value="XS">XS</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </div>

          <div className="relative">
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="filter-select min-w-[120px]"
            >
              <option value="ALL">COLOR</option>
              <option value="Pink">PINK</option>
              <option value="Green">GREEN</option>
              <option value="Yellow">YELLOW</option>
              <option value="White">WHITE</option>
              <option value="Blue">BLUE</option>
            </select>
          </div>

          <div className="h-6 w-px bg-outline mx-2 hidden lg:block"></div>

          <div className="flex items-center space-x-3">
            <span className="text-[12px] text-on-surface-variant font-medium">Sort:</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border-none bg-transparent text-[12px] font-bold focus:ring-0 p-0 cursor-pointer uppercase tracking-widest"
            >
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Popularity</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] bg-[#F8F8F8] overflow-hidden mb-4">
                <img
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={product.image_url}
                />

                {/* Sale / New Badges */}
                {product.is_sale && (
                  <span className="absolute top-4 left-4 bg-error text-white text-[10px] px-2 py-1 font-bold">SALE</span>
                )}
                {new Date().getTime() - new Date(product.created_at || '').getTime() < 7 * 24 * 60 * 60 * 1000 && !product.is_sale && (
                  <span className="absolute top-4 left-4 bg-black text-white text-[10px] px-2 py-1 font-bold tracking-widest">NEW</span>
                )}

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.preventDefault();
                    const currentlyFaved = isFavorite(product.id);
                    toggleFavorite(product);
                    if (!currentlyFaved) toast.success("Saved to favorites!");
                    else toast.success("Removed from favorites");
                  }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-all shadow-sm active:scale-90 z-10"
                >
                  <span
                    className="material-symbols-outlined !text-[20px]"
                    style={{ fontVariationSettings: isFavorite(product.id) ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    favorite
                  </span>
                </button>

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addItem(product);
                      toast.success(`'${product.name}' added to bag`);
                    }}
                    className="w-full py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-colors duration-300 shadow-xl"
                  >
                    Quick Add to Bag
                  </button>
                </div>
              </Link>

              <div className="space-y-1.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  {product.category}
                </p>
                <h3 className="text-[14px] text-black font-medium leading-snug group-hover:underline italic font-serif">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center space-x-3">
                  {product.is_sale ? (
                    <>
                      <span className="text-[14px] font-bold text-error">AED {product.sale_price}</span>
                      <span className="text-[12px] text-on-surface-variant line-through font-light">AED {product.price}</span>
                    </>
                  ) : (
                    <span className="text-[14px] font-bold">AED {product.price}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-32 text-center">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">search_off</span>
          <p className="text-on-surface-variant text-sm font-medium">No results found for your selection.</p>
          <button
            onClick={() => {
              setSelectedCategory('ALL');
              setPriceRange('ALL');
              setSelectedSize('ALL');
              setSelectedColor('ALL');
            }}
            className="mt-6 text-black border-b border-black text-xs font-bold pb-1 uppercase tracking-widest"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </main>
  );
};

export default CollectionPage;
