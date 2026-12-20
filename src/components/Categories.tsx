import { ChevronLeft, Coffee, Snowflake, Zap } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { ProductCategory } from '../types';
import { SafeImage } from './SafeImage';

interface CategoriesProps {
  onSelectCategory: (category: ProductCategory) => void;
  onViewAll: () => void;
}

const CATEGORY_ICONS: Record<ProductCategory, typeof Coffee> = {
  hot: Coffee,
  cold: Snowflake,
  energy: Zap,
};

export function Categories({ onSelectCategory, onViewAll }: CategoriesProps) {
  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-10 sm:py-section">
      <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-gutter-md mb-6 sm:mb-gutter-xl">
        <div>
          <h2 className="font-headline text-headline-md sm:text-headline-lg text-primary">
            دسته‌بندی‌های تخصصی نوشینو
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            انتخاب سریع بر اساس نوع نوشیدنی مورد علاقه شما
          </p>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="font-label text-label-lg text-accent hover:text-accent-hover inline-flex items-center gap-gutter-xs min-h-[40px] transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-full px-2 py-1"
        >
          <span>مشاهده همه</span>
          <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-gutter-lg items-stretch">
        {CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className="text-right h-full bg-warm-white border border-outline-variant rounded-xl p-4 sm:p-gutter-lg flex flex-col gap-3 sm:gap-gutter-md transition-transform duration-surface-enter hover:-translate-y-1 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="w-full h-40 sm:h-48 rounded-lg overflow-hidden bg-surface-container-low">
                <SafeImage
                  src={category.image}
                  alt={category.alt}
                  fallbackLabel={category.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-gutter-sm w-full">
                <h3 className="font-title text-title-md sm:text-title-lg text-primary">
                  {category.title}
                </h3>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent-soft text-accent shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-balance">
                {category.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
