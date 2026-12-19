// Ficha completa A–T de una tesis, con recorrido del fundador, simulador y exportación.
"use client";
import { useEffect, useRef, useState } from "react";
import type { Navigate, NavState } from "../nav";
import type { Startup } from "@/data/types";
import { DIVISIONS, findStartup, VERTICALS } from "@/data/startups";
import { accountsForMrr, arrFromMrr, scenarioValuation, unitEconomics, usd } from "@/lib/finance";
import { downloadText, startupToText } from "@/lib/export";
import { DemoBanner, EvBadge, Flow, Kv, NumField, Stat } from "../ui";
import { Timeline, useMilestones } from "./Timeline";

function BudgetSim({ s }: { s: Startup }) {
  const [arpa, setArpa] = useState(s.eco.arpa);
  const [cacV, setCac] = useState(s.eco.cac);
  const [margin, setMargin] = useState(Math.round(s.eco.margin * 100));
  const [churn, setChurn] = useState(Number((s.eco.churn * 100).toFixed(1)));
  const [accounts, setAccounts] = useState(3);
  const u = unitEconomics({ arpa, cac: cacV, margin: margin / 100, churn: churn / 100 });
  const mrr = accounts * arpa;
  return (
    <div className="card">
      <div className="between"><b>Simular presupuesto y métricas</b><EvBadge ev="simulacion" /></div>
      <div className="grid2" style={{ marginTop: 8 }}>
        <NumField label="ARPA USD/mes" value={arpa} onChange={setArpa} step={50} />
        <NumField label="CAC USD" value={cacV} onChange={setCac} step={500} />
        <NumField label="Margen bruto %" value={margin} onChange={setMargin} max={99} />
        <NumField label="Churn mensual %" value={churn} onChange={setChurn} max={100} step={0.1} />
        <NumField label="Cuentas pagadoras" value={accounts} onChange={(n) => setAccounts(Math.round(n))} max={100000} />
      </div>
      <div className="grid2" style={{ marginTop: 8 }}>
        <Stat n={usd(mrr)} l="MRR" />
        <Stat n={usd(arrFromMrr(mrr))} l="ARR = MRR × 12" />
        <Stat n={usd(u.ltv)} l="LTV" />
        <Stat n={u.ltvToCac ?? "—"} l="LTV/CAC" />
        <Stat n={u.paybackMonths === null ? "—" : `${u.paybackMonths} m`} l="Payback CAC" />
        <Stat n={usd(s.eco.costPerRun, 2)} l="Costo por ejecución" />
      </div>
      <p className="small" style={{ marginTop: 8 }}>
        Cuentas para $1K / $10K / $100K MRR: {accountsForMrr(1000, arpa) ?? "—"} / {accountsForMrr(10000, arpa) ?? "—"} / {accountsForMrr(100000, arpa) ?? "—"}. $1K ARR literal = USD 83.33 de MRR.
      </p>
      <p className="small">Inversión hipotética de BitInvestment: {usd(s.inversion.min)}–{usd(s.inversion.max)}. {s.inversion.uso}</p>
    </div>
  );
}

function printText(title: string, text: string): boolean {
  const w = window.open("", "_blank");
  if (!w) return false;
  w.document.title = title;
  const pre = w.document.createElement("pre");
  pre.style.cssText = "white-space:pre-wrap;font:12px/1.5 ui-monospace,Menlo,monospace;padding:24px;";
  pre.textContent = text; // texto plano: sin HTML inyectado
  w.document.body.appendChild(pre);
  w.focus();
  w.print();
  return true;
}

interface DetailProps {
  nav: NavState;
  go: Navigate;
  notify: (msg: string) => void;
}

export function StartupDetail({ nav, go, notify }: DetailProps) {
  const s = nav.startupId ? findStartup(nav.startupId) : undefined;
  if (!s) {
    return (
      <div className="card">
        <p className="p">Tesis no encontrada.</p>
        <button type="button" className="btn" onClick={() => go({ screen: "startups" })}>Volver al listado</button>
      </div>
    );
  }
  return <Detail key={s.id} s={s} focus={nav.focus} go={go} notify={notify} />;
}

function Detail({ s, focus, go, notify }: { s: Startup; focus: NavState["focus"]; go: Navigate; notify: (m: string) => void }) {
  const [milestones, cycle, reset] = useMilestones(s);
  const budgetRef = useRef<HTMLDivElement>(null);
  const val = scenarioValuation(arrFromMrr(10000));

  useEffect(() => {
    if (focus === "presupuesto") budgetRef.current?.scrollIntoView({ block: "start" });
  }, [focus]);

  const text = (): string => startupToText(s, milestones);
  return (
    <>
      <div className="small">{s.id} · {DIVISIONS[s.division]} · {VERTICALS[s.vertical]}</div>
      <h1 className="h1">{s.nombre}</h1>
      <p className="sub">A. {s.frase}</p>
      <DemoBanner>Tesis de venture building, no empresa constituida.</DemoBanner>
      <div className="grid2">
        <button type="button" className="btn sm" onClick={() => notify(downloadText(`tesis-${s.id}.txt`, text()) ? "Ficha descargada en TXT." : "No se pudo descargar en este navegador.")}>Exportar TXT</button>
        <button type="button" className="btn sm" onClick={() => notify(printText(s.nombre, text()) ? "Usa «Guardar como PDF» en el diálogo de impresión." : "El navegador bloqueó la ventana de impresión.")}>Imprimir / PDF</button>
      </div>

      <details className="acc" open>
        <summary>Problema, cliente y solución</summary>
        <div>
          <Kv k="B. Problema" v={s.problema} ev="hipotesis" />
          <Kv k="C. Cliente ideal (ICP)" v={s.icp} ev="hipotesis" />
          <Kv k="D. Solución" v={s.solucion} ev="propuesta" />
          <div style={{ margin: "6px 0" }}><Flow steps={s.flujo} /></div>
        </div>
      </details>
      <details className="acc">
        <summary>Qué aporta cada parte</summary>
        <div>
          <Kv k="E. Kiilonova" v={s.kiilonova} ev="fundador" />
          <Kv k="F. Pay Mex" v={s.paymex} />
          <Kv k="G. BitInvestment (por validar)" v={s.bitinvestment} ev="hipotesis" />
          <Kv k="H. Arquitectura" v={<>Implementado (declarado): núcleo Kiilonova — runtime Rust, orquestación y motor semántico. Por construir: {s.porConstruir.join("; ")}.</>} />
        </div>
      </details>
      <details className="acc">
        <summary>Modelo de negocio y precio</summary>
        <div>
          <Kv k="I. Modelo" v={s.modelo} ev="propuesta" />
          <Kv k="J. Precio inicial hipotético" v={`${usd(s.precio.mensual)}/mes + ${usd(s.precio.setup)} de implementación. ${s.precio.razon}`} ev="hipotesis" />
          <Kv k="Canal inicial" v={s.canal.inicial} />
        </div>
      </details>

      <h2 className="h2">K. Recorrido del fundador</h2>
      <Timeline milestones={milestones} onCycle={cycle} onReset={reset} />

      <div ref={budgetRef} style={{ scrollMarginTop: 8 }}>
        <h2 className="h2">L. Métricas</h2>
        <BudgetSim s={s} />
      </div>

      <details className="acc">
        <summary>Fit, riesgos y piloto</summary>
        <div>
          <Kv k="M. Product-Market Fit" v={s.pmf} />
          <Kv k="N. Product-Channel Fit" v={s.pcf} />
          <Kv k="O. Riesgo técnico" v={s.riesgos.tecnico} />
          <Kv k="O. Riesgo regulatorio" v={s.riesgos.regulatorio} />
          <Kv k="O. Riesgo comercial" v={s.riesgos.comercial} />
          <Kv k="O. Competencia" v={s.riesgos.competencia} />
          <Kv k="P. Piloto 30 días" v={s.piloto.d30} />
          <Kv k="P. Piloto 60 días" v={s.piloto.d60} />
          <Kv k="P. Piloto 90 días" v={s.piloto.d90} />
        </div>
      </details>
      <details className="acc">
        <summary>Inversión, evidencia y valoración</summary>
        <div>
          <Kv k="Q. Inversión de BitInvestment" v={`${usd(s.inversion.min)}–${usd(s.inversion.max)}. ${s.inversion.uso}`} ev="simulacion" />
          <Kv k="R. Evidencia antes de levantar capital" v={<ul className="list">{s.evidencia.map((e) => <li key={e}>{e}</li>)}</ul>} />
          <Kv k="S. Valoración orientativa a USD 10K MRR" v={val.map((x) => `${x.label}: ${x.multiple}× ARR = ${usd(x.value)}`).join(" · ")} ev="simulacion" />
          <p className="small">Escenario, no tasación. El múltiplo depende de calidad de ingresos, crecimiento, margen, concentración y retención.</p>
          <Kv k="T. Preguntas para Gerardo" v={<ul className="list">{s.preguntas.map((q) => <li key={q}>{q}</li>)}</ul>} />
        </div>
      </details>
      <button type="button" className="btn accent block" style={{ marginTop: 8 }} onClick={() => go({ screen: "committee", startupId: s.id })}>Evaluar con comité</button>
    </>
  );
}
