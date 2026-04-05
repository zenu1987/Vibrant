import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { insforge } from '../lib/insforge';
import { useAppContext } from '../lib/AppContext';
import toast from 'react-hot-toast';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [needsVerification, setNeedsVerification] = useState(false);
    const [otp, setOtp] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
    const { checkSession } = useAppContext();

    const from = (location.state as any)?.from || '/'; // Default to / instead of -1 for guest/login redirect sanity

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (email && password) {
            const { error } = await insforge.auth.signInWithPassword({
                email,
                password,
            });
            if (error) {
                if (error.message.toLowerCase().includes('email') || error.message.toLowerCase().includes('confirm') || error.message.toLowerCase().includes('verif')) {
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
        const { error } = await insforge.auth.signInWithOAuth({
            provider: 'google',
            redirectTo: window.location.origin + from
        });
        if (error) {
            toast.error(error.message);
        }
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        if (email && otp) {
            const { error } = await insforge.auth.verifyEmail({
                email,
                otp,
            });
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
            {/* Header */}
            <header className="bg-white px-8 h-20 flex justify-between items-center border-b border-gray-100 sticky top-0 z-50">
                <Link to="/" className="text-4xl font-black tracking-tighter outline-none">RYVA</Link>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1 cursor-pointer">
                        <span className="text-xs font-bold">العربية</span>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-3">Sign In Now</h1>
                    <p className="text-gray-500 text-lg">Enjoy the convenience of a single account across all participating brands.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
                    {/* Left Side: Login Form */}
                    <div className="lg:col-span-7 space-y-8">
                        {!needsVerification ? (
                            <>
                                {/* Facebook/Google Login */}
                                <button
                                    onClick={handleGoogleLogin}
                                    className="w-full flex items-center justify-center gap-3 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"></path>
                                    </svg>
                                    <span className="font-bold text-sm">Sign In With Google</span>
                                </button>

                                {/* Divider */}
                                <div className="relative flex items-center">
                                    <div className="flex-grow border-t border-gray-200"></div>
                                    <span className="flex-shrink mx-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">OR VIA EMAIL</span>
                                    <div className="flex-grow border-t border-gray-200"></div>
                                </div>

                                <form className="space-y-6" onSubmit={handleLogin}>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold">E-mail</label>
                                        <input
                                            className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400"
                                            placeholder="Enter your email"
                                            type="email"
                                            value={email}
                                            onChange={e => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold">Password</label>
                                        <div className="relative">
                                            <input
                                                className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400"
                                                placeholder="Enter your password"
                                                type="password"
                                                value={password}
                                                onChange={e => setPassword(e.target.value)}
                                                required
                                            />
                                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer text-xl">visibility_off</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black" type="checkbox" defaultChecked />
                                            <span className="text-sm font-bold">Remember Me</span>
                                        </label>
                                        {/* Setup forgot Password integration here later if needed */}
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-[#222222] text-white py-4 rounded-xl font-bold text-md hover:bg-black transition-colors"
                                    >
                                        Sign In
                                    </button>
                                </form>

                                <div className="space-y-6">
                                    <div className="relative flex items-center">
                                        <div className="flex-grow border-t border-gray-200"></div>
                                        <span className="flex-shrink mx-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">DON'T HAVE AN ACCOUNT?</span>
                                        <div className="flex-grow border-t border-gray-200"></div>
                                    </div>

                                    <button className="w-full py-4 border border-black rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors">
                                        Sign Up Now
                                    </button>

                                    <div className="relative flex items-center">
                                        <div className="flex-grow border-t border-gray-200"></div>
                                        <span className="flex-shrink mx-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">OR</span>
                                        <div className="flex-grow border-t border-gray-200"></div>
                                    </div>

                                    <button
                                        onClick={() => navigate('/checkout')}
                                        className="w-full py-4 border border-black rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
                                    >
                                        Checkout As A Guest
                                    </button>
                                </div>
                            </>
                        ) : (
                            <form className="space-y-6" onSubmit={handleVerify}>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Verification Code</label>
                                    <input
                                        className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400 tracking-widest font-bold text-center text-xl"
                                        placeholder="000000"
                                        type="text"
                                        maxLength={6}
                                        value={otp}
                                        onChange={e => setOtp(e.target.value)}
                                        required
                                    />
                                    <p className="text-xs text-gray-500 mt-2">
                                        Please enter the code sent to <span className="font-bold text-black">{email}</span>.
                                    </p>
                                </div>
                                <button
                                    className="w-full bg-[#222222] text-white py-4 rounded-xl font-bold text-md hover:bg-black transition-colors"
                                    type="submit"
                                >
                                    Verify & Sign In
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setNeedsVerification(false)}
                                    className="w-full py-2 text-sm font-semibold text-gray-500 hover:text-black transition-colors"
                                >
                                    Back to Login
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Right Side: Shukran Rewards */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full">
                            <div className="bg-[#F1D9C1] p-10 text-center space-y-4">
                                <h2 className="text-xl font-bold leading-tight px-4">Unlock Exclusive Member Benefits</h2>
                            </div>
                            <div className="p-4 space-y-0 divide-y divide-gray-100">
                                <div className="flex items-center gap-4 py-6 px-6">
                                    <span className="material-symbols-outlined text-[#D9A66E] text-3xl">shopping_bag</span>
                                    <span className="text-md font-medium text-gray-800">Earn Points on every purchase</span>
                                </div>
                                <div className="flex items-center gap-4 py-6 px-6">
                                    <span className="material-symbols-outlined text-[#D9A66E] text-3xl">percent</span>
                                    <span className="text-md font-medium text-gray-800">Get exclusive offers &amp; coupons</span>
                                </div>
                                <div className="flex items-center gap-4 py-6 px-6">
                                    <span className="material-symbols-outlined text-[#D9A66E] text-3xl">payments</span>
                                    <span className="text-md font-medium text-gray-800">Instant refund with Digital Pay</span>
                                </div>
                                <div className="flex items-center gap-4 py-6 px-6">
                                    <span className="material-symbols-outlined text-[#D9A66E] text-3xl">store</span>
                                    <span className="text-md font-medium text-gray-800">Use balance to shop online and in-store</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-20 py-10 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-[10px] text-gray-400 font-medium">© 2026 Retail World Limited.</p>
                </div>
            </footer>
        </div>
    );
};

export default Login;
