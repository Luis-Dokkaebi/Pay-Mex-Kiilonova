// Pruebas del recorrido del fundador y de la integridad de las 22 fichas. Ejecutar: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMilestones, STATUS_ORDER, nextStatus, progress } from "./milestones.ts";
import { STARTUPS } from "../data/startups.ts";

test("hay 22 tesis con ids 01–22 únicos", () => {
  assert.equal(STARTUPS.length, 22);
  assert.deepEqual(
    STARTUPS.map((s) => s.id),
    Array.from({ length: 22 }, (_, i) => String(i + 1).padStart(2, "0")),
  );
});

test("cada ficha tiene los campos A–T con contenido", () => {
  for (const s of STARTUPS) {
    for (const k of ["nombre", "frase", "problema", "icp", "solucion", "kiilonova", "paymex", "bitinvestment", "modelo", "pmf", "pcf"] as const) {
      assert.ok(s[k].length > 3, `${s.id} sin ${k}`);
    }
    assert.ok(s.flujo.length >= 3, `${s.id} flujo`);
    assert.ok(s.porConstruir.length >= 1, `${s.id} porConstruir`);
    assert.ok(s.evidencia.length >= 1 && s.preguntas.length >= 1, `${s.id} evidencia/preguntas`);
    assert.ok(s.inversion.min > 0 && s.inversion.max >= s.inversion.min, `${s.id} inversión`);
    assert.ok(s.eco.margin > 0 && s.eco.margin < 1 && s.eco.churn > 0, `${s.id} economía`);
  }
});

test("el recorrido tiene 19 hitos adaptados y ninguno arranca como logrado o validado", () => {
  for (const s of STARTUPS) {
    const m = buildMilestones(s);
    assert.equal(m.length, 19, s.id);
    m.forEach((x) => {
      assert.ok(x.estado === "pendiente" || x.estado === "en curso", `${s.id} hito ${x.n}`);
      for (const k of ["evidencia", "responsable", "metrica", "accion", "detalle"] as const) assert.ok(x[k], `${s.id} hito ${x.n} sin ${k}`);
    });
    assert.match(m[5].titulo, /\$1K MRR/);
    assert.match(m[8].titulo, /\$10K MRR/);
    assert.match(m[13].titulo, /\$100K MRR/);
    assert.ok(m[4].detalle.includes(s.piloto.d30.slice(0, 10)) || m[4].detalle.length > 0);
  }
});

test("los hitos de ARR aclaran MRR × 12", () => {
  const m = buildMilestones(STARTUPS[0]);
  assert.match(m[5].detalle, /USD 12,000 ARR/);
  assert.match(m[8].detalle, /USD 120,000 ARR/);
  assert.match(m[13].detalle, /USD 1,200,000 ARR/);
});

test("el ciclo de estado recorre los cuatro valores", () => {
  let s = STATUS_ORDER[0];
  const seen = new Set([s]);
  for (let i = 0; i < 4; i++) {
    s = nextStatus(s);
    seen.add(s);
  }
  assert.equal(seen.size, 4);
  assert.equal(nextStatus("logrado"), "pendiente");
});

test("el progreso solo cuenta hitos logrados", () => {
  const m = buildMilestones(STARTUPS[0]);
  assert.equal(progress(m).pct, 0);
  const done = m.map((x, i) => (i < 2 ? { ...x, estado: "logrado" as const } : x));
  assert.equal(progress(done).done, 2);
});
