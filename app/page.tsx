import Script from "next/script";
import { App } from "@/components/App";

// Venture N4: componente compartido de la familia PAY MEX (copia idéntica de la fuente canónica
// Luis-Dokkaebi/Pay-Mex-deep-supplier · n4/venture-n4.js). Se muestra debajo de la app.
const VENTURE_N4_ID = "06";

export default function Page() {
  return (
    <>
      <App />
      <section className="n4-wrap" aria-labelledby="n4-title">
        <div className="n4-head">
          <div className="kicker">Venture N4 · Hoja 2</div>
          <h2 id="n4-title" style={{ margin: "6px 0 4px" }}>Producto, tesis y plano de arquitectura</h2>
          <p className="small">Componente compartido PAY MEX × KIILONOVA × BITINVESTMENT. Todo su contenido es demo / simulación.</p>
        </div>
        <venture-n4 venture={VENTURE_N4_ID}></venture-n4>
      </section>
      <footer className="footer">
        <img src="/brand/paymex-btc-logotipo-blanco.svg" alt="PAYMEX BTC" width={1763} height={249} /> × KIILONOVA × BITINVESTMENT
        <br />
        Propuesta de colaboración — no es una oferta de inversión vinculante. Los datos sintéticos están marcados como «DEMO / NO SON RESULTADOS REALES». CERN no avala ni participa en Kiilonova. Pay Mex Safe no es aseguradora y Pay Mex Bank no es banco autorizado.
      </footer>
      <Script src="/n4/venture-n4.js" strategy="afterInteractive" />
    </>
  );
}
