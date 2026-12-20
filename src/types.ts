export type ProductCategory = 'hot' | 'cold' | 'energy';

export type CategoryFilter = 'all' | ProductCategory | 'discount';

export type NavSectionId = 'hero' | 'products' | 'wholesale' | 'articles';

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  weight: string;
  price: number;
  discountPrice: number;
  discountPercent: number;
  rating: string;
  stock: boolean;
  image: string;
  description: string;
  origin: string;
  servingTip: string;
  shelfLife: string;
}

export interface CategoryInfo {
  id: ProductCategory;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface BrandItem {
  id: string;
  label: string;
  filterKey: string;
}

export interface ReviewItem {
  id: number;
  author: string;
  badge: string;
  text: string;
}

export interface ArticleData {
  title: string;
  summary: string;
  image: string;
  alt: string;
  readTime: string;
  sections: {
    heading: string;
    body: string;
  }[];
  tips: string[];
}

export interface CartItem extends Product {
  qty: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: { name: string; qty: number; unitPrice: number }[];
  subtotal: number;
  discount: number;
  total: number;
}

export interface WholesaleInquiry {
  id: string;
  date: string;
  name: string;
  phone: string;
  details: string;
}

export interface UserSession {
  phone: string;
  loggedInAt: string;
}
