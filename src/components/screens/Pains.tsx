// Matriz de dolores hipotéticos con filtro por vertical.
"use client";
import { useState } from "react";
import type { Vertical } from "@/data/types";
import { PAINS, PAIN_DISCLAIMER } from "@/data/pains";
import { VERTICALS } from "@/data/startups";
import { EvBadge, Kv } from "../ui";

export function Pains() {
  const [filter, setFilter] = useState<Vertical | "all">("all");
  const rows = filter === "all" ? PAINS : PAINS.filter((p) => p.vertical === filter);
  const options: (Vertical | "all")[] = ["all", "trading", "risk", "crypto", "payments", "trade", "enterprise"];
  return (
    <>
      <h1 className="h1">Posibles dolores de un fondo</h1>
      <p className="sub">Dolor hipotético → pregunta → solución → prueba → métrica → riesgo.</p>
      <div className="banner">{PAIN_DISCLAIMER}</div>
      <div className="row" role="group" aria-label="Filtrar por vertical">
        {options.map((o) => (
          <button key={o} type="button" className="chip" aria-pressed={filter === o} onClick={() => setFilter(o)}>
            {o === "all" ? "Todos" : VERTICALS[o]}
          </button>
        ))}
      </div>
      {rows.length === 0 && <p className="small">Sin hipótesis para este filtro.</p>}
      {rows.map((p) => (
        <details key={p.n} className="acc">
          <summary>
            {String(p.n).padStart(2, "0")}. {p.dolor}
          </summary>
          <div>
            <div className="row"><EvBadge ev="hipotesis" /><span className="chip">{VERTICALS[p.vertical]}</span></div>
            <Kv k="Pregunta de descubrimiento" v={p.pregunta} />
            <Kv k="Solución propuesta" v={p.solucion} ev="propuesta" />
            <Kv k="Prueba" v={p.prueba} />
            <Kv k="Métrica" v={p.metrica} />
            <Kv k="Riesgo" v={p.riesgo} />
            <Kv k="Evidencia requerida" v={p.evidenciaRequerida} />
            <p className="small">{PAIN_DISCLAIMER}</p>
          </div>
        </details>
      ))}
    </>
  );
}
