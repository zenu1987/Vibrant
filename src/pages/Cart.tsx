import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useAppContext } from '../lib/AppContext';
import toast from 'react-hot-toast';

const Cart: React.FC = () => {
    const { items, updateQuantity, removeItem, getSubtotal } = useCartStore();
    const { isLoggedIn } = useAppContext();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!isLoggedIn) {
            navigate('/login', { state: { from: '/cart' } });
            toast.error("Please sign in to complete your order");
        } else {
            // Proceed to actual checkout/payment
            toast.success("Proceeding to secure checkout...");
        }
    };

    const subtotal = getSubtotal();
    const shipping = subtotal > 0 ? 0 : 0; // Complimentary shipping
    const tax = subtotal * 0.08; // Example 8% tax
    const total = subtotal + shipping + tax;

    return (
        <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen font-body">
            {/* Header Section */}
            <header className="mb-12">
                <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-on-surface">Your Selection</h1>
                <p className="text-on-surface-variant max-w-2xl text-lg leading-relaxed">
                    Refine your look. Each piece is curated for timeless impact and modern movement.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-8 space-y-10">
                    {items.length === 0 ? (
                        <div className="text-center py-20 bg-surface-container-low rounded-3xl">
                            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">shopping_bag</span>
                            <h2 className="text-2xl font-bold mb-2">Your collection is empty</h2>
                            <p className="text-on-surface-variant mb-8">Discover our latest editorial pieces to elevate your look.</p>
                            <Link to="/collection" className="inline-flex items-center px-8 py-3 bg-primary text-on-primary rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
                                Explore Collection
                            </Link>
                        </div>
                    ) : (
                        items.map((item, index) => (
                            <React.Fragment key={item.id}>
                                <div className="group flex flex-col sm:flex-row gap-8 items-start sm:items-center p-4 -m-4 rounded-2xl hover:bg-white transition-colors duration-300">
                                    <div className="w-full sm:w-44 aspect-[3/4] overflow-hidden rounded-xl bg-surface-container-low flex-shrink-0">
                                        <img
                                            alt={item.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            src={item.image_url}
                                        />
                                    </div>
                                    <div className="flex-1 w-full space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <span className="text-primary font-bold tracking-widest text-[10px] uppercase block mb-1">
                                                    {item.category}
                                                </span>
                                                <h3 className="font-headline text-2xl font-extrabold text-on-surface">{item.name}</h3>
                                                <p className="text-on-surface-variant text-sm mt-1">
                                                    Size: {item.size?.[0] || 'Default'} | Color: {item.color?.[0] || 'Standard'}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-headline text-xl font-bold text-on-surface">
                                                    ${(item.is_sale ? (item.sale_price || item.price) : item.price).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-6 pt-2">
                                            <div className="flex items-center bg-surface-container rounded-full p-1">
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-sm">remove</span>
                                                </button>
                                                <span className="mx-4 font-bold text-sm min-w-[20px] text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-sm">add</span>
                                                </button>
                                            </div>
                                            <div className="flex gap-6">
                                                <button className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 text-sm font-semibold group/btn">
                                                    <span className="material-symbols-outlined text-lg group-hover/btn:fill-1">favorite</span>
                                                    Save
                                                </button>
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-on-surface-variant hover:text-error transition-colors flex items-center gap-2 text-sm font-semibold"
                                                >
                                                    <span className="material-symbols-outlined text-lg">delete</span>
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {index < items.length - 1 && <div className="h-px bg-surface-container-high w-full"></div>}
                            </React.Fragment>
                        ))
                    )}
                </div>

                <div className="lg:col-span-4">
                    <div className="sticky top-32 bg-white rounded-3xl p-8 shadow-[0_24px_48px_-12px_rgba(44,47,48,0.08)] border border-surface-container">
                        <h4 className="font-headline text-2xl font-extrabold mb-8 text-on-surface">Order Summary</h4>
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-on-surface-variant">
                                <span className="font-medium">Subtotal</span>
                                <span className="font-bold text-on-surface">${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between text-on-surface-variant">
                                <span className="font-medium">Shipping</span>
                                <span className="font-bold text-primary">Complimentary</span>
                            </div>
                            <div className="flex justify-between text-on-surface-variant">
                                <span className="font-medium">Estimated Tax</span>
                                <span className="font-bold text-on-surface">${tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="pt-6 border-t border-surface-container flex justify-between items-center">
                                <span className="font-headline font-bold text-xl text-on-surface">Total</span>
                                <span className="font-headline font-extrabold text-3xl text-primary">${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                        <button
                            disabled={items.length === 0}
                            onClick={handleCheckout}
                            className={`w-full py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 mb-6 transition-all duration-200 ${items.length > 0
                                ? 'bg-gradient-to-br from-[#0052CC] to-[#3373D4] text-white hover:shadow-lg active:scale-95'
                                : 'bg-surface-container-highest text-on-surface-variant cursor-not-allowed opacity-50'
                                }`}
                        >
                            Proceed to Checkout
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                        <div className="space-y-4 border-t border-surface-container pt-6">
                            <div className="flex items-center gap-3 text-sm text-on-surface-variant">
                                <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
                                <span className="font-medium">Secure encrypted checkout</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-on-surface-variant">
                                <span className="material-symbols-outlined text-primary text-xl">local_shipping</span>
                                <span className="font-medium">Free express delivery on all orders</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="mt-32">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <span className="text-secondary font-bold tracking-widest text-[10px] uppercase block mb-1">Curated for you</span>
                        <h2 className="font-headline text-4xl font-extrabold text-on-surface">You May Also Like</h2>
                    </div>
                    <Link to="/collection" className="text-primary font-bold border-b-2 border-primary-container hover:border-primary transition-all pb-1 mb-1">View Collection</Link>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="group cursor-pointer">
                        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface-container-low mb-5 relative">
                            <img alt="emerald green velvet heels" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKjLKdI0yIIoFzUshzXAqHDYP3QsGfgMGYH5zi3lTlW-Jd9DOW04OB2sZjaNFbotMRiTARtKVDTinIIk3mszFmnObHY17c_IpBGg7O5hurjR6jDSTHRjSN2NK4rVjVSagtnUm22v5VE2XSqyScRAXWZodAobvRTZFCfh-fqynTpJmSFrnFi4o5A7I0fyi4NWBsoZLuhPiTy5UwJovTLDVWBvhR3lFZOTmnpXiqyO_968xtzCKtyVNfkSlrx3d2uktGxO40GKcQAGc" />
                            <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95">
                                <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                            </button>
                        </div>
                        <h4 className="font-headline font-bold text-lg text-on-surface mb-1">Velvet Monarch Heels</h4>
                        <p className="text-on-surface-variant font-medium">$310.00</p>
                    </div>
                    <div className="group cursor-pointer">
                        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface-container-low mb-5 relative">
                            <img alt="gold statement earrings with emerald stones" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiKR5RnGaHi-lWApp3-SxDEXmNKg0I3l2ppeOQf9H8xIYYmfjtbxh_G7SdPlA8Dg9uouO9EuGw83ZphvQOmjGRt-TQwJ0vN8H-FMi6W5p7Ao35tXIOvUi_gHknxVYWDpiahYNLxtel2ejvXGxOsk0JlGg7JfO_bwwYs2dnZYQGjCA1mBFaRwXgMHMlNU46sY_p-PrpF6fSNVR6rsxtnzmT-ZJdTekQ8O7qJUJPtWvZ9iS8UwcU3gXS15xFP70Tr-0-Ulmbg2eeRdc" />
                            <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95">
                                <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                            </button>
                        </div>
                        <h4 className="font-headline font-bold text-lg text-on-surface mb-1">Gilded Emerald Drops</h4>
                        <p className="text-on-surface-variant font-medium">$145.00</p>
                    </div>
                    <div className="group cursor-pointer">
                        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface-container-low mb-5 relative">
                            <img alt="emerald green silk scarf" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9oLFzYI_xWjYKr2l4WyxX1iIeidzDuOhnhCvQ8Fe_yvpxAnjhjwaDSy4fQ-WpJJMS32YzrbqLOst5DcuHpz6kip7ncryzdn3bCs-7FmkA5gOpCxnGX80Pp87cHq4QKdPolexKZxsjN13GfppQQMcKjRboqeNIYy7QB59cz2n_0VsdsToSnFFV4UsmY_oPCYRrOuM9GnPq3ZC_mM-DkApD2Ray0RZhvFM_PNrGjh2a07pyM8csXJf1P6WMAsUUjKBwVUBzXKmPjUI" />
                            <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95">
                                <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                            </button>
                        </div>
                        <h4 className="font-headline font-bold text-lg text-on-surface mb-1">Artisanal Silk Wrap</h4>
                        <p className="text-on-surface-variant font-medium">$85.00</p>
                    </div>
                    <div className="group cursor-pointer">
                        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface-container-low mb-5 relative">
                            <img alt="luxury emerald green leather handbag" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsxJ658V81O2Qm8LxTqQpFflEOAHTn0Wh0whjMygAO2lRDduuGJNNhgx6P3W_WORa_uC4ChM6Eu2fOLmPf_HgLdGo1FvMqJFFhZWvJ4yzo1eB5FwPEYJ3lmXX5TF4vBJdTBjC8YieDRTu3wqJUE40GlGimnqNhJshntGZaUqzeI3vz0_2lQkvPrnEZz0-E3v-OMjypKEBCZKhqvWNGXJkPCQokvk2-WXJ4h9DdboplkSRNj4NeTvcnqJQREQaO42RIguppWlNXR1w" />
                            <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95">
                                <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                            </button>
                        </div>
                        <h4 className="font-headline font-bold text-lg text-on-surface mb-1">Verdant Crossbody</h4>
                        <p className="text-on-surface-variant font-medium">$420.00</p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Cart;
