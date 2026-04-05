import React from 'react';
import { useNavigate } from 'react-router-dom';

interface HomeSectionProps {
    title: React.ReactNode;
    subtitle: string;
    imageUrl: string;
    imageAlt: string;
    buttonText: string;
    buttonLink: string;
    bgColor?: string;
    isHero?: boolean;
    buttonVariant?: 'primary' | 'black' | 'outline';
    overlay?: string;
}

const HomeSection: React.FC<HomeSectionProps> = ({
    title,
    subtitle,
    imageUrl,
    imageAlt,
    buttonText,
    buttonLink,
    bgColor = 'bg-white',
    isHero = false,
    buttonVariant = 'primary',
    overlay = 'bg-black/5'
}) => {
    const navigate = useNavigate();

    const getButtonStyles = () => {
        switch (buttonVariant) {
            case 'black':
                return 'bg-black text-white hover:bg-primary';
            case 'outline':
                return 'border border-secondary text-secondary hover:bg-secondary hover:text-white';
            default:
                return 'bg-primary text-on-primary hover:opacity-90';
        }
    };

    return (
        <section className={`relative h-screen w-full flex items-center px-8 md:px-24 ${bgColor} overflow-hidden snap-start snap-always`}>
            <div className="absolute inset-0 z-0">
                <img className="w-full h-full object-cover" alt={imageAlt} src={imageUrl} />
                <div className={`absolute inset-0 ${overlay}`}></div>
            </div>
            <div className={`relative z-10 ${isHero ? 'max-w-lg' : 'max-w-md'}`}>
                {isHero && <span className="inline-block font-headline text-[9px] font-bold uppercase tracking-[0.3em] mb-4 text-secondary">Seasonal Drop</span>}

                <h1 className={`font-headline ${isHero ? 'font-extrabold text-4xl md:text-6xl tracking-tighter' : 'font-serif font-medium text-4xl md:text-5xl'} text-on-surface leading-tight mb-3 uppercase`}>
                    {title}
                </h1>

                <p className={`text-on-surface-variant mb-8 uppercase tracking-[0.2em] font-medium leading-relaxed ${isHero ? 'text-[12px] max-w-xs' : 'text-[11px]'}`}>
                    {subtitle}
                </p>

                <div className="flex gap-4">
                    <button
                        onClick={() => navigate(buttonLink)}
                        className={`px-10 py-3 font-headline font-bold text-[10px] uppercase tracking-widest transition-all duration-300 ${getButtonStyles()}`}
                    >
                        {buttonText}
                    </button>
                    {isHero && (
                        <button className="px-6 py-2.5 bg-white/80 text-primary font-headline font-bold text-[10px] uppercase tracking-widest border border-primary/10 hover:bg-white transition-all">
                            View Film
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default HomeSection;
