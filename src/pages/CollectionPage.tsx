import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { insforge, Product } from '../lib/insforge';
import { useAppContext } from '../lib/AppContext';
import { useCartStore } from '../store/useCartStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import toast from 'react-hot-toast';
import ProductCard from '../components/ProductCard';

const CollectionPage: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isLoggedIn, t } = useAppContext();
  const addItem = useCartStore(state => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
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

  const filteredProducts = useMemo(() => {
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
      const parts = priceRange.split('-');
      const min = parseInt(parts[0].replace(/[^0-9]/g, ''));
      const max = parts[1] ? parseInt(parts[1].replace(/[^0-9]/g, '')) : null;

      result = result.filter(p => {
        const pPrice = p.sale_price || p.price;
        if (max !== null) return pPrice >= min && pPrice <= max;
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

    return result;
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
        <Link className="hover:underline" to="/">{t('Home', 'الرئيسية')}</Link>
        <span className="text-[10px]">▶</span>
        <span className="text-on-surface uppercase tracking-wider">
          {selectedCategory === 'ALL' ? t('All Collections', 'كل المجموعات') : selectedCategory.replace(/-/g, ' ')}
        </span>
      </div>

      {/* Page Header & Filter Bar */}
      <div className="mb-12">
        <div className="flex flex-col items-center text-center mb-10">
          <h1 className="text-[32px] md:text-[40px] font-bold text-on-surface tracking-tight mb-2 capitalize">
            {selectedCategory === 'ALL' ? t('Our Collections', 'مجموعاتنا') : selectedCategory.replace(/-/g, ' ')}
          </h1>
          <p className="text-[13px] text-on-surface-variant italic">
            {filteredProducts.length} {t('Products found in this selection', 'منتجات تم العثور عليها في هذه المجموعة')}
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
              <option value="ALL">{t('ALL CATEGORIES', 'جميع الفئات')}</option>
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
              <option value="ALL">{t('PRICE RANGE', 'نطاق السعر')}</option>
              <option value="0-100">{t('AED 0 - AED 100', 'درهم 0 - درهم 100')}</option>
              <option value="100-200">{t('AED 100 - AED 200', 'درهم 100 - درهم 200')}</option>
              <option value="200-500">{t('AED 200 - AED 500', 'درهم 200 - درهم 500')}</option>
              <option value="500-10000">{t('AED 500+', 'درهم 500+')}</option>
            </select>
          </div>

          <div className="relative">
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="filter-select min-w-[120px]"
            >
              <option value="ALL">{t('SIZE', 'المقاس')}</option>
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
              <option value="ALL">{t('COLOR', 'اللون')}</option>
              <option value="Pink">{t('PINK', 'وردي')}</option>
              <option value="Green">{t('GREEN', 'أخضر')}</option>
              <option value="Yellow">{t('YELLOW', 'أصفر')}</option>
              <option value="White">{t('WHITE', 'أبيض')}</option>
              <option value="Blue">{t('BLUE', 'أزرق')}</option>
            </select>
          </div>

          <div className="h-6 w-px bg-outline mx-2 hidden lg:block"></div>

          <div className="flex items-center space-x-3">
            <span className="text-[12px] text-on-surface-variant font-medium">{t('Sort:', 'فرز:')}</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border-none bg-transparent text-[12px] font-bold focus:ring-0 p-0 cursor-pointer uppercase tracking-widest"
            >
              <option value="Newest">{t('Newest', 'الأحدث')}</option>
              <option value="Price: Low to High">{t('Price: Low to High', 'السعر: من الأقل إلى الأعلى')}</option>
              <option value="Price: High to Low">{t('Price: High to Low', 'السعر: من الأعلى إلى الأقل')}</option>
              <option value="Popularity">{t('Popularity', 'الأكثر شيوعاً')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 4} />
          ))}
        </div>
      ) : (
        <div className="py-32 text-center">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">search_off</span>
          <p className="text-on-surface-variant text-sm font-medium">{t('No results found for your selection.', 'لم يتم العثور على نتائج لاختيارك.')}</p>
          <button
            onClick={() => {
              setSelectedCategory('ALL');
              setPriceRange('ALL');
              setSelectedSize('ALL');
              setSelectedColor('ALL');
            }}
            className="mt-6 text-black border-b border-black text-xs font-bold pb-1 uppercase tracking-widest"
          >
            {t('Clear All Filters', 'مسح جميع الفلاتر')}
          </button>
        </div>
      )}
    </main>
  );
};

export default CollectionPage;
