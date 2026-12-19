// Listado de 22 tesis con búsqueda y filtros.
"use client";
import { useState } from "react";
import type { Navigate } from "../nav";
import type { Vertical } from "@/data/types";
import { DIVISIONS, STARTUPS, VERTICALS } from "@/data/startups";
import { usd } from "@/lib/finance";

export function Startups({ go }: { go: Navigate }) {
  const [q, setQ] = useState("");
  const [v, setV] = useState<Vertical | "all">("all");
  const term = q.trim().toLowerCase();
  const rows = STARTUPS.filter(
    (s) => (v === "all" || s.vertical === v) && (term === "" || `${s.nombre} ${s.frase} ${s.problema}`.toLowerCase().includes(term)),
  );
  const options: (Vertical | "all")[] = ["all", "trading", "risk", "crypto", "payments", "trade", "enterprise"];
  return (
    <>
      <h1 className="h1">22 tesis de venture building</h1>
      <p className="sub">No son 22 empresas constituidas: son tesis que podrían ser startups, unidades de negocio o módulos licenciables.</p>
      <input className="search" type="search" placeholder="Buscar tesis…" value={q} onChange={(e) => setQ(e.target.value.slice(0, 80))} aria-label="Buscar tesis" />
      <div className="row" role="group" aria-label="Filtrar por vertical" style={{ marginTop: 8 }}>
        {options.map((o) => (
          <button key={o} type="button" className="chip" aria-pressed={v === o} onClick={() => setV(o)}>
            {o === "all" ? "Todas" : VERTICALS[o]}
          </button>
        ))}
      </div>
      <p className="small" style={{ marginTop: 8 }}>{rows.length} de 22</p>
      {rows.length === 0 && <div className="card small">Sin resultados. Cambia el filtro o la búsqueda.</div>}
      {rows.map((s) => (
        <div key={s.id} className="card">
          <div className="between">
            <span className="small">{s.id} · {DIVISIONS[s.division]}</span>
            <span className="chip">{VERTICALS[s.vertical]}</span>
          </div>
          <b style={{ display: "block", marginTop: 4 }}>{s.nombre}</b>
          <p className="small" style={{ margin: "4px 0 8px" }}>{s.frase}</p>
          <div className="small">Precio hipotético: {usd(s.precio.mensual)}/mes · {s.regulado ? "Regulado" : "Riesgo regulatorio menor"}</div>
          <div className="grid3" style={{ marginTop: 8 }}>
            <button type="button" className="btn sm" onClick={() => go({ screen: "startup", startupId: s.id, focus: "tesis" })}>Abrir tesis</button>
            <button type="button" className="btn sm" onClick={() => go({ screen: "startup", startupId: s.id, focus: "presupuesto" })}>Simular presupuesto</button>
            <button type="button" className="btn sm" onClick={() => go({ screen: "committee", startupId: s.id })}>Evaluar con comité</button>
          </div>
        </div>
      ))}
    </>
  );
}
