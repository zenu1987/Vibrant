import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useAppContext } from '../lib/AppContext';
import { useOrder } from '../hooks/useOrder';
import OrderSummary from '../components/OrderSummary';
import AedSymbol from '../components/AedSymbol';

const Checkout: React.FC = () => {
    const { items, getSubtotal } = useCartStore();
    const navigate = useNavigate();
    const { user, language, toggleLanguage, t } = useAppContext();

    const subtotal = getSubtotal();
    const shipping = subtotal > 0 ? 0 : 0;
    const total = subtotal + shipping;

    const { placeOrder, isSubmitting } = useOrder();

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        placeOrder(formData, total);
    };

    return (
        <div className="bg-[#F8F8F8] text-on-surface font-sans min-h-screen">
            {/* Header */}
            <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="text-[42px] font-extrabold tracking-tighter leading-none">RYVA</Link>
                    </div>
                    <div className="flex items-center gap-8 text-[13px] text-gray-500 font-medium">
                        <button
                            onClick={toggleLanguage}
                            className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-secondary transition-colors"
                        >
                            {language === 'en' ? 'العربية' : 'English'}
                        </button>
                        <div className="flex flex-col items-end border-l pl-8 border-gray-100">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                                <span>{t('Chat with us now', 'تحدث معنا الآن')} <span className="text-[#E87E4C]">({t('Online', 'متصل')})</span></span>
                            </div>
                            <span className="text-[11px] text-gray-400 mt-0.5">{t('7 Days a week, 24 hours a day', '7 أيام في الأسبوع، 24 ساعة في اليوم')}</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Column */}
                <form id="checkout-form" onSubmit={handleFormSubmit} className="space-y-12">
                    {/* Shipping Method */}
                    <section>
                        <h2 className="text-[22px] font-bold mb-6">{t('Select a shipping method', 'اختر طريقة الشحن')}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div className="p-6 rounded-xl border-2 border-[black] bg-white flex flex-col items-center text-center cursor-pointer transition-all">
                                <span className="font-bold text-base mb-1">Home Delivery</span>
                                <span className="text-sm text-gray-500">Get your product delivered to your home.</span>
                            </div>
                        </div>
                    </section>

                    {/* Address Form */}
                    <section>
                        <h2 className="text-[20px] font-bold mb-6">{t('Add your shipping address', 'أضف عنوان الشحن الخاص بك')}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold">{t('Full Name', 'الاسم الكامل')}</label>
                                <input name="name" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder={t("Enter your full name", "أدخل اسمك الكامل")} type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">{t('Mobile', 'رقم الهاتف المتحرك')}</label>
                                <div className="flex">
                                    <span className="h-[54px] px-4 flex items-center bg-white border border-r-0 border-gray-200 rounded-l-xl text-gray-500">+971</span>
                                    <input name="phone" defaultValue={user?.phone || ''} className="w-full h-[54px] px-4 rounded-r-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="50XXXXXXX" type="tel" />
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold">{t('Email', 'البريد الإلكتروني')}</label>
                                <input name="email" defaultValue={user?.email || ''} className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder={t("Enter your email address", "أدخل عنوان بريدك الإلكتروني")} type="email" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">{t('Emirate', 'الإمارة')}</label>
                                <input name="emirate" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder={t("e.g Dubai", "مثل دبي")} type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">{t('Area', 'المنطقة')}</label>
                                <input name="area" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder={t("e.g Downtown", "مثل وسط المدينة")} type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">{t('Building Name/Villa No', 'اسم المبنى/رقم الفيلا')}</label>
                                <input name="building" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder={t("e.g Bay central west tower", "مثل برج باي سنترال")} type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">{t('Floor, Apartment No.', 'الطابق، رقم الشقة')}</label>
                                <input name="floor" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder={t("e.g 6th floor, apt 602", "مثل الطابق السادس، شقة 602")} type="text" />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <div className="flex items-center gap-1">
                                    <label className="text-sm font-bold">{t('Makani No.', 'رقم مكاني')} <span className="text-gray-400 font-normal">({t('optional', 'اختياري')})</span></label>
                                    <span className="material-symbols-outlined text-[16px] text-gray-400">help</span>
                                </div>
                                <input name="makani" className="w-full h-[54px] px-4 rounded-xl border border-gray-200 bg-white focus:border-black focus:ring-0 transition-colors" placeholder="e.g 3005123456" type="text" />
                                <p className="text-[12px] text-gray-400 mt-1">{t('Help us deliver to your exact location', 'ساعدنا في التوصيل لموقعك بدقة')}</p>
                            </div>
                            <div className="md:col-span-2 space-y-3 pt-2">
                                <label className="text-sm font-bold">{t('Address Type', 'نوع العنوان')} <span className="text-gray-400 font-normal">({t('optional', 'اختياري')})</span></label>
                                <div className="flex gap-4">
                                    <button className="flex items-center gap-2 px-6 h-[48px] rounded-xl border border-gray-200 bg-white text-sm font-medium hover:border-black transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">home</span>
                                        {t('Home', 'المنزل')}
                                    </button>
                                    <button className="flex items-center gap-2 px-6 h-[48px] rounded-xl border border-gray-200 bg-white text-sm font-medium hover:border-black transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">business</span>
                                        {t('Office', 'المكتب')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Payment Method */}
                    <section>
                        <h2 className="text-[20px] font-bold mb-6">{t('Select a payment method', 'اختر طريقة الدفع')}</h2>
                        <div className="border border-gray-200 rounded-2xl bg-white p-6 relative">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="material-symbols-outlined text-gray-400">payments</span>
                                <span className="font-bold">{t('Cash on Delivery (COD)', 'الدفع عند الاستلام')}</span>
                            </div>
                            <div className="bg-blue-50/50 p-4 rounded-lg flex gap-3">
                                <p className="text-[13px] text-gray-600 leading-relaxed">
                                    {t('Cash on Delivery is available for this order. Please keep exact change ready at delivery to ensure a smooth handover.', 'الدفع عند الاستلام متاح لهذا الطلب. يرجى توفير المبلغ الدقيق عند التسليم لضمان عملية تسليم سلسة.')}
                                </p>
                            </div>
                        </div>
                    </section>
                </form>

                {/* Right Column: Order Summary */}
                <aside className="space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                        <h2 className="text-[18px] font-bold mb-8">{t('Your Order Summary', 'ملخص طلبك')}</h2>
                        <div className="space-y-8 pb-8 border-b border-gray-100">
                            <h3 className="text-sm font-bold uppercase tracking-wide text-gray-800">{t('Shipment Details', 'تفاصيل الشحنة')}</h3>

                            {items.length === 0 ? (
                                <p className="text-sm text-gray-500">{t('Your basket is empty.', 'حقيبتك فارغة.')}</p>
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
                                                    <span className="text-black font-bold text-[14px] flex items-center gap-1">{t('Price:', 'السعر:')}<AedSymbol size="1.1em" /> {(item.is_sale && item.sale_price ? item.sale_price : item.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <OrderSummary
                            subtotal={subtotal}
                            shipping={shipping}
                            itemsCount={items.length}
                            className="pt-6"
                        />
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
                        <div className="pt-8 border-t border-gray-100">
                            <button
                                form="checkout-form"
                                type="submit"
                                disabled={isSubmitting || items.length === 0}
                                className={`w-full h-[64px] rounded-xl font-bold uppercase tracking-widest transition-all ${isSubmitting || items.length === 0
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-black text-white hover:bg-neutral-800'
                                    }`}
                            >
                                {isSubmitting ? t('Placing Order...', 'جاري تقديم الطلب...') : t('Place Order', 'إتمام الطلب')}
                            </button>
                        </div>
                    </div>
                </aside>
            </main>

            {/* Footer */}
            <footer className="bg-white mt-12 py-10 border-t border-gray-100">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Progress Indicator */}
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">{t('STEP 2 OF 3', 'خطوة 2 من 3')}</span>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#E0E0E0]"></div>
                            <div className="w-6 h-2 rounded flex-shrink-0 bg-black"></div>
                            <div className="w-2 h-2 rounded-full bg-[#E0E0E0]"></div>
                        </div>
                    </div>
                    <div className="flex items-center gap-10 text-[11px] font-bold text-gray-400 tracking-[0.1em] uppercase">
                        <span className="text-gray-300 font-normal normal-case tracking-normal">© 2024 RYVA. {t('ALL RIGHTS RESERVED.', 'جميع الحقوق محفوظة.')}</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Checkout;
