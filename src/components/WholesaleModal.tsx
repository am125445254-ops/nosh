import { useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface WholesaleModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitInquiry: (inquiry: { name: string; phone: string; details: string }) => void;
}

export function WholesaleModal({
  open,
  onClose,
  onSubmitInquiry,
}: WholesaleModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitInquiry({
      name: name.trim(),
      phone: phone.trim(),
      details: details.trim(),
    });
    setName('');
    setPhone('');
    setDetails('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="ثبت درخواست قیمت عمده"
    >
      <div className="w-full sm:max-w-lg bg-surface rounded-t-2xl sm:rounded-xl border border-outline-variant p-5 pb-7 sm:p-gutter-xl shadow-xl flex flex-col gap-4 sm:gap-gutter-md max-h-[90dvh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-md sm:text-title-lg text-primary">
            ثبت درخواست قیمت عمده
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن"
            className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-md">
            <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="font-title text-title-md text-primary">
              درخواست استعلام شما ثبت شد
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              کارشناسان فروش عمده نوشینو در کمتر از ۲ ساعت کاری برای ارائه پیش‌فاکتور با
              شما تماس می‌گیرند.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="w-full min-h-[46px] py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              بستن
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 sm:gap-gutter-md">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="نام و نام خانوادگی یا نام مجموعه"
              className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="شماره تماس (مثلاً ۰۹۱۲۳۴۵۶۷۸۹)"
              className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <textarea
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="نام محصولات و تعداد تقریبی مورد نیاز..."
              className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              className="w-full min-h-[46px] py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              ثبت درخواست استعلام
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
