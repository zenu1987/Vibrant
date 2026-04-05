import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../lib/AppContext';
import { insforge } from '../lib/insforge';
import OrderCard from '../components/OrderCard';

const Profile: React.FC = () => {
    const { isLoggedIn, user, logout, t } = useAppContext();
    const navigate = useNavigate();
    const [orders, setOrders] = useState<any[]>([]);

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login', { replace: true });
        } else if (user?.id) {
            fetchOrders();
        }
    }, [isLoggedIn, navigate, user]);

    const fetchOrders = async () => {
        const { data, error } = await insforge.database
            .from('orders')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (!error && data) {
            setOrders(data);
        }
    };

    if (!isLoggedIn) return null;

    const handleSignOut = async () => {
        await logout();
        navigate('/');
    };

    return (
        <main className="pt-32 pb-24 px-8 max-w-screen-2xl mx-auto min-h-screen font-body">
            <header className="mb-20">
                <h1 className="font-extrabold tracking-tighter text-on-surface mb-4 text-4xl font-headline uppercase italic">{t('Order History', 'سجل الطلبات')}</h1>
                <p className="font-body tracking-wide max-w-lg text-sm text-on-surface-variant">{t('Manage your previous selections, track current shipments, and view your curated editorial history.', 'إدارة اختياراتك السابقة، وتتبع الشحنات الحالية، وعرض سجلك المنسق.')}</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-8 flex flex-col gap-12">
                    {orders.length === 0 ? (
                        <div className="text-center py-20 px-4 bg-surface-container-low/50 rounded-2xl border border-dashed border-outline-variant/30">
                            <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-3">inventory_2</span>
                            <h4 className="font-headline font-bold text-lg text-on-surface mb-2">{t('No past orders yet', 'لا توجد طلبات سابقة بعد')}</h4>
                            <p className="text-on-surface-variant mb-6 text-sm max-w-sm mx-auto">{t("It looks like you haven't reserved any pieces. Discover our latest curated collection to start.", "يبدو أنك لم تقم بحجز أي قطع بعد. اكتشف أحدث مجموعتنا المنسقة للبدء.")}</p>
                            <button onClick={() => navigate('/collection')} className="px-6 py-3 bg-zinc-900 text-white rounded-full font-bold text-sm tracking-wide hover:bg-black transition-colors">
                                {t('Shop Collection', 'تسوق المجموعة')}
                            </button>
                        </div>
                    ) : (
                        orders.map(order => <OrderCard key={order.id} order={order} />)
                    )}
                </div>

                <aside className="lg:col-span-4">
                    <div className="bg-surface-container-lowest p-8 rounded-2xl sticky top-32 border border-outline-variant/10 shadow-sm">
                        <h3 className="font-headline font-black tracking-[0.2em] uppercase text-on-surface-variant mb-8 text-[0.6rem]">{t('Account Management', 'إدارة الحساب')}</h3>

                        <nav className="flex flex-col gap-2">
                            <div className="group flex items-center justify-between p-4 rounded-xl bg-surface-container-low transition-all">
                                <div className="flex items-center gap-4">
                                    <span className="material-symbols-outlined text-primary">history</span>
                                    <span className="font-bold text-xs text-on-surface">{t('Order History', 'سجل الطلبات')}</span>
                                </div>
                                <span className="material-symbols-outlined text-primary text-sm">chevron_right</span>
                            </div>

                            <button onClick={handleSignOut} className="w-full text-left group flex items-center justify-between p-4 rounded-xl hover:bg-error/5 transition-all mt-4">
                                <div className="flex items-center gap-4">
                                    <span className="material-symbols-outlined text-error">logout</span>
                                    <span className="font-medium text-error text-xs">{t('Sign Out', 'تسجيل الخروج')}</span>
                                </div>
                            </button>
                        </nav>

                        <div className="mt-12 p-6 bg-surface-container-high/50 rounded-xl">
                            <p className="font-headline font-bold text-on-surface uppercase tracking-widest mb-2 text-[0.6rem]">{t('Need Assistance?', 'هل تحتاج إلى مساعدة؟')}</p>
                            <p className="text-on-surface-variant mb-4 text-xs leading-relaxed">{t('Our editorial support team is available 24/7 for order inquiries.', 'فريق دعمنا متاح على مدار الساعة طوال أيام الأسبوع للاستفسار عن الطلبات.')}</p>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Profile;
