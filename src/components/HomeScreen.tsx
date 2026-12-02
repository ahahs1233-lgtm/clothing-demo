import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Banknote, RotateCcw, Truck } from 'lucide-react';
import {
  CATEGORY_LIST,
  LOOKBOOK_ITEMS,
  PRODUCTS,
  WINTER_BANNER_IMAGE_ID,
} from '../data/catalog';
import { CategoryKey, ColorOption, Product, SizeOption } from '../types';
import { CategoryArt } from './CategoryArt';
import { EditorialImage } from './EditorialImage';
import { HeroSection } from './HeroSection';
import { ProductCard } from './ProductCard';
import { Tilt3DCard } from './Tilt3DCard';

interface HomeScreenProps {
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onSelectCategory: (category: CategoryKey, onlySale?: boolean) => void;
  onAddToCart: (
    product: Product,
    size: SizeOption,
    color: ColorOption,
    originRect?: DOMRect,
    imageUrl?: string
  ) => void;
}

const sectionReveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  favorites,
  onToggleFavorite,
  onOpenProduct,
  onSelectCategory,
  onAddToCart,
}) => {
  // Select 2 unique hero floating products (w-1 and a-1)
  const heroCardOne = PRODUCTS.find((p) => p.id === 'w-1') || PRODUCTS[0];
  const heroCardTwo = PRODUCTS.find((p) => p.id === 'a-1') || PRODUCTS[17];

  // Select 8 distinct "وصل حديثاً" products excluding heroCardOne & heroCardTwo so zero images repeat on Home
  const newArrivals = PRODUCTS.filter(
    (p) => p.isNew && p.id !== heroCardOne.id && p.id !== heroCardTwo.id
  );

  const marqueeWords = [
    'جديد',
    'تخفيضات',
    'وصل حديثاً',
    'نسيج بغداد',
    'أزياء عراقية راقية',
    'الدفع عند الاستلام',
  ];

  return (
    <div className="space-y-12 pb-10">
      {/* 1. Editorial 3D Hero */}
      <HeroSection
        featuredProducts={[heroCardOne, heroCardTwo]}
        onExploreShop={() => onSelectCategory('all')}
        onOpenProduct={onOpenProduct}
      />

      {/* 2. Slow Scrolling Editorial Marquee Strip */}
      <div
        className="overflow-hidden border-y border-[#111111]/12 bg-[#E9DFD0]/65 py-3.5"
        aria-label="شريط أبرز التشكيلات"
      >
        <div className="animate-marquee-rtl flex items-center gap-8 whitespace-nowrap">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map(
            (word, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-8 font-display text-base font-semibold text-[#111111]/85 sm:text-lg"
              >
                <span>{word}</span>
                <span className="text-[#E4472B]" aria-hidden="true">
                  ·
                </span>
              </span>
            )
          )}
        </div>
      </div>

      {/* 3. Category Circles */}
      <motion.section
        {...sectionReveal}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6"
      >
        <div className="mb-6 flex items-end justify-between border-b border-[#111111]/10 pb-3">
          <div>
            <p className="text-xs font-medium text-[#111111]/55">الأقسام الرئيسية</p>
            <h2 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
              تصفّح حسب الفئة
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="flex min-h-[44px] items-center gap-1 text-sm font-bold text-[#E4472B] transition-opacity hover:opacity-80 whitespace-nowrap"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {CATEGORY_LIST.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              className="group flex min-w-[92px] shrink-0 flex-col items-center gap-2.5 text-center focus-visible:outline-2 focus-visible:outline-[#E4472B]"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#111111]/10 bg-[#E9DFD0] shadow-[0_8px_18px_-10px_rgba(17,17,17,0.22)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#E4472B]/50 group-hover:bg-[#FBF8F3] group-active:scale-95 sm:h-24 sm:w-24">
                <CategoryArt category={cat.key} />
              </div>
              <div>
                <span className="block font-display text-sm font-bold text-[#111111] group-hover:text-[#E4472B]">
                  {cat.label}
                </span>
                <span className="hidden text-[11px] text-[#111111]/55 sm:block">
                  {cat.tagline}
                </span>
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      {/* 4. "وصل حديثاً" Horizontal 3D Carousel */}
      <motion.section
        {...sectionReveal}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6"
      >
        <div className="mb-6 flex items-end justify-between border-b border-[#111111]/10 pb-3">
          <div>
            <p className="text-xs font-medium text-[#E4472B]">إصدارات هذا الأسبوع</p>
            <h2 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
              وصل حديثاً
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="flex min-h-[44px] items-center gap-1 text-sm font-bold text-[#111111] hover:text-[#E4472B] whitespace-nowrap"
          >
            <span>المزيد</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 sm:gap-6">
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="w-[248px] shrink-0 snap-start sm:w-[276px]"
            >
              <ProductCard
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenProduct={onOpenProduct}
                onAddToCart={onAddToCart}
                compact
              />
            </div>
          ))}
        </div>
      </motion.section>

      {/* 5. Bold "تخفيضات الشتاء حتى 50%" Banner */}
      <motion.section
        {...sectionReveal}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6"
      >
        <div className="relative overflow-hidden rounded-[28px] bg-[#141210] text-[#F6F1E9] shadow-[0_24px_55px_-24px_rgba(17,17,17,0.4)]">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="relative z-10 flex flex-col justify-center space-y-5 p-7 sm:p-10 lg:col-span-6 lg:p-12">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F3B09E]">
                <span>موسم البرد في العراق</span>
                <span aria-hidden="true">·</span>
                <span>لفترة محدودة</span>
              </div>

              <h2 className="font-display text-3xl font-bold leading-tight text-balance sm:text-5xl">
                تخفيضات الشتاء
                <span className="block text-[#E4472B]">حتى 50%</span>
              </h2>

              <p className="max-w-md text-sm leading-relaxed text-[#F6F1E9]/80 sm:text-base">
                معاطف الصوف، الكنزات الكشميرية، والعبايات الشتوية المختارة بأسعار استثنائية وتوصيل سريع لباب البيت.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onSelectCategory('all', true)}
                  className="btn-jewel-3d inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl px-7 text-sm font-bold whitespace-nowrap"
                >
                  <span>تسوق التخفيضات الآن</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[380px]">
              <EditorialImage
                pexelsId={WINTER_BANNER_IMAGE_ID}
                alt="تخفيضات الشتاء حتى 50%"
                fallbackTitle="تخفيضات الشتاء"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141210]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141210]/70"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* 6. Editorial Lookbook Grid */}
      <motion.section
        {...sectionReveal}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6"
      >
        <div className="mb-6 border-b border-[#111111]/10 pb-3">
          <p className="text-xs font-medium text-[#111111]/55">دفتر الإطلالات · 2026</p>
          <h2 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
            لوك بوك نسيج
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {LOOKBOOK_ITEMS.map((item) => (
            <Tilt3DCard
              key={item.id}
              maxTilt={6}
              onClick={() => onSelectCategory(item.targetCategory)}
              className="group cursor-pointer overflow-hidden rounded-[28px] bg-[#E9DFD0] p-3"
            >
              <div className="relative overflow-hidden rounded-[22px]">
                <EditorialImage
                  pexelsId={item.pexelsId}
                  alt={item.title}
                  fallbackTitle={item.title}
                  aspectClass="aspect-[3/4]"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-[#F6F1E9]">
                  <h3 className="font-display text-xl font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#F6F1E9]/85">{item.caption}</p>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </motion.section>

      {/* 7. Brand Promise Row */}
      <motion.section
        {...sectionReveal}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6"
      >
        <div className="grid gap-4 rounded-[28px] border border-[#111111]/10 bg-[#E9DFD0]/55 p-6 sm:grid-cols-3 sm:gap-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F6F1E9] text-[#E4472B] shadow-sm">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#111111]">
                توصيل لكل العراق
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#111111]/70">
                شحن سريع لبغداد وجميع المحافظات خلال 24 إلى 72 ساعة.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 border-t border-[#111111]/10 pt-4 sm:border-t-0 sm:border-r sm:pt-0 sm:pr-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F6F1E9] text-[#E4472B] shadow-sm">
              <Banknote className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#111111]">
                الدفع عند الاستلام
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#111111]/70">
                افحص طلبك وادفع نقداً بالدينار العراقي عند وصول المندوب.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 border-t border-[#111111]/10 pt-4 sm:border-t-0 sm:border-r sm:pt-0 sm:pr-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F6F1E9] text-[#E4472B] shadow-sm">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#111111]">
                إرجاع خلال 3 أيام
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#111111]/70">
                استبدال أو إرجاع مرن للمقاسات غير المناسبة بكل سهولة.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
