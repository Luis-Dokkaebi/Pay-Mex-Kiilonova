// Pantallas de la app y textos del panel ejecutivo (desktop).

export type ScreenId =
  | "home"
  | "gerardo"
  | "kiilonova"
  | "paymex"
  | "pains"
  | "startups"
  | "startup"
  | "committee"
  | "thesis"
  | "metrics"
  | "roadmap"
  | "dataroom"
  | "sources"
  | "meeting";

export interface NavState {
  screen: ScreenId;
  startupId?: string;
  focus?: "tesis" | "presupuesto" | "comite";
}

export type Navigate = (next: NavState) => void;

export const TITLES: Readonly<Record<ScreenId, string>> = {
  home: "Executive Brief",
  gerardo: "Gerardo & BitInvestment",
  kiilonova: "Kiilonova",
  paymex: "Pay Mex",
  pains: "Hipótesis de dolor",
  startups: "22 Startups",
  startup: "Ficha de tesis",
  committee: "Investment Committee",
  thesis: "Tesis de inversión",
  metrics: "Métricas",
  roadmap: "Roadmap 90 días",
  dataroom: "Data Room",
  sources: "Fuentes y supuestos",
  meeting: "Preparar reunión",
};

export const TABS: { id: ScreenId; label: string; ico: string }[] = [
  { id: "home", label: "Inicio", ico: "◆" },
  { id: "gerardo", label: "Partes", ico: "◎" },
  { id: "pains", label: "Hipótesis", ico: "?" },
  { id: "startups", label: "Startups", ico: "▤" },
  { id: "committee", label: "Comité", ico: "⚖" },
];

export const MORE: ScreenId[] = ["kiilonova", "paymex", "thesis", "metrics", "roadmap", "dataroom", "sources", "meeting"];

export const EXEC: Readonly<Record<ScreenId, { kicker: string; title: string; body: string[] }>> = {
  home: { kicker: "Vamos al grano", title: "Una infraestructura. Dos mercados. 22 oportunidades.", body: ["Kiilonova es el motor de agentes y gobernanza. Pay Mex aplica esa base al comercio México–Asia. BitInvestment podría validar las aplicaciones financieras.", "Todo lo que ves está clasificado: hecho público, información del fundador, hipótesis, propuesta o simulación."] },
  gerardo: { kicker: "Lo que sí sabemos", title: "Solo fuentes públicas, con fecha.", body: ["El sitio de BitInvestment describe un fondo cripto con IA, fundado en 2019 (BitInvestment OU).", "Trayectoria, licencias, AUM y rendimiento no están verificados. Se preguntan en la reunión."] },
  kiilonova: { kicker: "No venimos a venderte otro chatbot", title: "Agentes que se coordinan, se evalúan y dejan evidencia.", body: ["Estados declarados por el fundador: Rust production, ROOT integrated, autoevolución recursive, evidencia internal.", "ROOT es el framework de análisis de CERN. CERN no avala ni participa en Kiilonova."] },
  paymex: { kicker: "Economía real", title: "Del proveedor en Asia a la conciliación en México.", body: ["Pay Mex conecta sourcing, pagos coordinados, logística, aduana y distribución.", "Safe no es aseguradora. Bank no es banco autorizado. FX Guardian no elimina el riesgo cambiario."] },
  pains: { kicker: "Hipótesis, no hechos", title: "Doce dolores posibles. Cero supuestos sobre BitInvestment.", body: ["Cada fila tiene la pregunta que confirma o descarta el dolor, la prueba y la métrica.", "Filtra por trading, riesgo, cripto, pagos, comercio o enterprise."] },
  startups: { kicker: "Venture building", title: "22 tesis, no 22 empresas.", body: ["Cada ficha tiene problema, cliente, producto, canal, ARR, CAC, PMF, riesgos y un recorrido de 19 hitos.", "Ningún hito está marcado como logrado: falta la evidencia."] },
  startup: { kicker: "Aquí está el problema, la solución y cómo cobra", title: "Ficha completa A–T.", body: ["Los estados de los hitos se pueden cambiar en modo demo; se guardan solo en este navegador.", "Precios, métricas y valoraciones son hipótesis."] },
  committee: { kicker: "Que los números hablen", title: "Scoring configurable y simulador de dilución.", body: ["El scoring es una opinión de trabajo. Ajusta los pesos según lo que BitInvestment valore.", "Las valoraciones no se suman: cada tesis demuestra su propia economía."] },
  thesis: { kicker: "Primero lo probamos; después lo escalamos", title: "Tres capas, una base tecnológica.", body: ["Recomendación: piloto pagado de 90 días con IP claramente definida antes de cualquier inversión."] },
  metrics: { kicker: "Definiciones", title: "MRR, ARR, CAC, LTV, PMF.", body: ["ARR = MRR × 12. $1K MRR = $12K ARR. Los objetivos son rangos de gestión, no garantías."] },
  roadmap: { kicker: "90 días", title: "Descubrimiento → prototipo → validación → piloto.", body: ["Sin cuentas reales ni operaciones financieras sin autorización formal, controles y revisión legal."] },
  dataroom: { kicker: "Sin vender humo", title: "Lo que existe y lo que falta.", body: ["Un documento que no existe aparece como «pendiente de incorporar»."] },
  sources: { kicker: "Veracidad", title: "Fuentes, información del fundador, hipótesis y simulaciones.", body: ["Agregadores secundarios nunca son la única prueba de una afirmación importante."] },
  meeting: { kicker: "Siguiente paso", title: "Agenda y preguntas para Gerardo.", body: ["Se genera un borrador descargable. No se envía ningún correo."] },
};
