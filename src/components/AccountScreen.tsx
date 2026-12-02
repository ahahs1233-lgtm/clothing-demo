import React from 'react';
import { MapPin, PackageCheck, ShoppingBag, User } from 'lucide-react';
import { formatIqd } from '../data/catalog';
import { DemoOrder } from '../types';
import { EditorialImage } from './EditorialImage';

interface AccountScreenProps {
  orders: DemoOrder[];
  favoritesCount: number;
  cartCount: number;
  onGoShop: () => void;
  onGoFavorites: () => void;
}

export const AccountScreen: React.FC<AccountScreenProps> = ({
  orders,
  favoritesCount,
  cartCount,
  onGoShop,
  onGoFavorites,
}) => {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 pt-4 pb-14 sm:px-6">
      <div className="border-b border-[#111111]/12 pb-5">
        <p className="text-xs font-medium text-[#111111]/55">حساب العميل · وضع العرض</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#111111] sm:text-4xl">
          حسابي وطلباتي
        </h1>
      </div>

      {/* Demo Profile Card */}
      <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-[#E9DFD0]/75 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#F6F1E9]">
            <User className="h-7 w-7" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#111111]">
              ضيف نسيج (بغداد)
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#111111]/65">
              <MapPin className="h-3.5 w-3.5 text-[#E4472B]" />
              <span>العنوان الافتراضي: بغداد — المنصور</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onGoFavorites}
            className="btn-jewel-sand flex h-11 items-center gap-2 rounded-2xl px-4 text-xs font-bold"
          >
            <span>المفضلة ({favoritesCount})</span>
          </button>
          <button
            type="button"
            onClick={onGoShop}
            className="btn-jewel-3d flex h-11 items-center gap-2 rounded-2xl px-5 text-xs font-bold"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>السلة ({cartCount}) · تسوق</span>
          </button>
        </div>
      </div>

      {/* Orders List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#111111]">
            سجل الطلبات ({orders.length})
          </h2>
          <span className="text-xs text-[#111111]/55">محفوظ محلياً في المتصفح</span>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-[28px] bg-[#E9DFD0]/55 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#111111]">
              لا توجد طلبات مسجلة
            </p>
            <p className="mt-1 text-sm text-[#111111]/65">
              أكمل طلباً تجريبياً من السلة ليظهر إيصاله هنا فوراً.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const dateLabel = new Date(order.createdAt).toLocaleDateString('ar-IQ', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });
              return (
                <div
                  key={order.orderNumber}
                  className="space-y-4 rounded-[28px] border border-[#111111]/10 bg-[#FBF8F3] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/10 pb-3">
                    <div className="flex items-center gap-2.5">
                      <PackageCheck className="h-5 w-5 text-[#E4472B]" />
                      <span className="font-display text-base font-bold text-[#111111] tabular-nums">
                        طلب #{order.orderNumber}
                      </span>
                      <span className="text-xs text-[#111111]/55">· {dateLabel}</span>
                    </div>

                    <span className="text-xs font-bold text-[#E4472B]">
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="h-14 w-12 shrink-0 overflow-hidden rounded-xl bg-[#E9DFD0]">
                            <EditorialImage
                              pexelsId={item.pexelsId}
                              alt={item.name}
                              fallbackTitle={item.name}
                              className="h-full w-full"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#111111]">{item.name}</p>
                            <p className="text-xs text-[#111111]/60">
                              {item.size} · {item.colorName} · العدد {item.quantity}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-[#111111] tabular-nums">
                          {formatIqd(item.priceIqd * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/10 pt-3 text-xs text-[#111111]/70">
                    <span>
                      التوصيل إلى: {order.city} — {order.address}
                    </span>
                    <span className="text-base font-extrabold text-[#111111] tabular-nums">
                      الإجمالي: {formatIqd(order.totalIqd)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
