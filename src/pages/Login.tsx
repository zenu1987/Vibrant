import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { insforge } from '../lib/insforge';
import { useAppContext } from '../lib/AppContext';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [needsVerification, setNeedsVerification] = useState(false);
    const [otp, setOtp] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
    const { checkSession } = useAppContext();

    const from = (location.state as any)?.from || -1;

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
                    alert(error.message);
                }
            } else {
                await checkSession();
                navigate(from, { replace: true });
            }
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
                alert(error.message);
            } else {
                await checkSession();
                navigate(from, { replace: true });
            }
        }
    };

    return (
        <main className="flex min-h-screen font-body bg-surface text-on-surface">
            {/* Visual Column (Hidden on Mobile) */}
            <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-on-surface">
                <img
                    className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-90 scale-105"
                    alt="Stunning cinematic portrait of a Pakistani model"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDvvsFNcgUjPNM08U-ZLESYS2u8oH52keh1nY9HTE9BPd8O86srwh-6PBy_NL1xRetioKKUyk9YMWmY0uA_d-PGLhbZCI2tGlB1gu08eYY6msArocmueYI3x6A0eQXVmafZx7XL093AUZmdD3O2z4v3jyQofnuEUqss-NNwDxhSQqJECVj6ms3_ciKb4-MC3tkTJi-uzaZXilXhuM5kmNefNyf2zzRipED0KkMCH2qvDLjcNaiAPxiFe_ebs03e6Uh9ErpSWLodNU"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Branding Overlay */}
                <div className="absolute top-12 left-12">
                    <span className="font-headline text-3xl font-black tracking-tighter text-surface-container-lowest">Vibrant Editorial</span>
                </div>

                {/* Contextual Quote */}
                <div className="absolute bottom-20 left-12 right-20">
                    <p className="font-headline text-5xl font-light text-surface-container-lowest leading-tight tracking-tight">
                        Refining the <span className="font-extrabold italic">Art</span> of Digital Couture.
                    </p>
                </div>
            </div>

            {/* Form Column */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-surface">
                <div className="w-full max-w-md">
                    {/* Header Section */}
                    <header className="mb-12">
                        <div className="lg:hidden mb-8">
                            <span className="font-headline text-2xl font-black tracking-tighter text-primary">Vibrant Editorial</span>
                        </div>
                        {needsVerification ? (
                            <>
                                <h1 className="font-headline text-4xl font-bold text-on-surface tracking-tight mb-2">Verify Email</h1>
                                <p className="text-on-surface-variant font-body">We've sent a verification code to your inbox.</p>
                            </>
                        ) : (
                            <>
                                <h1 className="font-headline text-4xl font-bold text-on-surface tracking-tight mb-2">Welcome back</h1>
                                <p className="text-on-surface-variant font-body">Enter your credentials to access your curated lookbook.</p>
                            </>
                        )}
                    </header>

                    {!needsVerification ? (
                        <>
                            {/* Login Form */}
                            <form className="space-y-6" onSubmit={handleLogin}>
                                <div>
                                    <label className="block font-label text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-2 ml-1" htmlFor="email">Email Address</label>
                                    <input
                                        className="w-full px-5 py-4 bg-surface-container-low border-0 rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/50"
                                        id="email"
                                        name="email"
                                        placeholder="name@vibrant.com"
                                        type="email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-2 ml-1">
                                        <label className="block font-label text-xs font-semibold uppercase tracking-widest text-on-surface-variant" htmlFor="password">Password</label>
                                        <a className="text-xs font-semibold text-primary hover:opacity-70 transition-opacity" href="#forgot">Forgot Password?</a>
                                    </div>
                                    <div className="relative">
                                        <input
                                            className="w-full px-5 py-4 bg-surface-container-low border-0 rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/50"
                                            id="password"
                                            name="password"
                                            placeholder="••••••••"
                                            type="password"
                                            value={password}
                                            onChange={e => setPassword(e.target.value)}
                                            required
                                        />
                                        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant" type="button">
                                            <span className="material-symbols-outlined text-[20px]">visibility</span>
                                        </button>
                                    </div>
                                </div>

                                <button
                                    className="w-full py-4 rounded-full bg-gradient-to-tl from-primary to-primary-container text-on-primary font-headline font-bold tracking-tight text-lg shadow-lg shadow-primary/20 active:scale-[0.98] transition-all duration-200"
                                    type="submit"
                                >
                                    Sign In
                                </button>
                            </form>

                            {/* Social Login Separator */}
                            <div className="relative my-10 flex items-center">
                                <div className="flex-grow border-t border-outline-variant opacity-20"></div>
                                <span className="flex-shrink mx-4 text-xs font-semibold uppercase tracking-widest text-on-surface-variant/60">Or continue with</span>
                                <div className="flex-grow border-t border-outline-variant opacity-20"></div>
                            </div>

                            {/* Social Login Buttons */}
                            <div className="grid grid-cols-2 gap-4">
                                <button type="button" className="flex items-center justify-center gap-2 py-3.5 px-4 bg-surface-container-lowest rounded-full border border-outline-variant/10 hover:bg-surface-container-low transition-colors duration-200">
                                    <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5JValSmf9rRP19NEHeqEewsmBVFCrUlptsw27Xand_W1fG5UQ2Mhm7a12DFp40FUVhDc3PxlU1FeMrT5LWOiLXsRSxh-xMQwFDCug977KLyIFsvIuYtzXJjQhPyuTmbxI_uuYqi018jTWI_DL_hwhbVEKJKWIXg8r0JJg8RLfluj5XTznPLq3VfreoDfLuWUuoDBf5ijhgu4P_KX1Yd1ynp17tfExFsyQKKgC1GSB4oBJIE487o1mRCz2hlzNbs0qs0o2EtruUMc" />
                                    <span className="font-label text-sm font-semibold text-on-surface">Google</span>
                                </button>
                                <button type="button" className="flex items-center justify-center gap-2 py-3.5 px-4 bg-surface-container-lowest rounded-full border border-outline-variant/10 hover:bg-surface-container-low transition-colors duration-200">
                                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>ios</span>
                                    <span className="font-label text-sm font-semibold text-on-surface">Apple</span>
                                </button>
                            </div>

                            {/* Footer Link */}
                            <footer className="mt-12 text-center">
                                <p className="text-on-surface-variant font-body">
                                    New here?
                                    <a className="font-semibold text-on-surface hover:text-primary transition-colors underline decoration-outline-variant/30 underline-offset-4 decoration-1 ml-1" href="#create">Create an account</a>
                                </p>
                            </footer>
                        </>
                    ) : (
                        <form className="space-y-6" onSubmit={handleVerify}>
                            <div>
                                <label className="block font-label text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-2 ml-1" htmlFor="otp">Verification Code</label>
                                <input
                                    className="w-full px-5 py-4 bg-surface-container-low border-0 rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/50 tracking-widest font-bold text-center text-xl"
                                    id="otp"
                                    name="otp"
                                    placeholder="000 000"
                                    type="text"
                                    maxLength={6}
                                    value={otp}
                                    onChange={e => setOtp(e.target.value)}
                                    required
                                />
                                <p className="text-xs text-on-surface-variant mt-2 ml-1">
                                    Please enter the 6-digit code sent to <span className="font-bold">{email}</span>.
                                </p>
                            </div>
                            <button
                                className="w-full py-4 rounded-full bg-gradient-to-tl from-primary to-primary-container text-on-primary font-headline font-bold tracking-tight text-lg shadow-lg shadow-primary/20 active:scale-[0.98] transition-all duration-200"
                                type="submit"
                            >
                                Verify & Sign In
                            </button>
                            <button
                                type="button"
                                onClick={() => setNeedsVerification(false)}
                                className="w-full py-2 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors"
                            >
                                Back to Login
                            </button>
                        </form>
                    )}
                </div>
            </div>

            {/* Support Floating UI */}
            <div className="fixed bottom-8 right-8 hidden md:block">
                <button className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors shadow-sm">
                    <span className="material-symbols-outlined">help_outline</span>
                </button>
            </div>
        </main>
    );
};

export default Login;
