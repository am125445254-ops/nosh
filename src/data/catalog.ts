import type { ArticleData, BrandItem, CategoryInfo, Product, ReviewItem } from '../types';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBe13EN9Sf5TVNlggYvC-LX0YTu0Fyp-a0yDwzdUm-VLBkSqa_XG8QuqZ7fRtF7zEkdi2qr_pxaLD3258rKGCysBy6dOzvOMiiAyu2fjZByKrVC2_eOIS4QtnbkEqOPX09-LcLhB_rTvtzky64O6HHtVHFEK7eGfuceTWwwYW0lb0S-erT1UYd48otTLtgN2iPTtm7cq-9uFD0mmHXCT8A0r4v9L1XJg1GDUpq2lQM5gQR2CU0QdeQ';

export const WHOLESALE_BANNER_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBJy5SF7p0aUbJ6q64_jtdt9a6lV1Iu6mfVSdBh3hOwvKUw-523sj0NJaIVi3v_-0Jim-Ll838jpVax2dmVbrnYRGE_t8IBzb6tQku_gG24g6iypjwHjKTNq5lrMEWNqL9-55xDICcLXsVeIuYdPOS_U2QrHUZAaH9VMrcYYzFf2o_NL-f_k8aL85WvDgGXX30DiIO3MT1Qm4Y7L3TExZTv2cVrkfrjY3NIo13Pqo_Em368DUlb9vfNQQ';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'hot',
    title: 'نوشیدنی‌های گرم',
    description: 'کاپوچینو، نسکافه گلد، قهوه فوری، هات‌چاکلت، لاته، موکا و کافی‌میکس',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDqP1FzV-P2op47YQd2kCC_qn-rp3S9CPqGLHdKr51glH5AsfA6Qjt7kG4rFortGPLhTHhKRxfHlGAgPuZmZfk2_wWLfTMMIVKgxfksKi40agLCiB5ZhllPwBnLBIr28yDEfnV3jy36jSk5cqdcbyyQHqjk5FivdZxiCwlYv3QzUoJOjhKan5Ogq0VnR2sirr6XUHBPEssOGYwaPpVkEqgQeE24oz4DjGGHb9qgQnOEtxdi2RkS600',
    alt: 'نوشیدنی‌های گرم نوشینو',
  },
  {
    id: 'cold',
    title: 'نوشیدنی‌های سرد',
    description: 'آیس‌کافی، آیس‌کاپوچینو، قهوه سرد آماده، نوشیدنی‌های میوه‌ای و خنک',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA4GLjvoazpGiS0a0DsOKyvtCQULaaiQfCcNubKk8xwN1TIlFgcaPu9Y7Sy5xlgC4YbahvdMgrf9XR_e-7XCzcLje1ncCgbSkiOljXBTHkPWlrr9-yr4daDWVsYfB0ldJrTdXlmeEuDscMd23CJQeQDBcDNpgGmhTcQj9q7P471vFlA9QvFFC4a3qOMC1ApBeimlsuxea86Pi_zXM9CtHxGUQls169ZVKeMJMEIk4X6Himz-zrnAUIu2w',
    alt: 'نوشیدنی‌های سرد نوشینو',
  },
  {
    id: 'energy',
    title: 'نوشیدنی‌های انرژی‌زا',
    description: 'ردبول، هایپ، طعم‌های متنوع انرژی‌زا و بسته‌های چندتایی اقتصادی',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA68q7m29Fx5NGzy0X_MdaSikd_PyRdQhPAG9Qp592Ds6NnVKcnvQcxowUYD-opgIPZGiaDhAchi55BL8CplkMjBlie-PglUz_gOGaAhofZsnn4U_Jk46sjRgAyKych9AATXov_GATeUftak_WNL5chEvLmF_4EsazLj-_GoSrLNb138cOV7zzgQw02AcPiAI6ijZN3UyN5cY0hY6VkBX2c3aVmQFnr2guLAGb4rItOPPdNNIzQ26-u5WU6',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDyIKaHfabzDTuqszCRZzl_eBFHzzmIUlIKc1-uc8Onph5VEu-KdYA1v_eWHlIjZutfiqNtYKhGqurnHiQrCNUJnX9TLfqeap13kwGS0gl4TojZF8llEyVGRHzpfY3f4ah9yaB2ibX7K9j7XVn0WWdWGR-9Qb81RmAtUwFV2BueuPa4Wl3vzgc4L0yepfyOYTJYM2GsCHZRSlEBIfQz7teIpsIWarYdKTSBBt5E-IhTjwjWSh5TsSz0oabU',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDVstJ2vJsmLc0i5ojf5-oPF86T901-gDg0OZdDqonmEMc2Gr_xBZ7-FEyUaDaMvVHlNH5WI07szSCoXTQ5dyzTKmWXu4yu30SBVnHhWW92W3HSl9RafPhFLoeMMaDvURqwz-yORgT1d_7Qo2ivKqYIR5sNtMrKHfTP9h9bQlDsGlUdp1RDR7T7U62Ij-5rYuLFEEV9HYmoOjyAzzVEikFAYx77JUlCOuJ2YDWj4mscJVXlh0Dghp4xFr81KlrbUHr6',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCm7AmSpUt_14ujoqN_HtdUloItOfMbKQbgdBsdj6sR0jEKzGFD8nNsPtHK2myeFI12HLsM7epwwlJAvsQbQ58cY0M5uM8Xuh0LximbZyCIiPUFaCb8FJm9JblctPewxzktM-QgVDFKv3NeeQTdemav83KJWE9Sk2Ajp4G-Yccfzq03ygOvKIeeJImOEYAmXhH9P7zuygMUBn4j7TCy_n__8697Phwo0NI4HVgJplDZ1zMvLdthKkJpo5hYG5os',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC4Zq9HIxgoaoQLve21Sv27WpHGmoR7NPL_Lrmf8N9-IcRln2BPXcJsnXvkoriqII2jVIvxF42UNZYl_Dga8CaGiYoEsFKm9rGlYoDgWTpnDjV7rsnRDlUvwCnYgHUtHVY8R80o36cKf4JoaRYCifDyFYceag1Ug4JTF6vIswSMof5d_195MjI0sFaioLyve2PCtJK0GxCSJjG8DjyL3KyTQUX8FTGTZ6f73QXWOMH2R0G6kQ71nUqSq7Y',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAdGxy9_8_rmrlYbO31T7GQIXAv5BO7e7ZJtgnALf8Cjvhm-cdE7ZHsbdq-epAsn0brJuHUc6sUkUbgvRDFNicoP2TkyJ1OaxGp3Cu_LAFDMrLOofxPYBnrweKWca2IP286kdDJcL2tSQ7m7ggoJxv_v19EgCBlg9kedq9-qq0hiAPDqWmcUSBI_1ie7Jxrg5nvrBFwpfYjsztqfHZaqTfyiIoEB5dc-NNNuhnH4bpHClvMb8RwjzJJRMXw4YmApA',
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
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrCWWqXlkMShMZ9MdW8HgrrEp4AFSET8x68Vi69jshSZDgycdVqQipPMutFaVS7lGV3xSLbLwHxAtq4_9Y_HIeCIAnwQumGKjdjpfoYm_E8hK2LjcFBQHhAg7ufdw_OS-pMiT9G180_9QfvvkJw1eaUPOCR4l9O2EqUysHCxnoCom48RQZ06Ql-uBNOWDI3p4hcp2R3Gv06BGbLR0KE1BKeHsaHi_9CumEclEp7p73qK6P-GpNIWLfNQS4ku',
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
