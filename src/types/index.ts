export type CoverVariant = "burgundy" | "cream" | "forest" | "beige";
export type PlannerIconVariant = "calendar" | "book" | "check" | "math" | "root";

export interface ShopierProduct {
  id: string;
  url: string;
  rawTitle: string;
  rawDescription: string;
  priceFormatted: string;
  imageUrl: string;
  isDigital: boolean;
  inStock: boolean;
  coverVariant: CoverVariant;
  iconVariant: PlannerIconVariant;
}

export interface ShopierStoreData {
  storeUrl: string;
  products: ShopierProduct[];
}
