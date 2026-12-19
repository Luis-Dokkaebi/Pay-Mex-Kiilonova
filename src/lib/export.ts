// Generación de texto exportable (TXT / impresión a PDF). Funciones puras + descarga en navegador.
import type { Milestone, Startup } from "../data/types";
import { unitEconomics, arrFromMrr, scenarioValuation, usd } from "./finance.ts";

const DEMO = "DEMO / NO SON RESULTADOS REALES. Propuesta de colaboración — no es una oferta de inversión vinculante.";

export function startupToText(s: Startup, milestones: readonly Milestone[]): string {
  const u = unitEconomics({ arpa: s.eco.arpa, cac: s.eco.cac, margin: s.eco.margin, churn: s.eco.churn });
  const val = scenarioValuation(arrFromMrr(10000));
  const lines = [
    `TESIS ${s.id} · ${s.nombre.toUpperCase()}`,
    DEMO,
    "",
    `A. Posicionamiento: ${s.frase}`,
    `B. Problema: ${s.problema}`,
    `C. Cliente ideal: ${s.icp}`,
    `D. Solución: ${s.solucion}`,
    `   Flujo: ${s.flujo.join(" → ")}`,
    `E. Kiilonova: ${s.kiilonova}`,
    `F. Pay Mex: ${s.paymex}`,
    `G. BitInvestment: ${s.bitinvestment}`,
    `H. Por construir: ${s.porConstruir.join("; ")}`,
    `I. Modelo: ${s.modelo}`,
    `J. Precio hipotético: ${usd(s.precio.mensual)}/mes + ${usd(s.precio.setup)} setup. ${s.precio.razon}`,
    "K. Recorrido del fundador:",
    ...milestones.map((m) => `   ${String(m.n).padStart(2, "0")}. [${m.estado}] ${m.titulo} — métrica: ${m.metrica}`),
    `L. Métricas (simuladas): ARPA ${usd(s.eco.arpa)} · CAC ${usd(s.eco.cac)} · margen ${Math.round(s.eco.margin * 100)}% · churn ${(s.eco.churn * 100).toFixed(1)}%/mes · LTV ${usd(u.ltv)} · LTV/CAC ${u.ltvToCac ?? "—"} · payback ${u.paybackMonths ?? "—"} meses · costo/ejecución ${usd(s.eco.costPerRun, 2)}`,
    `M. PMF: ${s.pmf}`,
    `N. Product-Channel Fit: ${s.pcf}`,
    `O. Riesgos: técnico — ${s.riesgos.tecnico} | regulatorio — ${s.riesgos.regulatorio} | comercial — ${s.riesgos.comercial} | competencia — ${s.riesgos.competencia}`,
    `P. Piloto: 30d — ${s.piloto.d30} | 60d — ${s.piloto.d60} | 90d — ${s.piloto.d90}`,
    `Q. Inversión hipotética de BitInvestment: ${usd(s.inversion.min)}–${usd(s.inversion.max)}. Uso: ${s.inversion.uso}`,
    `R. Evidencia antes de levantar capital: ${s.evidencia.join("; ")}`,
    `S. Valoración orientativa a USD 10K MRR (escenario, no tasación): ${val.map((v) => `${v.label} ${v.multiple}× = ${usd(v.value)}`).join(" · ")}`,
    `T. Preguntas para Gerardo: ${s.preguntas.join(" ")}`,
  ];
  return lines.join("\n");
}

export function meetingToText(agenda: readonly string[], questions: readonly string[], focus: readonly Startup[]): string {
  return [
    "PREPARAR REUNIÓN CON GERARDO · BITINVESTMENT × KIILONOVA × PAY MEX",
    DEMO,
    "",
    "AGENDA",
    ...agenda.map((a, i) => `${i + 1}. ${a}`),
    "",
    "TESIS A DISCUTIR",
    ...focus.map((s) => `- ${s.id} ${s.nombre}: ${s.frase}`),
    "",
    "PREGUNTAS DE DESCUBRIMIENTO",
    ...questions.map((q) => `- ${q}`),
    "",
    "Nada de este documento se ha enviado. Es un borrador para preparar la conversación.",
  ].join("\n");
}

export function downloadText(filename: string, text: string): boolean {
  if (typeof window === "undefined" || typeof Blob === "undefined") return false;
  try {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
