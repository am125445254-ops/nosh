import heroBeveragesImg from '../assets/images/hero_beverages_1797732346026.jpg';
import prodNescafeGoldImg from '../assets/images/prod_nescafe_gold_1797732346554.jpg';
import prodTorabikaCappuccinoImg from '../assets/images/prod_torabika_cappuccino_1797732346413.jpg';
import prodRedbullClassicImg from '../assets/images/prod_redbull_classic_1797732347062.jpg';
import prodHypeEnergyImg from '../assets/images/prod_hype_energy_1797732347113.jpg';
import prodIcedMochaBottleImg from '../assets/images/prod_iced_mocha_bottle_1797732347542.jpg';
import type { ArticleData, BrandItem, CategoryInfo, Product, ReviewItem } from '../types';

export const HERO_IMAGE = heroBeveragesImg;

export const WHOLESALE_BANNER_IMAGE = heroBeveragesImg;

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'hot',
    title: 'نوشیدنی‌های گرم',
    description: 'کاپوچینو، نسکافه گلد، قهوه فوری، لاته، موکا و کافی‌میکس',
    image: prodTorabikaCappuccinoImg,
    alt: 'نوشیدنی‌های گرم نوشینو',
  },
  {
    id: 'cold',
    title: 'نوشیدنی‌های سرد',
    description: 'آیس‌کافی، آیس‌کاپوچینو، قهوه سرد آماده، نوشیدنی‌های میوه‌ای و خنک',
    image: prodIcedMochaBottleImg,
    alt: 'نوشیدنی‌های سرد نوشینو',
  },
  {
    id: 'energy',
    title: 'نوشیدنی‌های انرژی‌زا',
    description: 'ردبول، هایپ، طعم‌های متنوع انرژی‌زا و بسته‌های چندتایی اقتصادی',
    image: prodRedbullClassicImg,
    alt: 'نوشیدنی‌های انرژی‌زا نوشینو',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'نسکافه گلد شیشه‌ای ۲۰۰ گرمی',
    brand: 'Nescafé',
    category: 'hot',
    categoryLabel: 'نوشیدنی گرم',
    weight: '۲۰۰ گرم',
    price: 460000,
    discountPrice: 391000,
    discountPercent: 15,
    rating: '۴.۹',
    stock: true,
    image: prodNescafeGoldImg,
    description:
      'ترکیبی متعادل از دانه‌های عربیکا و روبوستا با روش خشک‌کردن انجمادی برای حفظ عطر و طعم طبیعی قهوه دم‌آوری‌شده.',
    origin: 'ساخت آلمان (بسته‌بندی اورجینال)',
    servingTip: 'یک تا دو قاشق چای‌خوری را در ۲۰۰ میلی‌لیتر آب ۸۰ تا ۸۵ درجه حل کنید و در صورت تمایل با شیر گرم سرو نمایید.',
    shelfLife: 'حداقل ۱۲ ماه تا تاریخ انقضا',
  },
  {
    id: 2,
    name: 'کاپوچینو تورابیکا بسته ۲۰ عددی',
    brand: 'Torabika',
    category: 'hot',
    categoryLabel: 'نوشیدنی گرم',
    weight: '۵۰۰ گرم (۲۰ ساشه)',
    price: 285000,
    discountPrice: 245000,
    discountPercent: 14,
    rating: '۴.۸',
    stock: true,
    image: prodTorabikaCappuccinoImg,
    description:
      'کاپوچینوی کلاسیک با فوم غلیظ و ساشه مجزای گرانول شکلات تلخ روی هر فنجان؛ ایده‌آل برای مصرف خانگی و اداری.',
    origin: 'ساخت اندونزی',
    servingTip: 'محتویات یک ساشه را با ۱۵۰ میلی‌لیتر آب داغ هم بزنید و پودر شکلات همراه را روی فوم بپاشید.',
    shelfLife: 'حداقل ۱۰ ماه تا تاریخ انقضا',
  },
  {
    id: 4,
    name: 'نوشیدنی انرژی‌زا ردبول کلاسیک',
    brand: 'Red Bull',
    category: 'energy',
    categoryLabel: 'نوشیدنی انرژی‌زا',
    weight: '۲۵۰ میلی‌لیتر',
    price: 115000,
    discountPrice: 98000,
    discountPercent: 15,
    rating: '۴.۹',
    stock: true,
    image: prodRedbullClassicImg,
    description:
      'نوشیدنی انرژی‌زای اصیل با کافئین، تورین و ویتامین‌های گروه B برای افزایش تمرکز و انرژی در طول روز و تمرین.',
    origin: 'ساخت اتریش',
    servingTip: 'بهترین طعم و طراوت هنگام سرو کاملاً خنک در دمای ۴ درجه سانتی‌گراد.',
    shelfLife: 'حداقل ۹ ماه تا تاریخ انقضا',
  },
  {
    id: 5,
    name: 'نوشیدنی انرژی‌زا هایپ مشکی MFP',
    brand: 'Hype',
    category: 'energy',
    categoryLabel: 'نوشیدنی انرژی‌زا',
    weight: '۲۵۰ میلی‌لیتر',
    price: 78000,
    discountPrice: 69000,
    discountPercent: 12,
    rating: '۴.۶',
    stock: true,
    image: prodHypeEnergyImg,
    description:
      'فرمول کلاسیک MFP با طعم ملایم و گاز متعادل، حاوی ویتامین‌های B3، B5، B6 و B12 برای انرژی پایدار.',
    origin: 'تولید تحت لیسانس',
    servingTip: 'به‌صورت خنک مصرف شود؛ مناسب برای قبل از فعالیت ورزشی یا ساعات کاری طولانی.',
    shelfLife: 'حداقل ۱۱ ماه تا تاریخ انقضا',
  },
  {
    id: 6,
    name: 'آیس موکا بطری شیشه‌ای آماده',
    brand: 'Lavazza',
    category: 'cold',
    categoryLabel: 'نوشیدنی سرد',
    weight: '۲۷۵ میلی‌لیتر',
    price: 145000,
    discountPrice: 129000,
    discountPercent: 11,
    rating: '۴.۸',
    stock: true,
    image: prodIcedMochaBottleImg,
    description:
      'ترکیب خنک و مخملی اسپرسوی ایتالیایی لاواتزا با شیر تازه و عصاره کاکائو در بطری شیشه‌ای قابل حمل.',
    origin: 'ساخت ایتالیا',
    servingTip: 'پیش از مصرف به‌آرامی تکان دهید و همراه با یخ یا مستقیماً از یخچال میل کنید.',
    shelfLife: 'حداقل ۸ ماه تا تاریخ انقضا',
  },
];

export const BRANDS: BrandItem[] = [
  { id: 'nescafe', label: 'NESCAFÉ', filterKey: 'Nescafé' },
  { id: 'torabika', label: 'TORABIKA', filterKey: 'Torabika' },
  { id: 'redbull', label: 'Red Bull', filterKey: 'Red Bull' },
  { id: 'hype', label: 'HYPE', filterKey: 'Hype' },
  { id: 'lavazza', label: 'LAVAZZA', filterKey: 'Lavazza' },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 1,
    author: 'سارا محمدی — تهران',
    badge: 'خرید تایید شده',
    text: '«نسکافه گلد و کاپوچینو تورابیکا رو از نوشینو سفارش دادم؛ تاریخ انقضا کاملاً جدید بود و بسته‌بندی خیلی مرتب و شیک به دستم رسید.»',
  },
  {
    id: 2,
    author: 'امیرحسین رضایی — اصفهان',
    badge: 'خرید عمده',
    text: '«برای کافه‌مون بسته ۲۴ عددی ردبول و هایپ خریدیم. قیمت عمده بسیار مناسب بود و ارسال با باربری سر وقت انجام شد.»',
  },
];

export const FEATURED_ARTICLE: ArticleData = {
  title: 'تفاوت قهوه گلد با اسپرسو فوری و روش درست آماده‌سازی',
  summary:
    'آشنایی با دمای استاندارد آب، نسبت پودر به آب و رازهای داشتن فوم غلیظ در خانه بدون دستگاه اسپرسوساز.',
  image: prodNescafeGoldImg,
  alt: 'راهنمای انتخاب و دم‌آوری قهوه',
  readTime: '۴ دقیقه مطالعه',
  sections: [
    {
      heading: '۱. روش خشک‌کردن و تفاوت عطر',
      body: 'قهوه گلد معمولاً با روش خشک‌کردن انجمادی (Freeze-Dried) تولید می‌شود. این فرآیند باعث حفظ ترکیبات معطر دانه عربیکا شده و طعم ملایم‌تر، شفاف‌تر و نزدیک‌تر به قهوه دم‌آوری‌شده ایجاد می‌کند. در مقابل، قهوه‌های کلاسیک و اسپرسو فوری غالباً رست تیره‌تر و تلخی پررنگ‌تری دارند.',
    },
    {
      heading: '۲. دمای طلایی آب (راز نداشتن طعم سوختگی)',
      body: 'بزرگ‌ترین اشتباه هنگام تهیه قهوه فوری، ریختن آب جوش ۱۰۰ درجه مستقیم روی دانه‌های قهوه است. بهترین دما بین ۸۰ تا ۸۵ درجه سانتی‌گراد است؛ کافیست بعد از جوش آمدن کتری ۱ تا ۲ دقیقه صبر کنید و سپس آب را اضافه نمایید.',
    },
    {
      heading: '۳. نسبت استاندارد پودر به آب و شیر',
      body: 'برای یک ماگ ۲۰۰ میلی‌لیتری، ۱.۵ قاشق چای‌خوری پر از قهوه گلد تعادل خوبی بین عطر و غلظت می‌دهد. اگر به دنبال بافت خامه‌ای هستید، ابتدا قهوه را با دو قاشق غذاخوری آب گرم و مقدار دلخواه شکر به‌خوبی بزنید تا فوم روشن ایجاد شود و بعد شیر گرم یا آب داغ را اضافه کنید.',
    },
  ],
  tips: [
    'درب شیشه قهوه گلد را بلافاصله پس از مصرف ببندید تا رطوبت هوا عطر آن را کاهش ندهد.',
    'برای آیس‌کافی تابستانی، ابتدا پودر را در مقدار کمی آب گرم حل کنید و سپس روی یخ و شیر سرد بریزید.',
    'استفاده از آب تصفیه‌شده شفافیت طعم و شیرینی طبیعی قهوه را به‌خوبی نمایان می‌کند.',
  ],
};
