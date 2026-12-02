import React from 'react';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ColorOption, Product, SizeOption } from '../types';
import { ProductCard } from './ProductCard';

interface FavoritesScreenProps {
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (
    product: Product,
    size: SizeOption,
    color: ColorOption,
    originRect?: DOMRect,
    imageUrl?: string
  ) => void;
  onGoShop: () => void;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  favorites,
  onToggleFavorite,
  onOpenProduct,
  onAddToCart,
  onGoShop,
}) => {
  const savedProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 pt-4 pb-14 sm:px-6">
      <div className="border-b border-[#111111]/12 pb-5">
        <p className="text-xs font-medium text-[#111111]/55">
          قائمتك المحفوظة · {savedProducts.length} قطع
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#111111] sm:text-4xl">
          المفضلة
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[28px] bg-[#E9DFD0]/60 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F6F1E9] text-[#E4472B] shadow-sm">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#111111]">
            لا توجد قطع في المفضلة بعد
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#111111]/65">
            اضغط على أيقونة القلب في أي قطعة لتحفظها هنا وتعود إليها لاحقاً.
          </p>
          <button
            type="button"
            onClick={onGoShop}
            className="btn-jewel-3d mt-6 flex h-12 items-center rounded-2xl px-8 text-sm font-bold"
          >
            استكشف المتجر
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onOpenProduct={onOpenProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};
