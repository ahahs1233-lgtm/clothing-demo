import React from 'react';
import { ArrowUpLeft, Sparkles } from 'lucide-react';
import { HERO_IMAGE_ID, formatIqd } from '../data/catalog';
import { Product } from '../types';
import { EditorialImage } from './EditorialImage';
import { Tilt3DCard } from './Tilt3DCard';

interface HeroSectionProps {
  featuredProducts: [Product, Product];
  onExploreShop: () => void;
  onOpenProduct: (product: Product) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProducts,
  onExploreShop,
  onOpenProduct,
}) => {
  const [cardOne, cardTwo] = featuredProducts;

  return (
    <section className="relative mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6">
      <div className="relative min-h-[530px] overflow-hidden rounded-[28px] bg-[#1D1916] shadow-[0_28px_60px_-24px_rgba(17,17,17,0.35)] sm:min-h-[600px] lg:min-h-[640px]">
        {/* Full-bleed Ken-Burns 12s breathing background photo */}
        <div className="absolute inset-0 overflow-hidden">
          <EditorialImage
            pexelsId={HERO_IMAGE_ID}
            alt="تشكيلة نسيج الرئيسية للأزياء العراقية"
            fallbackTitle="نسيج — دار الأزياء"
            priority
            className="h-full w-full"
            imgClassName="animate-ken-burns h-full w-full object-cover object-center"
          />
        </div>

        {/* Measured editorial contrast scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/88 via-[#111111]/35 to-[#111111]/20 lg:bg-gradient-to-l lg:from-[#111111]/85 lg:via-[#111111]/45 lg:to-transparent"
          aria-hidden="true"
        />

        {/* Content layout */}
        <div className="relative z-10 flex min-h-[530px] flex-col justify-between p-6 sm:min-h-[600px] sm:p-10 lg:min-h-[640px] lg:flex-row lg:items-end lg:gap-10 lg:p-12">
          {/* Editorial Headline & 3D CTA */}
          <div className="max-w-xl space-y-5 pt-4 text-[#F6F1E9] lg:pb-2">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#F6F1E9]/85">
              <span>إصدار شتاء بغداد</span>
              <span aria-hidden="true">·</span>
              <span>تشكيلة محدودة</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.16] text-balance sm:text-5xl lg:text-6xl">
              أناقة الرافدين
              <span className="block text-[#F3B09E]">في نسيجٍ معاصر</span>
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-[#F6F1E9]/85 sm:text-base">
              أقمشة طبيعية مختارة بعناية وقصّات تحاكي ذائقة البوتيك العراقي، مع توصيل سريع لكافة المحافظات.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreShop}
                className="btn-jewel-3d flex h-12 items-center justify-center gap-2.5 rounded-2xl px-7 text-sm font-bold whitespace-nowrap sm:text-base"
              >
                <span>تسوّق التشكيلة</span>
                <ArrowUpLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenProduct(cardOne)}
                className="btn-jewel-sand flex h-12 items-center justify-center gap-2 rounded-2xl px-5 text-sm font-bold whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4 text-[#E4472B]" />
                <span>إطلالة الغلاف</span>
              </button>
            </div>
          </div>

          {/* Floating 3D Tilted Product Cards (follow touch & device tilt + gentle float) */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-0 lg:w-[410px] lg:shrink-0">
            <div className="animate-float-slow">
              <Tilt3DCard
                maxTilt={14}
                baseRotateX={4}
                baseRotateY={-6}
                enableDeviceTilt
                onClick={() => onOpenProduct(cardOne)}
                className="cursor-pointer rounded-[24px] bg-[#F6F1E9]/95 p-2.5 shadow-[0_24px_45px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md"
              >
                <EditorialImage
                  pexelsId={cardOne.pexelsId}
                  alt={cardOne.name}
                  fallbackTitle={cardOne.name}
                  priority
                  aspectClass="aspect-[4/5]"
                  className="rounded-[18px]"
                />
                <div className="mt-2 px-1 pb-0.5">
                  <p className="font-display text-xs font-bold text-[#111111] line-clamp-1 sm:text-sm">
                    {cardOne.name}
                  </p>
                  <p className="mt-0.5 text-xs font-extrabold text-[#E4472B] tabular-nums">
                    {formatIqd(cardOne.priceIqd)}
                  </p>
                </div>
              </Tilt3DCard>
            </div>

            <div className="animate-float-delayed mt-5 sm:mt-8">
              <Tilt3DCard
                maxTilt={14}
                baseRotateX={-3}
                baseRotateY={7}
                enableDeviceTilt
                onClick={() => onOpenProduct(cardTwo)}
                className="cursor-pointer rounded-[24px] bg-[#F6F1E9]/95 p-2.5 shadow-[0_24px_45px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md"
              >
                <EditorialImage
                  pexelsId={cardTwo.pexelsId}
                  alt={cardTwo.name}
                  fallbackTitle={cardTwo.name}
                  priority
                  aspectClass="aspect-[4/5]"
                  className="rounded-[18px]"
                />
                <div className="mt-2 px-1 pb-0.5">
                  <p className="font-display text-xs font-bold text-[#111111] line-clamp-1 sm:text-sm">
                    {cardTwo.name}
                  </p>
                  <p className="mt-0.5 text-xs font-extrabold text-[#E4472B] tabular-nums">
                    {formatIqd(cardTwo.priceIqd)}
                  </p>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
