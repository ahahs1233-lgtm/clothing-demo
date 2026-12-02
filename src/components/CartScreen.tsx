import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { IRAQI_GOVERNORATES, PRODUCTS, formatIqd } from '../data/catalog';
import { CartItem, DemoOrder, Product } from '../types';
import { EditorialImage } from './EditorialImage';

interface CartScreenProps {
  cart: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onOpenProduct: (product: Product) => void;
  onGoShop: () => void;
  onGoOrders: () => void;
  onPlaceDemoOrder: (order: DemoOrder) => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenProduct,
  onGoShop,
  onGoOrders,
  onPlaceDemoOrder,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('بغداد');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<DemoOrder | null>(null);

  const enrichedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return product ? { ...item, product } : null;
      })
      .filter((x): x is CartItem & { product: Product } => x !== null);
  }, [cart]);

  const subtotalIqd = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.product.priceIqd * item.quantity, 0),
    [enrichedItems]
  );

  const deliveryFeeIqd = subtotalIqd >= 35000 || subtotalIqd === 0 ? 0 : 3000;
  const totalIqd = subtotalIqd + deliveryFeeIqd;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setFormError('يرجى إدخال الاسم ورقم الهاتف والعنوان لإتمام العرض التجريبي.');
      return;
    }
    setFormError('');

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newOrder: DemoOrder = {
      orderNumber: `NSJ-${randomCode}`,
      createdAt: new Date().toISOString(),
      customerName: name.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      items: enrichedItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        priceIqd: item.product.priceIqd,
        size: item.size,
        colorName: item.color.name,
        quantity: item.quantity,
        pexelsId: item.product.pexelsId,
      })),
      subtotalIqd,
      deliveryFeeIqd,
      totalIqd,
      status: 'طلب تجريبي مؤكد (محلي)',
    };

    onPlaceDemoOrder(newOrder);
    onClearCart();
    setCompletedOrder(newOrder);
  };

  if (completedOrder) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 pt-8 pb-16 sm:px-6">
        <div className="rounded-[28px] border border-[#111111]/10 bg-[#E9DFD0]/75 p-8 text-center shadow-[0_24px_55px_-24px_rgba(17,17,17,0.22)]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E4472B]/15 text-[#E4472B]">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <p className="mt-4 text-xs font-bold text-[#E4472B]">
            نموذج تجريبي — لم يتم إرسال أي بيانات خارج المتصفح
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold text-[#111111]">
            تم تأكيد طلبك التجريبي بنجاح
          </h1>

          <p className="mt-2 text-sm text-[#111111]/75">
            شكراً {completedOrder.customerName}، تم حفظ الطلب رقم{' '}
            <span className="font-bold text-[#111111] tabular-nums">
              #{completedOrder.orderNumber}
            </span>{' '}
            إلى {completedOrder.city}.
          </p>

          <div className="mt-6 space-y-2 rounded-2xl bg-[#F6F1E9] p-4 text-right text-sm">
            <div className="flex justify-between">
              <span className="text-[#111111]/65">الاسم:</span>
              <span className="font-bold">{completedOrder.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#111111]/65">الهاتف:</span>
              <span className="font-bold tabular-nums" dir="ltr">
                {completedOrder.phone}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#111111]/65">العنوان:</span>
              <span className="font-bold">
                {completedOrder.city} — {completedOrder.address}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#111111]/10 pt-2">
              <span className="font-bold">المبلغ الإجمالي (الدفع عند الاستلام):</span>
              <span className="font-extrabold text-[#E4472B] tabular-nums">
                {formatIqd(completedOrder.totalIqd)}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onGoOrders}
              className="btn-jewel-3d flex h-12 flex-1 items-center justify-center rounded-2xl px-6 text-sm font-bold"
            >
              عرض سجل الطلبات
            </button>
            <button
              type="button"
              onClick={() => {
                setCompletedOrder(null);
                onGoShop();
              }}
              className="btn-jewel-sand flex h-12 flex-1 items-center justify-center rounded-2xl px-6 text-sm font-bold"
            >
              متابعة التسوق
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 pt-4 pb-14 sm:px-6">
      <div className="border-b border-[#111111]/12 pb-5">
        <p className="text-xs font-medium text-[#111111]/55">
          الدفع عند الاستلام · جميع محافظات العراق
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#111111] sm:text-4xl">
          سلة التسوق
        </h1>
      </div>

      {enrichedItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[28px] bg-[#E9DFD0]/60 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F6F1E9] text-[#E4472B] shadow-sm">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#111111]">
            سلتك فارغة حالياً
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#111111]/65">
            أضف قطعك المفضلة من تشكيلة نسيج الشتوية واليومية لتظهر هنا.
          </p>
          <button
            type="button"
            onClick={onGoShop}
            className="btn-jewel-3d mt-6 flex h-12 items-center rounded-2xl px-8 text-sm font-bold"
          >
            تصفّح المتجر
          </button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-7">
            {enrichedItems.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 rounded-[28px] bg-[#E9DFD0]/70 p-3.5 sm:p-4"
              >
                <button
                  type="button"
                  onClick={() => onOpenProduct(item.product)}
                  className="h-28 w-24 shrink-0 overflow-hidden rounded-[20px] bg-[#E9DFD0]"
                >
                  <EditorialImage
                    pexelsId={item.product.pexelsId}
                    alt={item.product.name}
                    fallbackTitle={item.product.name}
                    className="h-full w-full"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(item.product)}
                        className="text-right font-display text-base font-bold text-[#111111] hover:text-[#E4472B] sm:text-lg"
                      >
                        {item.product.name}
                      </button>
                      <p className="mt-0.5 text-xs text-[#111111]/65">
                        المقاس: <span className="font-bold">{item.size}</span> · اللون:{' '}
                        <span className="font-bold">{item.color.name}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`حذف ${item.product.name}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#111111]/55 hover:bg-[#F6F1E9] hover:text-[#E4472B]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex h-10 items-center rounded-xl bg-[#F6F1E9] px-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, -1)}
                        aria-label="تقليل الكمية"
                        className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[#E9DFD0]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-extrabold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, 1)}
                        aria-label="زيادة الكمية"
                        className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[#E9DFD0]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="text-base font-extrabold text-[#111111] tabular-nums">
                      {formatIqd(item.product.priceIqd * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Summary & Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-[28px] border border-[#111111]/10 bg-[#E9DFD0]/75 p-6 sm:p-7 lg:col-span-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#111111]">
              إتمام الطلب
            </h2>

            {/* Totals Breakdown */}
            <div className="space-y-2.5 border-b border-[#111111]/12 pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#111111]/70">مجموع القطع</span>
                <span className="font-bold tabular-nums">{formatIqd(subtotalIqd)}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1.5 text-[#111111]/70">
                  <Truck className="h-4 w-4 text-[#E4472B]" />
                  <span>التوصيل لجميع المحافظات</span>
                </span>
                <span className="font-bold tabular-nums">
                  {deliveryFeeIqd === 0 ? 'مجاني' : formatIqd(deliveryFeeIqd)}
                </span>
              </div>
              {deliveryFeeIqd > 0 && (
                <p className="text-[11px] text-[#E4472B]">
                  أضف بقيمة {formatIqd(35000 - subtotalIqd)} للحصول على توصيل مجاني
                </p>
              )}
              <div className="flex justify-between border-t border-[#111111]/10 pt-2.5 text-base">
                <span className="font-extrabold">الإجمالي</span>
                <span className="font-extrabold text-[#E4472B] tabular-nums">
                  {formatIqd(totalIqd)}
                </span>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#111111]/80">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: علي حسين الربيعي"
                  className="h-11 w-full rounded-2xl border border-[#111111]/12 bg-[#F6F1E9] px-4 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:border-[#E4472B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#111111]/80">
                  رقم الهاتف (واتساب)
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0770 000 0000"
                  className="h-11 w-full rounded-2xl border border-[#111111]/12 bg-[#F6F1E9] px-4 text-right text-sm text-[#111111] placeholder:text-[#111111]/40 focus:border-[#E4472B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#111111]/80">
                  المحافظة
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-11 w-full rounded-2xl border border-[#111111]/12 bg-[#F6F1E9] px-4 text-sm font-medium text-[#111111] focus:border-[#E4472B] focus:outline-none"
                >
                  {IRAQI_GOVERNORATES.map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#111111]/80">
                  العنوان بالتفصيل (أقرب نقطة دالة)
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="المنطقة، الشارع، أقرب نقطة دالة"
                  className="w-full rounded-2xl border border-[#111111]/12 bg-[#F6F1E9] p-3.5 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:border-[#E4472B] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p className="rounded-xl bg-[#E4472B]/12 px-3 py-2 text-xs font-bold text-[#E4472B]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="btn-jewel-3d flex h-12 w-full items-center justify-center rounded-2xl text-base font-bold"
            >
              إتمام الطلب (تجريبي)
            </button>

            <p className="text-center text-[11px] text-[#111111]/60">
              نموذج تجريبي من أحمد ديجتل — لا يتم إرسال الطلبات إلى خادم خارجي.
            </p>
          </form>
        </div>
      )}
    </div>
  );
};
