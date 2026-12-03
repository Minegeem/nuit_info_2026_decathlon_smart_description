export type SportLevel = 'beginner' | 'regular' | 'expert';
export type LayoutVariant = 'everyday' | 'technical';

export interface ProductSpec {
  label: string;
  value: string;
  unit?: string;
}

export interface ProductReview {
  author: string;
  level: SportLevel;
  rating: number;
  comment: string;
}

export interface SmartProduct {
  id: string;
  name: string;
  brand: string;
  sport: string;
  category: 'socks' | 'bike' | string;
  layout: LayoutVariant;
  price: number;
  shortPitch: {
    beginner: string;
    regular: string;
    expert: string;
  };
  // Spécifique aux produits du quotidien (ex. chaussettes)
  packOptions?: number[];
  durabilityNote?: string;
  // Spécifique aux équipements techniques (ex. vélo Gravel)
  geometry?: ProductSpec[];
  components?: ProductSpec[];
  workshopAvailable?: boolean;
  // Écosystème & accessibilité
  reparabilityIndex?: number;
  audioSummary: string;
  reviews: ProductReview[];
}
