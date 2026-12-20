import { useState } from 'react';
import {
  Home,
  Store,
  ReceiptText,
  FileText,
  User,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react';
import type { NavSectionId } from '../types';
import { toPersianDigits } from '../utils/format';

interface HeaderProps {
  activeSection: NavSectionId;
  cartCount: number;
  isSignedIn: boolean;
  onNavigate: (id: NavSectionId) => void;
  onOpenAuth: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; Icon: typeof Home }[] = [
  { id: 'hero', label: 'خانه', Icon: Home },
  { id: 'products', label: 'فروشگاه', Icon: Store },
  { id: 'wholesale', label: 'پرداخت و سفارش', Icon: ReceiptText },
  { id: 'articles', label: 'وبلاگ', Icon: FileText },
];

export function Header({
  activeSection,
  cartCount,
  isSignedIn,
  onNavigate,
  onOpenAuth,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <div className="sticky top-2.5 sm:top-4 z-40 w-full px-3 sm:px-gutter-md md:px-gutter-lg">
      <header className="max-w-7xl mx-auto rounded-full bg-surface-container-low/95 backdrop-blur-sm border border-secondary px-3 sm:px-gutter-md md:px-gutter-lg py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-gutter-md shadow-sm">
        {/* Brand Logo (Right in RTL) */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="flex items-center gap-2 sm:gap-gutter-sm shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-full"
        >
          <svg
            className="w-9 h-9 sm:w-10 sm:h-10 text-primary transition-transform duration-state-change group-hover:scale-105 shrink-0"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="22" fill="#493329" />
            <path
              d="M16 20C16 17.7909 17.7909 16 20 16H28C30.2091 16 32 17.7909 32 20V26C32 30.4183 28.4183 34 24 34C19.5817 34 16 30.4183 16 26V20Z"
              fill="#EDE3D8"
            />
            <path
              d="M32 20H34C35.6569 20 37 21.3431 37 23C37 24.6569 35.6569 26 34 26H32"
              stroke="#EDE3D8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M21 12C21 10.5 22.5 9.5 22.5 8M26.5 12C26.5 10.5 28 9.5 28 8"
              stroke="#D7C3AD"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col leading-tight">
            <span className="font-title text-[15px] sm:text-title-md text-primary tracking-tight whitespace-nowrap">
              نوشینو
            </span>
            <span className="font-mono text-[10px] sm:text-mono-sm text-secondary whitespace-nowrap">
              NOOSHINO
            </span>
          </div>
        </a>

        {/* Center Navigation */}
        <nav aria-label="منوی اصلی" className="hidden md:flex items-center gap-gutter-sm">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(id);
                }}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>

        {/* Left Actions: Account, Cart & Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
          <button
            type="button"
            aria-label="حساب کاربری"
            onClick={onOpenAuth}
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-on-primary transition-colors duration-state-change hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            {isSignedIn && (
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success ring-2 ring-surface-container-low"
              />
            )}
          </button>

          <button
            type="button"
            aria-label="سبد خرید"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-on-primary transition-colors duration-state-change hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            <span
              role="status"
              aria-live="polite"
              className="absolute -top-1 -left-1 inline-flex items-center justify-center min-w-[18px] h-[18px] sm:min-w-[20px] sm:h-5 px-1 rounded-full bg-accent text-on-accent font-label text-[11px] sm:text-label-sm tabular-nums"
            >
              {toPersianDigits(cartCount)}
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface text-primary border border-outline-variant transition-colors duration-state-change hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="منوی موبایل"
          className="md:hidden max-w-7xl mx-auto mt-2 rounded-xl bg-surface-container-low/98 backdrop-blur-sm border border-secondary p-2 shadow-lg flex flex-col gap-1"
        >
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(id);
                }}
                className={`flex items-center gap-gutter-sm px-gutter-md min-h-[44px] rounded-lg font-label text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
}
