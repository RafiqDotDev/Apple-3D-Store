export type Brand = 
  | "All"
  | "Apple"
  | "Samsung"
  | "Oppo"
  | "Google Pixel"
  | "Xiaomi"
  | "OnePlus"
  | "Sony";

export type Category = 
  | "All"
  | "Flagship"
  | "Foldable"
  | "Pro Camera"
  | "Performance"
  | "Compact";

export interface ColorVariant {
  name: string;
  hex: string;
  image: string;
}

export interface StorageTier {
  size: "128GB" | "256GB" | "512GB" | "1TB";
  priceOffset: number;
}

export interface ProductHotspot {
  id: string;
  title: string;
  xPercent: number; // percentage coordinate for 3D simulation
  yPercent: number;
  description: string;
  specValue: string;
}

export interface ProductSpec {
  chipset: string;
  display: string;
  mainCamera: string;
  frontCamera: string;
  battery: string;
  charging: string;
  weight: string;
  materials: string;
  ipRating: string;
  os: string;
}

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  category: Category;
  tagline: string;
  basePrice: number;
  rating: number;
  reviewsCount: number;
  releaseYear: number;
  featured?: boolean;
  heroImage: string;
  images: string[];
  colors: ColorVariant[];
  storageOptions: StorageTier[];
  specs: ProductSpec;
  description: string;
  hotspots?: ProductHotspot[];
}

export interface CartItem {
  product: Product;
  selectedColor: ColorVariant;
  selectedStorage: StorageTier;
  quantity: number;
}

export interface TradeInQuote {
  brand: string;
  model: string;
  condition: "Flawless" | "Good" | "Fair";
  estimatedCredit: number;
}
