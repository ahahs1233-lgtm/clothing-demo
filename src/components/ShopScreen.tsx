import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { CategoryKey, ColorOption, Product, SizeOption, SortOption } from '../types';
import { ProductCard } from './ProductCard';

interface ShopScreenProps {
  selectedCategory: CategoryKey;
  onChangeCategory: (cat: CategoryKey) => void;
  onlySale: boolean;
  onChangeOnlySale: (val: boolean) => void;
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
}

const FILTER_CHIPS: Array<{ key: CategoryKey; label: string }> = [
  { key: 'all', label: 'الكل' },
  { key: 'men', label: 'رجالي' },
  { key: 'women', label: 'نسائي' },
  { key: 'abayas', label: 'عبايات' },
  { key: 'kids', label: 'أطفال' },
  { key: 'shoes', label: 'أحذية' },
  { key: 'accessories', label: 'إكسسوار' },
];

export const ShopScreen: React.FC<ShopScreenProps> = ({
  selectedCategory,
  onChangeCategory,
  onlySale,
  onChangeOnlySale,
  favorites,
  onToggleFavorite,
  onOpenProduct,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (onlySale && !p.originalPriceIqd) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.categoryLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceIqd - b.priceIqd;
      if (sortBy === 'price-desc') return b.priceIqd - a.priceIqd;
      if (sortBy === 'sale') {
        const aSale = a.originalPriceIqd ? 1 : 0;
        const bSale = b.originalPriceIqd ? 1 : 0;
        return bSale - aSale;
      }
      const aNew = a.isNew ? 1 : 0;
      const bNew = b.isNew ? 1 : 0;
      return bNew - aNew;
    });
  }, [selectedCategory, onlySale, searchQuery, sortBy]);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 pt-4 pb-12 sm:px-6">
      {/* Editorial Shop Header */}
      <div className="border-b border-[#111111]/12 pb-5">
        <p className="text-xs font-medium text-[#111111]/55">
          كتالوج نسيج الكامل · {filteredProducts.length} قطعة
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#111111] sm:text-4xl">
          المتجر
        </h1>
      </div>

      {/* Search & Sort Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#111111]/45" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن معطف، عباية، قميص..."
            aria-label="ابحث في المتجر"
            className="h-11 w-full rounded-2xl border border-[#111111]/12 bg-[#FBF8F3] pr-10 pl-10 text-sm text-[#111111] placeholder:text-[#111111]/45 focus:border-[#E4472B] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="مسح البحث"
              className="absolute top-1/2 left-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#111111]/60 hover:bg-[#E9DFD0]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onChangeOnlySale(!onlySale)}
            className={`flex h-11 items-center rounded-2xl border px-4 text-xs font-bold transition-colors whitespace-nowrap ${
              onlySale
                ? 'border-[#E4472B] bg-[#E4472B] text-white'
                : 'border-[#111111]/12 bg-[#E9DFD0]/70 text-[#111111] hover:bg-[#E9DFD0]'
            }`}
          >
            تخفيضات الشتاء
          </button>

          <div className="relative flex items-center">
            <ArrowUpDown className="pointer-events-none absolute right-3 h-4 w-4 text-[#111111]/60" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="ترتيب المنتجات"
              className="h-11 cursor-pointer appearance-none rounded-2xl border border-[#111111]/12 bg-[#E9DFD0]/70 pr-9 pl-4 text-xs font-bold text-[#111111] focus:border-[#E4472B] focus:outline-none"
            >
              <option value="newest">الأحدث وصولاً</option>
              <option value="price-asc">السعر: من الأقل</option>
              <option value="price-desc">السعر: من الأعلى</option>
              <option value="sale">العروض والتخفيضات</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Interactive Filter Chips */}
      <div
        className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="تصفية حسب الفئة"
      >
        {FILTER_CHIPS.map((chip) => {
          const active = selectedCategory === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeCategory(chip.key)}
              className={`min-h-[44px] shrink-0 rounded-2xl px-5 text-sm font-bold transition-all whitespace-nowrap ${
                active
                  ? 'bg-[#111111] text-[#F6F1E9] shadow-md'
                  : 'bg-[#E9DFD0]/80 text-[#111111]/80 hover:bg-[#E9DFD0]'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[28px] bg-[#E9DFD0]/60 px-6 py-16 text-center">
          <p className="font-display text-xl font-bold text-[#111111]">
            لم نجد قطعاً مطابقة لبحثك
          </p>
          <p className="mt-2 text-sm text-[#111111]/65">
            جرّب تغيير الفئة أو مسح كلمة البحث لعرض جميع تصاميم نسيج.
          </p>
          <button
            type="button"
            onClick={() => {
              onChangeCategory('all');
              onChangeOnlySale(false);
              setSearchQuery('');
            }}
            className="btn-jewel-3d mt-5 flex h-11 items-center rounded-2xl px-6 text-sm font-bold"
          >
            إعادة عرض جميع القطع
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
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
