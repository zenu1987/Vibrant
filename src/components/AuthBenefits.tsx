import React from 'react';
import { useAppContext } from '../lib/AppContext';

const AuthBenefits: React.FC = () => {
    const { t } = useAppContext();
    const benefits = [
        { icon: 'shopping_bag', text: t('Earn Points on every purchase', 'اكسب نقاط مع كل عملية شراء') },
        { icon: 'percent', text: t('Get exclusive offers & coupons', 'احصل على عروض وكوبونات حصرية') },
        { icon: 'payments', text: t('Instant refund with Digital Pay', 'استرداد فوري مع الدفع الرقمي') },
        { icon: 'store', text: t('Use balance to shop online and in-store', 'استخدم الرصيد للتسوق عبر الإنترنت وفي المتجر') },
    ];

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full">
            <div className="bg-[#F1D9C1] p-10 text-center space-y-4">
                <h2 className="text-xl font-bold leading-tight px-4">{t('Unlock Exclusive Member Benefits', 'فتح مزايا الأعضاء الحصرية')}</h2>
            </div>
            <div className="p-4 space-y-0 divide-y divide-gray-100">
                {benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4 py-6 px-6">
                        <span className="material-symbols-outlined text-[#D9A66E] text-3xl">{benefit.icon}</span>
                        <span className="text-md font-medium text-gray-800">{benefit.text}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AuthBenefits;
