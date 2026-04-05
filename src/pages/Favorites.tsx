import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../lib/AppContext';
import AedSymbol from '../components/AedSymbol';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { useCartStore } from '../store/useCartStore';
import toast from 'react-hot-toast';

const Favorites: React.FC = () => {
    const { isLoggedIn, t } = useAppContext();
    const navigate = useNavigate();
    const { items, removeFavorite } = useFavoritesStore();
    const addItem = useCartStore(state => state.addItem);

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login', { replace: true });
        }
    }, [isLoggedIn, navigate]);

    if (!isLoggedIn) return null;

    const handleMoveToCart = (item: any) => {
        addItem({ ...item, size: [item.size?.[0] || 'Default'] });
        removeFavorite(item.id);
        toast.success(t("Moved to Cart!", "تم النقل إلى العربة!"));
    };

    return (
        <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen font-body">
            <header className="mb-12">
                <span className="text-sm font-semibold tracking-widest text-primary uppercase mb-4 block">
                    {t('Curated For You', 'مختار لك')}
                </span>
                <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-on-surface">
                    {t('Your Saved Pieces', 'قطعك المحفوظة')}
                </h1>
                <p className="text-on-surface-variant max-w-2xl text-lg leading-relaxed">
                    {t('A personalized lookbook of your favorite majestic silhouettes and artisanal designs.', 'كتيب إطلالات شخصي لتصاميمك المفضلة وتصاميمنا الحرفية.')}
                </p>
            </header>

            {items.length === 0 ? (
                <div className="text-center py-20 bg-surface-container-low rounded-3xl">
                    <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">favorite</span>
                    <h2 className="text-2xl font-bold mb-2">{t('Your wishlist is empty', 'قائمة أمنياتك فارغة')}</h2>
                    <p className="text-on-surface-variant mb-8">{t('Save your favorite pieces here to curate your personal style.', 'احفظ قطعك المفضلة هنا لتنسيق أسلوبك الشخصي.')}</p>
                    <Link to="/collection" className="inline-flex items-center px-8 py-3 bg-primary text-on-primary rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
                        {t('Explore Collection', 'استكشف المجموعة')}
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item) => (
                        <div key={item.id} className="group flex flex-col bg-white p-4 rounded-3xl border border-outline-variant/10 shadow-sm hover:shadow-lg transition-all duration-300">
                            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface-container-low mb-4">
                                <img
                                    alt={item.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    src={item.image_url}
                                />
                                {item.is_sale && (
                                    <span className="absolute top-4 left-4 bg-secondary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full z-10">
                                        {t('Sale', 'تخفيض')}
                                    </span>
                                )}
                                <button
                                    onClick={() => removeFavorite(item.id)}
                                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-sm hover:scale-110 active:scale-95 transition-all z-10"
                                >
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                                </button>
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                                <div className="mb-4">
                                    <span className="text-primary font-bold tracking-widest text-[10px] uppercase block mb-1">
                                        {item.category}
                                    </span>
                                    <Link to={`/product/${item.id}`} className="font-headline text-xl font-extrabold text-on-surface hover:text-primary transition-colors">
                                        {item.name}
                                    </Link>
                                    <div className="flex items-center gap-3 mt-2">
                                        <p className={`font-bold flex items-center gap-1 ${item.is_sale ? 'text-secondary' : 'text-on-surface'}`}>
                                            <AedSymbol size="1.1em" /> {(item.is_sale ? (item.sale_price || item.price) : item.price).toLocaleString()}
                                        </p>
                                        {item.is_sale && (
                                            <p className="text-sm font-medium text-on-surface-variant line-through flex items-center gap-1">
                                                <AedSymbol size="1em" /> {item.price.toLocaleString()}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleMoveToCart(item)}
                                    className="w-full py-4 bg-surface-container-low text-on-surface font-bold rounded-full text-sm flex items-center justify-center gap-2 hover:bg-surface-container-high hover:text-primary transition-all active:scale-[0.98]"
                                >
                                    <span className="material-symbols-outlined text-sm">shopping_bag</span>
                                    {t('Move to Cart', 'نقل إلى العربة')}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
};

export default Favorites;
