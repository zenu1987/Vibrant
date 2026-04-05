import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../lib/insforge';

export interface FavoriteItem extends Product { }

interface FavoritesStore {
    items: FavoriteItem[];
    toggleFavorite: (product: Product) => void;
    removeFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
    clearFavorites: () => void;
    _hasHydrated: boolean;
    setHasHydrated: (state: boolean) => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
    persist(
        (set, get) => ({
            items: [],
            toggleFavorite: (product) => {
                set((state) => {
                    const exists = state.items.some(item => item.id === product.id);
                    if (exists) {
                        return { items: state.items.filter(item => item.id !== product.id) };
                    }
                    return { items: [...state.items, product] };
                });
            },
            removeFavorite: (id) => {
                set((state) => ({ items: state.items.filter(item => item.id !== id) }));
            },
            isFavorite: (id) => {
                return get().items.some(item => item.id === id);
            },
            clearFavorites: () => set({ items: [] }),
            _hasHydrated: false,
            setHasHydrated: (state) => set({ _hasHydrated: state })
        }),
        {
            name: 'favorites-storage',
            onRehydrateStorage: (state) => {
                return () => {
                    state?.setHasHydrated(true);
                }
            }
        }
    )
);
