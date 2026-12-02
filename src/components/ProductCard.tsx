import React, { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { ColorOption, Product, SizeOption } from '../types';
import { formatIqd, getPexelsUrl } from '../data/catalog';
import { EditorialImage } from './EditorialImage';
import { Tilt3DCard } from './Tilt3DCard';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (
    product: Product,
    size: SizeOption,
    color: ColorOption,
    originRect?: DOMRect,
    imageUrl?: string
  ) => void;
  showQuickPickers?: boolean;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
  onOpenProduct,
  onAddToCart,
  showQuickPickers = true,
  compact = false,
}) => {
  const [selectedSize, setSelectedSize] = useState<SizeOption>(product.sizes[1] || 'M');
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [bursting, setBursting] = useState(false);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isFavorite) {
      setBursting(true);
      window.setTimeout(() => setBursting(false), 560);
    }
    onToggleFavorite(product.id);
  };

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onAddToCart(product, selectedSize, selectedColor, rect, getPexelsUrl(product.pexelsId));
  };

  return (
    <Tilt3DCard
      maxTilt={7}
      className="group relative flex flex-col rounded-[28px] bg-[#E9DFD0]/75 p-3 transition-shadow duration-300 hover:shadow-[0_20px_40px_-18px_rgba(17,17,17,0.22)]"
    >
      {/* Image Frame */}
      <div
        onClick={() => onOpenProduct(product)}
        className="relative cursor-pointer overflow-hidden rounded-[22px] bg-[#E9DFD0]"
      >
        <EditorialImage
          pexelsId={product.pexelsId}
          alt={product.name}
          fallbackTitle={product.name}
          aspectClass={compact ? 'aspect-[3/4]' : 'aspect-[4/5]'}
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top Favorite Heart with Burst Animation */}
        <button
          type="button"
          onClick={handleHeartClick}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          className="absolute top-3 left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F1E9]/90 text-[#111111] shadow-sm backdrop-blur-sm transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-[#E4472B]"
        >
          {bursting && (
            <span
              className="animate-heart-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#E4472B]"
              aria-hidden="true"
            />
          )}
          <Heart
            className={`h-5 w-5 transition-colors ${
              isFavorite ? 'fill-[#E4472B] text-[#E4472B]' : 'text-[#111111]'
            } ${bursting ? 'animate-heart-pop' : ''}`}
          />
        </button>

        {/* Minimal single editorial kicker if discounted */}
        {product.originalPriceIqd && (
          <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#111111]/85 px-3 py-1 text-[11px] font-bold text-[#F6F1E9] backdrop-blur-sm">
            تخفيض شتوي
          </div>
        )}
      </div>

      {/* Product Typography & Controls */}
      <div className="mt-3 flex flex-1 flex-col justify-between px-1 pb-1">
        <div
          onClick={() => onOpenProduct(product)}
          className="cursor-pointer space-y-1"
        >
          <div className="flex items-center gap-1.5 text-[12px] text-[#111111]/60">
            <span>{product.categoryLabel}</span>
            {product.isNew && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#E4472B]">جديد</span>
              </>
            )}
          </div>

          <h3 className="font-display text-base font-bold leading-snug text-[#111111] line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-baseline gap-2 pt-0.5 tabular-nums">
            <span className="text-[15px] font-extrabold text-[#111111]">
              {formatIqd(product.priceIqd)}
            </span>
            {product.originalPriceIqd && (
              <span className="text-xs text-[#111111]/45 line-through">
                {formatIqd(product.originalPriceIqd)}
              </span>
            )}
          </div>
        </div>

        {showQuickPickers && (
          <div className="mt-3 space-y-2.5 border-t border-[#111111]/10 pt-2.5">
            {/* Quick Color Dots & Sizes */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5" role="group" aria-label="الألوان">
                {product.colors.map((c) => {
                  const active = selectedColor.name === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedColor(c);
                      }}
                      title={c.name}
                      aria-label={c.name}
                      className={`h-5 w-5 rounded-full border transition-transform ${
                        active
                          ? 'scale-110 border-[#111111] ring-2 ring-[#E4472B]/50 ring-offset-1 ring-offset-[#E9DFD0]'
                          : 'border-[#111111]/25 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-1" role="group" aria-label="المقاسات">
                {(['S', 'M', 'L', 'XL'] as SizeOption[]).map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSize(sz);
                      }}
                      className={`h-7 min-w-[26px] rounded-lg px-1 text-[11px] font-bold transition-colors ${
                        active
                          ? 'bg-[#111111] text-[#F6F1E9]'
                          : 'bg-[#F6F1E9]/70 text-[#111111]/75 hover:bg-[#F6F1E9]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glossy 3D Coral Jewel Quick-Add */}
            <button
              type="button"
              onClick={handleQuickAdd}
              className="btn-jewel-3d flex h-11 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold whitespace-nowrap"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>أضف للسلة</span>
            </button>
          </div>
        )}
      </div>
    </Tilt3DCard>
  );
};
