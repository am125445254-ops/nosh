import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from './data/catalog';
import type {
  CartItem,
  CategoryFilter,
  NavSectionId,
  OrderRecord,
  Product,
  UserSession,
  WholesaleInquiry,
} from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { ProductShowcase } from './components/ProductShowcase';
import { BrandsStrip } from './components/BrandsStrip';
import { WholesaleBanner } from './components/WholesaleBanner';
import { ReviewsAndArticles } from './components/ReviewsAndArticles';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WholesaleModal } from './components/WholesaleModal';
import { AuthModal } from './components/AuthModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ArticleModal } from './components/ArticleModal';
import { Toast } from './components/Toast';
import { toPersianDigits } from './utils/format';

const STORAGE_KEYS = {
  cart: 'nooshino_cart_v1',
  session: 'nooshino_session_v1',
  orders: 'nooshino_orders_v1',
  inquiries: 'nooshino_inquiries_v1',
} as const;

const DEFAULT_CART: CartItem[] = [1, 4]
  .map((id) => PRODUCTS.find((p) => p.id === id))
  .filter((p): p is Product => Boolean(p))
  .map((p) => ({ ...p, qty: 1 }));

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = readStorage<Array<{ id: number; qty: number }> | null>(
      STORAGE_KEYS.cart,
      null
    );
    if (!stored) return DEFAULT_CART;
    const hydrated: CartItem[] = [];
    for (const entry of stored) {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (product && entry.qty > 0) {
        hydrated.push({ ...product, qty: entry.qty });
      }
    }
    return hydrated;
  });

  const [session, setSession] = useState<UserSession | null>(() =>
    readStorage<UserSession | null>(STORAGE_KEYS.session, null)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [inquiries, setInquiries] = useState<WholesaleInquiry[]>(() =>
    readStorage<WholesaleInquiry[]>(STORAGE_KEYS.inquiries, [])
  );

  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [couponApplied, setCouponApplied] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [wholesaleOpen, setWholesaleOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [articleOpen, setArticleOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Persist cart (store only id & qty so product data stays fresh)
  useEffect(() => {
    try {
      const compact = cart.map((item) => ({ id: item.id, qty: item.qty }));
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(compact));
    } catch {
      // Ignore storage quota failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (session) {
        window.localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.session);
      }
    } catch {
      // Ignore storage failures
    }
  }, [session]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage failures
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
    } catch {
      // Ignore storage failures
    }
  }, [inquiries]);

  // Close topmost overlay on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (selectedProduct) setSelectedProduct(null);
      else if (articleOpen) setArticleOpen(false);
      else if (authOpen) setAuthOpen(false);
      else if (wholesaleOpen) setWholesaleOpen(false);
      else if (cartOpen) setCartOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct, articleOpen, authOpen, wholesaleOpen, cartOpen]);

  // Scroll-spy active nav pill
  useEffect(() => {
    const sectionIds: NavSectionId[] = ['hero', 'products', 'wholesale', 'articles'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current: NavSectionId = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback(
    (id: NavSectionId) => {
      setActiveSection(id);
      scrollToElement(id);
    },
    [scrollToElement]
  );

  const handleFilterChange = useCallback(
    (filter: CategoryFilter, shouldScroll = false) => {
      setActiveFilter(filter);
      setActiveBrand(null);
      if (shouldScroll) {
        scrollToElement('products');
      }
    },
    [scrollToElement]
  );

  const handleSelectBrand = useCallback(
    (brandKey: string) => {
      setActiveBrand((prev) => {
        const next = prev === brandKey ? null : brandKey;
        if (next) {
          setActiveFilter('all');
          scrollToElement('products');
        }
        return next;
      });
    },
    [scrollToElement]
  );

  const handleAddToCart = useCallback(
    (product: Product, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + qty } : item
          );
        }
        return [...prev, { ...product, qty }];
      });
      showToast(
        qty > 1
          ? `${toPersianDigits(qty)} عدد ${product.name} به سبد خرید اضافه شد`
          : 'محصول به سبد خرید اضافه شد'
      );
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback(
    (productId: number) => {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      showToast('محصول از سبد خرید حذف شد');
    },
    [showToast]
  );

  const handleApplyCoupon = useCallback(
    (code: string) => {
      if (code.toUpperCase() === 'NOOSHINO10') {
        setCouponApplied(true);
        showToast('کد تخفیف ۱۰٪ با موفقیت اعمال شد');
        return true;
      }
      showToast('کد تخفیف معتبر نیست (نمونه: NOOSHINO10)');
      return false;
    },
    [showToast]
  );

  const handleCompleteOrder = useCallback(
    (details: {
      customerName: string;
      phone: string;
      city: string;
      address: string;
    }): OrderRecord => {
      const subtotal = cart.reduce(
        (sum, item) => sum + item.discountPrice * item.qty,
        0
      );
      const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
      const order: OrderRecord = {
        id: `NSH-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('fa-IR'),
        customerName: details.customerName,
        phone: details.phone,
        city: details.city,
        address: details.address,
        items: cart.map((item) => ({
          name: item.name,
          qty: item.qty,
          unitPrice: item.discountPrice,
        })),
        subtotal,
        discount,
        total: subtotal - discount,
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setCouponApplied(false);
      showToast('سفارش شما با موفقیت ثبت شد');
      return order;
    },
    [cart, couponApplied, showToast]
  );

  const handleSubmitWholesale = useCallback(
    (inquiry: { name: string; phone: string; details: string }) => {
      const record: WholesaleInquiry = {
        id: `WH-${Date.now()}`,
        date: new Date().toLocaleDateString('fa-IR'),
        name: inquiry.name,
        phone: inquiry.phone,
        details: inquiry.details,
      };
      setInquiries((prev) => [record, ...prev]);
      showToast('درخواست قیمت عمده شما با موفقیت ثبت شد');
    },
    [showToast]
  );

  const handleLogin = useCallback(
    (phone: string) => {
      setSession({
        phone,
        loggedInAt: new Date().toISOString(),
      });
      showToast('به پنل کاربری نوشینو خوش آمدید');
    },
    [showToast]
  );

  const handleLogout = useCallback(() => {
    setSession(null);
    showToast('از حساب کاربری خارج شدید');
  }, [showToast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartQtyMap = useMemo(() => {
    const map: Record<number, number> = {};
    for (const item of cart) {
      map[item.id] = item.qty;
    }
    return map;
  }, [cart]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeSection={activeSection}
        cartCount={cartCount}
        isSignedIn={Boolean(session)}
        onNavigate={handleNavigate}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <Hero
          onExploreProducts={() => handleNavigate('products')}
          onScrollWholesale={() => handleNavigate('wholesale')}
        />

        <Categories
          onSelectCategory={(category) => handleFilterChange(category, true)}
          onViewAll={() => handleFilterChange('all', true)}
        />

        <ProductShowcase
          products={PRODUCTS}
          activeFilter={activeFilter}
          activeBrand={activeBrand}
          cartQtyMap={cartQtyMap}
          onFilterChange={(filter) => handleFilterChange(filter, false)}
          onClearBrand={() => setActiveBrand(null)}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          onSelectProduct={setSelectedProduct}
        />

        <BrandsStrip activeBrand={activeBrand} onSelectBrand={handleSelectBrand} />

        <WholesaleBanner onOpenWholesale={() => setWholesaleOpen(true)} />

        <ReviewsAndArticles onOpenArticle={() => setArticleOpen(true)} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onScrollCategories={() => scrollToElement('categories')}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        couponApplied={couponApplied}
        defaultPhone={session?.phone}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => {
          setCouponApplied(false);
          showToast('کد تخفیف حذف شد');
        }}
        onCompleteOrder={handleCompleteOrder}
        onNotify={showToast}
      />

      <WholesaleModal
        open={wholesaleOpen}
        onClose={() => setWholesaleOpen(false)}
        onSubmitInquiry={handleSubmitWholesale}
      />

      <AuthModal
        open={authOpen}
        session={session}
        orders={orders}
        inquiries={inquiries}
        onClose={() => setAuthOpen(false)}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onNotify={showToast}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ArticleModal open={articleOpen} onClose={() => setArticleOpen(false)} />

      <Toast message={toastMessage} />
    </div>
  );
}
