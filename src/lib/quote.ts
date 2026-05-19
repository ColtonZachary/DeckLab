export type ProjectType = "house-deck" | "pergola" | "both";
export type SizeRange = "small" | "medium" | "large" | "xl";
export type Material = "pressure-treated" | "cedar" | "composite" | "premium-composite";
export type Features = "railing" | "stairs" | "lighting" | "shade" | "built-in-seating";
export type Timeline = "asap" | "1-3months" | "3-6months" | "flexible";

export interface QuoteAnswers {
  projectType: ProjectType;
  size: SizeRange;
  material: Material;
  features: Features[];
  timeline: Timeline;
  name: string;
  email: string;
  phone: string;
  zip: string;
  notes?: string;
}

export interface PriceRange {
  low: number;
  high: number;
}

const BASE_BY_PROJECT: Record<ProjectType, [number, number]> = {
  "house-deck": [12000, 22000],
  pergola: [6000, 14000],
  both: [20000, 42000],
};

const SIZE_MULTIPLIER: Record<SizeRange, number> = {
  small: 0.75,
  medium: 1,
  large: 1.35,
  xl: 1.75,
};

const MATERIAL_MULTIPLIER: Record<Material, number> = {
  "pressure-treated": 1,
  cedar: 1.2,
  composite: 1.45,
  "premium-composite": 1.7,
};

const FEATURE_ADD: Record<Features, [number, number]> = {
  railing: [1500, 3500],
  stairs: [1200, 2800],
  lighting: [800, 2200],
  shade: [2000, 5000],
  "built-in-seating": [1800, 4500],
};

export function calculatePriceRange(answers: QuoteAnswers): PriceRange {
  const [baseLow, baseHigh] = BASE_BY_PROJECT[answers.projectType];
  const sizeMul = SIZE_MULTIPLIER[answers.size];
  const matMul = MATERIAL_MULTIPLIER[answers.material];

  let low = baseLow * sizeMul * matMul;
  let high = baseHigh * sizeMul * matMul;

  for (const feature of answers.features) {
    const [fLow, fHigh] = FEATURE_ADD[feature];
    low += fLow;
    high += fHigh;
  }

  if (answers.timeline === "asap") {
    low *= 1.05;
    high *= 1.1;
  }

  return {
    low: Math.round(low / 500) * 500,
    high: Math.round(high / 500) * 500,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
