import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useAppContext } from '../lib/AppContext';
import AedSymbol from '../components/AedSymbol';
import toast from 'react-hot-toast';
import OrderSummary from '../components/OrderSummary';
import InstallmentWidget from '../components/InstallmentWidget';

const Cart: React.FC = () => {
    const { items, updateQuantity, removeItem, getSubtotal, _hasHydrated } = useCartStore();
    const { isLoggedIn, t } = useAppContext();
    const navigate = useNavigate();

    if (!_hasHydrated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-300"></div>
            </div>
        );
    }

    const handleCheckout = () => {
        if (!isLoggedIn) {
            navigate('/login', { state: { from: '/cart' } });
            toast.error(t("Please sign in to complete your order", "يرجى تسجيل الدخول لإكمال طلبك"));
        } else {
            navigate('/checkout');
        }
    };

    const subtotal = getSubtotal();
    const shipping = subtotal > 0 && subtotal < 99 ? 15.00 : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + shipping + tax;

    const freeShippingThreshold = 99;
    const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
    const amountAway = Math.max(0, freeShippingThreshold - subtotal);

    return (
        <main className="pt-8 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto min-h-screen">
            <h1 className="text-2xl font-bold mb-8">{t('Your Shopping Cart', 'عربة التسوق الخاصة بك')} ({items.length} {items.length === 1 ? t('item', 'منتج') : t('items', 'منتجات')})</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Products */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Product Table Headers */}
                    {items.length > 0 && (
                        <div className="hidden md:grid grid-cols-12 px-6 mb-4 text-xs font-bold text-zinc-500 uppercase">
                            <div className="col-span-2">{t('Item', 'المنتج')}</div>
                            <div className="col-span-5">{t('Description', 'الوصف')}</div>
                            <div className="col-span-2">{t('Price', 'السعر')}</div>
                            <div className="col-span-2">{t('Quantity', 'الكمية')}</div>
                            <div className="col-span-1 text-right">{t('Total Price', 'السعر الإجمالي')}</div>
                        </div>
                    )}

                    {items.length === 0 ? (
                        <div className="text-center py-20 border border-outline rounded-xl">
                            <span className="material-symbols-outlined text-6xl text-zinc-300 mb-4">shopping_bag</span>
                            <h2 className="text-xl font-bold mb-2">{t('Your cart is empty', 'عربتك فارغة')}</h2>
                            <p className="text-zinc-500 mb-8">{t('Check out our new arrivals and find something you love.', 'اكتشف أحدث منتجاتنا وجد ما تحب.')}</p>
                            <Link to="/collection" className="inline-block bg-black text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wide hover:bg-zinc-800 transition-colors">
                                {t('Continue Shopping', 'استمر في التسوق')}
                            </Link>
                        </div>
                    ) : (
                        items.map((item) => {
                            const itemPrice = item.is_sale && item.sale_price ? item.sale_price : item.price;
                            const itemTotal = itemPrice * item.quantity;
                            return (
                                <div key={item.id} className="border border-outline rounded-xl p-6 relative">
                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                                        <div className="col-span-2">
                                            <img
                                                alt={item.name}
                                                className="w-full aspect-[3/4] object-cover rounded-md"
                                                src={item.image_url}
                                            />
                                        </div>
                                        <div className="col-span-5">
                                            <h3 className="font-bold text-sm mb-2">{item.name}</h3>
                                            <div className="text-xs text-zinc-500 space-y-1">
                                                <p>{t('Size:', 'المقاس:')} {item.size?.[0] || 'Default'}</p>
                                                <p>{t('Color:', 'اللون:')} {item.color?.[0] || 'Standard'}</p>
                                            </div>
                                            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-orange-600">
                                                <span className="material-symbols-outlined text-sm">trending_up</span>
                                                {t('Only a few left in stock, order now', 'بقي عدد قليل فقط في المخزون، اطلب الآن')}
                                            </div>
                                        </div>
                                        <div className="col-span-2 font-bold flex items-center gap-1">
                                            <AedSymbol size="1.2em" /> {itemPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                        </div>
                                        <div className="col-span-2">
                                            <div className="border border-outline rounded p-2 flex justify-between items-center w-24">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="material-symbols-outlined text-sm text-zinc-400 hover:text-black">remove</button>
                                                <span className="text-sm font-bold">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="material-symbols-outlined text-sm text-zinc-400 hover:text-black">add</button>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-[10px] text-zinc-400 font-bold mt-2 hover:text-black uppercase"
                                            >
                                                {t('Remove', 'إزالة')}
                                            </button>
                                        </div>
                                        <div className="col-span-1 text-right font-bold flex items-center justify-end gap-1">
                                            <AedSymbol size="1.1em" /> {itemTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}

                    {/* Bottom Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border border-outline rounded-xl p-6 flex items-center justify-between cursor-pointer hover:bg-zinc-50">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-xl">sell</span>
                                <div>
                                    <p className="font-bold text-sm">{t('Promos & Vouchers', 'العروض والقسائم')}</p>
                                    <p className="text-orange-600 text-xs font-bold">{t('View Promos / Enter Voucher Code', 'عرض العروض / أدخل رمز القسيمة')}</p>
                                </div>
                            </div>
                            <span className="material-symbols-outlined text-zinc-400">chevron_right</span>
                        </div>

                        <div className="p-6 border border-white">
                            <OrderSummary
                                subtotal={subtotal}
                                shipping={shipping}
                                itemsCount={items.length}
                                tax={tax}
                            />
                        </div>
                    </div>

                    {/* Need Help */}
                    <div className="mt-12 pt-8 border-t border-outline">
                        <h4 className="font-bold text-sm mb-4">{t("Need help? We're here for you.", "هل تحتاج إلى مساعدة؟ نحن هنا من أجلك.")}</h4>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-zinc-600 text-xs">
                                <span className="material-symbols-outlined text-lg">mail</span>
                                {t('Write to us', 'راسلنا')}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Summary */}
                <aside className="lg:col-span-4 space-y-4 sticky top-28">
                    {/* Shipping Banner */}
                    <div className="border border-outline rounded-xl p-4 bg-white">
                        {amountAway > 0 ? (
                            <>
                                <p className="text-[11px] text-zinc-600 text-center font-medium mb-3 flex items-center justify-center gap-1">{t('Add', 'أضف')} <AedSymbol size="1.1em" /> {amountAway.toLocaleString(undefined, { minimumFractionDigits: 2 })} {t('more to enjoy Free Shipping', 'أكثر للاستمتاع بشحن مجاني')}</p>
                                <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                                    <span className="flex items-center gap-0.5"><AedSymbol size="1em" /> 0</span>
                                    <div className="flex-grow bg-zinc-200 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-zinc-800 h-full rounded-full transition-all" style={{ width: `${freeShippingProgress}%` }}></div>
                                    </div>
                                    <span className="flex items-center gap-0.5"><AedSymbol size="1em" /> {freeShippingThreshold}</span>
                                </div>
                            </>
                        ) : (
                            <>
                                <p className="text-[11px] text-green-700 text-center font-medium mb-3">{t('Yayyy, Enjoy Free Shipping on Standard Shipping', 'رائع، استمتع بشحن مجاني على الشحن العادي')}</p>
                                <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                                    <span className="flex items-center gap-0.5"><AedSymbol size="1em" /> 0</span>
                                    <div className="flex-grow bg-green-700 h-1.5 rounded-full"></div>
                                    <span className="flex items-center gap-0.5"><AedSymbol size="1em" /> {freeShippingThreshold}</span>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Order Summary Card */}
                    <div className="border border-outline rounded-xl overflow-hidden">
                        <div className="p-6 text-center border-b border-outline">
                            <h2 className="font-bold text-sm flex items-center justify-center gap-1">
                                {t('Total', 'الإجمالي')} ({items.length} {items.length === 1 ? t('item', 'منتج') : t('items', 'منتجات')}): <AedSymbol size="1.2em" /> {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </h2>
                        </div>

                        <div className="p-4 space-y-4">
                            {/* <InstallmentWidget total={total} /> */}

                            <button
                                disabled={items.length === 0}
                                onClick={handleCheckout}
                                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wide transition-colors ${items.length > 0
                                    ? 'bg-zinc-900 text-white hover:bg-black'
                                    : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                                    }`}
                            >
                                {t('Checkout Now', 'الدفع الآن')}
                            </button>
                        </div>

                        <div className="bg-zinc-50 p-6 border-t border-outline">
                            <p className="text-[11px] text-zinc-500 mb-4 font-bold uppercase tracking-wider">{t('Ways you can pay:', 'طرق الدفع المتاحة:')}</p>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-1">
                                    <div className="bg-teal-700 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold">C</div>
                                    <span className="text-[8px] font-bold">{t('CASH', 'نقداً')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Cart;
