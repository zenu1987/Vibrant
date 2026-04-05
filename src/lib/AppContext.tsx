import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { insforge } from './insforge';

interface AppContextType {
    isLoggedIn: boolean;
    user: any | null;
    language: 'en' | 'ar';
    toggleLanguage: () => void;
    t: (en: string, ar: string) => string;
    logout: () => Promise<void>;
    checkSession: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState<any | null>(null);
    const [language, setLanguage] = useState<'en' | 'ar'>(() => {
        return (localStorage.getItem('ryva-lang') as 'en' | 'ar') || 'en';
    });

    const checkSession = async () => {
        const { data } = await insforge.auth.getCurrentUser();
        setIsLoggedIn(!!data?.user);
        setUser(data?.user || null);
    };

    useEffect(() => {
        checkSession();
    }, []);

    useEffect(() => {
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
        localStorage.setItem('ryva-lang', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ar' : 'en');
    };

    const t = (en: string, ar: string) => {
        return language === 'en' ? en : ar;
    };

    const logout = async () => {
        await insforge.auth.signOut();
        setIsLoggedIn(false);
        setUser(null);
    };

    return (
        <AppContext.Provider value={{ isLoggedIn, user, language, toggleLanguage, t, logout, checkSession }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
