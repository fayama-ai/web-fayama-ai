// Modèle ILLUSTRATIF de la démonstration : les coefficients ne sont pas estimés sur des données.
export const BASE_YIELD = 800; // kg de mil par hectare, année moyenne
const BASE_FERT_USE = 0.3; // part des surfaces fertilisées au prix de référence
const ELASTICITY = 0.8; // réaction de l'usage d'engrais au prix payé par le producteur
const FERT_GAIN = 0.3; // gain de rendement sur une surface fertilisée
const SEED_GAIN = 0.18; // gain de rendement avec des semences améliorées
const DOSE = 100; // kg d'engrais par hectare fertilisé

export const MAX_SUBSIDY = 80;
export const MAX_SEEDS = 60;

export type Hypotheses = {
  rain: number; // déficit de pluie en %
  fertChange: number; // variation du prix de l'engrais en %
  subsidy: number; // part du prix de l'engrais prise en charge, en %
  seeds: number; // part des surfaces recevant des semences améliorées, en %
  area: number; // hectares de mil
  fertPrice: number; // FCFA par kg
  seedCost: number; // FCFA par hectare couvert
};

export const DEFAULTS: Hypotheses = {
  rain: 10, fertChange: 0, subsidy: 0, seeds: 0, area: 10000, fertPrice: 400, seedCost: 8000,
};

export function simulate(h: Hypotheses) {
  const rainFactor = Math.max(0, 1 - 1.4 * (h.rain / 100));
  const priceRatio = (1 + h.fertChange / 100) * (1 - h.subsidy / 100);
  const fertUse = Math.min(0.9, BASE_FERT_USE * Math.max(priceRatio, 0.05) ** -ELASTICITY);
  // En année sèche, l'engrais rapporte moins.
  const fertEffect = Math.max(0.3, 1 - 2 * (h.rain / 100));
  const yieldHa =
    BASE_YIELD * rainFactor * (1 + FERT_GAIN * fertEffect * (fertUse - BASE_FERT_USE) + SEED_GAIN * (h.seeds / 100));
  const production = (yieldHa * h.area) / 1000;
  const fertCost = h.area * fertUse * DOSE * h.fertPrice * (1 + h.fertChange / 100) * (h.subsidy / 100);
  const seedCost = h.area * (h.seeds / 100) * h.seedCost;
  return { yieldHa, production, fertUse, fertCost, seedCost, cost: fertCost + seedCost };
}

const steps = (max: number) => Array.from({ length: max / 5 + 1 }, (_, i) => i * 5);

const mixes = (h: Hypotheses) =>
  steps(MAX_SUBSIDY).flatMap((subsidy) =>
    steps(MAX_SEEDS).map((seeds) => ({ subsidy, seeds, ...simulate({ ...h, subsidy, seeds }) })),
  );

/** Le plus de production sans dépasser le budget. */
export const bestForBudget = (h: Hypotheses, budget: number) =>
  mixes(h)
    .filter((m) => m.cost <= budget)
    .reduce((best, m) => (m.production > best.production ? m : best));

/** La dépense la plus faible qui atteint la production visée, sinon le maximum possible. */
export function cheapestForTarget(h: Hypotheses, target: number) {
  const all = mixes(h);
  const ok = all.filter((m) => m.production >= target);
  if (ok.length) return { reached: true, mix: ok.reduce((a, m) => (m.cost < a.cost ? m : a)) };
  return { reached: false, mix: all.reduce((a, m) => (m.production > a.production ? m : a)) };
}
