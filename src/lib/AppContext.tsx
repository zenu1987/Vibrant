import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { insforge } from './insforge';

interface AppContextType {
    isLoggedIn: boolean;
    user: any | null;
    logout: () => Promise<void>;
    checkSession: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState<any | null>(null);

    const checkSession = async () => {
        const { data } = await insforge.auth.getCurrentUser();
        setIsLoggedIn(!!data?.user);
        setUser(data?.user || null);
    };

    useEffect(() => {
        checkSession();
    }, []);

    const logout = async () => {
        await insforge.auth.signOut();
        setIsLoggedIn(false);
        setUser(null);
    };

    return (
        <AppContext.Provider value={{ isLoggedIn, user, logout, checkSession }}>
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
