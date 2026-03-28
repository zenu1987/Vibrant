import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { insforge, Product } from '../lib/insforge';
import { useAppContext } from '../lib/AppContext';
import { useCartStore } from '../store/useCartStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import toast from 'react-hot-toast';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoggedIn } = useAppContext();
  const addItem = useCartStore(state => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProductData = async () => {
      if (!id) return;

      const { data: productData, error: productError } = await insforge.database
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (productError) {
        console.error('Error fetching product:', productError);
      } else {
        setProduct(productData);
        if (productData.size && productData.size.length > 0) {
          setSelectedSize(productData.size[0]);
        }

        // Fetch related products (same category, excluding current)
        const { data: relatedData } = await insforge.database
          .from('products')
          .select('*')
          .eq('category', productData.category)
          .neq('id', id)
          .limit(4);

        if (relatedData) {
          setRelatedProducts(relatedData);
        }
      }
      setLoading(false);
    };

    fetchProductData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-bold">Piece Not Found</h1>
        <Link to="/collection" className="px-8 py-3 bg-primary text-on-primary rounded-full font-bold">
          Return to Collection
        </Link>
      </div>
    );
  }

  return (
    <main className="pt-24 pb-20 max-w-screen-2xl mx-auto px-6">
      {/* Product Main Section: Asymmetric Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        {/* Gallery: Kinetic Lookbook Style */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-surface-container-low overflow-hidden rounded-2xl relative">
            <button
              onClick={() => {
                if (!isLoggedIn) navigate('/login');
                else if (product) {
                  const currentlyFaved = isFavorite(product.id);
                  toggleFavorite(product);
                  if (!currentlyFaved) toast.success("Added to favorites!");
                  else toast.success("Removed from favorites");
                }
              }}
              className="absolute top-6 right-6 w-12 h-12 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-sm hover:scale-110 active:scale-95 transition-all z-10"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: isFavorite(product?.id || '') ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
            </button>
            <img
              alt={product.name}
              className="w-full h-auto object-cover aspect-[4/5]"
              src={product.image_url}
            />
          </div>
          {/* Mock additional images since we only have one in DB for now */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-low overflow-hidden rounded-2xl opacity-60">
              <img
                alt="Detail view"
                className="w-full h-auto object-cover aspect-square grayscale"
                src={product.image_url}
              />
            </div>
            <div className="bg-surface-container-low overflow-hidden rounded-2xl opacity-60">
              <img
                alt="Alternate view"
                className="w-full h-auto object-cover aspect-square sepia"
                src={product.image_url}
              />
            </div>
          </div>
        </div>

        {/* Product Info: High-Impact Canvas */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="sticky top-32">
            <span className="text-sm font-semibold tracking-widest text-primary uppercase mb-4 block">
              {product.category}
            </span>
            <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-2 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-4 mb-10">
              <p className={`text-2xl font-medium ${product.is_sale ? 'text-secondary' : 'text-on-surface-variant'}`}>
                ${(product.is_sale ? product.sale_price : product.price)?.toLocaleString()}
              </p>
              {product.is_sale && (
                <p className="text-lg font-medium text-on-surface-variant/50 line-through">
                  ${product.price.toLocaleString()}
                </p>
              )}
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-sm">Select Size (Customization Available)</h3>
                <button className="text-xs font-semibold text-primary underline underline-offset-4 outline-none">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {['XS', 'S', 'M', 'L', 'XL'].map((size) => {
                  const isAvailable = product.size?.includes(size);
                  return (
                    <button
                      key={size}
                      disabled={!isAvailable}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 rounded-full flex items-center justify-center font-semibold transition-all ${!isAvailable
                        ? 'bg-surface-container-highest text-on-surface-variant/30 cursor-not-allowed'
                        : selectedSize === size
                          ? 'bg-primary text-on-primary ring-2 ring-primary ring-offset-2'
                          : 'border border-outline-variant/30 hover:border-primary hover:text-primary'
                        }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col gap-4 mb-12">
              <button
                onClick={() => {
                  if (!isLoggedIn) navigate('/login');
                  else if (product) {
                    addItem({ ...product, size: [selectedSize || product.size[0]] });
                    toast.success("Added to your collection!");
                  }
                }}
                className="w-full py-5 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold text-lg shadow-xl shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Reserve This Piece
              </button>
              <button className="w-full py-5 rounded-full border border-outline-variant/20 font-semibold hover:bg-surface-container-low transition-colors">
                Book Virtual Consultation
              </button>
            </div>

            {/* Details Section */}
            <div className="border-t border-outline-variant/10 pt-8">
              <h3 className="font-bold text-lg mb-4">Product Details</h3>
              <ul className="space-y-3 text-on-surface-variant leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                  {product.description}
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                  Perfect for {product.occasion}
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                  Available in: {product.color?.join(', ')}
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                  Exquisite artisanal hand-embroidery
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items Carousel */}
      {relatedProducts.length > 0 && (
        <section className="mt-32">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight">The {product.category} Collection</h2>
              <p className="text-on-surface-variant mt-2">More cinematic silhouettes for the royal aesthetic.</p>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-white transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-white transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {relatedProducts.map((item) => (
              <Link key={item.id} to={`/product/${item.id}`} className="group cursor-pointer">
                <div className="bg-surface-container-low aspect-[3/4] overflow-hidden mb-4 rounded-2xl">
                  <img
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={item.image_url}
                  />
                </div>
                <h4 className="font-bold text-on-surface">{item.name}</h4>
                <p className="text-on-surface-variant text-sm">${item.price.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductPage;
