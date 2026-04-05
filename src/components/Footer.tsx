import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../lib/AppContext';

const Footer: React.FC = () => {
  const { t } = useAppContext();

  return (
    <footer className="bg-white text-slate-600 py-20 border-t border-surface-container-high">
      <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="md:col-span-1">
          <div className="text-[14px] font-black tracking-tighter text-black mb-6 uppercase font-headline">
            RYVA
          </div>
          <p className="text-[10px] mb-6 leading-relaxed uppercase tracking-widest">
            {t('Redefining modern fashion with an editorial lens. Quality, culture, and style intertwined.', 'إعادة تعريف الموضة الحديثة برؤية عصرية. الجودة والثقافة والأسلوب متشابكون.')}
          </p>
        </div>
        <div>
          <h5 className="text-on-surface font-headline font-bold mb-6 text-[10px] uppercase tracking-[0.3em]">{t('Shopping', 'التسوق')}</h5>
          <ul className="space-y-4 text-[10px] uppercase tracking-widest font-medium">
            <li><Link className="hover:text-primary transition-colors" to="/collection">{t("Women's Collection", "مجموعة النساء")}</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/collection">{t("Men's Wardrobe", "خزانة الرجال")}</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/collection">{t("Festive Specials", "عروض احتفالية")}</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/collection">{t("New Arrivals", "وصل حديثاً")}</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-on-surface font-headline font-bold mb-6 text-[10px] uppercase tracking-[0.3em]">{t('Assistance', 'المساعدة')}</h5>
          <ul className="space-y-4 text-[10px] uppercase tracking-widest font-medium text-zinc-500">
            <li><Link className="hover:text-black transition-colors" to="#">{t('Sustainability', 'الاستدامة')}</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">{t('Shipping & Returns', 'الشحن والإرجاع')}</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">{t('Privacy Policy', 'سياسة الخصوصية')}</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">{t('Size Guide', 'دليل المقاسات')}</Link></li>
            <li><Link className="hover:text-black transition-colors" to="#">{t('Contact Us', 'اتصل بنا')}</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-on-surface font-headline font-bold mb-6 text-[10px] uppercase tracking-[0.3em]">{t('Newsletter', 'النشرة الإخبارية')}</h5>
          <p className="text-[10px] mb-4 uppercase tracking-widest">{t('Join our editorial list for early access.', 'انضم إلى قائمتنا للحصول على وصول مبكر.')}</p>
          <div className="flex overflow-hidden border border-slate-100">
            <input className="bg-slate-50 border-none text-[10px] flex-grow focus:ring-0 px-4 py-2 uppercase tracking-widest" placeholder={t("EMAIL", "البريد الإلكتروني")} type="email" />
            <button className="bg-black text-white px-6 py-2 font-bold text-[10px] uppercase tracking-widest">{t('Join', 'انضم')}</button>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-8 mt-20 pt-8 border-t border-slate-50 text-[8px] uppercase tracking-[0.3em] text-center text-slate-400">
        © 2024 RYVA. {t('ALL RIGHTS RESERVED.', 'جميع الحقوق محفوظة.')}
      </div>
    </footer>
  );
};

export default Footer;
