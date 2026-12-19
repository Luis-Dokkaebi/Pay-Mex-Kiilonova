// Fórmulas de simulación. Todo resultado es ilustrativo: no son ingresos ni valuaciones reales.

export const MONTHS_PER_YEAR = 12;

export function arrFromMrr(mrr: number): number {
  return mrr * MONTHS_PER_YEAR;
}

export function mrrFromArr(arr: number): number {
  return arr / MONTHS_PER_YEAR;
}

/** CAC = gasto comercial y de marketing atribuible / nuevos clientes. */
export function cac(spend: number, newCustomers: number): number | null {
  if (newCustomers <= 0 || spend < 0) return null;
  return spend / newCustomers;
}

export interface EconomicsInput {
  arpa: number; // ingreso mensual por cuenta (USD)
  cac: number; // costo de adquisición por cuenta (USD)
  margin: number; // margen bruto 0–1
  churn: number; // cancelación mensual 0–1
}

export interface EconomicsResult {
  ltv: number | null;
  ltvToCac: number | null;
  paybackMonths: number | null;
}

const round = (n: number, d = 2): number => Math.round(n * 10 ** d) / 10 ** d;

/** LTV = ARPA × margen / churn; payback = CAC / (ARPA × margen). */
export function unitEconomics({ arpa, cac: c, margin, churn }: EconomicsInput): EconomicsResult {
  const monthlyGross = arpa * margin;
  const ltv = churn > 0 && monthlyGross > 0 ? monthlyGross / churn : null;
  const ltvToCac = ltv !== null && c > 0 ? round(ltv / c) : null;
  const paybackMonths = monthlyGross > 0 && c > 0 ? round(c / monthlyGross, 1) : null;
  return { ltv: ltv === null ? null : round(ltv, 0), ltvToCac, paybackMonths };
}

export function accountsForMrr(targetMrr: number, arpa: number): number | null {
  if (arpa <= 0) return null;
  return Math.ceil(targetMrr / arpa);
}

export interface DilutionResult {
  postMoney: number | null;
  investorPct: number | null;
  foundersPct: number | null;
}

export function dilution({ investment, preMoney }: { investment: number; preMoney: number }): DilutionResult {
  if (investment < 0 || preMoney <= 0) return { postMoney: null, investorPct: null, foundersPct: null };
  const postMoney = preMoney + investment;
  const investorPct = round((investment / postMoney) * 100);
  return { postMoney, investorPct, foundersPct: round(100 - investorPct) };
}

export type ScenarioId = "conservador" | "base" | "ambicioso";

export interface Scenario {
  id: ScenarioId;
  label: string;
  multiple: number;
  value: number;
  note: string;
}

/** Múltiplos ilustrativos sobre ARR. No son tasación: dependen de calidad de ingreso. */
export const ARR_MULTIPLES: Readonly<Record<ScenarioId, number>> = { conservador: 3, base: 6, ambicioso: 10 };

const SCENARIO_NOTES: Readonly<Record<ScenarioId, string>> = {
  conservador: "Ingreso concentrado, churn alto o crecimiento lento.",
  base: "Margen >70%, NRR ≈100% y crecimiento sostenido.",
  ambicioso: "NRR >120%, baja concentración y canal repetible probado.",
};

export function scenarioValuation(arr: number): Scenario[] {
  return (["conservador", "base", "ambicioso"] as const).map((id) => ({
    id,
    label: id[0].toUpperCase() + id.slice(1),
    multiple: ARR_MULTIPLES[id],
    value: arr * ARR_MULTIPLES[id],
    note: SCENARIO_NOTES[id],
  }));
}

/** Puntaje 0–100 a partir de calificaciones 1–5 y pesos ≥ 0. Opinión de trabajo, no verdad objetiva. */
export function weightedScore(scores: Record<string, number>, weights: Record<string, number>): number {
  let total = 0;
  let max = 0;
  for (const k of Object.keys(weights)) {
    const w = Math.max(0, weights[k] ?? 0);
    total += w * (scores[k] ?? 0);
    max += w * 5;
  }
  return max === 0 ? 0 : Math.round((total / max) * 100);
}

export function usd(n: number | null | undefined, digits = 0): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("es-MX", { style: "currency", currency: "USD", maximumFractionDigits: digits }).format(n);
}
