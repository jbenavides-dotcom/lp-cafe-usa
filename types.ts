export interface NavLink {
  label: string;
  href: string;
}

export interface CoffeeVariety {
  id: string;
  name: string;
  variety: string;
  process: string;
  processColor: string;
  gradientFrom: string;
  gradientTo: string;
  tastingNotes: string;
  tastingNoteChips?: string[];
  scaScore?: string;
  featured?: boolean;
  description: string;
}

export interface FarmToCupStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PriceTransparencyItem {
  label: string;
  amount: string;
  per: string;
  description: string;
  color: string;
}
