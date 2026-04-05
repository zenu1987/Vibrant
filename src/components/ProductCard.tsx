import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../lib/insforge';
import { useFavoritesStore } from '../store/useFavoritesStore';
import toast from 'react-hot-toast';

interface ProductCardProps {
    product: Product;
    priority?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, priority = false }) => {
    const { toggleFavorite, isFavorite } = useFavoritesStore();
    const favored = isFavorite(product.id);

    const handleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(product);
        if (!favored) toast.success("Added to favorites!");
        else toast.success("Removed from favorites");
    };

    return (
        <Link
            to={`/product/${product.id}`}
            className="group block bg-white p-4 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
        >
            <div className="aspect-[3/4] overflow-hidden mb-4 bg-[#F8F8F8] relative">
                {product.is_sale && (
                    <span className="absolute top-4 left-4 bg-error text-white text-[10px] px-2 py-1 font-bold z-10">SALE</span>
                )}
                <img
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src={product.image_url}
                    loading={priority ? 'eager' : 'lazy'}
                />
                <button
                    onClick={handleFavorite}
                    className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-all shadow-sm active:scale-90 z-20"
                >
                    <span
                        className="material-symbols-outlined !text-[20px]"
                        style={{ fontVariationSettings: favored ? "'FILL' 1" : "'FILL' 0" }}
                    >
                        favorite
                    </span>
                </button>
            </div>
            <div className="text-center">
                <h4 className="text-[14px] font-bold mb-1 italic font-serif truncate">{product.name}</h4>
                <div className="flex items-center justify-center gap-2">
                    {product.is_sale ? (
                        <>
                            <span className="text-[12px] font-black text-error">AED {product.sale_price}</span>
                            <span className="text-[10px] text-neutral-400 line-through">AED {product.price}</span>
                        </>
                    ) : (
                        <p className="text-[12px] font-black">AED {product.price}</p>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
