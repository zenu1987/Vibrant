import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../lib/AppContext';

const Profile: React.FC = () => {
    const { isLoggedIn, user, logout } = useAppContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login', { replace: true });
        }
    }, [isLoggedIn, navigate]);

    if (!isLoggedIn) return null;

    const handleSignOut = async () => {
        await logout();
        navigate('/');
    };

    return (
        <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen font-body">
            <header className="mb-16">
                <span className="text-sm font-semibold tracking-widest text-primary uppercase mb-4 block">
                    Account
                </span>
                <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-on-surface">
                    Welcome Back
                </h1>
                <p className="text-on-surface-variant max-w-xl text-lg leading-relaxed">
                    Manage your preferences, track your reserved pieces, and elevate your personal aesthetic.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-surface-container-low rounded-3xl p-8 shadow-sm border border-outline-variant/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-700"></div>
                        <span className="material-symbols-outlined text-4xl text-primary mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
                        <h3 className="font-headline text-2xl font-bold text-on-surface mb-1">Your Details</h3>
                        <p className="text-secondary font-medium tracking-wide mb-8">{user?.email}</p>

                        <div className="space-y-3 border-t border-outline-variant/10 pt-6">
                            <button className="w-full flex justify-between items-center py-2 text-on-surface font-semibold hover:text-primary transition-colors">
                                Edit Profile <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                            </button>
                            <button className="w-full flex justify-between items-center py-2 text-on-surface font-semibold hover:text-primary transition-colors">
                                Payment Methods <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                            </button>
                            <button className="w-full flex justify-between items-center py-2 text-on-surface font-semibold hover:text-primary transition-colors">
                                Addresses <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                            </button>
                        </div>

                        <button
                            onClick={handleSignOut}
                            className="mt-8 w-full py-4 rounded-full border-2 border-outline-variant/20 text-on-surface font-bold hover:bg-error/10 hover:text-error hover:border-error/20 transition-all flex justify-center items-center gap-2"
                        >
                            <span className="material-symbols-outlined text-sm">logout</span>
                            Sign Out
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-white rounded-3xl p-8 border border-outline-variant/10 shadow-[0_8px_32px_-12px_rgba(44,47,48,0.05)]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-headline text-2xl font-bold text-on-surface">Order History</h3>
                            <button className="text-sm font-bold text-primary hover:underline">View All</button>
                        </div>
                        <div className="text-center py-16 px-4 bg-surface-container-low/50 rounded-2xl border border-dashed border-outline-variant/30">
                            <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-3">inventory_2</span>
                            <h4 className="font-headline font-bold text-lg text-on-surface mb-2">No past orders yet</h4>
                            <p className="text-on-surface-variant mb-6 text-sm max-w-sm mx-auto">It looks like you haven't reserved any pieces. Discover our latest curated collection to start.</p>
                            <button onClick={() => navigate('/collection')} className="px-6 py-3 bg-surface-container-high rounded-full font-bold text-sm hover:bg-surface-container-highest transition-colors">
                                Shop Collection
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 border border-outline-variant/10 shadow-[0_8px_32px_-12px_rgba(44,47,48,0.05)]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-headline text-2xl font-bold text-on-surface">Saved Items</h3>
                            <button className="text-sm font-bold text-primary hover:underline">View All</button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            <div className="text-center py-10 px-4 bg-surface-container-low/50 rounded-2xl border border-dashed border-outline-variant/30 col-span-full">
                                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-3">favorite</span>
                                <h4 className="font-headline font-bold text-lg text-on-surface mb-2">Your wishlist is empty</h4>
                                <p className="text-on-surface-variant text-sm max-w-sm mx-auto">Save your curated favorites here for later.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Profile;
