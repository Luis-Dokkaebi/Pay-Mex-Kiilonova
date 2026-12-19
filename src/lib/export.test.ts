// Pruebas de exportación de fichas y agenda. Ejecutar: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { startupToText, meetingToText } from "./export.ts";
import { buildMilestones } from "./milestones.ts";
import { STARTUPS } from "../data/startups.ts";

test("la ficha exportada incluye las secciones A–T y la etiqueta DEMO", () => {
  const s = STARTUPS[0];
  const txt = startupToText(s, buildMilestones(s));
  for (const letter of "ABCDEFGHIJKLMNOPQRST") assert.match(txt, new RegExp(`^${letter}\\. `, "m"), letter);
  assert.match(txt, /DEMO \/ NO SON RESULTADOS REALES/);
  assert.match(txt, /no es una oferta de inversión vinculante/);
});

test("la agenda exportada aclara que no se envió nada", () => {
  const txt = meetingToText(["Contexto"], ["¿Qué?"], [STARTUPS[1]]);
  assert.match(txt, /Nada de este documento se ha enviado/);
  assert.match(txt, /02 Kiilonova RiskGuard/);
});
