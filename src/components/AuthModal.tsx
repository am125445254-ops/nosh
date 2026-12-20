import { useState, type FormEvent } from 'react';
import { User, X, LogOut, Package, ReceiptText } from 'lucide-react';
import type { OrderRecord, UserSession, WholesaleInquiry } from '../types';
import { formatToman, toPersianDigits } from '../utils/format';

interface AuthModalProps {
  open: boolean;
  session: UserSession | null;
  orders: OrderRecord[];
  inquiries: WholesaleInquiry[];
  onClose: () => void;
  onLogin: (phone: string) => void;
  onLogout: () => void;
  onNotify: (msg: string) => void;
}

export function AuthModal({
  open,
  session,
  orders,
  inquiries,
  onClose,
  onLogin,
  onLogout,
  onNotify,
}: AuthModalProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  if (!open) return null;

  const handleClose = () => {
    setStep('phone');
    setOtp('');
    onClose();
  };

  const handlePhoneSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep('otp');
    onNotify('کد تایید برای شماره شما ارسال شد');
  };

  const handleOtpSubmit = (e: FormEvent) => {
    e.preventDefault();
    onLogin(phone.trim());
    setStep('phone');
    setPhone('');
    setOtp('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="حساب کاربری"
    >
      <div className="w-full sm:max-w-md bg-surface rounded-t-2xl sm:rounded-xl border border-outline-variant p-5 pb-7 sm:p-gutter-xl shadow-xl flex flex-col gap-4 sm:gap-gutter-md max-h-[90dvh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <User className="w-5 h-5 sm:w-6 sm:h-6 text-accent shrink-0" aria-hidden="true" />
            <h2 className="font-title text-title-md sm:text-title-lg text-primary">
              {session ? 'حساب کاربری شما' : 'ورود به حساب کاربری'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن"
            className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {session ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="bg-surface-container-low rounded-lg p-3.5 sm:p-gutter-md flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-secondary">
                  شماره موبایل تایید‌شده
                </span>
                <span className="font-title text-title-md text-primary tabular-nums" dir="ltr">
                  {session.phone}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  handleClose();
                }}
                className="inline-flex items-center gap-1.5 px-gutter-md min-h-[38px] py-1.5 rounded-full bg-warm-white border border-outline-variant text-error font-label text-label-sm hover:bg-accent-soft transition-colors duration-state-change"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>خروج</span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs text-primary font-title text-title-md">
                <ReceiptText className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>سفارش‌های اخیر ({toPersianDigits(orders.length)})</span>
              </div>
              {orders.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant bg-warm-white border border-outline-variant rounded-lg p-gutter-md">
                  هنوز سفارشی ثبت نشده است.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-warm-white border border-outline-variant rounded-lg p-3.5 sm:p-gutter-md flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between font-label text-label-sm">
                        <span className="text-primary tabular-nums">{order.id}</span>
                        <span className="text-success">ثبت‌شده</span>
                      </div>
                      <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                        {toPersianDigits(order.items.reduce((s, i) => s + i.qty, 0))} کالا •{' '}
                        {formatToman(order.total)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs text-primary font-title text-title-md">
                <Package className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>درخواست‌های عمده ({toPersianDigits(inquiries.length)})</span>
              </div>
              {inquiries.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant bg-warm-white border border-outline-variant rounded-lg p-gutter-md">
                  درخواست عمده‌ای ثبت نشده است.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-warm-white border border-outline-variant rounded-lg p-3.5 sm:p-gutter-md flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between font-label text-label-sm">
                        <span className="text-primary">{inq.name}</span>
                        <span className="text-secondary tabular-nums">{inq.date}</span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant line-clamp-2">
                        {inq.details}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : step === 'phone' ? (
          <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-3.5 sm:gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant">
              برای ورود یا ثبت‌نام در نوشینو، شماره موبایل خود را وارد کنید.
            </p>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="auth-phone-input"
                className="font-label text-label-sm text-on-surface"
              >
                شماره موبایل
              </label>
              <input
                id="auth-phone-input"
                type="tel"
                dir="ltr"
                inputMode="numeric"
                pattern="09[0-9]{9}"
                maxLength={11}
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09123456789"
                className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md text-left px-3.5 sm:px-gutter-md py-2.5 tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[46px] py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change"
            >
              دریافت کد تایید
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="flex flex-col gap-3.5 sm:gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant tabular-nums">
              کد تایید ۵ رقمی به شماره <span dir="ltr">{phone}</span> ارسال شد. (هر کد ۵
              رقمی قابل قبول است)
            </p>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="auth-otp-input"
                className="font-label text-label-sm text-on-surface"
              >
                کد تایید ۵ رقمی
              </label>
              <input
                id="auth-otp-input"
                type="text"
                dir="ltr"
                inputMode="numeric"
                pattern="[0-9]{5}"
                maxLength={5}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="- - - - -"
                className="rounded-lg bg-warm-white border border-outline-variant text-title-md text-center tracking-widest px-gutter-md py-2.5 tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex items-center gap-2 sm:gap-gutter-sm">
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="px-4 sm:px-gutter-lg min-h-[46px] py-3 rounded-full bg-warm-white border border-secondary text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap"
              >
                تغییر شماره
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[46px] py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change"
              >
                تایید و ورود
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
