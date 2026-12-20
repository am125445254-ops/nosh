import { X, Clock } from 'lucide-react';
import { FEATURED_ARTICLE } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ArticleModalProps {
  open: boolean;
  onClose: () => void;
}

export function ArticleModal({ open, onClose }: ArticleModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={FEATURED_ARTICLE.title}
    >
      <div className="w-full sm:max-w-2xl bg-surface rounded-t-2xl sm:rounded-xl border border-outline-variant shadow-xl overflow-hidden max-h-[92dvh] flex flex-col">
        <div className="relative h-44 sm:h-56 shrink-0 bg-surface-container-low">
          <SafeImage
            src={FEATURED_ARTICLE.image}
            alt={FEATURED_ARTICLE.alt}
            fallbackLabel={FEATURED_ARTICLE.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن مقاله"
            className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 w-9 h-9 rounded-full bg-surface/90 text-primary flex items-center justify-center hover:bg-surface transition-colors duration-state-change shadow-sm"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 pb-7 sm:p-gutter-xl overflow-y-auto flex flex-col gap-5 sm:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <div className="inline-flex items-center gap-1.5 font-label text-label-sm text-secondary">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{FEATURED_ARTICLE.readTime}</span>
            </div>
            <h2 className="font-headline text-title-lg sm:text-headline-md text-primary text-balance">
              {FEATURED_ARTICLE.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {FEATURED_ARTICLE.summary}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {FEATURED_ARTICLE.sections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-primary">
                  {section.heading}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-surface-container-low rounded-xl p-4 sm:p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-primary">نکات کاربردی</h3>
            <ul className="list-disc pr-5 flex flex-col gap-1.5 font-body text-body-md text-on-surface-variant">
              {FEATURED_ARTICLE.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto sm:self-start px-gutter-xl min-h-[44px] py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
          >
            بستن راهنما
          </button>
        </div>
      </div>
    </div>
  );
}
