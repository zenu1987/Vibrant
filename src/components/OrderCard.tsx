import React from 'react';
import { useAppContext } from '../lib/AppContext';
import AedSymbol from './AedSymbol';

interface OrderItem {
    name: string;
    image_url: string;
}

interface OrderProps {
    order: {
        id: string;
        created_at: string;
        status: string;
        total: number;
        items: OrderItem[];
    };
}

const OrderCard: React.FC<OrderProps> = ({ order }) => {
    const { t, language } = useAppContext();
    const dateStr = new Date(order.created_at).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const orderId = order.id?.slice(0, 8).toUpperCase() || 'UNKNOWN';
    const inTransit = order.status !== 'delivered';
    const isCancelled = order.status === 'cancelled';

    const getStatusLabel = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'delivered': return t('Delivered', 'تم التوصيل');
            case 'cancelled': return t('Cancelled', 'ملغي');
            case 'processing': return t('Processing', 'جاري المعالجة');
            case 'shipped': return t('Shipped', 'تم الشحن');
            default: return t('Processing', 'جاري المعالجة');
        }
    };

    return (
        <article className={`group ${isCancelled ? 'opacity-70 hover:opacity-100 transition-opacity' : ''}`}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-4 mb-6 border-b border-outline-variant/15">
                <div>
                    <span className="text-[0.6rem] uppercase tracking-widest text-on-surface-variant font-medium">{t('Order #RY-', 'الطلب #RY-')}{orderId}</span>
                    <h2 className="font-headline font-bold text-on-surface mt-1 text-base">{dateStr}</h2>
                </div>
                <div className="mt-4 md:mt-0 text-right flex items-center gap-2">
                    {inTransit && !isCancelled && <span className="w-2 h-2 rounded-full bg-primary"></span>}
                    <span className={`px-3 py-1 rounded-full text-[0.75rem] font-bold tracking-wide uppercase ${inTransit && !isCancelled ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-on-surface'}`}>
                        {getStatusLabel(order.status)}
                    </span>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center bg-surface-container-low rounded-xl p-6 transition-all hover:bg-surface-container-highest/40">
                <div className="flex -space-x-4 overflow-hidden">
                    {order.items?.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="w-24 h-32 flex-shrink-0 bg-surface-container-highest rounded-lg overflow-hidden ring-4 ring-surface-container-low shadow-sm">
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
                    <p className="text-on-surface-variant uppercase tracking-tighter text-[0.65rem] mb-1">{t('Total Amount', 'المبلغ الإجمالي')}</p>
                    <p className="font-bold text-on-surface flex items-center gap-1 leading-none"><AedSymbol size="1.2em" /> {order.total?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                </div>

                <div className="flex gap-3 w-full md:w-auto justify-center">
                    <button className="px-6 py-2.5 rounded-full text-xs font-bold tracking-tight bg-on-surface text-surface hover:opacity-90 transition-opacity">
                        {t('Order Details', 'تفاصيل الطلب')}
                    </button>
                </div>
            </div>
        </article>
    );
};

export default OrderCard;
