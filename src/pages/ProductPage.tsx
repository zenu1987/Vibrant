import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { insforge, Product } from '../lib/insforge';
import AedSymbol from '../components/AedSymbol';
import { useAppContext } from '../lib/AppContext';
import { useCartStore } from '../store/useCartStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import toast from 'react-hot-toast';
import InstallmentWidget from '../components/InstallmentWidget';
import ProductCard from '../components/ProductCard';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoggedIn, t } = useAppContext();
  const addItem = useCartStore(state => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeAccordion, setActiveAccordion] = useState<string | null>('desc');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number }>({ hours: 0, minutes: 0 });

  useEffect(() => {
    // Calculate delivery date (Today + 2 days)
    const date = new Date();
    date.setDate(date.getDate() + 2);
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'long' });
    const weekday = date.toLocaleString('en-US', { weekday: 'long' });

    const getOrdinal = (d: number) => {
      if (d > 3 && d < 21) return 'th';
      switch (d % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
      }
    };

    setDeliveryDate(`${weekday}, ${day}${getOrdinal(day)} ${month}`);

    // Initial timer calculation
    const updateTimer = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);
      const diff = midnight.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft({ hours, minutes });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProductData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const { data: productData, error: productError } = await insforge.database
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (productError) throw productError;

        setProduct(productData);
        if (productData.size && productData.size.length > 0) {
          setSelectedSize(productData.size[0]);
        }
        if (productData.color && productData.color.length > 0) {
          setSelectedColor(productData.color[0]);
        }

        const { data: relatedData } = await insforge.database
          .from('products')
          .select('*')
          .eq('category', productData.category)
          .neq('id', id)
          .limit(4);

        if (relatedData) setRelatedProducts(relatedData);
      } catch (err) {
        console.error('Error fetching product:', err);
        toast.error('Failed to load piece details');
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-bold font-headline">Piece Not Found</h1>
        <Link to="/collection" className="text-black border-b border-black text-xs font-bold pb-1 uppercase tracking-widest">
          Return to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Top Breadcrumbs */}
      <div className="max-w-[1440px] mx-auto px-6 pt-24 pb-4 flex items-center text-[11px] text-neutral-500 uppercase tracking-widest">
        <Link className="breadcrumb-item hover:text-black" to="/">Home</Link>
        <Link className="breadcrumb-item hover:text-black" to="/collection">Collection</Link>
        <Link className="breadcrumb-item hover:text-black" to={`/collection/${product.category.toLowerCase().replace(/\s+/g, '-')}`}>{product.category}</Link>
        <span className="text-black font-semibold truncate max-w-[150px]">{product.name}</span>
      </div>

      <main className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-24">
        {/* Left Section: Multi-Image Grid */}
        <div className="lg:col-span-8 grid grid-cols-2 gap-1.5">
          <div className="relative aspect-[3/4] overflow-hidden bg-[#F8F8F8]">
            {product.is_sale && (
              <span className="absolute top-4 left-4 bg-error text-white text-[10px] px-2 py-1 font-bold z-10">SALE</span>
            )}
            <img alt={product.name} className="w-full h-full object-cover" src={product.image_url} />
            <button
              onClick={() => {
                const currentlyFaved = isFavorite(product.id);
                toggleFavorite(product);
                if (!currentlyFaved) toast.success("Added to favorites!");
                else toast.success("Removed from favorites");
              }}
              className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-all shadow-sm active:scale-90 z-20"
            >
              <span
                className="material-symbols-outlined !text-[20px]"
                style={{ fontVariationSettings: isFavorite(product.id) ? "'FILL' 1" : "'FILL' 0" }}
              >
                favorite
              </span>
            </button>
          </div>

          <div className="aspect-[3/4] overflow-hidden bg-[#F8F8F8]">
            <img alt="View 2" className="w-full h-full object-cover grayscale opacity-80" src={product.image_url} />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-[#F8F8F8]">
            <img alt="View 3" className="w-full h-full object-cover brightness-95" src={product.image_url} />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-[#F8F8F8]">
            <img alt="View 4" className="w-full h-full object-cover scale-110 object-top" src={product.image_url} />
          </div>
        </div>

        {/* Right Section: Product Details */}
        <div className="lg:col-span-4 flex flex-col pt-2">
          <div className="flex justify-between items-start mb-1">
            <h1 className="text-[20px] font-bold text-black font-headline tracking-tight">{product.name}</h1>
            <div className="flex items-center gap-1">
              <span className="text-orange-400 text-sm">★</span>
              <span className="text-[13px] font-bold">5.0</span>
              <span className="text-[12px] text-neutral-400">(12)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 mb-3">
            {product.is_sale ? (
              <>
                <span className="text-secondary font-bold text-3xl flex items-center gap-2"><AedSymbol size="1.2em" /> {product.sale_price}</span>
                <span className="text-on-surface-variant line-through text-lg flex items-center gap-2"><AedSymbol size="1em" /> {product.price}</span>
              </>
            ) : (
              <span className="text-on-surface font-black text-4xl flex items-center gap-3"><AedSymbol size="1.3em" /> {product.price}</span>
            )}
            <span className="text-[11px] text-neutral-500 uppercase tracking-widest">{t('Inclusive of VAT', 'شامل ضريبة القيمة المضافة')}</span>
          </div>

          <div className="flex flex-col gap-2 mb-8 text-[12px] text-neutral-800 border-y border-neutral-100 py-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">local_shipping</span>
              <span className="font-bold whitespace-nowrap flex items-center gap-1">{t('Free Shipping on orders over', 'شحن مجاني للطلبات الأكثر من')} <AedSymbol size="1.2em" /> 150</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">cached</span>
              <span className="font-bold underline cursor-pointer">{t('Easy 30-day Returns', 'إرجاع سهل خلال 30 يوم')}</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-[12px] text-neutral-500 uppercase tracking-widest mb-3">
              {t('Color:', 'اللون:')} <span className="text-black font-bold uppercase">{selectedColor || (product.color && product.color.length > 0 ? product.color[0] : 'Original')}</span>
            </p>
            <div className="flex gap-3">
              {product.color && Array.isArray(product.color) && product.color.length > 0 ? product.color.map(c => (
                <div
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`w-10 h-10 rounded-full border-2 p-0.5 cursor-pointer transition-all duration-200 ${selectedColor === c ? 'border-primary scale-110 shadow-md' : 'border-transparent hover:border-neutral-300'
                    }`}
                >
                  <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: c.toLowerCase() }}></div>
                </div>
              )) : (
                <div className="w-10 h-10 rounded-full border-2 border-black p-0.5">
                  <div className="w-full h-full rounded-full bg-slate-400"></div>
                </div>
              )}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[12px] text-neutral-500 uppercase tracking-widest font-bold">{t('Size:', 'المقاس:')} {selectedSize}</span>
              <button className="text-[11px] font-bold border-b border-black pb-0.5 tracking-widest">{t('SIZE GUIDE', 'دليل المقاسات')}</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => {
                const available = product.size && Array.isArray(product.size) ? product.size.includes(size) : false;
                return (
                  <button
                    key={size}
                    onClick={() => available && setSelectedSize(size)}
                    disabled={!available}
                    className={`size-box h-12 flex items-center justify-center text-[12px] font-bold ${!available ? 'opacity-20 cursor-not-allowed' :
                      selectedSize === size ? 'bg-black text-white border-black' : 'bg-white text-black'
                      }`}
                  >
                    {size}
                  </button>
                )
              })}
            </div>
          </div>

          <button
            onClick={() => {
              addItem({
                ...product,
                size: [selectedSize || product.size[0]],
                color: [selectedColor || product.color[0]]
              });
              toast.success(t("Added to your basket!", "تمت الإضافة إلى حقيبتك!"));
            }}
            className="w-full bg-black text-white py-[20px] text-[12px] font-black tracking-[0.2em] uppercase hover:bg-neutral-800 transition-all duration-300 mb-8 active:scale-[0.98]"
          >
            {t("Add to Basket", "أضف إلى الحقيبة")}
          </button>

          {/* Delivery Estimation */}
          <div className="border border-neutral-100 rounded-lg p-5 mb-10 bg-white shadow-sm">
            <div className="flex items-start gap-4 mb-4">
              <span className="material-symbols-outlined !text-[28px] text-black">local_shipping</span>
              <div>
                <div className="text-[14px] font-black text-black leading-tight">{t('Fast Delivery arriving by', 'توصيل سريع، يصل بحلول')}</div>
                <div className="text-[13px] text-primary font-bold mt-0.5">{deliveryDate}</div>
                <div className="text-[11px] text-neutral-500 mt-1 uppercase tracking-widest">{t('Order within', 'اطلب خلال')} {timeLeft.hours}h {timeLeft.minutes}m</div>
              </div>
            </div>
            {/* <button className="w-full py-2 border border-neutral-100 rounded text-[11px] font-bold uppercase tracking-widest hover:bg-neutral-50">
              Check availability in store
            </button> */}
          </div>

          <ProductAccordions product={product} activeAccordion={activeAccordion} setActiveAccordion={setActiveAccordion} />
        </div>
      </main>

      {/* Suggested Products Section */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#F9F9F9] py-24 border-t border-neutral-100">
          <div className="max-w-[1440px] mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16">
              <h2 className="text-[32px] font-black font-headline tracking-tighter uppercase mb-2">{t('Complete The Look', 'أكمل الإطلالة')}</h2>
              <p className="text-[13px] text-neutral-500 uppercase tracking-widest italic font-serif">{t('You might also appreciate these silhouettes from', 'قد تنال إعجابك هذه التصاميم من')} {product.category}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(item => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

interface AccordionProps {
  product: Product;
  activeAccordion: string | null;
  setActiveAccordion: (id: string | null) => void;
}

const ProductAccordions: React.FC<AccordionProps> = ({ product, activeAccordion, setActiveAccordion }) => {
  const { t } = useAppContext();
  return (
    <div className="border-t border-neutral-100 divide-y divide-neutral-100">
      <div className="py-5 bg-white">
        <button
          onClick={() => setActiveAccordion(activeAccordion === 'desc' ? null : 'desc')}
          className="w-full flex justify-between items-center outline-none group"
        >
          <span className="text-[13px] font-bold uppercase tracking-widest">{t('Description & Care', 'الوصف والعناية')}</span>
          <span className={`material-symbols-outlined transition-transform duration-300 ${activeAccordion === 'desc' ? 'rotate-180' : ''}`}>expand_more</span>
        </button>
        {activeAccordion === 'desc' && (
          <div className="mt-4 text-[13px] text-neutral-600 leading-relaxed font-body">
            <p className="mb-4">{product.description}</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>{t('Premium lightweight fabric blend', 'مزيج قماش فاخر وخفيف الوزن')}</li>
              <li>{t('Artisanal hand-finished detailing', 'تفاصيل حرفية مشطبة يدوياً')}</li>
              <li>{t('Occasion:', 'المناسبة:')} {product.occasion}</li>
              <li>{t('Designed for a relaxed yet refined fit', 'مصمم لملاءمة مريحة وأنيقة في نفس الوقت')}</li>
            </ul>
          </div>
        )}
      </div>

      <div className="py-5 bg-white">
        <button
          onClick={() => setActiveAccordion(activeAccordion === 'spec' ? null : 'spec')}
          className="w-full flex justify-between items-center outline-none"
        >
          <span className="text-[13px] font-bold uppercase tracking-widest">{t('Fabric & Logistics', 'القماش والخدمات اللوجستية')}</span>
          <span className={`material-symbols-outlined transition-transform duration-300 ${activeAccordion === 'spec' ? 'rotate-180' : ''}`}>expand_more</span>
        </button>
        {activeAccordion === 'spec' && (
          <div className="mt-4 text-[13px] text-neutral-600 space-y-3 font-body">
            <div className="flex justify-between py-1 border-b border-neutral-50">
              <span className="font-bold">{t('Material', 'المادة')}</span>
              <span>{t('100% Organza Silk', '100% حرير أورجانزا')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-neutral-50">
              <span className="font-bold">{t('Shipping Weight', 'وزن الشحن')}</span>
              <span>0.85 kg</span>
            </div>
            <div className="flex justify-between py-1 border-b border-neutral-50">
              <span className="font-bold">{t('Product ID', 'معرف المنتج')}</span>
              <span className="uppercase">{product.id.split('-')[0]}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
