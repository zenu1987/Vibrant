import React from 'react';
import { useAppContext } from '../lib/AppContext';

interface OrderSummaryProps {
    subtotal: number;
    shipping: number;
    tax?: number;
    itemsCount: number;
    className?: string;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
    subtotal,
    shipping,
    tax = 0,
    itemsCount,
    className = ''
}) => {
    const { t, language } = useAppContext();
    const total = subtotal + shipping + tax;

    return (
        <div className={`space-y-6 ${className}`}>
            <div className="space-y-4">
                <div className="flex justify-between text-base font-bold">
                    <span>{t('Subtotal:', 'المجموع الفرعي:') || 'Subtotal:'}</span>
                    <span>
                        <span className="text-[13px] font-normal mr-1">{t('AED', 'درهم')}</span>
                        {subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                </div>
                <div className="flex justify-between items-center text-[15px]">
                    <span className="font-bold">{t('Standard Ground Shipping', 'الشحن البري القياسي')}</span>
                    <span className={shipping === 0 ? "text-green-600 font-bold uppercase text-[13px]" : "font-bold text-[13px]"}>
                        {shipping === 0 ? t('Free', 'مجاني') : `${t('AED', 'درهم')} ${shipping.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                    </span>
                </div>
                {tax > 0 && (
                    <div className="flex justify-between items-center text-[15px]">
                        <span className="font-bold">{t('Estimated Tax (5%)', 'الضريبة المقدرة (5%)')}</span>
                        <span className="font-bold text-[13px]">
                            {t('AED', 'درهم')} {tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                )}
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-1">
                <div className="flex justify-between items-baseline text-[22px] font-extrabold">
                    <span>{t('Total', 'الإجمالي')} ({itemsCount} {t('Item', 'منتج')}{itemsCount !== 1 && language === 'en' ? 's' : ''})</span>
                    <span>
                        <span className="text-[16px] font-bold mr-1">{t('AED', 'درهم')}</span>
                        {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                </div>
                <p className="text-[11px] text-gray-400 font-medium">{t('(Inclusive of any applicable VAT)', '(شامل أي ضريبة قيمة مضافة مطبقة)')}</p>
            </div>
        </div>
    );
};

export default OrderSummary;
