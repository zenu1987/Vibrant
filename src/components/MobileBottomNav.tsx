import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../lib/AppContext';

const MobileBottomNav: React.FC = () => {
    const location = useLocation();
    const { t } = useAppContext();

    const navItems = [
        { path: '/', label: t('Shop', 'تسوق'), icon: 'storefront' },
        { path: '/collection', label: t('Menu', 'القائمة'), icon: 'grid_view' },
        { path: '/favorites', label: t('Saved', 'المحفوظة'), icon: 'favorite' },
        { path: '/cart', label: t('Bag', 'الحقيبة'), icon: 'shopping_cart' },
    ];

    return (
        <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 backdrop-blur-xl z-50 border-t border-slate-100 shadow-sm md:hidden">
            {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                    <Link
                        key={item.path}
                        className={`flex flex-col items-center justify-center px-3 py-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400'}`}
                        to={item.path}
                    >
                        <span className="material-symbols-outlined text-xl">{item.icon}</span>
                        <span className="font-body text-[8px] font-bold uppercase tracking-widest mt-0.5">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
};

export default MobileBottomNav;
