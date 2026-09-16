export interface OrderFormData {
  name: string;
  phone: string;
  governorate: string;
  wilaya: string;
  area: string;
  address: string;
  product: string;
  quantity: number;
  price: number;
  utm_source: string;
  utm_campaign: string;
  utm_content: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  quantity: number;
  price: number;
  originalPrice: number;
  badge?: string;
  isBestSeller?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export const OMAN_GOVERNORATES = [
  'مسقط',
  'ظفار',
  'مسندم',
  'البريمي',
  'الداخلية',
  'شمال الباطنة',
  'جنوب الباطنة',
  'شمال الشرقية',
  'جنوب الشرقية',
  'الظاهرة',
  'الوسطى',
] as const;

export type OmanGovernorate = typeof OMAN_GOVERNORATES[number];
