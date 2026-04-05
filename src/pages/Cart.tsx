import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useAppContext } from '../lib/AppContext';
import toast from 'react-hot-toast';

const Cart: React.FC = () => {
    const { items, updateQuantity, removeItem, getSubtotal, _hasHydrated } = useCartStore();
    const { isLoggedIn } = useAppContext();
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
            toast.error("Please sign in to complete your order");
        } else {
            navigate('/checkout');
        }
    };

    const subtotal = getSubtotal();
    const shipping = subtotal > 0 ? 15.00 : 0; // Updated according to design
    const tax = subtotal * 0.05; // 5% tax matching mockup (3.75 on 75)
    // shipping mockup doesn't charge shipping on the total explicitly in visual, but we calculate it.
    const total = subtotal + shipping + tax;

    const freeShippingThreshold = 99; // Mockup says AED 99 for standard shipping
    const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
    const amountAway = Math.max(0, freeShippingThreshold - subtotal);

    return (
        <main className="pt-8 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto min-h-screen">
            <h1 className="text-2xl font-bold mb-8">Your Shopping Cart ({items.length} item{items.length !== 1 ? 's' : ''})</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Products */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Product Table Headers */}
                    {items.length > 0 && (
                        <div className="hidden md:grid grid-cols-12 px-6 mb-4 text-xs font-bold text-zinc-500 uppercase">
                            <div className="col-span-2">Item</div>
                            <div className="col-span-5">Description</div>
                            <div className="col-span-2">Price</div>
                            <div className="col-span-2">Quantity</div>
                            <div className="col-span-1 text-right">Total Price</div>
                        </div>
                    )}

                    {items.length === 0 ? (
                        <div className="text-center py-20 border border-outline rounded-xl">
                            <span className="material-symbols-outlined text-6xl text-zinc-300 mb-4">shopping_bag</span>
                            <h2 className="text-xl font-bold mb-2">Your cart is empty</h2>
                            <p className="text-zinc-500 mb-8">Check out our new arrivals and find something you love.</p>
                            <Link to="/collection" className="inline-block bg-black text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wide hover:bg-zinc-800 transition-colors">
                                Continue Shopping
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
                                                <p>Size: {item.size?.[0] || 'Default'}</p>
                                                <p>Color: {item.color?.[0] || 'Standard'}</p>
                                            </div>
                                            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-orange-600">
                                                <span className="material-symbols-outlined text-sm">trending_up</span>
                                                Only a few left in stock, order now
                                            </div>
                                        </div>
                                        <div className="col-span-2 font-bold">
                                            <span className="text-sm border-b-2 border-black/0 inline-block">AED</span> {itemPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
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
                                                Remove
                                            </button>
                                        </div>
                                        <div className="col-span-1 text-right font-bold">
                                            <span className="text-sm">AED</span> {itemTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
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
                                    <p className="font-bold text-sm">Promos &amp; Vouchers</p>
                                    <p className="text-orange-600 text-xs font-bold">View Promos / Enter Voucher Code</p>
                                </div>
                            </div>
                            <span className="material-symbols-outlined text-zinc-400">chevron_right</span>
                        </div>

                        <div className="p-6 border border-white">
                            <div className="flex justify-between text-zinc-500 mb-2">
                                <span className="text-sm">Subtotal:</span>
                                <span className="font-bold text-black text-sm">AED {subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="border-t border-outline pt-4 flex justify-between items-start">
                                <div>
                                    <span className="text-lg font-bold">Total</span>
                                    <p className="text-[10px] text-zinc-500 mt-1">Shipping charges may apply <span className="material-symbols-outlined text-[12px] align-middle">info</span></p>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold">AED {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                    <p className="text-[10px] text-zinc-500">Including VAT</p>
                                </div>
                            </div>
                        </div>
                    </div>



                    {/* Need Help */}
                    <div className="mt-12 pt-8 border-t border-outline">
                        <h4 className="font-bold text-sm mb-4">Need help? We're here for you.</h4>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-zinc-600 text-xs">
                                <span className="material-symbols-outlined text-lg">call</span>
                                Call Customer Support at <span className="font-bold text-black">800-MAXUAE (800-629823)</span>
                            </div>
                            <div className="flex items-center gap-3 text-zinc-600 text-xs">
                                <span className="material-symbols-outlined text-lg">mail</span>
                                Write to us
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
                                <p className="text-[11px] text-zinc-600 text-center font-medium mb-3">Add AED {amountAway.toLocaleString(undefined, { minimumFractionDigits: 2 })} more to enjoy Free Shipping</p>
                                <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                                    <span>AED 0</span>
                                    <div className="flex-grow bg-zinc-200 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-zinc-800 h-full rounded-full transition-all" style={{ width: `${freeShippingProgress}%` }}></div>
                                    </div>
                                    <span>AED {freeShippingThreshold}</span>
                                </div>
                            </>
                        ) : (
                            <>
                                <p className="text-[11px] text-green-700 text-center font-medium mb-3">Yayyy, Enjoy Free Shipping on Standard Shipping</p>
                                <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                                    <span>AED 0</span>
                                    <div className="flex-grow bg-green-700 h-1.5 rounded-full"></div>
                                    <span>AED {freeShippingThreshold}</span>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Order Summary Card */}
                    <div className="border border-outline rounded-xl overflow-hidden">
                        <div className="p-6 text-center border-b border-outline">
                            <h2 className="font-bold text-sm">Total ({items.length} Item{items.length !== 1 ? 's' : ''}): AED {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                        </div>

                        <div className="p-4 space-y-4">
                            {/* BNPL */}
                            {total > 0 && (
                                <div className="border border-outline rounded-xl p-4 flex items-center justify-between">
                                    <div className="text-[10px] leading-relaxed">
                                        <p className="text-zinc-500">Pay <span className="underline font-bold text-black">4 interest-free</span> payments of</p>
                                        <p className="text-zinc-500 font-bold">AED {(total / 4).toLocaleString(undefined, { minimumFractionDigits: 2 })}/ month with</p>
                                    </div>
                                    <div className="flex gap-1">
                                        <div className="bg-black text-white px-1 rounded text-[10px] font-bold">tabby</div>
                                        <div className="bg-pink-400 text-white px-1 rounded text-[10px] font-bold">tamara</div>
                                    </div>
                                </div>
                            )}

                            <button
                                disabled={items.length === 0}
                                onClick={handleCheckout}
                                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wide transition-colors ${items.length > 0
                                    ? 'bg-zinc-900 text-white hover:bg-black'
                                    : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                                    }`}
                            >
                                Checkout Now
                            </button>
                        </div>

                        <div className="bg-zinc-50 p-6 border-t border-outline">
                            <p className="text-[11px] text-zinc-500 mb-4 font-bold uppercase tracking-wider">Ways you can pay:</p>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <img alt="Visa" className="h-4 object-contain opacity-70 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeeeNAn3NgooItWNHLoHAr8UhsIbzvxGCoWKcyytofdngcNUjClSpxo11GBXiDZlZSFoy_vdfcpbFgAnsEP_ZekoRwJVdTu1Fh3ieXeL2aMjUp7RwDmpr0vPdAm6ycHhYDLkAXidxlkd_t_nUKaetf296LS5IUa0SW5OQfrbyWjNa1VgO-t3bhxUfDzIexsXNqxQN4Ch6kPaGLiuphcLCslUnys8S6MmpxR8rvEPBQhxzjDzLkZXFJkkwNuPQ_WWxY4l4HtZtlKng" />
                                <img alt="Mastercard" className="h-4 object-contain opacity-70 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCaEgLecwsqV-cVjvP9mF46h71y4ccuAUH910OC_op0b9cMxg8h4TFrUvKMnBGahooeQLOwdzdr4e2xVsGF7uVFMnr8dQ_B1PNuzKDYyymKe-wRwEg3WkbL11e_hfoYMGd1Nh5w-Dzr8MK-Hx5cos7I9GwiruWTnrmzzraiXZRRf2iTgxd44jaGCDQPpQqhn9GM7TUgerq-TINhf-czvDXLvuMemSNt4CMjo5v9-4sVwbR4EkkaQr5OptjrA3MwyQmIpq877uz2ZA" />
                                <img alt="Apple Pay" className="h-4 object-contain opacity-70 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIqvvJthFF4Qz56LwVI5DO7LBFwOAsFwkY0j9NG37_YwXJGG8x7TBmfFZyGjhVcLgnoAm83wqw9sbkTYQNy3ZgmCsupzdNnkmXK-dwuIde3EUWcd_Zhtl_n8Gvx1iyk_Zx0Rg9im2t_MjFnodKAV1O6MJTBnWbHWLZZqMCgbLRqihnx8TDmwN-Jpb84Xu0QQossleoP-yvEAag-Zg2yVAHyA_QqUWcj7DmMFW-QqUWcj7DmMFW-PuH8TK_lz0EFG3VXG-LuhaGDzlxEVHDR1uqxEn8" />
                                <div className="bg-black text-white px-1 text-[8px] font-bold text-center rounded">tabby</div>
                                <div className="flex items-center gap-1">
                                    <div className="bg-teal-700 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold">C</div>
                                    <span className="text-[8px] font-bold">CASH</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="bg-amber-600 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold">S</div>
                                    <span className="text-[8px] font-bold">shukran</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="bg-amber-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold font-serif">S</div>
                                    <span className="text-[8px] font-bold">Pay</span>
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
