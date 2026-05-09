import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../lib/supabase';

export interface CartItem extends Product {
    quantity: number;
}

interface CartStore {
    items: CartItem[];
    addItem: (product: Product) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, change: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getSubtotal: () => number;
    _hasHydrated: boolean;
    setHasHydrated: (state: boolean) => void;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (product) => {
                set((state) => {
                    const existing = state.items.find(item => item.id === product.id);
                    if (existing) {
                        return {
                            items: state.items.map(item =>
                                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                            )
                        };
                    }
                    return { items: [...state.items, { ...product, quantity: 1 }] };
                });
            },
            removeItem: (id) => {
                set((state) => ({ items: state.items.filter(item => item.id !== id) }));
            },
            updateQuantity: (id, change) => {
                set((state) => ({
                    items: state.items.map(item => {
                        if (item.id === id) {
                            const newQuantity = Math.max(1, item.quantity + change);
                            return { ...item, quantity: newQuantity };
                        }
                        return item;
                    })
                }));
            },
            clearCart: () => set({ items: [] }),
            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },
            getSubtotal: () => {
                return get().items.reduce((total, item) => {
                    const price = item.is_sale ? (item.sale_price || item.price) : item.price;
                    return total + (price * item.quantity);
                }, 0);
            },
            _hasHydrated: false,
            setHasHydrated: (state) => set({ _hasHydrated: state })
        }),
        {
            name: 'cart-storage',
            onRehydrateStorage: (state) => {
                return () => {
                    state?.setHasHydrated(true);
                }
            }
        }
    )
);
