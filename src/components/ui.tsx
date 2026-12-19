// Primitivas visuales compartidas por las pantallas.
import type { ReactNode } from "react";
import type { Evidence } from "@/data/types";
import { EVIDENCE_LABEL, SOURCES } from "@/data/content";

export function EvBadge({ ev }: { ev: Evidence }) {
  return <span className={`chip ev-${ev}`}>{EVIDENCE_LABEL[ev]}</span>;
}

interface KvProps {
  k: ReactNode;
  v: ReactNode;
  ev?: Evidence;
  src?: string;
}

export function Kv({ k, v, ev, src }: KvProps) {
  const source = src ? SOURCES.find((s) => s.id === src) : undefined;
  return (
    <div className="kv">
      <div className="k">
        {k}
        {ev && <EvBadge ev={ev} />}
      </div>
      <div className="v">
        {v}
        {source && (
          <>
            {" "}
            <a href={source.url} target="_blank" rel="noopener noreferrer" className="small">
              [fuente · {source.consultado}]
            </a>
          </>
        )}
      </div>
    </div>
  );
}

export function Stat({ n, l }: { n: ReactNode; l: string }) {
  return (
    <div className="stat">
      <div className="n">{n}</div>
      <div className="l">{l}</div>
    </div>
  );
}

export function DemoBanner({ children }: { children?: ReactNode }) {
  return <div className="banner demo">DEMO / NO SON RESULTADOS REALES. {children}</div>;
}

export function Disclaimer() {
  return <div className="banner">Propuesta de colaboración — no es una oferta de inversión vinculante.</div>;
}

export function Flow({ steps }: { steps: readonly string[] }) {
  return (
    <div className="flow" aria-label="Flujo">
      {steps.map((s, i) => (
        <span key={s} style={{ display: "contents" }}>
          <span className="step">{s}</span>
          {i < steps.length - 1 && <span className="arr" aria-hidden="true">→</span>}
        </span>
      ))}
    </div>
  );
}

interface NumFieldProps {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

/** Campo numérico validado: ignora entradas no numéricas y respeta mínimos/máximos. */
export function NumField({ label, value, onChange, min = 0, max, step = 1 }: NumFieldProps) {
  return (
    <label className="field">
      {label}
      <input
        type="number"
        inputMode="decimal"
        value={Number.isFinite(value) ? value : 0}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (!Number.isFinite(n)) return;
          const clamped = Math.max(min, max === undefined ? n : Math.min(max, n));
          onChange(clamped);
        }}
      />
    </label>
  );
}
