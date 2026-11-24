export interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PackageItem {
  id: "lgs" | "yks";
  badge: string;
  title: string;
  features: string[];
  image: string;
  theme: "burgundy" | "forest";
  actionText: string;
}

export interface ShopProduct {
  id: string;
  title: string;
  category: string;
  badge?: string;
  coverColor: "burgundy" | "cream" | "green" | "beige";
  iconType: "calendar" | "book" | "check" | "math" | "root";
  subtitle: string;
  price?: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
}
