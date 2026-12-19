// Contenido de partes, fuentes, métricas, roadmap, data room y reunión.
// Clasificación de evidencia: hecho (fuente pública), fundador, hipótesis, propuesta, simulación.
import type { Evidence, Source } from "./types";

export const CONSULTED = "2026-12-19";
export const PENDING = "No verificado públicamente; validar directamente con Gerardo.";

export const EVIDENCE_LABEL: Readonly<Record<Evidence, string>> = {
  hecho: "Hecho público verificado",
  fundador: "Información del fundador",
  hipotesis: "Hipótesis comercial",
  propuesta: "Propuesta / tesis",
  simulacion: "Simulación / demo",
};

export const SOURCES: Source[] = [
  {
    id: "bi-site",
    titulo: "BitInvestment · sitio oficial (bitinvestment.io)",
    url: "https://bitinvestment.io",
    tipo: "primaria",
    consultado: CONSULTED,
    nota: "Autodescripción de la empresa. Afirmaciones de rendimiento del sitio no verificadas; no se reproducen como dato. El sitio no nombra regulador, licencia ni equipo.",
  },
  {
    id: "gm-linkedin",
    titulo: "Perfil LinkedIn «Gerardo Martinez – BitInvestment»",
    url: "https://www.linkedin.com/in/gerardo-martinez-035a1711/",
    tipo: "autodeclarada",
    consultado: CONSULTED,
    nota: "Información autodeclarada. Confirmar con Gerardo que el perfil le corresponde (homónimos frecuentes) y que el apellido Gil corresponde a la misma persona.",
  },
  {
    id: "bi-zoominfo",
    titulo: "ZoomInfo · ficha de empresa BitInvestment",
    url: "https://www.zoominfo.com/c/bitinvestment/557481039",
    tipo: "agregador",
    consultado: CONSULTED,
    nota: "Agregador secundario. Ubica la sede en EE. UU., lo que contradice el sitio (Estonia, España, México). No se usa como prueba única.",
  },
  {
    id: "root-about",
    titulo: "ROOT · About (CERN)",
    url: "https://root.cern.ch/about",
    tipo: "oficial-tecnica",
    consultado: CONSULTED,
    nota: "Framework de análisis de datos nacido en CERN. Referencia técnica; no implica aval de CERN a Kiilonova.",
  },
  {
    id: "root-github",
    titulo: "root-project/root · repositorio oficial",
    url: "https://github.com/root-project/root",
    tipo: "oficial-tecnica",
    consultado: CONSULTED,
    nota: "Código fuente de ROOT (C++, licencia LGPL): histogramas, ajuste de curvas, modelado estadístico, RDataFrame.",
  },
];

export interface Fact {
  label: string;
  value: string;
  ev: Evidence;
  src?: string;
}

export interface Entity {
  id: string;
  nombre: string;
  resumen: string;
  facts: Fact[];
  preguntas: string[];
}

export const BITINVESTMENT: Entity[] = [
  {
    id: "bitinvestment",
    nombre: "BitInvestment",
    resumen: "Según su sitio: fondo de inversión basado en criptomonedas, fundado en 2019, que usa IA y opera futuros y estrategias automatizadas.",
    facts: [
      { label: "Qué es", value: "Se describe como fondo de inversión basado en criptomonedas, con «Fondos de Cobertura y HFT».", ev: "hecho", src: "bi-site" },
      { label: "Entidad legal", value: "El sitio nombra «BitInvestment OU». Registro mercantil no consultado.", ev: "hecho", src: "bi-site" },
      { label: "Jurisdicciones", value: "El sitio dice estar establecido en Estonia, España y México. El agregador ZoomInfo indica EE. UU.: contradicción por resolver.", ev: "hecho", src: "bi-site" },
      { label: "Producto: BitInvestment Capital", value: "Diversificación en criptoactivos de gran capitalización con stablecoins; combina spot y futuros. Comisión anual 1.3%, de desempeño 20% y mínimo USD 100,000, según el sitio.", ev: "hecho", src: "bi-site" },
      { label: "Clientes objetivo", value: "Inversionistas con ticket ≥ USD 100,000 (inferido del mínimo publicado).", ev: "hipotesis", src: "bi-site" },
      { label: "Regulador / licencia", value: PENDING, ev: "hipotesis" },
      { label: "AUM, rendimiento, track record", value: PENDING, ev: "hipotesis" },
      { label: "Estado", value: "Producción según el sitio; operación real no verificada independientemente.", ev: "hipotesis" },
    ],
    preguntas: ["¿Qué entidad opera cada fondo y bajo qué regulador?", "¿Qué productos están hoy abiertos a inversionistas?", "¿Dónde está la sede operativa: Estonia, España, México o EE. UU.?"],
  },
  {
    id: "blackbird",
    nombre: "Blackbird Hedge Fund",
    resumen: "Producto listado en el sitio de BitInvestment: fondo de cobertura de trading automatizado con IA en exchanges descentralizados.",
    facts: [
      { label: "Qué es", value: "El sitio lo describe como fondo de cobertura especializado en trading automatizado con IA en DEX.", ev: "hecho", src: "bi-site" },
      { label: "Estrategias", value: "HFT en DEX compatibles con Ethereum/Solana y estrategias DeFi (arbitraje, bots de liquidación, MEV), según el sitio.", ev: "hecho", src: "bi-site" },
      { label: "Rendimiento", value: "El sitio publica rangos de rendimiento potencial. No verificados; no se reproducen aquí.", ev: "hipotesis", src: "bi-site" },
      { label: "Vehículo de inversión activo", value: PENDING, ev: "hipotesis" },
      { label: "Homónimos", value: "Existen empresas no relacionadas con el nombre Blackbird (p. ej., una app de restaurantes). No confundir.", ev: "hecho" },
    ],
    preguntas: ["¿Blackbird es un vehículo legal separado o una estrategia de BitInvestment Capital?", "¿Qué datos de ejecución existen para un benchmark?"],
  },
  {
    id: "payitnow",
    nombre: "PayItNow",
    resumen: "No aparece en el sitio de BitInvestment ni en búsquedas públicas. Relación con Gerardo y estado del proyecto sin verificar.",
    facts: [
      { label: "Qué es", value: PENDING, ev: "hipotesis" },
      { label: "Titularidad", value: PENDING, ev: "hipotesis" },
      { label: "API / integración", value: "No existe integración con Kiilonova ni Pay Mex. Es una propuesta condicionada (tesis 09).", ev: "propuesta" },
    ],
    preguntas: ["¿Qué es PayItNow, quién es el titular y en qué estado está?", "¿Hay API documentada y permisos para integrarse?"],
  },
];

export const GERARDO: Entity = {
  id: "gerardo",
  nombre: "Gerardo Martínez Gil",
  resumen: "Perfil construido solo con fuentes públicas. Ninguna fuente primaria independiente confirma trayectoria ni formación.",
  facts: [
    { label: "Rol actual", value: "Un perfil de LinkedIn de «Gerardo Martinez» indica BitInvestment como empresa y Ciudad de México como ubicación. Confirmar que es la misma persona.", ev: "hecho", src: "gm-linkedin" },
    { label: "Trayectoria", value: "El perfil se describe como arquitecto fintech con IA y emprendedor. La antigüedad declarada en el perfil no está confirmada por fuente primaria.", ev: "hecho", src: "gm-linkedin" },
    { label: "Formación académica", value: "No confirmada en fuente primaria.", ev: "hipotesis" },
    { label: "Proyectos verificables", value: "BitInvestment (sitio). El sitio no nombra a Gerardo ni a ningún miembro del equipo.", ev: "hecho", src: "bi-site" },
    { label: "Intereses tecnológicos (inferencia)", value: "IA aplicada a inversión, trading automatizado, DeFi y HFT, inferido del sitio y del perfil. Es inferencia.", ev: "hipotesis" },
    { label: "Qué podría valorar de la alianza", value: "Infraestructura de research y riesgo auditable, benchmarks medidos y una segunda línea de negocio en economía real.", ev: "propuesta" },
  ],
  preguntas: ["¿El perfil de LinkedIn «Gerardo Martinez – BitInvestment» es suyo?", "¿Cuál es su rol formal en BitInvestment OU?", "¿Qué responsabilidades tiene sobre Blackbird y PayItNow?"],
};

export const KIILONOVA_STATUS: Fact[] = [
  { label: "Rust", value: "production", ev: "fundador" },
  { label: "ROOT", value: "integrated", ev: "fundador" },
  { label: "Autoevolución", value: "recursive", ev: "fundador" },
  { label: "Evidencia", value: "internal", ev: "fundador" },
];

export const KIILONOVA_TECH: { tech: string; rol: string; estado: "implementado (declarado)" | "experimental" | "por construir" }[] = [
  { tech: "Rust", rol: "Servicios, concurrencia, ejecución y seguridad de memoria", estado: "implementado (declarado)" },
  { tech: "ROOT / C++", rol: "Análisis de datos, estadística y visualización científica. ROOT es un framework, no un lenguaje; Rust interopera vía interfaces o servicios probados", estado: "implementado (declarado)" },
  { tech: "Orquestación de agentes", rol: "Agente principal, subagentes, evaluador y aprobación humana", estado: "implementado (declarado)" },
  { tech: "PLN, OCR, SQL, ML, grafos semánticos", rol: "Interpretación de información empresarial", estado: "implementado (declarado)" },
  { tech: "Python", rol: "Investigación y prototipos", estado: "experimental" },
  { tech: "H-POMDP, Recursive Meta-RL, restricciones estocásticas", rol: "Líneas de investigación", estado: "experimental" },
  { tech: "Evaluación, observabilidad, permisos, auditoría", rol: "Control humano y trazabilidad", estado: "por construir" },
];

export const PAYMEX_FLOW = ["Sourcing", "Cotización", "Orden", "Pago", "Documentación", "Transporte", "Aduana", "Entrega", "Conciliación"];

export const PAYMEX_MODULES: { nombre: string; desc: string; estado: "existente (declarado)" | "demo" | "concepto" | "pendiente" }[] = [
  { nombre: "Pay Mex", desc: "Sourcing, importación, distribución y comercio B2B", estado: "existente (declarado)" },
  { nombre: "Global Sourcing", desc: "Proveedores de China y Vietnam", estado: "existente (declarado)" },
  { nombre: "Logistics / Customs", desc: "Coordinación y preparación documental con revisión de especialistas autorizados", estado: "demo" },
  { nombre: "Solution", desc: "Digitalización de PyMEs, integración de datos, MDM y gobernanza", estado: "demo" },
  { nombre: "Trend Intelligence", desc: "Tendencias de demanda y señales sociales", estado: "concepto" },
  { nombre: "FX Guardian", desc: "Escenarios de divisas y coberturas. No elimina el riesgo cambiario", estado: "concepto" },
  { nombre: "Safe", desc: "Análisis de riesgo de importación. No es aseguradora ni póliza", estado: "concepto" },
  { nombre: "Distribution", desc: "Red de distribuidores y minoristas", estado: "concepto" },
  { nombre: "Bank", desc: "Concepto de servicios financieros. No es banco autorizado", estado: "pendiente" },
];

export const FOUNDER_CLAIMS: Fact[] = [
  { label: "Usuarios activos", value: "52 usuarios activos validados manualmente en Pay Mex / entorno Holtmont. Información interna no auditada.", ev: "fundador" },
  { label: "Holtmont", value: "Habría pagado USD 200,000 durante 5 meses por desarrollo de software a la medida. Es un servicio de desarrollo: no es ARR ni cliente recurrente de Pay Mex. Respaldo documental pendiente.", ev: "fundador" },
  { label: "Demo Kiilonova Liverpool", value: "Demostración con atributos de catálogo y logística (escenarios SAP, Commerce Tools, PIM, OMS). Clasificar como simulación, piloto o cliente.", ev: "fundador" },
];

export const METRIC_DEFS: { term: string; def: string; formula?: string }[] = [
  { term: "MRR", def: "Ingreso recurrente mensual." },
  { term: "ARR", def: "Ingreso recurrente anualizado.", formula: "ARR = MRR × 12" },
  { term: "CAC", def: "Costo comercial y de marketing atribuible entre nuevos clientes.", formula: "CAC = gasto atribuible / nuevos clientes" },
  { term: "LTV", def: "Margen bruto esperado por cliente durante la relación.", formula: "LTV = ARPA × margen / churn" },
  { term: "LTV/CAC", def: "Valor de vida contra costo de adquisición. Rango de gestión típico: ≥ 3." },
  { term: "Churn", def: "Tasa de pérdida de clientes o ingresos en un periodo." },
  { term: "Gross margin", def: "Ingresos menos costos directos de entrega, entre ingresos." },
  { term: "Payback CAC", def: "Meses para recuperar el CAC con margen bruto.", formula: "Payback = CAC / (ARPA × margen)" },
  { term: "NRR", def: "Retención neta de ingresos, incluye expansión y contracción." },
  { term: "PMF", def: "Evidencia repetida de que un segmento compra, usa y renueva porque el producto resuelve un problema relevante." },
  { term: "Product-Channel Fit", def: "Un canal consigue clientes adecuados de forma repetida y con economía viable." },
  { term: "Pilot-to-paid", def: "Porcentaje de pilotos que se convierten en contratos pagados." },
];

export const ROADMAP: { fase: string; dias: string; entregable: string; responsable: string; costo: string; metrica: string; semaforo: "verde" | "amarillo" | "rojo" }[] = [
  { fase: "Descubrimiento", dias: "1–15", entregable: "Mapa de sistemas, datos de prueba, permisos, métricas y criterios de éxito", responsable: "Fundador + Gerardo", costo: "Hipótesis: USD 5K", metrica: "Criterios de éxito firmados", semaforo: "amarillo" },
  { fase: "Prototipo", dias: "16–30", entregable: "RiskGuard y QuantBrain con datos históricos o sintéticos etiquetados", responsable: "CTO Kiilonova", costo: "Hipótesis: USD 15K", metrica: "Flujo completo demostrado", semaforo: "rojo" },
  { fase: "Validación", dias: "31–60", entregable: "Pruebas fuera de muestra, benchmarks, explicabilidad, costo, seguridad, revisión de usuarios", responsable: "Kiilonova + usuario BitInvestment", costo: "Hipótesis: USD 20K", metrica: "Benchmark y revisión de seguridad", semaforo: "rojo" },
  { fase: "Piloto controlado", dias: "61–90", entregable: "Informe de resultados, go/no-go, presupuesto y términos comerciales", responsable: "Comité conjunto", costo: "Hipótesis: USD 20K", metrica: "Decisión documentada", semaforo: "rojo" },
];

export const DATA_ROOM: { doc: string; estado: "disponible" | "pendiente de incorporar" }[] = [
  { doc: "Arquitectura técnica Kiilonova", estado: "pendiente de incorporar" },
  { doc: "Demo Kiilonova Liverpool (grabación)", estado: "pendiente de incorporar" },
  { doc: "Benchmarks de Rust (latencia, CPU, memoria)", estado: "pendiente de incorporar" },
  { doc: "Contratos y facturas Holtmont", estado: "pendiente de incorporar" },
  { doc: "Titularidad de propiedad intelectual", estado: "pendiente de incorporar" },
  { doc: "Política de seguridad y permisos de agentes", estado: "pendiente de incorporar" },
  { doc: "Métricas de usuarios Pay Mex (52 declarados)", estado: "pendiente de incorporar" },
  { doc: "Esta propuesta interactiva", estado: "disponible" },
];

export const DISCOVERY: string[] = [
  "¿Qué productos están hoy en producción y cuáles siguen en desarrollo?",
  "¿Qué fuentes de datos y sistemas utilizan?",
  "¿Cuáles son los cuellos de botella más costosos?",
  "¿Qué tareas de research y riesgo siguen siendo manuales?",
  "¿Qué benchmarks de latencia, precisión y disponibilidad necesitan?",
  "¿Qué políticas de seguridad y compliance deben cumplirse?",
  "¿Qué integración sería más valiosa para un piloto de 90 días?",
  "¿Quién sería el usuario y quién aprobaría el presupuesto?",
  "¿Prefiere comprar licencia, contratar desarrollo, crear joint venture o invertir en una spinout?",
  "¿Qué derechos de IP y exclusividad serían aceptables?",
  "¿Qué evidencia necesitaría para invertir?",
];

export const ALLIANCE_OPTIONS: { opcion: string; desc: string; recomendado?: boolean }[] = [
  { opcion: "Piloto pagado", desc: "Alcance cerrado de 90 días con criterios de éxito y propiedad intelectual definida.", recomendado: true },
  { opcion: "Licencia", desc: "BitInvestment paga por usar módulos de Kiilonova; la IP sigue en Kiilonova." },
  { opcion: "Acuerdo comercial", desc: "Reventa o referencia con comisión." },
  { opcion: "Joint venture", desc: "Entidad conjunta para una tesis específica." },
  { opcion: "Spinout", desc: "Una tesis se separa como empresa con capital propio." },
  { opcion: "Inversión directa", desc: "Equity en Kiilonova o Pay Mex tras due diligence." },
];

export const BUILD_VS: { via: string; pros: string; contras: string }[] = [
  { via: "Construir internamente", pros: "Control total de IP y roadmap.", contras: "Contratar equipo, 12+ meses, riesgo de ejecución propio." },
  { via: "Licenciar Kiilonova", pros: "Arranque en semanas; costo variable.", contras: "Dependencia de proveedor; negociar exclusividad." },
  { via: "Invertir en spinout", pros: "Upside de equity y foco dedicado.", contras: "Dilución, gobierno y due diligence." },
];

export const CORE_COPY =
  "Gerardo, no venimos a venderte otro chatbot. Venimos a proponerte una infraestructura que pueda convertirse en productos financieros y comerciales concretos. Kiilonova aporta el motor semántico y la orquestación de agentes; Pay Mex aporta operaciones reales de comercio internacional; y BitInvestment puede ser un socio de validación para las aplicaciones financieras. Primero medimos, luego cobramos y después escalamos. Sin vender humo: código, evidencia, clientes y números.";

export const THESIS =
  "BitInvestment podría validar inteligencia financiera con Kiilonova y, a través de Pay Mex, extender esa infraestructura a operaciones de comercio internacional. Una misma base tecnológica puede servir a varios mercados, pero cada producto debe demostrar su propio cliente, precio, canal y economía unitaria.";

export const LAYERS: { capa: string; marca: string; items: string[] }[] = [
  { capa: "Capa 1", marca: "BITINVESTMENT · Financial Intelligence", items: ["QuantBrain", "RiskGuard", "Strategy Forge", "Portfolio Architect", "OnChain Intelligence", "Event Horizon", "Derivatives Lab"] },
  { capa: "Capa 2", marca: "KIILONOVA · Shared Technology", items: ["Rust runtime", "ROOT/C++ analytics", "Motor semántico", "Agentes recursivos", "Gobernanza", "Trazabilidad", "Evaluación"] },
  { capa: "Capa 3", marca: "PAY MEX · Real Economy", items: ["Global Sourcing", "Logistics", "Customs", "Distribution", "Trend Intelligence", "FX Guardian", "Safe"] },
];
