// Gerardo & BitInvestment, Kiilonova (con demo de agentes) y Pay Mex.
"use client";
import { useEffect, useState } from "react";
import type { Navigate } from "../nav";
import { DemoBanner, EvBadge, Flow, Kv } from "../ui";
import {
  BITINVESTMENT,
  FOUNDER_CLAIMS,
  GERARDO,
  KIILONOVA_STATUS,
  KIILONOVA_TECH,
  PAYMEX_FLOW,
  PAYMEX_MODULES,
} from "@/data/content";
import type { Entity } from "@/data/content";

function EntityCard({ e }: { e: Entity }) {
  return (
    <details className="acc" open={e.id === "bitinvestment" || e.id === "gerardo"}>
      <summary>{e.nombre}</summary>
      <div>
        <p className="small">{e.resumen}</p>
        {e.facts.map((f) => (
          <Kv key={f.label} k={f.label} v={f.value} ev={f.ev} src={f.src} />
        ))}
        <div className="h3">Preguntas abiertas para la reunión</div>
        <ul className="list">
          {e.preguntas.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function Gerardo({ go }: { go: Navigate }) {
  return (
    <>
      <h1 className="h1">Gerardo & BitInvestment</h1>
      <p className="sub">Solo lo que respaldan fuentes públicas. Lo demás se pregunta.</p>
      <EntityCard e={GERARDO} />
      <h2 className="h2">Organizaciones y proyectos (descritos por separado)</h2>
      {BITINVESTMENT.map((e) => (
        <EntityCard key={e.id} e={e} />
      ))}
      <div className="banner">No afirmamos que BitInvestment use Kiilonova o Pay Mex, ni que Gerardo haya aceptado, invertido o pagado por alguna solución.</div>
      <button type="button" className="btn block" onClick={() => go({ screen: "sources" })}>Ver fuentes y fechas</button>
    </>
  );
}

const DEMO_AGENTS = [
  { id: "principal", label: "Agente principal", out: "Descompone la pregunta: «exposición a liquidez en 3 pools»." },
  { id: "datos", label: "Subagente de datos", out: "Dataset sintético de 90 días con linaje registrado." },
  { id: "riesgo", label: "Subagente de riesgo", out: "Escenario: −35% de profundidad en 1 pool supera límite simulado." },
  { id: "evaluador", label: "Evaluador", out: "Supuestos revisados; sin leakage; confianza media." },
  { id: "aprobacion", label: "Aprobación humana", out: "Esperando decisión del responsable." },
];

const STEP_MS = 1100;

function AgentDemo() {
  const [step, setStep] = useState(-1);
  const [decision, setDecision] = useState<"aprobado" | "rechazado" | null>(null);
  const running = step >= 0 && step < DEMO_AGENTS.length - 1;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, step]);

  const waiting = step === DEMO_AGENTS.length - 1 && decision === null;
  return (
    <div className="card">
      <div className="between">
        <b>Demo de flujo de agentes</b>
        <EvBadge ev="simulacion" />
      </div>
      <div className="agents" style={{ marginTop: 10 }} aria-live="polite">
        {DEMO_AGENTS.map((a, i) => {
          const cls = i < step ? "agent done" : i === step ? "agent on" : "agent";
          return (
            <div key={a.id} className={cls}>
              <span className="pulse" aria-hidden="true" />
              <div>
                <div>{a.label}</div>
                {i <= step && <div className="small">{a.out}</div>}
              </div>
            </div>
          );
        })}
      </div>
      {decision && <div className="banner" style={{ marginTop: 8 }}>Decisión registrada en el log demo: {decision}. Nada se ejecutó fuera de esta simulación.</div>}
      <div className="row" style={{ marginTop: 10 }}>
        {step < 0 || decision ? (
          <button type="button" className="btn primary" onClick={() => { setDecision(null); setStep(0); }}>
            {decision ? "Reiniciar demo" : "Iniciar demo"}
          </button>
        ) : null}
        {waiting && (
          <>
            <button type="button" className="btn primary" onClick={() => setDecision("aprobado")}>Aprobar</button>
            <button type="button" className="btn" onClick={() => setDecision("rechazado")}>Rechazar</button>
          </>
        )}
        {running && <span className="small">Ejecutando…</span>}
      </div>
    </div>
  );
}

export function Kiilonova() {
  return (
    <>
      <div className="wordmark">KIILONOVA</div>
      <h1 className="h1">No venimos a venderte otro chatbot</h1>
      <p className="sub">Arquitectura semántica de agentes autoevolutivos y recursivos: interpreta información, crea subagentes, evalúa, detecta errores, propone correcciones y conserva evidencia, permisos y trazabilidad.</p>
      <div className="banner">Declaración del fundador / pendiente de validación independiente.</div>
      <div className="grid2">
        {KIILONOVA_STATUS.map((s) => (
          <div key={s.label} className="stat">
            <div className="n" style={{ fontSize: 15 }}>{s.value}</div>
            <div className="l">{s.label}</div>
          </div>
        ))}
      </div>
      <AgentDemo />
      <h2 className="h2">Arquitectura Rust + ROOT/C++</h2>
      {KIILONOVA_TECH.map((t) => (
        <Kv key={t.tech} k={<><b style={{ color: "var(--blanco)" }}>{t.tech}</b><span className="chip">{t.estado}</span></>} v={t.rol} />
      ))}
      <div className="banner">ROOT es el framework científico del ecosistema CERN. CERN no avala, certifica ni participa en Kiilonova. «Nivel 4» es una clasificación interna del fundador, no un estándar certificado.</div>
      <div className="card small">Autoevolución controlada: ningún agente reescribe ni despliega código crítico sin pruebas, autorización, registro, rollback y supervisión.</div>
    </>
  );
}

function TradeMap() {
  return (
    <svg viewBox="0 0 340 170" role="img" aria-label="Mapa de flujo México–China–Vietnam" style={{ width: "100%", height: "auto" }}>
      <rect x="0" y="0" width="340" height="170" rx="12" fill="#071022" stroke="#1f3566" />
      <path d="M60 110 Q170 10 270 60" fill="none" stroke="#4cc3ff" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M60 110 Q170 160 255 110" fill="none" stroke="#2ee6c9" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="60" cy="110" r="7" fill="#ffd23f" />
      <circle cx="270" cy="60" r="7" fill="#4cc3ff" />
      <circle cx="255" cy="110" r="7" fill="#2ee6c9" />
      <text x="40" y="135" fill="#e6eefc" fontSize="12">México</text>
      <text x="282" y="64" fill="#e6eefc" fontSize="12">China</text>
      <text x="268" y="114" fill="#e6eefc" fontSize="12">Vietnam</text>
      <text x="150" y="40" fill="#9bb0d6" fontSize="10">sourcing · pagos · documentos</text>
      <text x="140" y="152" fill="#9bb0d6" fontSize="10">transporte · aduana · entrega</text>
    </svg>
  );
}

export function PayMex() {
  return (
    <>
      <img src="/brand/paymex-btc-logotipo-blanco.svg" alt="PAYMEX BTC" width={1763} height={249} style={{ width: 160, height: "auto" }} />
      <h1 className="h1" style={{ marginTop: 10 }}>Comercio internacional con datos</h1>
      <p className="sub">Abastecimiento, proveedores, importación, pagos coordinados, logística, documentación, distribución y compradores mexicanos.</p>
      <TradeMap />
      <h2 className="h2">Flujo operativo</h2>
      <Flow steps={PAYMEX_FLOW} />
      <h2 className="h2">Módulos y estado</h2>
      {PAYMEX_MODULES.map((m) => (
        <Kv key={m.nombre} k={<><b style={{ color: "var(--blanco)" }}>{m.nombre}</b><span className="chip">{m.estado}</span></>} v={m.desc} />
      ))}
      <h2 className="h2">Contexto comercial declarado</h2>
      <DemoBanner>Información interna no auditada; no es ARR ni contrato transferible.</DemoBanner>
      {FOUNDER_CLAIMS.map((f) => (
        <Kv key={f.label} k={f.label} v={f.value} ev={f.ev} />
      ))}
    </>
  );
}
