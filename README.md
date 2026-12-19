# Pay-Mex-Kiilonova

**BITINVESTMENT × KIILONOVA × PAY MEX · Autonomous Finance & Trade Venture Studio**

Plataforma interactiva mobile-first (siempre dentro de un teléfono) para presentar a BitInvestment una propuesta de colaboración tecnológica, pilotos comerciales e inversión en Kiilonova y Pay Mex, con 22 tesis de venture building.

> Propuesta de colaboración — no es una oferta de inversión vinculante. Los datos sintéticos están marcados como «DEMO / NO SON RESULTADOS REALES».

## Pantallas

1. Executive Brief · 2. Gerardo & BitInvestment · 3. Kiilonova (demo de agentes) · 4. Pay Mex (mapa y flujo) · 5. Hipótesis de dolor (filtros) · 6. 22 Startups (búsqueda, filtros, ficha A–T, recorrido de 19 hitos editable, simulador, exportar TXT/PDF) · 7. Investment Committee (scoring configurable, dilución, escenarios) · 8. Roadmap 90 días · 9. Data Room · 10. Fuentes y supuestos · Métricas · Tesis de inversión · Preparar reunión (agenda descargable).

Debajo de la app se incluye el componente compartido `<venture-n4>` (copia idéntica de `Luis-Dokkaebi/Pay-Mex-deep-supplier` → `n4/venture-n4.js`, venture `06`).

## Veracidad

Cada dato lleva una etiqueta: hecho público verificado (con fuente y fecha), información del fundador, hipótesis comercial, propuesta/tesis o simulación. Lo no verificable aparece como «No verificado públicamente; validar directamente con Gerardo».

## Estructura

```
app/                 layout, página, estilos e ícono
src/data/            contenido (22 tesis, partes, fuentes, hipótesis) separado de la UI
src/lib/             fórmulas (MRR/ARR/CAC/LTV/dilución), hitos y exportación + pruebas
src/components/      shell del teléfono y pantallas
public/brand/        logotipos PAYMEX BTC (SVG blanco/negro y PNG original)
public/n4/           venture-n4.js (no editar: copiar desde la fuente canónica)
```

## Desarrollo

```bash
npm install
npm test          # pruebas unitarias (node --test)
npm run typecheck
npm run dev
```

## Despliegue en Vercel

Sitio estático (`output: "export"`), sin backend, sin variables de entorno ni llaves de API.

```bash
npm run build     # genera out/
npx vercel deploy --prod
```

O conecta el repositorio en Vercel con framework **Next.js** y comandos por defecto. Proyecto: `pay-mex-kiilonova`.

## Persistencia

Los estados de los hitos (modo demo) se guardan solo en `localStorage` del navegador. No se envía ningún dato a servidores.
