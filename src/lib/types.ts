export type SupportType = "sous-verre" | "canva" | "forex" | "peint-main";

export type CollectionSlug =
  | "gainde-timis"
  | "islamique"
  | "savane-africaine"
  | "skyline"
  | "coucher-soleil"
  | "tropical"
  | "safari-elegance"
  | "blue-sky";

export interface Collection {
  slug: CollectionSlug;
  name: string;
  description: string;
  emoji: string;
  tag?: string;
  image: string;
}

export interface Product {
  id: number;
  name: string;
  collection: CollectionSlug;
  support: SupportType;
  badge?: string;
  priceFrom: number;
  image: string;
  description?: string;
  formats?: string[];
}

export interface HandPainted {
  id: number;
  title: string;
  artist: string;
  medium: string;
  dimensions: string;
  price: number;
  description: string;
  image: string;
}

export interface CartItem {
  id: string;
  productId?: number;
  name: string;
  support: SupportType;
  price: number;
  quantity: number;
  image?: string;
  customPhoto?: boolean;
  width?: number;
  height?: number;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}
