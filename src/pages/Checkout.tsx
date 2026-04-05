import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { insforge } from '../lib/insforge';
import { useAppContext } from '../lib/AppContext';
import toast from 'react-hot-toast';

const Checkout: React.FC = () => {
    const { items, getSubtotal, clearCart } = useCartStore();
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const subtotal = getSubtotal();
    const shipping = subtotal > 0 ? 0 : 0; // Example standard ground free shipping
    const total = subtotal + shipping; // Assuming tax is inclusive or omitted

    const { user } = useAppContext();

    const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (items.length === 0) {
            toast.error("Your basket requires items to perform a checkout.");
            return;
        }

        setIsSubmitting(true);
        const form = e.currentTarget;
        const formData = new FormData(form);

        const email = formData.get('email') as string;
        const phone = formData.get('phone') as string;
        const name = formData.get('name') as string;
        const emirate = formData.get('emirate') as string;
        const area = formData.get('area') as string;
        const building = formData.get('building') as string;

        if (!name || !email || !phone || !emirate || !area || !building) {
            toast.error("Please complete all shipping address fields before placing your order.");
            setIsSubmitting(false);
            return;
        }

        const payload = {
            user_id: user?.id,
            email,
            phone,
            name,
            emirate,
            area,
            building,
            total,
            items,
            status: 'pending'
        };

        const { error } = await insforge.database.from('orders').insert(payload);

        if (error) {
            toast.error(error.message);
            setIsSubmitting(false);
            return;
        }

        clearCart();
        setIsSubmitting(false);
        toast.success("Order PLACED successfully! Thank you for shopping with RYVA.");
        navigate('/profile');
    };

    return (
        <div className="bg-[#F8F8F8] text-on-surface font-sans">
            {/* Header */}
            <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="text-[42px] font-extrabold tracking-tighter leading-none">RYVA</Link>
                    </div>
                    <div className="flex items-center gap-8 text-[13px] text-gray-500 font-medium">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[20px]">call</span>
                            <span>Call 800-629823</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                                <span>Chat with us now <span className="text-[#E87E4C]">(Online)</span></span>
                            </div>
                            <span className="text-[11px] text-gray-400 mt-0.5">7 Days a week, 24 hours a day</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Column */}
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-12">
                    {/* Shipping Method */}
                    <section>
                        <h2 className="text-[22px] font-bold mb-6">Select a shipping method</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div className="p-6 rounded-xl border-2 border-[black] bg-white flex flex-col items-center text-center cursor-pointer transition-all">
                                <span className="font-bold text-base mb-1">Home Delivery</span>
                                <span className="text-sm text-gray-500">Get your product delivered to your home.</span>
                            </div>
                        </div>
                    </section>

                    {/* Address Form */}
                    <section>
                        <h2 className="text-[20px] font-bold mb-6">Add your shipping address</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Full Name</label>
                                <input name="name" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="Enter your full name" type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Mobile</label>
                                <div className="flex">
                                    <span className="h-[54px] px-4 flex items-center bg-white border border-r-0 border-gray-200 rounded-l-xl text-gray-500">+971</span>
                                    <input name="phone" defaultValue={user?.phone || ''} className="w-full h-[54px] px-4 rounded-r-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="50XXXXXXX" type="tel" />
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold">Email</label>
                                <input name="email" defaultValue={user?.email || ''} className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="Enter your email address" type="email" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Emirate</label>
                                <input name="emirate" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="e.g Dubai" type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Area</label>
                                <input name="area" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="e.g Downtown" type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Building Name/Villa No</label>
                                <input name="building" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="e.g Bay central west tower" type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Floor, Apartment No.</label>
                                <input name="floor" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="e.g 6th floor, apt 602" type="text" />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <div className="flex items-center gap-1">
                                    <label className="text-sm font-bold">Makani No. <span className="text-gray-400 font-normal">(optional)</span></label>
                                    <span className="material-symbols-outlined text-[16px] text-gray-400">help</span>
                                </div>
                                <input name="makani" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="e.g 3005123456" type="text" />
                                <p className="text-[12px] text-gray-400 mt-1">Help us deliver to your exact location</p>
                            </div>
                            <div className="md:col-span-2 space-y-3 pt-2">
                                <label className="text-sm font-bold">Address Type <span className="text-gray-400 font-normal">(optional)</span></label>
                                <div className="flex gap-4">
                                    <button className="flex items-center gap-2 px-6 h-[48px] rounded-xl border border-gray-200 bg-white text-sm font-medium hover:border-black transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">home</span>
                                        Home
                                    </button>
                                    <button className="flex items-center gap-2 px-6 h-[48px] rounded-xl border border-gray-200 bg-white text-sm font-medium hover:border-black transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">business</span>
                                        Office
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Payment Method */}
                    <section>
                        <h2 className="text-[20px] font-bold mb-6">Select a payment method</h2>
                        <div className="border border-gray-200 rounded-2xl bg-white p-6 relative">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="material-symbols-outlined text-gray-400">payments</span>
                                <span className="font-bold">Cash on Delivery (COD)</span>
                            </div>
                            <div className="bg-blue-50/50 p-4 rounded-lg flex gap-3">
                                <p className="text-[13px] text-gray-600 leading-relaxed">
                                    Cash on Delivery is available for this order. Please keep exact change ready at delivery to ensure a smooth handover.
                                </p>
                            </div>
                        </div>
                    </section>
                </form>

                {/* Right Column: Order Summary */}
                <aside className="space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                        <h2 className="text-[18px] font-bold mb-8">Your Order Summary</h2>
                        <div className="space-y-8 pb-8 border-b border-gray-100">
                            <h3 className="text-sm font-bold uppercase tracking-wide text-gray-800">Shipment Details</h3>

                            {items.length === 0 ? (
                                <p className="text-sm text-gray-500">Your basket is empty.</p>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-20 h-24 bg-[#F2F2F2] rounded-lg overflow-hidden flex-shrink-0">
                                            <img alt={item.name} className="w-full h-full object-cover" src={item.image_url} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-[14px] font-semibold text-gray-900 truncate">{item.name}</h4>
                                            <div className="text-[12px] text-gray-400 mt-1 space-y-0.5">
                                                <p>Size: {item.size?.[0] || 'Default'}</p>
                                                <p>Color: {item.color?.[0] || 'Standard'}</p>
                                                <div className="flex justify-between items-end mt-2">
                                                    <span className="text-gray-500">Qty: {item.quantity}</span>
                                                    <span className="text-black font-bold text-[14px]">Price: <span className="text-xs">AED</span> {(item.is_sale && item.sale_price ? item.sale_price : item.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="py-6 space-y-4">
                            <div className="flex justify-between text-base font-bold">
                                <span>Subtotal:</span>
                                <span><span className="text-[13px] font-normal">AED</span> {subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between items-center text-[15px]">
                                <span className="font-bold">Standard Ground Shipping</span>
                                <span className="text-[#4CAF50] font-bold uppercase text-[13px]">{shipping === 0 ? 'Free' : `AED ${shipping}`}</span>
                            </div>
                        </div>

                        <div className="pt-4 space-y-1">
                            <div className="flex justify-between items-baseline text-[22px] font-extrabold">
                                <span>Total</span>
                                <span><span className="text-[16px] font-bold">AED</span> {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            <p className="text-[11px] text-gray-400 font-medium">(Inclusive of any applicable VAT)</p>
                        </div>
                    </div>

                    <div className="space-y-4">



                        {/* Payment Logos */}
                        <div className="pt-4 px-2 space-y-4">
                            <p className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">Ways you can pay:</p>
                            <div className="flex flex-wrap gap-4 opacity-70 items-center">

                                <div className="flex items-center gap-1 text-[10px] font-bold text-[#2A9D8F]">
                                    <span className="material-symbols-outlined text-[14px]">payments</span>
                                    CASH <span className="font-normal text-[8px]">on delivery</span>
                                </div>
                            </div>
                        </div>

                        <button
                            form="checkout-form"
                            type="submit"
                            disabled={isSubmitting || items.length === 0}
                            className={`w-full h-16 text-white font-bold rounded-full flex items-center justify-center gap-3 mt-6 transition-all ${isSubmitting || items.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-900'
                                }`}
                        >
                            {isSubmitting ? 'Processing...' : 'Place Order'}
                            {!isSubmitting && <span className="material-symbols-outlined text-xl">arrow_forward</span>}
                        </button>
                    </div>
                </aside>
            </main>

            {/* Footer */}
            <footer className="bg-white mt-12 py-10 border-t border-gray-100">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Progress Indicator */}
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] font-bold text-gray-400 tracking-wider">STEP 2 OF 3</span>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#E0E0E0]"></div>
                            <div className="w-6 h-2 rounded flex-shrink-0 bg-black"></div>
                            <div className="w-2 h-2 rounded-full bg-[#E0E0E0]"></div>
                        </div>
                    </div>
                    <div className="flex items-center gap-10 text-[11px] font-bold text-gray-400 tracking-[0.1em] uppercase">
                        <span className="text-gray-300 font-normal normal-case tracking-normal">© 2024 RYVA. ALL RIGHTS RESERVED.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Checkout;
