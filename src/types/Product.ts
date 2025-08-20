export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  categorySlug?: string;
  price: number;
  promotionalPrice?: number;
  isPromotion?: boolean;
  discountPercentage?: number;
  image: string;
  rating?: number;
  inStock: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  specs?: Record<string, string>;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}
