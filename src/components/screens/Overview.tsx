// Home / Executive Brief y Tesis de inversión.
import type { Navigate } from "../nav";
import { Disclaimer, EvBadge } from "../ui";
import { ALLIANCE_OPTIONS, BUILD_VS, CORE_COPY, LAYERS, THESIS } from "@/data/content";

export function Home({ go }: { go: Navigate }) {
  const cards = [
    { brand: "BITINVESTMENT", txt: "Fondo cripto con IA según su sitio (BitInvestment OU, 2019). Socio potencial de validación financiera.", screen: "gerardo" as const, ev: "hecho" as const },
    { brand: "KIILONOVA", txt: "Arquitectura semántica de agentes autoevolutivos y recursivos, con evidencia y permisos.", screen: "kiilonova" as const, ev: "fundador" as const },
    { brand: "PAY MEX", txt: "Infraestructura de comercio México–China–Vietnam: sourcing, pagos, logística, aduana.", screen: "paymex" as const, ev: "fundador" as const },
  ];
  return (
    <>
      <img src="/brand/paymex-btc-logotipo-blanco.svg" alt="PAYMEX BTC" width={1763} height={249} style={{ width: 170, height: "auto", margin: "4px 0 10px" }} />
      <div className="row small">
        <span className="wordmark" style={{ fontSize: 12 }}>BITINVESTMENT</span>
        <span className="x">×</span>
        <span className="wordmark" style={{ fontSize: 12 }}>KIILONOVA</span>
        <span className="x">×</span>
        <span className="wordmark" style={{ fontSize: 12 }}>PAY MEX</span>
      </div>
      <h1 className="h1" style={{ marginTop: 14 }}>Gerardo, vamos al grano</h1>
      <p className="sub">Una infraestructura. Dos mercados. 22 oportunidades de negocio.</p>
      <Disclaimer />
      {cards.map((c) => (
        <button key={c.brand} type="button" className="card click" onClick={() => go({ screen: c.screen })}>
          <div className="between">
            <span className="wordmark">{c.brand}</span>
            <EvBadge ev={c.ev} />
          </div>
          <p className="p">{c.txt}</p>
        </button>
      ))}
      <div className="stack" style={{ marginTop: 12 }}>
        <button type="button" className="btn primary block" onClick={() => go({ screen: "thesis" })}>Ver tesis de inversión</button>
        <button type="button" className="btn block" onClick={() => go({ screen: "startups" })}>Explorar 22 startups</button>
        <button type="button" className="btn accent block" onClick={() => go({ screen: "committee" })}>Simular comité de inversión</button>
        <button type="button" className="btn block" onClick={() => go({ screen: "meeting" })}>Preparar reunión con Gerardo</button>
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <div className="kicker">Sin vender humo</div>
        <p className="p">{CORE_COPY}</p>
      </div>
    </>
  );
}

export function Thesis({ go }: { go: Navigate }) {
  return (
    <>
      <div className="kicker">Resumen ejecutivo de inversión</div>
      <h1 className="h1">Tres capas, una base tecnológica</h1>
      <Disclaimer />
      <div className="card">
        <EvBadge ev="propuesta" />
        <p className="p">“{THESIS}”</p>
      </div>
      {LAYERS.map((l) => (
        <div key={l.capa} className="card">
          <div className="small">{l.capa}</div>
          <div className="wordmark" style={{ fontSize: 13 }}>{l.marca}</div>
          <div className="row" style={{ marginTop: 8 }}>
            {l.items.map((i) => (
              <span key={i} className="chip">{i}</span>
            ))}
          </div>
        </div>
      ))}
      <h2 className="h2">Opciones de alianza</h2>
      {ALLIANCE_OPTIONS.map((o) => (
        <div key={o.opcion} className="kv">
          <div className="k">
            <b style={{ color: "var(--blanco)" }}>{o.opcion}</b>
            {o.recomendado && <span className="chip ev-hecho">Recomendado para empezar</span>}
          </div>
          <div className="v">{o.desc}</div>
        </div>
      ))}
      <h2 className="h2">Construir vs. licenciar vs. invertir</h2>
      {BUILD_VS.map((b) => (
        <div key={b.via} className="card">
          <b>{b.via}</b>
          <p className="small">A favor: {b.pros}</p>
          <p className="small">En contra: {b.contras}</p>
        </div>
      ))}
      <div className="banner">Las valoraciones hipotéticas de las 22 tesis no se suman para declarar el valor de Kiilonova.</div>
      <div className="stack">
        <button type="button" className="btn primary block" onClick={() => go({ screen: "roadmap" })}>Ver piloto de 90 días</button>
        <button type="button" className="btn block" onClick={() => go({ screen: "committee" })}>Ir al comité</button>
      </div>
    </>
  );
}
