import { Package } from 'lucide-react';
import { WHOLESALE_BANNER_IMAGE } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface WholesaleBannerProps {
  onOpenWholesale: () => void;
}

export function WholesaleBanner({ onOpenWholesale }: WholesaleBannerProps) {
  return (
    <section id="wholesale" className="max-w-7xl mx-auto px-4 sm:px-gutter-lg pb-10 sm:pb-section">
      <div className="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-gutter-xl flex flex-col justify-center gap-3.5 sm:gap-gutter-md">
          <span className="self-start px-gutter-md py-1 rounded-full bg-accent-soft text-accent font-label text-label-sm">
            فروش عمده و سازمانی
          </span>
          <h2 className="font-headline text-headline-md sm:text-headline-lg text-primary text-balance">
            تامین عمده نوشیدنی برای کافه‌ها، شرکت‌ها و فروشگاه‌ها
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            قیمت رقابتی همکار، ارسال مستقیم از انبار مرکزی، فاکتور رسمی و امکان ثبت
            درخواست استعلام قیمت اختصاصی در کمتر از ۲ دقیقه.
          </p>
          <div className="pt-gutter-xs">
            <button
              type="button"
              onClick={onOpenWholesale}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 sm:px-gutter-xl min-h-[46px] py-3 rounded-full bg-accent text-on-accent font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>ثبت درخواست قیمت عمده</span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 h-56 sm:h-72 lg:h-auto min-h-[220px] lg:min-h-[280px]">
          <SafeImage
            src={WHOLESALE_BANNER_IMAGE}
            alt="سفارش عمده نوشیدنی در نوشینو"
            fallbackLabel="تامین عمده نوشیدنی نوشینو"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
