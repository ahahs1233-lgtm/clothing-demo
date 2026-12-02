export type CategoryKey =
  | 'all'
  | 'women'
  | 'men'
  | 'abayas'
  | 'kids'
  | 'shoes'
  | 'accessories';

export type SizeOption = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: string;
  priceIqd: number;
  originalPriceIqd?: number;
  pexelsId: string;
  colors: ColorOption[];
  sizes: SizeOption[];
  isNew?: boolean;
  isWinterSale?: boolean;
  fabricNote: string;
}

export interface CartItem {
  key: string;
  productId: string;
  size: SizeOption;
  color: ColorOption;
  quantity: number;
}

export interface DemoOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: Array<{
    productId: string;
    name: string;
    priceIqd: number;
    size: SizeOption;
    colorName: string;
    quantity: number;
    pexelsId: string;
  }>;
  subtotalIqd: number;
  deliveryFeeIqd: number;
  totalIqd: number;
  status: string;
}

export type ScreenKey =
  | 'home'
  | 'shop'
  | 'favorites'
  | 'cart'
  | 'account'
  | 'product';

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'sale';

export interface FlyingItemState {
  id: number;
  imageUrl: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}
