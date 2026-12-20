import { useState, useEffect } from 'react';
import { X, ShoppingCart, Star, Coffee, CalendarCheck, Globe } from 'lucide-react';
import type { Product } from '../types';
import { formatPercent, formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="w-full sm:max-w-3xl bg-surface rounded-t-2xl sm:rounded-xl border border-outline-variant p-5 pb-7 sm:p-gutter-lg md:p-gutter-xl shadow-xl grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-gutter-lg max-h-[92dvh] overflow-y-auto relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change z-10"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Image Column */}
        <div className="md:col-span-5 bg-surface-container-low rounded-xl p-4 sm:p-gutter-lg flex items-center justify-center relative min-h-[190px] sm:min-h-[260px]">
          {product.discountPercent > 0 ? (
            <span className="absolute top-3 right-3 font-label text-label-sm text-on-accent bg-accent px-gutter-sm py-1 rounded-full tabular-nums">
              {formatPercent(product.discountPercent)} تخفیف
            </span>
          ) : (
            <span className="absolute top-3 right-3 font-label text-label-sm text-on-success bg-success px-gutter-sm py-1 rounded-full">
              موجود
            </span>
          )}
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-40 h-40 sm:w-56 sm:h-56 object-contain"
          />
        </div>

        {/* Details Column */}
        <div className="md:col-span-7 flex flex-col justify-between gap-4 sm:gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-secondary">
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 text-warning fill-warning" aria-hidden="true" />
                {product.rating}
              </span>
            </div>

            <h2 className="font-headline text-title-lg sm:text-headline-md text-primary">
              {product.name}
            </h2>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {product.description}
            </p>

            <div className="grid grid-cols-1 gap-2 pt-gutter-xs border-t border-outline-variant font-body text-body-md text-on-surface">
              <div className="flex items-center gap-gutter-xs">
                <Globe className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>مبدا: {product.origin}</span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <CalendarCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>{product.shelfLife}</span>
              </div>
              <div className="flex items-start gap-gutter-xs">
                <Coffee className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                <span className="text-on-surface-variant">{product.servingTip}</span>
              </div>
            </div>
          </div>

          <div className="pt-3.5 sm:pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-gutter-md">
            <div className="flex flex-col">
              {product.discountPercent > 0 && (
                <span className="font-label text-label-sm text-on-surface-variant line-through tabular-nums">
                  {formatToman(product.price)}
                </span>
              )}
              <span className="font-title text-title-lg text-primary tabular-nums">
                {formatToman(product.discountPrice)}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-gutter-sm">
              <div className="flex items-center gap-1 bg-surface-container-low rounded-full p-1 shrink-0">
                <button
                  type="button"
                  aria-label="کاهش تعداد"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-warm-white text-primary font-label hover:bg-surface-container transition-colors duration-state-change"
                >
                  -
                </button>
                <span className="font-label text-label-lg tabular-nums px-2 min-w-[28px] text-center">
                  {toPersianDigits(qty)}
                </span>
                <button
                  type="button"
                  aria-label="افزایش تعداد"
                  onClick={() => setQty((prev) => prev + 1)}
                  className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-warm-white text-primary font-label hover:bg-surface-container transition-colors duration-state-change"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-gutter-xs px-5 sm:px-gutter-lg min-h-[46px] py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg whitespace-nowrap hover:bg-accent-hover transition-colors duration-state-change"
              >
                <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>افزودن به سبد</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
