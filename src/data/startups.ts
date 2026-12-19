// Índice de las 22 tesis de venture building.
import { FINANCE_STARTUPS } from "./startups-finance.ts";
import { TRADE_STARTUPS } from "./startups-trade.ts";
import type { Startup, Vertical } from "./types";

export const STARTUPS: Startup[] = [...FINANCE_STARTUPS, ...TRADE_STARTUPS];

export const DIVISIONS: Readonly<Record<Startup["division"], string>> = {
  1: "Quantitative Finance",
  2: "Crypto, Payments & Financial Infrastructure",
  3: "Pay Mex Trade & Commerce",
  4: "Enterprise AI & Industrial",
};

export const VERTICALS: Readonly<Record<Vertical, string>> = {
  trading: "Trading",
  risk: "Riesgo",
  crypto: "Cripto",
  payments: "Pagos",
  trade: "Comercio",
  enterprise: "Enterprise",
};

export function findStartup(id: string): Startup | undefined {
  return STARTUPS.find((s) => s.id === id);
}
