// Métricas, Roadmap 90 días, Data Room, Fuentes y Preparar reunión.
"use client";
import { useState } from "react";
import { DATA_ROOM, DISCOVERY, EVIDENCE_LABEL, FOUNDER_CLAIMS, METRIC_DEFS, ROADMAP, SOURCES } from "@/data/content";
import { STARTUPS } from "@/data/startups";
import { arrFromMrr, cac, unitEconomics, usd } from "@/lib/finance";
import { downloadText, meetingToText } from "@/lib/export";
import type { Evidence } from "@/data/types";
import { DemoBanner, EvBadge, Kv, NumField, Stat } from "../ui";

export function Metrics() {
  const [clients, setClients] = useState(3);
  const [mrrEach, setMrrEach] = useState(2000);
  const [spend, setSpend] = useState(12000);
  const [newC, setNewC] = useState(6);
  const mrr = clients * mrrEach;
  const c = cac(spend, newC);
  const u = unitEconomics({ arpa: mrrEach, cac: c ?? 0, margin: 0.75, churn: 0.02 });
  return (
    <>
      <h1 className="h1">Métricas, sin confusión</h1>
      {METRIC_DEFS.map((m) => (
        <Kv key={m.term} k={<b style={{ color: "var(--blanco)" }}>{m.term}</b>} v={<>{m.def}{m.formula && <div className="small" style={{ fontFamily: "var(--mono)" }}>{m.formula}</div>}</>} />
      ))}
      <div className="card">
        <b>Ejemplo del mandato</b>
        <DemoBanner />
        <div className="grid2">
          <NumField label="Clientes" value={clients} onChange={(n) => setClients(Math.round(n))} />
          <NumField label="MRR por cliente USD" value={mrrEach} onChange={setMrrEach} step={100} />
          <NumField label="Gasto comercial USD" value={spend} onChange={setSpend} step={500} />
          <NumField label="Nuevos clientes" value={newC} onChange={(n) => setNewC(Math.round(n))} />
        </div>
        <div className="grid2" style={{ marginTop: 8 }}>
          <Stat n={usd(mrr)} l="MRR" />
          <Stat n={usd(arrFromMrr(mrr))} l="ARR" />
          <Stat n={usd(c)} l="CAC" />
          <Stat n={u.ltvToCac ?? "—"} l="LTV/CAC (margen 75%, churn 2%)" />
        </div>
        <p className="small">3 × USD 2,000 MRR = USD 6,000 MRR = USD 72,000 ARR. USD 12,000 / 6 clientes = USD 2,000 CAC.</p>
      </div>
      <div className="banner">En instituciones financieras, suma tiempo de integración, seguridad, aprobación de compliance y costo de venta enterprise.</div>
    </>
  );
}

export function Roadmap() {
  return (
    <>
      <h1 className="h1">Piloto propuesto de 90 días</h1>
      <DemoBanner>Costos hipotéticos.</DemoBanner>
      {ROADMAP.map((r) => (
        <div key={r.fase} className="card">
          <div className="between">
            <b>Días {r.dias} · {r.fase}</b>
            <span className="row small"><span className={`semaforo ${r.semaforo}`} aria-hidden="true" />evidencia {r.semaforo}</span>
          </div>
          <Kv k="Entregable" v={r.entregable} />
          <Kv k="Responsable" v={r.responsable} />
          <Kv k="Costo" v={r.costo} />
          <Kv k="Métrica" v={r.metrica} />
        </div>
      ))}
      <div className="banner">No se conectan cuentas reales ni se ejecutan operaciones financieras sin autorización formal, controles y revisión legal.</div>
    </>
  );
}

export function DataRoom() {
  return (
    <>
      <h1 className="h1">Data Room</h1>
      <p className="sub">Arquitectura, demos, benchmark, contratos, IP, seguridad, métricas y documentación.</p>
      {DATA_ROOM.map((d) => (
        <div key={d.doc} className="kv">
          <div className="k">{d.doc}</div>
          <div className="v"><span className={`chip ${d.estado === "disponible" ? "ev-hecho" : "ev-hipotesis"}`}>{d.estado}</span></div>
        </div>
      ))}
    </>
  );
}

export function Sources() {
  const kinds: Evidence[] = ["hecho", "fundador", "hipotesis", "propuesta", "simulacion"];
  return (
    <>
      <h1 className="h1">Fuentes y supuestos</h1>
      <div className="row">{kinds.map((k) => <EvBadge key={k} ev={k} />)}</div>
      <h2 className="h2">Fuentes públicas</h2>
      {SOURCES.map((s) => (
        <div key={s.id} className="card">
          <a href={s.url} target="_blank" rel="noopener noreferrer"><b>{s.titulo}</b></a>
          <div className="small">Tipo: {s.tipo} · consultado {s.consultado}</div>
          <p className="small">{s.nota}</p>
        </div>
      ))}
      <h2 className="h2">{EVIDENCE_LABEL.fundador}</h2>
      {FOUNDER_CLAIMS.map((f) => <Kv key={f.label} k={f.label} v={f.value} ev={f.ev} />)}
      <h2 className="h2">Hipótesis y simulaciones</h2>
      <ul className="list">
        <li>Los 12 dolores de un fondo son hipótesis por validar con Gerardo.</li>
        <li>Precios, CAC, churn, márgenes, inversiones y valoraciones de las 22 tesis son simulaciones.</li>
        <li>Los estados de hitos se guardan solo en este navegador (localStorage).</li>
      </ul>
      <h2 className="h2">Asuntos por validar</h2>
      <ul className="list">
        <li>Sede y regulador de BitInvestment (el sitio y un agregador se contradicen).</li>
        <li>Identidad del perfil «Gerardo Martinez – BitInvestment» y su relación con el apellido Gil.</li>
        <li>Existencia, titularidad y API de PayItNow.</li>
        <li>Si Blackbird Hedge Fund es un vehículo de inversión activo.</li>
        <li>Documentos de Holtmont y clasificación del caso Liverpool.</li>
      </ul>
    </>
  );
}

const AGENDA = [
  "Contexto (5 min): quiénes somos, sin vender humo",
  "Descubrimiento (20 min): productos, datos, cuellos de botella",
  "Kiilonova y Pay Mex (10 min): qué existe y qué falta",
  "Tesis seleccionadas (15 min)",
  "Piloto de 90 días y criterios de éxito (10 min)",
  "Siguientes pasos: NDA, datos de prueba, responsables",
];

export function Meeting({ notify }: { notify: (m: string) => void }) {
  const [focus, setFocus] = useState<string[]>(["02", "01", "22"]);
  const toggle = (id: string): void => setFocus(focus.includes(id) ? focus.filter((x) => x !== id) : [...focus, id].slice(-5));
  const selected = STARTUPS.filter((s) => focus.includes(s.id));
  const [generated, setGenerated] = useState(false);
  return (
    <>
      <h1 className="h1">Preparar reunión con Gerardo</h1>
      <p className="sub">Elige hasta 5 tesis. Se genera agenda y preguntas. No se envía nada.</p>
      <div className="row">
        {STARTUPS.map((s) => (
          <button key={s.id} type="button" className="chip" aria-pressed={focus.includes(s.id)} onClick={() => toggle(s.id)}>
            {s.id}
          </button>
        ))}
      </div>
      <button type="button" className="btn primary block" style={{ marginTop: 10 }} onClick={() => setGenerated(true)} disabled={selected.length === 0}>
        Generar agenda y preguntas
      </button>
      {generated && (
        <div className="card">
          <b>Agenda</b>
          <ol className="list">{AGENDA.map((a) => <li key={a}>{a}</li>)}</ol>
          <b>Tesis</b>
          <ul className="list">{selected.map((s) => <li key={s.id}>{s.id} {s.nombre}</li>)}</ul>
          <b>Preguntas</b>
          <ul className="list">
            {[...DISCOVERY, ...selected.flatMap((s) => s.preguntas)].map((q, i) => <li key={`${i}-${q}`}>{q}</li>)}
          </ul>
          <button
            type="button"
            className="btn block"
            onClick={() =>
              notify(
                downloadText("reunion-gerardo.txt", meetingToText(AGENDA, [...DISCOVERY, ...selected.flatMap((s) => s.preguntas)], selected))
                  ? "Agenda descargada. No se envió ningún correo."
                  : "No se pudo descargar en este navegador.",
              )
            }
          >
            Descargar TXT
          </button>
        </div>
      )}
    </>
  );
}
