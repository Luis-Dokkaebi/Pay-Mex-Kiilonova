// Investment Committee: scoring configurable, comparativa de 22 tesis y simulador de dilución.
"use client";
import { useState } from "react";
import type { Navigate } from "../nav";
import type { CommitteeScores } from "@/data/types";
import { STARTUPS, findStartup } from "@/data/startups";
import { arrFromMrr, dilution, scenarioValuation, usd, weightedScore } from "@/lib/finance";
import { DemoBanner, NumField, Stat } from "../ui";

const CRITERIA: { k: keyof CommitteeScores; label: string }[] = [
  { k: "dolor", label: "Intensidad del dolor" },
  { k: "acceso", label: "Acceso a cliente" },
  { k: "diferenciacion", label: "Diferenciación" },
  { k: "tiempo", label: "Tiempo a piloto" },
  { k: "regulatorio", label: "Riesgo regulatorio (5 = bajo)" },
  { k: "margen", label: "Margen potencial" },
  { k: "costo", label: "Costo de desarrollo (5 = bajo)" },
  { k: "sinergia", label: "Sinergia con BitInvestment" },
];

const DEFAULT_WEIGHTS: Record<keyof CommitteeScores, number> = { dolor: 3, acceso: 2, diferenciacion: 2, tiempo: 2, regulatorio: 2, margen: 1, costo: 1, sinergia: 3 };

function DilutionSim({ preset }: { preset?: string }) {
  const s = preset ? findStartup(preset) : undefined;
  const [investment, setInvestment] = useState(s ? s.inversion.max : 250000);
  const [pre, setPre] = useState(2250000);
  const d = dilution({ investment, preMoney: pre });
  const scen = scenarioValuation(arrFromMrr(10000));
  return (
    <div className="card">
      <b>Simulador de inversión {s ? `· ${s.nombre}` : ""}</b>
      <DemoBanner>Hipótesis sujeta a due diligence. No es una oferta.</DemoBanner>
      <div className="grid2">
        <NumField label="Inversión USD" value={investment} onChange={setInvestment} step={10000} />
        <NumField label="Pre-money USD" value={pre} onChange={setPre} min={1} step={50000} />
      </div>
      <div className="grid3" style={{ marginTop: 8 }}>
        <Stat n={usd(d.postMoney)} l="Post-money" />
        <Stat n={d.investorPct === null ? "—" : `${d.investorPct}%`} l="Inversionista" />
        <Stat n={d.foundersPct === null ? "—" : `${d.foundersPct}%`} l="Fundadores" />
      </div>
      <p className="small" style={{ marginTop: 8 }}>Separa: licencia (gasto operativo), implementación (servicio) e inversión accionaria (equity). Son decisiones distintas.</p>
      <div className="h3">Escenarios de valoración a USD 10K MRR (USD 120K ARR)</div>
      {scen.map((x) => (
        <div key={x.id} className="kv">
          <div className="k">{x.label} · {x.multiple}× ARR</div>
          <div className="v">{usd(x.value)} — {x.note}</div>
        </div>
      ))}
    </div>
  );
}

export function Committee({ go, preset }: { go: Navigate; preset?: string }) {
  const [weights, setWeights] = useState(DEFAULT_WEIGHTS);
  const ranked = STARTUPS.map((s) => ({ s, score: weightedScore({ ...s.score }, weights) })).sort((a, b) => b.score - a.score);
  return (
    <>
      <h1 className="h1">Investment Committee</h1>
      <p className="sub">Scoring como opinión de trabajo, no como verdad objetiva.</p>
      <details className="acc">
        <summary>Pesos del scoring (0–5)</summary>
        <div>
          {CRITERIA.map((c) => (
            <label key={c.k} className="field" style={{ marginBottom: 6 }}>
              {c.label}: {weights[c.k]}
              <input type="range" min={0} max={5} step={1} value={weights[c.k]} onChange={(e) => setWeights({ ...weights, [c.k]: Number(e.target.value) })} />
            </label>
          ))}
          <button type="button" className="btn sm" onClick={() => setWeights(DEFAULT_WEIGHTS)}>Restablecer pesos</button>
        </div>
      </details>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr><th>#</th><th>Tesis</th><th>Score</th><th>Regulado</th></tr>
          </thead>
          <tbody>
            {ranked.map(({ s, score }, i) => (
              <tr key={s.id} style={preset === s.id ? { background: "rgba(255,210,63,0.12)" } : undefined}>
                <td>{i + 1}</td>
                <td>
                  <button type="button" className="chip" style={{ border: 0, padding: 0, color: "var(--cielo)", whiteSpace: "normal", textAlign: "left" }} onClick={() => go({ screen: "startup", startupId: s.id, focus: "tesis" })}>
                    {s.id} {s.nombre}
                  </button>
                </td>
                <td>
                  <b>{score}</b>
                  <div className="bar" style={{ marginTop: 3 }}><i style={{ width: `${score}%` }} /></div>
                </td>
                <td>{s.regulado ? "Sí" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <DilutionSim key={preset ?? "none"} preset={preset} />
      <div className="banner">No se suman las valoraciones de las 22 tesis. Recomendación: empezar con piloto pagado y derechos de IP claros.</div>
    </>
  );
}
