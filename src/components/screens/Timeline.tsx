// Recorrido del fundador: línea vertical de 19 hitos con estados editables en modo demo.
"use client";
import { useEffect, useState } from "react";
import type { Milestone, MilestoneStatus, Startup } from "@/data/types";
import { buildMilestones, nextStatus, progress, STATUS_ORDER } from "@/lib/milestones";
import { Kv } from "../ui";

const KEY = (id: string): string => `pmk:hitos:${id}`;

function readStored(id: string): MilestoneStatus[] | null {
  try {
    const raw = window.localStorage.getItem(KEY(id));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.every((x) => STATUS_ORDER.includes(x as MilestoneStatus)) ? (parsed as MilestoneStatus[]) : null;
  } catch {
    return null;
  }
}

/** Estados de hitos guardados solo en localStorage de este navegador. */
export function useMilestones(s: Startup): [Milestone[], (n: number) => void, () => void] {
  const base = buildMilestones(s);
  const [states, setStates] = useState<MilestoneStatus[]>(() => base.map((m) => m.estado));

  useEffect(() => {
    const stored = readStored(s.id);
    if (stored && stored.length === base.length) setStates(stored);
    // base depende solo de s.id; se recalcula al cambiar de tesis
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.id]);

  const persist = (next: MilestoneStatus[]): void => {
    setStates(next);
    try {
      window.localStorage.setItem(KEY(s.id), JSON.stringify(next));
    } catch {
      // Almacenamiento no disponible (modo privado): el cambio vive solo en memoria.
    }
  };

  const milestones = base.map((m, i) => ({ ...m, estado: states[i] ?? m.estado }));
  const cycle = (n: number): void => persist(states.map((st, i) => (i === n - 1 ? nextStatus(st) : st)));
  const reset = (): void => persist(base.map((m) => m.estado));
  return [milestones, cycle, reset];
}

interface TimelineProps {
  milestones: Milestone[];
  onCycle: (n: number) => void;
  onReset: () => void;
}

export function Timeline({ milestones, onCycle, onReset }: TimelineProps) {
  const [open, setOpen] = useState<number | null>(1);
  const p = progress(milestones);
  return (
    <>
      <div className="banner demo">Modo demo: cambia estados para simular. Datos simulados, guardados solo en este navegador.</div>
      <div className="between small">
        <span>Logrados: {p.done}/{p.total}</span>
        <button type="button" className="btn sm" onClick={onReset}>Restablecer</button>
      </div>
      <div className="bar" style={{ margin: "6px 0 10px" }}><i style={{ width: `${p.pct}%` }} /></div>
      <ol className="tl" style={{ listStyle: "none", margin: 0 }}>
        {milestones.map((m) => (
          <li key={m.n} className={`tl-item st-${m.estado.replace(" ", "-")}`}>
            <span className="tl-dot" aria-hidden="true" />
            <button type="button" className="tl-head" aria-expanded={open === m.n} onClick={() => setOpen(open === m.n ? null : m.n)}>
              <span className="tl-etapa">{String(m.n).padStart(2, "0")} · {m.etapa}</span>
              <span className="tl-titulo">{m.titulo}</span>
              <span className="small">Estado: {m.estado}</span>
            </button>
            {open === m.n && (
              <div className="tl-body">
                <p className="p" style={{ marginTop: 0 }}>{m.detalle}</p>
                <Kv k="Evidencia necesaria" v={m.evidencia} />
                <Kv k="Responsable" v={m.responsable} />
                <Kv k="Métrica de salida" v={m.metrica} />
                <Kv k="Próxima acción" v={m.accion} />
                <button type="button" className="btn sm" onClick={() => onCycle(m.n)}>
                  Cambiar estado → {nextStatus(m.estado)}
                </button>
              </div>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
