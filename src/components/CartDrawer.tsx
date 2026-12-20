import { useState, type FormEvent } from 'react';
import { X, Trash2, CheckCircle2, ArrowRight, ShoppingBag } from 'lucide-react';
import type { CartItem, OrderRecord } from '../types';
import { formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  couponApplied: boolean;
  defaultPhone?: string;
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onCompleteOrder: (details: {
    customerName: string;
    phone: string;
    city: string;
    address: string;
  }) => OrderRecord;
  onNotify: (message: string) => void;
}

type DrawerStep = 'cart' | 'checkout' | 'success';

export function CartDrawer({
  open,
  items,
  couponApplied,
  defaultPhone = '',
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onRemoveCoupon,
  onCompleteOrder,
  onNotify,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [couponInput, setCouponInput] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState(defaultPhone);
  const [city, setCity] = useState('تهران');
  const [address, setAddress] = useState('');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.discountPrice * item.qty, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const handleClose = () => {
    setStep('cart');
    onClose();
  };

  const handleApplyCoupon = () => {
    const ok = onApplyCoupon(couponInput.trim());
    if (ok) {
      setCouponInput('');
    }
  };

  const handleProceedToCheckout = () => {
    if (items.length === 0) {
      onNotify('سبد خرید خالی است');
      return;
    }
    if (!phone && defaultPhone) {
      setPhone(defaultPhone);
    }
    setStep('checkout');
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const order = onCompleteOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
    });
    setLastOrder(order);
    setStep('success');
    setCustomerName('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید شما"
    >
      <div className="w-full sm:max-w-md bg-surface h-dvh flex flex-col justify-between p-4 sm:p-gutter-lg pb-6 sm:pb-gutter-lg shadow-xl sm:border-r border-outline-variant">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 sm:pb-gutter-md border-b border-outline-variant shrink-0">
          <div className="flex items-center gap-gutter-sm min-w-0">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="بازگشت به سبد خرید"
                className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change shrink-0"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-title text-title-md sm:text-title-lg text-primary truncate">
              {step === 'cart' && 'سبد خرید شما'}
              {step === 'checkout' && 'تکمیل اطلاعات ارسال'}
              {step === 'success' && 'سفارش با موفقیت ثبت شد'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Step */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto py-3 sm:py-gutter-md flex flex-col gap-3 sm:gap-gutter-md">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-gutter-md py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                    <ShoppingBag className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    سبد خرید شما در حال حاضر خالی است.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-gutter-sm bg-warm-white border border-outline-variant rounded-lg p-2.5 sm:p-gutter-sm"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-gutter-sm flex-1 min-w-0">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackLabel={item.brand}
                        className="w-12 h-12 sm:w-14 sm:h-14 object-contain rounded-sm bg-surface-container-low shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col">
                        <span className="font-title text-sm sm:text-title-md text-on-surface truncate">
                          {item.name}
                        </span>
                        <span className="font-body text-xs sm:text-body-md text-secondary tabular-nums">
                          {formatToman(item.discountPrice)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-gutter-xs shrink-0 mr-auto sm:mr-0">
                      <button
                        type="button"
                        aria-label={`کاهش تعداد ${item.name}`}
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-surface-container-low text-primary font-label hover:bg-surface-container transition-colors duration-state-change"
                      >
                        -
                      </button>
                      <span className="font-label text-label-lg tabular-nums px-1 min-w-[20px] text-center">
                        {toPersianDigits(item.qty)}
                      </span>
                      <button
                        type="button"
                        aria-label={`افزایش تعداد ${item.name}`}
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-surface-container-low text-primary font-label hover:bg-surface-container transition-colors duration-state-change"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        aria-label={`حذف ${item.name}`}
                        onClick={() => onRemoveItem(item.id)}
                        className="w-8 h-8 sm:w-7 sm:h-7 rounded-full text-on-surface-variant hover:text-error hover:bg-accent-soft flex items-center justify-center transition-colors duration-state-change mr-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 sm:pt-gutter-md border-t border-outline-variant flex flex-col gap-3 sm:gap-gutter-md shrink-0">
              {couponApplied ? (
                <div className="flex items-center justify-between gap-2 px-gutter-md py-2 rounded-full bg-accent-soft text-accent font-label text-xs sm:text-label-sm">
                  <span className="truncate">کد تخفیف NOOSHINO10 (۱۰٪) اعمال شد</span>
                  <button
                    type="button"
                    onClick={onRemoveCoupon}
                    className="underline hover:text-accent-hover shrink-0"
                  >
                    حذف
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 sm:gap-gutter-sm">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleApplyCoupon();
                      }
                    }}
                    placeholder="کد تخفیف (NOOSHINO10)"
                    className="flex-1 min-w-0 rounded-full bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 sm:px-gutter-md min-h-[42px] py-2 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-primary transition-colors duration-state-change shrink-0"
                  >
                    اعمال
                  </button>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                {discount > 0 && (
                  <>
                    <div className="flex items-center justify-between text-on-surface-variant font-body text-body-md">
                      <span>جمع کل:</span>
                      <span className="tabular-nums">{formatToman(subtotal)}</span>
                    </div>
                    <div className="flex items-center justify-between text-success font-body text-body-md">
                      <span>تخفیف (۱۰٪):</span>
                      <span className="tabular-nums">-{formatToman(discount)}</span>
                    </div>
                  </>
                )}
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface-variant">
                    مبلغ قابل پرداخت:
                  </span>
                  <span className="font-title text-title-md sm:text-title-lg text-primary tabular-nums">
                    {formatToman(total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="w-full min-h-[46px] py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change disabled:opacity-50"
                disabled={items.length === 0}
              >
                ادامه و پرداخت با زرین‌پال
              </button>
            </div>
          </>
        )}

        {/* Checkout Step */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col justify-between pt-3 sm:pt-gutter-md gap-gutter-md overflow-y-auto"
          >
            <div className="flex flex-col gap-3.5 sm:gap-gutter-md">
              <div className="bg-surface-container-low rounded-lg p-3.5 sm:p-gutter-md flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">
                  مبلغ نهایی سفارش:
                </span>
                <span className="font-title text-title-md text-primary tabular-nums">
                  {formatToman(total)}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm text-on-surface">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثلاً علی کریمی"
                  className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm text-on-surface">
                  شماره موبایل
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  pattern="09[0-9]{9}"
                  maxLength={11}
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md text-left px-3.5 sm:px-gutter-md py-2.5 tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm text-on-surface">شهر</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm text-on-surface">
                  آدرس کامل پستی
                </label>
                <textarea
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="خیابان، کوچه، پلاک، واحد..."
                  className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <p className="font-label text-label-sm text-on-surface-variant">
                این مرحله به‌صورت شبیه‌سازی‌شده برای نمایش فرآیند پرداخت زرین‌پال اجرا
                می‌شود و هیچ مبلغی کسر نمی‌گردد.
              </p>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change shrink-0"
            >
              تایید و پرداخت آزمایشی
            </button>
          </form>
        )}

        {/* Success Step */}
        {step === 'success' && lastOrder && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-lg py-gutter-lg">
            <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-lg text-primary">
                ممنون از خرید شما، {lastOrder.customerName}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                شماره پیگیری: {lastOrder.id}
              </p>
            </div>

            <div className="w-full bg-warm-white border border-outline-variant rounded-xl p-gutter-md text-right flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between text-body-md">
                <span className="text-on-surface-variant">تعداد اقلام:</span>
                <span className="font-label tabular-nums">
                  {toPersianDigits(lastOrder.items.reduce((s, i) => s + i.qty, 0))} عدد
                </span>
              </div>
              <div className="flex items-center justify-between text-body-md">
                <span className="text-on-surface-variant">مقصد ارسال:</span>
                <span className="font-label">{lastOrder.city}</span>
              </div>
              <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
                <span className="text-on-surface-variant font-body text-body-md">
                  مبلغ پرداخت‌شده:
                </span>
                <span className="font-title text-title-md text-primary tabular-nums">
                  {formatToman(lastOrder.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              بازگشت به فروشگاه
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
