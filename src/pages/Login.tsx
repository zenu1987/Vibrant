import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAppContext } from '../lib/AppContext';
import toast from 'react-hot-toast';
import AuthBenefits from '../components/AuthBenefits';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [needsVerification, setNeedsVerification] = useState(false);
    const [otp, setOtp] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
    const { checkSession, language, toggleLanguage, t } = useAppContext();

    const from = (location.state as any)?.from || '/';

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (email && password) {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) {
                if (error.message.toLowerCase().match(/email|confirm|verif/)) {
                    setNeedsVerification(true);
                } else {
                    toast.error(error.message);
                }
            } else {
                await checkSession();
                toast.success('Logged in successfully');
                navigate(from, { replace: true });
            }
        }
    };

    const handleGoogleLogin = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + from
            }
        });
        if (error) toast.error(error.message);
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        if (email && otp) {
            const { error } = await supabase.auth.verifyOtp({ email, token: otp, type: 'email' });
            if (error) {
                toast.error(error.message);
            } else {
                await checkSession();
                toast.success('Verified and logged in successfully');
                navigate(from, { replace: true });
            }
        }
    };

    return (
        <div className="bg-[#FAFAFA] font-body text-on-surface min-h-screen">
            <header className="bg-white px-8 h-20 flex justify-between items-center border-b border-gray-100 sticky top-0 z-50">
                <Link to="/" className="text-4xl font-black tracking-tighter outline-none">RYVA</Link>
                <div className="flex items-center gap-6">
                    <button
                        onClick={toggleLanguage}
                        className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-secondary transition-colors"
                    >
                        {language === 'en' ? 'العربية' : 'English'}
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-3">{t('Sign In Now', 'سجل دخولك الآن')}</h1>
                    <p className="text-gray-500 text-lg">{t('Enjoy the convenience of a single account across all participating brands.', 'استمتع براحة حساب واحد عبر جميع العلامات التجارية المشاركة.')}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
                    <div className="lg:col-span-7 space-y-8">
                        {!needsVerification ? (
                            <>
                                <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-3 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" /></svg>
                                    <span className="font-bold text-sm">{t('Sign In With Google', 'تسجيل الدخول باستخدام جوجل')}</span>
                                </button>
                                <div className="relative flex items-center"><div className="flex-grow border-t border-gray-200"></div><span className="mx-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t('OR VIA EMAIL', 'أو عبر البريد الإلكتروني')}</span><div className="flex-grow border-t border-gray-200"></div></div>
                                <form className="space-y-6" onSubmit={handleLogin}>
                                    <div className="space-y-2"><label className="text-sm font-bold">{t('E-mail', 'البريد الإلكتروني')}</label><input className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-black outline-none placeholder:text-gray-400" placeholder={t("Enter your email", "أدخل بريدك الإلكتروني")} type="email" value={email} onChange={e => setEmail(e.target.value)} required /></div>
                                    <div className="space-y-2"><label className="text-sm font-bold">{t('Password', 'كلمة المرور')}</label><div className="relative"><input className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-black outline-none placeholder:text-gray-400" placeholder={t("Enter your password", "أدخل كلمة المرور")} type="password" value={password} onChange={e => setPassword(e.target.value)} required /><span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">visibility_off</span></div></div>
                                    <button type="submit" className="w-full bg-[#222222] text-white py-4 rounded-xl font-bold hover:bg-black transition-colors">{t('Sign In', 'تسجيل الدخول')}</button>
                                </form>
                                <div className="space-y-6 text-center">
                                    <div className="relative flex items-center"><div className="flex-grow border-t border-gray-200"></div><span className="mx-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t('NO ACCOUNT?', 'ليس لديك حساب؟')}</span><div className="flex-grow border-t border-gray-200"></div></div>
                                    <button className="w-full py-4 border border-black rounded-xl font-bold hover:bg-gray-50">{t('Sign Up Now', 'سجل الآن')}</button>
                                    <button onClick={() => navigate('/checkout')} className="w-full py-4 border border-black rounded-xl font-bold hover:bg-gray-50">{t('Checkout As A Guest', 'إتمام الشراء كضيف')}</button>
                                </div>
                            </>
                        ) : (
                            <form className="space-y-6" onSubmit={handleVerify}>
                                <div className="space-y-2"><label className="text-sm font-bold">{t('Verification Code', 'رمز التحقق')}</label><input className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-black outline-none text-center text-xl font-bold tracking-widest" placeholder="000000" type="text" maxLength={6} value={otp} onChange={e => setOtp(e.target.value)} required /></div>
                                <button className="w-full bg-[#222222] text-white py-4 rounded-xl font-bold transition-colors" type="submit">{t('Verify & Sign In', 'التحقق وتسجيل الدخول')}</button>
                                <button type="button" onClick={() => setNeedsVerification(false)} className="w-full py-2 text-sm font-semibold text-gray-500 hover:text-black">{t('Back to Login', 'العودة لتسجيل الدخول')}</button>
                            </form>
                        )}
                    </div>
                    <div className="lg:col-span-5">
                        <AuthBenefits />
                    </div>
                </div>
            </main>

            <footer className="mt-20 py-10 border-t border-gray-100 text-center text-[10px] text-gray-400">
                © 2026 RYVA. {t('ALL RIGHTS RESERVED.', 'جميع الحقوق محفوظة.')}
            </footer>
        </div>
    );
};

export default Login;
