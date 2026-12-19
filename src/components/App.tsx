"use client";
// Contenedor: teléfono persistente con navegación inferior + panel ejecutivo en desktop.
import { useCallback, useEffect, useRef, useState } from "react";
import { EXEC, MORE, TABS, TITLES } from "./nav";
import type { NavState, ScreenId } from "./nav";
import { Home, Thesis } from "./screens/Overview";
import { Gerardo, Kiilonova, PayMex } from "./screens/Parties";
import { Pains } from "./screens/Pains";
import { Startups } from "./screens/Startups";
import { StartupDetail } from "./screens/StartupDetail";
import { Committee } from "./screens/Committee";
import { DataRoom, Meeting, Metrics, Roadmap, Sources } from "./screens/Reference";

const TOAST_MS = 3200;

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = (): string => new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
    setT(fmt());
    const id = window.setInterval(() => setT(fmt()), 30000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{t}</span>;
}

function ExecPanel({ screen, go }: { screen: ScreenId; go: (s: NavState) => void }) {
  const e = EXEC[screen];
  return (
    <aside className="exec" aria-label="Explicación ejecutiva">
      <div className="brand">
        <img src="/brand/paymex-btc-logotipo-blanco.svg" alt="PAYMEX BTC" width={1763} height={249} style={{ height: 24 }} />
        <span className="x">×</span>
        <span className="wordmark">KIILONOVA</span>
        <span className="x">×</span>
        <span className="wordmark">BITINVESTMENT</span>
      </div>
      <div className="kicker">{e.kicker}</div>
      <h1>{e.title}</h1>
      {e.body.map((b) => <p key={b}>{b}</p>)}
      <div className="card" style={{ marginTop: 18 }}>
        <div className="small">Autonomous Finance & Trade Venture Studio</div>
        <p className="small">Criterio de éxito: en menos de cinco minutos entender qué hace cada parte, qué se propone, cómo se mide y qué evidencia falta.</p>
        <div className="row">
          {(["thesis", "startups", "committee", "roadmap", "sources"] as const).map((s) => (
            <button key={s} type="button" className="btn sm" onClick={() => go({ screen: s })}>{TITLES[s]}</button>
          ))}
        </div>
      </div>
      <p className="small">Propuesta de colaboración — no es una oferta de inversión vinculante. Datos de demo marcados como simulación.</p>
    </aside>
  );
}

export function App() {
  const [stack, setStack] = useState<NavState[]>([{ screen: "home" }]);
  const [moreOpen, setMoreOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nav = stack[stack.length - 1];

  const go = useCallback((next: NavState) => {
    setMoreOpen(false);
    setStack((s) => [...s.slice(-20), next]);
  }, []);
  const back = (): void => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));

  useEffect(() => {
    if (nav.focus !== "presupuesto") scrollRef.current?.scrollTo({ top: 0 });
  }, [nav]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), TOAST_MS);
    return () => window.clearTimeout(id);
  }, [toast]);

  const tabActive = (id: ScreenId): boolean => nav.screen === id || (id === "startups" && nav.screen === "startup");

  return (
    <main className="stage">
      <div className="phone">
        <div className="screen">
          <div className="statusbar" aria-hidden="true"><Clock /><span>5G ▮▮▮</span></div>
          <header className="appbar">
            {stack.length > 1 ? (
              <button type="button" className="back" onClick={back} aria-label="Regresar">←</button>
            ) : (
              <img className="sym" src="/brand/paymex-btc-simbolo-blanco.svg" alt="PAYMEX BTC" width={962} height={1296} />
            )}
            <span className="ttl">{TITLES[nav.screen]}</span>
            <span className="chip ev-simulacion">DEMO</span>
          </header>
          <div className="scroll" ref={scrollRef}>
            <Screen nav={nav} go={go} notify={setToast} />
          </div>
          <nav className="tabbar" aria-label="Navegación principal">
            {TABS.map((t) => (
              <button key={t.id} type="button" className="tab" aria-current={tabActive(t.id) ? "page" : undefined} onClick={() => go({ screen: t.id })}>
                <span className="ico" aria-hidden="true">{t.ico}</span>
                {t.label}
              </button>
            ))}
            <button type="button" className="tab" aria-expanded={moreOpen} aria-current={MORE.includes(nav.screen) ? "page" : undefined} onClick={() => setMoreOpen(true)}>
              <span className="ico" aria-hidden="true">⋯</span>
              Más
            </button>
          </nav>
          {moreOpen && (
            <div className="sheet-bg" role="presentation" onClick={() => setMoreOpen(false)}>
              <div className="sheet" role="dialog" aria-label="Más pantallas" onClick={(e) => e.stopPropagation()}>
                <h3>Más pantallas</h3>
                <div className="sheet-grid">
                  {MORE.map((m) => (
                    <button key={m} type="button" className="btn" onClick={() => go({ screen: m })}>{TITLES[m]}</button>
                  ))}
                </div>
                <button type="button" className="btn block" style={{ marginTop: 10 }} onClick={() => setMoreOpen(false)}>Cerrar</button>
              </div>
            </div>
          )}
          {toast && <div className="toast" role="status">{toast}</div>}
        </div>
      </div>
      <ExecPanel screen={nav.screen} go={go} />
    </main>
  );
}

function Screen({ nav, go, notify }: { nav: NavState; go: (s: NavState) => void; notify: (m: string) => void }) {
  switch (nav.screen) {
    case "home": return <Home go={go} />;
    case "gerardo": return <Gerardo go={go} />;
    case "kiilonova": return <Kiilonova />;
    case "paymex": return <PayMex />;
    case "pains": return <Pains />;
    case "startups": return <Startups go={go} />;
    case "startup": return <StartupDetail nav={nav} go={go} notify={notify} />;
    case "committee": return <Committee go={go} preset={nav.startupId} />;
    case "thesis": return <Thesis go={go} />;
    case "metrics": return <Metrics />;
    case "roadmap": return <Roadmap />;
    case "dataroom": return <DataRoom />;
    case "sources": return <Sources />;
    case "meeting": return <Meeting notify={notify} />;
    default: return <Home go={go} />;
  }
}
