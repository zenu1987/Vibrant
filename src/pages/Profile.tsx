import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../lib/AppContext';
import { insforge } from '../lib/insforge';

const Profile: React.FC = () => {
    const { isLoggedIn, user, logout } = useAppContext();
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
            {/* Header Section */}
            <header className="mb-20">
                <h1 className="font-extrabold tracking-tighter text-on-surface mb-4 text-4xl font-headline">Order History</h1>
                <p className="font-body tracking-wide max-w-lg text-sm text-on-surface-variant">Manage your previous selections, track current shipments, and view your curated editorial history.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Orders List */}
                <div className="lg:col-span-8 flex flex-col gap-12">
                    {orders.length === 0 ? (
                        <div className="text-center py-20 px-4 bg-surface-container-low/50 rounded-2xl border border-dashed border-outline-variant/30">
                            <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-3">inventory_2</span>
                            <h4 className="font-headline font-bold text-lg text-on-surface mb-2">No past orders yet</h4>
                            <p className="text-on-surface-variant mb-6 text-sm max-w-sm mx-auto">It looks like you haven't reserved any pieces. Discover our latest curated collection to start.</p>
                            <button onClick={() => navigate('/collection')} className="px-6 py-3 bg-surface-container-high text-on-surface rounded-full font-bold text-sm tracking-wide hover:bg-surface-container-highest transition-colors">
                                Shop Collection
                            </button>
                        </div>
                    ) : (
                        orders.map(order => {
                            const dateStr = new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
                            const orderId = order.id?.slice(0, 8).toUpperCase() || 'UNKNOWN';
                            const inTransit = order.status !== 'delivered';

                            return (
                                <article key={order.id} className={`group ${order.status === 'cancelled' ? 'opacity-70 hover:opacity-100 transition-opacity' : ''}`}>
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-4 mb-6 border-b border-outline-variant/15">
                                        <div>
                                            <span className="label-md uppercase tracking-widest text-on-surface-variant font-medium text-[0.6rem]">Order #RY-{orderId}</span>
                                            <h2 className="font-headline font-bold text-on-surface mt-1 text-base">{dateStr}</h2>
                                        </div>
                                        <div className="mt-4 md:mt-0 text-right flex items-center gap-2">
                                            {inTransit && <span className="w-2 h-2 rounded-full bg-primary"></span>}
                                            <span className={`px-3 py-1 rounded-full text-[0.75rem] font-bold tracking-wide uppercase ${inTransit ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-on-surface'}`}>
                                                {order.status || 'Processing'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row gap-8 items-center bg-surface-container-low rounded-xl p-6 transition-all hover:bg-surface-container-highest/40">
                                        <div className="flex -space-x-4 overflow-hidden">
                                            {order.items?.slice(0, 3).map((item: any, idx: number) => (
                                                <div key={idx} className="w-24 h-32 flex-shrink-0 bg-surface-container-highest rounded-lg overflow-hidden ring-4 ring-surface-container-low">
                                                    <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" alt={item.name} src={item.image_url} />
                                                </div>
                                            ))}
                                            {order.items?.length > 3 && (
                                                <div className="w-12 h-32 flex items-center justify-center bg-surface-container-highest rounded-lg text-on-surface-variant font-bold ring-4 ring-surface-container-low text-sm">
                                                    +{order.items.length - 3}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-grow w-full md:w-auto text-center md:text-left">
                                            <p className="text-on-surface-variant font-label uppercase tracking-tighter text-[0.65rem] mb-1">Total Amount</p>
                                            <p className="font-bold text-on-surface">AED {order.total?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                        </div>

                                        <div className="flex gap-3 w-full md:w-auto justify-center">
                                            <button className="px-6 py-2.5 rounded-full text-xs font-bold tracking-tight bg-on-surface text-surface hover:opacity-90 transition-opacity">
                                                Order Details
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })
                    )}
                </div>

                {/* Sidebar / Settings Navigation */}
                <aside className="lg:col-span-4">
                    <div className="bg-surface-container-lowest p-8 rounded-2xl sticky top-32 border border-outline-variant/10 shadow-sm">
                        <h3 className="font-headline font-black tracking-[0.2em] uppercase text-on-surface-variant mb-8 text-[0.6rem]">Account Management</h3>

                        <nav className="flex flex-col gap-2">
                            <div className="group flex items-center justify-between p-4 rounded-xl bg-surface-container-low transition-all">
                                <div className="flex items-center gap-4">
                                    <span className="material-symbols-outlined text-primary">history</span>
                                    <span className="font-bold text-xs text-on-surface">Order History</span>
                                </div>
                                <span className="material-symbols-outlined text-primary text-sm">chevron_right</span>
                            </div>

                            <button onClick={handleSignOut} className="w-full text-left group flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low/50 hover:bg-error/10 hover:border-error/20 transition-all border-t border-outline-variant/10 mt-4 pt-8">
                                <div className="flex items-center gap-4">
                                    <span className="material-symbols-outlined text-error">logout</span>
                                    <span className="font-medium text-error text-xs">Sign Out</span>
                                </div>
                            </button>
                        </nav>

                        <div className="mt-12 p-6 bg-surface-container-high/50 rounded-xl">
                            <p className="font-headline font-bold text-on-surface uppercase tracking-widest mb-2 text-[0.6rem]">Need Assistance?</p>
                            <p className="text-on-surface-variant mb-4 text-xs leading-relaxed">Our editorial support team is available 24/7 for order inquiries.</p>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Profile;
