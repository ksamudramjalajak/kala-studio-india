export type Category =
  | 'All'
  | 'Audio'
  | 'Workspace'
  | 'Watches'
  | 'Travel & Apparel'
  | 'Home & Chai'
  | 'Optics';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'newest'
  | 'discount';

export interface ColorVariant {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
  voted?: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  brand: string;
  category: Exclude<Category, 'All'>;
  price: number; // Base price in INR
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  badge?: 'NEW' | 'BESTSELLER' | 'LIMITED' | 'FLASH DEAL';
  isFlashDeal?: boolean;
  flashSoldPercent?: number;
  image: string;
  gallery: string[];
  colors: ColorVariant[];
  sizes: string[];
  sizeLabel: string;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
  reviews: ProductReview[];
  createdAt: string;
}

export interface CartItem {
  key: string; // productId + color + size
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

export interface CouponInfo {
  code: string;
  type: 'percent' | 'fixed' | 'freeship';
  value: number;
  minSubtotal?: number;
  description: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type ShippingMethod = 'standard' | 'express' | 'same-day';

export type OrderStatus = 'Placed' | 'Packed' | 'In Transit' | 'Delivered';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  image: string;
  color: string;
  size: string;
  quantity: number;
  unitPrice: number; // INR
}

export interface Order {
  id: string;
  trackingNumber: string;
  createdAt: string;
  status: OrderStatus;
  shippingMethod: ShippingMethod;
  estimatedDelivery: string;
  address: Address;
  paymentLast4: string;
  paymentMethod: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  giftWrap: boolean;
  shippingCost: number;
  tax: number;
  total: number;
  couponCode?: string;
  orderNote?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  tier: 'Kala Member' | 'Royal Patron';
  savedAddresses: Address[];
}

export interface FilterState {
  category: Category;
  search: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  color: string;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  sortBy: SortOption;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
