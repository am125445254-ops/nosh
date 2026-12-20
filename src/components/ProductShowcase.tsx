import { ShoppingCart, X } from 'lucide-react';
import type { CategoryFilter, Product } from '../types';
import { formatPercent, formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductShowcaseProps {
  products: Product[];
  activeFilter: CategoryFilter;
  activeBrand: string | null;
  cartQtyMap: Record<number, number>;
  onFilterChange: (filter: CategoryFilter) => void;
  onClearBrand: () => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'hot', label: 'نوشیدنی گرم' },
  { id: 'cold', label: 'نوشیدنی سرد' },
  { id: 'energy', label: 'انرژی‌زا' },
  { id: 'discount', label: 'تخفیف‌دار' },
];

export function ProductShowcase({
  products,
  activeFilter,
  activeBrand,
  cartQtyMap,
  onFilterChange,
  onClearBrand,
  onAddToCart,
  onSelectProduct,
}: ProductShowcaseProps) {
  const filtered = products.filter((product) => {
    if (activeBrand && product.brand !== activeBrand) return false;
    if (activeFilter === 'all') return true;
    if (activeFilter === 'discount') return product.discountPercent > 0;
    return product.category === activeFilter;
  });

  return (
    <section id="products" className="bg-surface-container-low/50 py-10 sm:py-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-gutter-md mb-6 sm:mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-primary">
              منتخب محصولات نوشینو
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              جدیدترین، پرفروش‌ترین و پیشنهادهای ویژه با تخفیف اختصاصی
            </p>
          </div>

          {/* Filter Pills — swipeable single row on mobile */}
          <div
            className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-gutter-sm overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0"
            role="tablist"
            aria-label="فیلتر محصولات"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id && !activeBrand;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`px-4 sm:px-gutter-md min-h-[40px] py-2 rounded-full font-label text-label-sm sm:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-accent text-on-accent'
                      : 'bg-warm-white border border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Brand Indicator when filtering from Brands Strip */}
        {activeBrand && (
          <div className="mb-4 sm:mb-gutter-lg flex flex-wrap items-center gap-gutter-sm">
            <span className="font-body text-body-md text-on-surface-variant">
              نمایش محصولات برند:
            </span>
            <button
              type="button"
              onClick={onClearBrand}
              className="inline-flex items-center gap-gutter-xs px-gutter-md min-h-[36px] py-1 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-secondary transition-colors duration-state-change"
            >
              <span>{activeBrand}</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="bg-warm-white border border-outline-variant rounded-xl p-6 sm:p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <p className="font-body text-body-lg text-on-surface-variant">
              محصولی با این فیلتر پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearBrand();
                onFilterChange('all');
              }}
              className="px-gutter-lg min-h-[44px] py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              مشاهده همه محصولات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-gutter-lg items-stretch">
            {filtered.map((product) => {
              const inCartQty = cartQtyMap[product.id] ?? 0;
              return (
                <article
                  key={product.id}
                  className="group h-full bg-warm-white border border-outline-variant rounded-xl p-3.5 sm:p-gutter-md flex flex-col justify-between gap-3 sm:gap-gutter-md transition-transform duration-surface-enter hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex flex-col gap-3 sm:gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm text-secondary bg-surface-container-low px-gutter-sm py-1 rounded-full">
                        {product.brand}
                      </span>
                      {product.discountPercent > 0 ? (
                        <span className="font-label text-label-sm text-on-accent bg-accent px-gutter-sm py-1 rounded-full tabular-nums">
                          {formatPercent(product.discountPercent)} تخفیف
                        </span>
                      ) : (
                        <span className="font-label text-label-sm text-on-success bg-success px-gutter-sm py-1 rounded-full">
                          موجود
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full bg-surface-container-low rounded-lg p-3 sm:p-gutter-md flex items-center justify-center h-44 sm:h-52 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      aria-label={`مشاهده جزئیات ${product.name}`}
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        fallbackLabel={product.name}
                        className="w-36 h-36 sm:w-44 sm:h-44 object-contain transition-transform duration-surface-enter group-hover:scale-105"
                      />
                    </button>

                    <div className="flex flex-col gap-gutter-xs">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-right font-title text-title-md text-on-surface hover:text-accent transition-colors duration-state-change"
                      >
                        {product.name}
                      </button>
                      <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                        {product.weight} • امتیاز {product.rating}
                      </p>
                    </div>
                  </div>

                  <footer className="flex flex-wrap items-center justify-between gap-2 sm:gap-gutter-sm pt-3 sm:pt-gutter-sm border-t border-outline-variant">
                    <div className="flex flex-col min-w-0">
                      {product.discountPercent > 0 && (
                        <span className="font-label text-label-sm text-on-surface-variant line-through tabular-nums">
                          {formatToman(product.price)}
                        </span>
                      )}
                      <span className="font-title text-title-md text-primary tabular-nums">
                        {formatToman(product.discountPrice)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center justify-center gap-gutter-xs px-4 sm:px-gutter-md min-h-[42px] py-2 rounded-full bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {inCartQty > 0
                          ? `خرید (${toPersianDigits(inCartQty)})`
                          : 'خرید'}
                      </span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
