export type StorageLocation = 'pantry' | 'fridge' | 'freezer';

export interface PantryItem {
  id: string;
  name: string;
  brand?: string;
  upc?: string;
  category?: string;
  qty: number;
  unit?: string;
  storage: StorageLocation;
  acquiredAt: number;
  openedAt?: number;
  bestBy?: number;
  estExpiryAt: number;
  freshnessScore: number;
  source: 'photo' | 'barcode' | 'receipt' | 'manual';
  confidence: number;
}

export interface NutritionProfile {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g?: number;
  sugar_g?: number;
  vitamin_c_mg?: number;
  vitamin_d_IU?: number;
  iron_mg?: number;
  calcium_mg?: number;
  potassium_mg?: number;
  omega3_mg?: number;
}

export interface Recipe {
  id: string;
  title: string;
  source?: 'curated' | 'ai' | 'imported';
  url?: string;
  ingredients: Array<{ name: string; qty: number; unit?: string; optional?: boolean; substitutions?: string[]; }>;
  steps: string[];
  tags?: string[];
  nutrition?: NutritionProfile;
  servings?: number;
}

export interface GroceryListItem {
  id: string;
  name: string;
  qty: number;
  unit?: string;
  category?: string;
  neededFor?: string[];
  checked: boolean;
}
