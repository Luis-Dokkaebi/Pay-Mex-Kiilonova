// Pruebas de las fórmulas de simulación. Ejecutar: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  arrFromMrr,
  mrrFromArr,
  unitEconomics,
  accountsForMrr,
  dilution,
  scenarioValuation,
  weightedScore,
  cac,
} from "./finance.ts";

test("ARR es MRR × 12 y $1K ARR literal equivale a USD 83.33 de MRR", () => {
  assert.equal(arrFromMrr(1000), 12000);
  assert.equal(arrFromMrr(10000), 120000);
  assert.equal(arrFromMrr(100000), 1200000);
  assert.equal(Math.round(mrrFromArr(1000) * 100) / 100, 83.33);
});

test("ejemplo del mandato: 3 clientes × USD 2,000 MRR = USD 72,000 ARR", () => {
  assert.equal(arrFromMrr(3 * 2000), 72000);
});

test("CAC del ejemplo: USD 12,000 / 6 clientes = USD 2,000", () => {
  assert.equal(cac(12000, 6), 2000);
  assert.equal(cac(12000, 0), null);
});

test("unit economics: LTV, LTV/CAC y payback", () => {
  const u = unitEconomics({ arpa: 1000, cac: 6000, margin: 0.75, churn: 0.025 });
  assert.equal(u.ltv, 30000);
  assert.equal(u.ltvToCac, 5);
  assert.equal(u.paybackMonths, 8);
});

test("unit economics no divide entre cero", () => {
  const u = unitEconomics({ arpa: 0, cac: 0, margin: 0, churn: 0 });
  assert.equal(u.ltv, null);
  assert.equal(u.ltvToCac, null);
  assert.equal(u.paybackMonths, null);
});

test("cuentas necesarias para un MRR objetivo se redondean hacia arriba", () => {
  assert.equal(accountsForMrr(1000, 400), 3);
  assert.equal(accountsForMrr(10000, 4000), 3);
  assert.equal(accountsForMrr(1000, 0), null);
});

test("dilución: post-money = pre + inversión", () => {
  const d = dilution({ investment: 250000, preMoney: 2250000 });
  assert.equal(d.postMoney, 2500000);
  assert.equal(d.investorPct, 10);
  assert.equal(d.foundersPct, 90);
});

test("dilución rechaza valores negativos o pre-money cero", () => {
  assert.equal(dilution({ investment: -1, preMoney: 100 }).postMoney, null);
  assert.equal(dilution({ investment: 100, preMoney: 0 }).postMoney, null);
});

test("valoración por escenario usa múltiplos de ARR ilustrativos", () => {
  const v = scenarioValuation(120000);
  assert.deepEqual(
    v.map((s) => s.id),
    ["conservador", "base", "ambicioso"],
  );
  assert.ok(v[0].value < v[1].value && v[1].value < v[2].value);
});

test("scoring ponderado devuelve 0–100 y respeta pesos", () => {
  const s = weightedScore({ a: 5, b: 1 }, { a: 1, b: 0 });
  assert.equal(s, 100);
  assert.equal(weightedScore({ a: 1 }, { a: 1 }), 20);
  assert.equal(weightedScore({ a: 3 }, { a: 0 }), 0);
});
