export interface SiteInput {
  name: string;
  employees: number;
  area: number;
  wasteType: string;
}

const monthlyWastePerEmployee: Record<string, number> = {
  "General Waste": 18,
  "Mixed Recycling": 8,
  "Paper & Cardboard": 5,
  "Food Waste": 12,
  Glass: 4,
  Plastics: 3,
};

const diversionFactors: Record<string, number> = {
  "General Waste": 0.05,
  "Mixed Recycling": 0.35,
  "Paper & Cardboard": 0.72,
  "Food Waste": 0.45,
  Glass: 0.68,
  Plastics: 0.3,
};

export function estimateWaste(sites: SiteInput[]): number {
  return Math.round(
    sites.reduce(
      (total, site) =>
        total + site.employees * (monthlyWastePerEmployee[site.wasteType] ?? 8),
      0
    )
  );
}

export function estimateCO2Savings(sites: SiteInput[]): number {
  return Math.round(
    sites.reduce((total, site) => {
      const waste = site.employees * (monthlyWastePerEmployee[site.wasteType] ?? 8);
      return total + waste * (diversionFactors[site.wasteType] ?? 0.2) * 0.45;
    }, 0)
  );
}

export function estimateDiversionRate(sites: SiteInput[]): number {
  const total = estimateWaste(sites);
  if (!total) return 0;
  const diverted = sites.reduce((sum, site) => {
    const waste = site.employees * (monthlyWastePerEmployee[site.wasteType] ?? 8);
    return sum + waste * (diversionFactors[site.wasteType] ?? 0.2);
  }, 0);
  return Math.round((diverted / total) * 100);
}