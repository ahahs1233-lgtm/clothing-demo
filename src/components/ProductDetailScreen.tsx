import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { ALL_SIZES, PRODUCTS, formatIqd, getPexelsUrl } from '../data/catalog';
import { ColorOption, Product, SizeOption } from '../types';
import { EditorialImage } from './EditorialImage';
import { ProductCard } from './ProductCard';

interface ProductDetailScreenProps {
  product: Product;
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
  onBack: () => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (
    product: Product,
    size: SizeOption,
    color: ColorOption,
    originRect?: DOMRect,
    imageUrl?: string,
    quantity?: number
  ) => void;
}

const GALLERY_VIEWS = [
  { label: 'الإطلالة الكاملة', imgClass: 'object-cover object-center scale-100' },
  { label: 'تفاصيل القصة', imgClass: 'object-cover object-top scale-125' },
  { label: 'ملمس القماش', imgClass: 'object-cover object-bottom scale-115' },
];

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  product,
  favorites,
  onToggleFavorite,
  onBack,
  onOpenProduct,
  onAddToCart,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [bursting, setBursting] = useState(false);

  const touchStartX = useRef<number | null>(null);

  const isFavorite = favorites.includes(product.id);

  const similarProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 38) {
      // RTL aware swipe
      if (diff > 0) {
        setSlideIndex((prev) => (prev + 1) % GALLERY_VIEWS.length);
      } else {
        setSlideIndex((prev) => (prev - 1 + GALLERY_VIEWS.length) % GALLERY_VIEWS.length);
      }
    }
    touchStartX.current = null;
  };

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onAddToCart(
      product,
      selectedSize,
      selectedColor,
      rect,
      getPexelsUrl(product.pexelsId),
      quantity
    );
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  const handleHeart = () => {
    if (!isFavorite) {
      setBursting(true);
      window.setTimeout(() => setBursting(false), 560);
    }
    onToggleFavorite(product.id);
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 px-4 pt-4 pb-14 sm:px-6">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#E9DFD0]/80 px-4 text-sm font-bold text-[#111111] transition-colors hover:bg-[#E9DFD0]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة</span>
        </button>

        <button
          type="button"
          onClick={handleHeart}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#E9DFD0] text-[#111111] transition-transform active:scale-90"
        >
          {bursting && (
            <span
              className="animate-heart-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#E4472B]"
              aria-hidden="true"
            />
          )}
          <Heart
            className={`h-5 w-5 ${
              isFavorite ? 'fill-[#E4472B] text-[#E4472B]' : 'text-[#111111]'
            } ${bursting ? 'animate-heart-pop' : ''}`}
          />
        </button>
      </div>

      {/* Main Split Module */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Swipeable Photo Gallery */}
        <div className="space-y-3 lg:col-span-6">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative overflow-hidden rounded-[28px] bg-[#E9DFD0] shadow-[0_20px_50px_-24px_rgba(17,17,17,0.3)]"
          >
            <EditorialImage
              pexelsId={product.pexelsId}
              alt={`${product.name} - ${GALLERY_VIEWS[slideIndex].label}`}
              fallbackTitle={product.name}
              priority
              aspectClass="aspect-[4/5]"
              imgClassName={`transition-transform duration-500 ease-out ${GALLERY_VIEWS[slideIndex].imgClass}`}
            />

            {/* Slide controls */}
            <button
              type="button"
              onClick={() =>
                setSlideIndex((prev) => (prev - 1 + GALLERY_VIEWS.length) % GALLERY_VIEWS.length)
              }
              aria-label="الصورة السابقة"
              className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#F6F1E9]/85 text-[#111111] shadow-md backdrop-blur-sm transition hover:bg-[#F6F1E9]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1) % GALLERY_VIEWS.length)}
              aria-label="الصورة التالية"
              className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#F6F1E9]/85 text-[#111111] shadow-md backdrop-blur-sm transition hover:bg-[#F6F1E9]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Caption + Slide Dots */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-[#111111]/70 px-4 py-2 text-xs text-[#F6F1E9] backdrop-blur-md">
              <span>{GALLERY_VIEWS[slideIndex].label}</span>
              <div className="flex items-center gap-1.5">
                {GALLERY_VIEWS.map((view, idx) => (
                  <button
                    key={view.label}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={view.label}
                    className={`h-2 rounded-full transition-all ${
                      slideIndex === idx ? 'w-5 bg-[#E4472B]' : 'w-2 bg-[#F6F1E9]/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-[#111111]/55">
            اسحب الصورة يميناً أو يساراً لاستعراض تفاصيل القصّة والقماش
          </p>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="space-y-6 rounded-[28px] bg-[#E9DFD0]/55 p-6 sm:p-8 lg:sticky lg:top-16 lg:col-span-6">
          <div className="space-y-2 border-b border-[#111111]/10 pb-5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#111111]/60">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>متوفر للشحن الفوري</span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-snug text-[#111111] sm:text-4xl">
              {product.name}
            </h1>

            <p className="text-sm text-[#111111]/75 sm:text-base">{product.subtitle}</p>

            <div className="flex items-baseline gap-3 pt-2 tabular-nums">
              <span className="text-2xl font-extrabold text-[#111111]">
                {formatIqd(product.priceIqd)}
              </span>
              {product.originalPriceIqd && (
                <span className="text-base text-[#111111]/45 line-through">
                  {formatIqd(product.originalPriceIqd)}
                </span>
              )}
            </div>
          </div>

          {/* Color Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-[#111111]">اللون المختار</span>
              <span className="text-xs font-medium text-[#111111]/70">
                {selectedColor.name}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {product.colors.map((color) => {
                const active = selectedColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={color.name}
                    className={`flex h-11 items-center gap-2 rounded-2xl border px-3.5 text-xs font-bold transition-all ${
                      active
                        ? 'border-[#111111] bg-[#F6F1E9] shadow-sm'
                        : 'border-[#111111]/12 bg-[#F6F1E9]/50 hover:bg-[#F6F1E9]'
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-[#111111]/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector S - XXL */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-[#111111]">المقاس</span>
              <span className="text-xs text-[#111111]/60">قصة مريحة مطابقة للقياسات</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {ALL_SIZES.map((sz) => {
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`h-11 rounded-2xl text-sm font-bold transition-all ${
                      active
                        ? 'bg-[#111111] text-[#F6F1E9] shadow-md'
                        : 'border border-[#111111]/12 bg-[#F6F1E9]/70 text-[#111111] hover:bg-[#F6F1E9]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + 3D Add Button */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <div className="flex h-12 items-center justify-between rounded-2xl border border-[#111111]/12 bg-[#F6F1E9] px-2 sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="تقليل الكمية"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#111111] hover:bg-[#E9DFD0]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-base font-extrabold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="زيادة الكمية"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#111111] hover:bg-[#E9DFD0]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="btn-jewel-3d flex h-12 flex-1 items-center justify-center gap-2.5 rounded-2xl px-6 text-base font-bold whitespace-nowrap"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-5 w-5" />
                  <span>تمت الإضافة إلى السلة</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" />
                  <span>أضف إلى السلة</span>
                </>
              )}
            </button>
          </div>

          {/* Fabric & Care Details */}
          <div className="space-y-3 border-t border-[#111111]/10 pt-5 text-xs leading-relaxed text-[#111111]/75">
            <p className="font-bold text-[#111111]">تفاصيل الخامة والعناية</p>
            <p>{product.fabricNote}</p>
            <div className="flex flex-wrap gap-4 pt-1 text-[#111111]/80">
              <span className="flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#E4472B]" />
                توصيل لكل العراق
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#E4472B]" />
                إرجاع خلال 3 أيام
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Items */}
      {similarProducts.length > 0 && (
        <section className="space-y-5 border-t border-[#111111]/10 pt-8">
          <div>
            <p className="text-xs font-medium text-[#111111]/55">اختيارات متناسقة</p>
            <h2 className="font-display text-2xl font-bold text-[#111111]">
              قطع مشابهة قد تعجبك
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similarProducts.map((sim) => (
              <ProductCard
                key={sim.id}
                product={sim}
                isFavorite={favorites.includes(sim.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenProduct={onOpenProduct}
                onAddToCart={(p, s, c, rect, url) => onAddToCart(p, s, c, rect, url, 1)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
