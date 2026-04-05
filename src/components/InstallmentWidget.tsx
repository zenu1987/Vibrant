import React from 'react';
import { useAppContext } from '../lib/AppContext';
import AedSymbol from './AedSymbol';

interface InstallmentWidgetProps {
    total: number;
    className?: string;
}

const InstallmentWidget: React.FC<InstallmentWidgetProps> = ({ total, className = '' }) => {
    const { t } = useAppContext();
    if (total <= 0) return null;

    const installmentAmount = (total / 4).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    return (
        <div className={`p-4 border border-neutral-100 rounded-lg bg-neutral-50/50 flex items-center gap-4 ${className}`}>
            <div className="text-[12px] leading-tight">
                {t('Pay', 'ادفع')} <span className="font-bold underline">{t('4 interest-free', '4 دفعات بدون فوائد')}</span> {t('payments of', 'بقيمة')} <br />
                <span className="font-bold flex items-center gap-1 mt-1"><AedSymbol size="1.2em" /> {installmentAmount} {t('/ mo', '/ شهرياً')}</span> {t('with', 'مع')}
            </div>
            <div className="flex gap-2 ml-auto grayscale items-center">
                <span className="text-[14px] font-black italic tracking-tighter">tabby</span>
                <span className="w-px h-6 bg-neutral-300"></span>
                <span className="text-[14px] font-black italic tracking-tighter text-pink-500">tamara</span>
            </div>
        </div>
    );
};

export default InstallmentWidget;
