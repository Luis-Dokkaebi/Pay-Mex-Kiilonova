// Recorrido del fundador: 19 hitos adaptados a cada tesis. Estados iniciales sin evidencia:
// nunca "validado" ni "logrado" por defecto.
import type { Milestone, MilestoneStatus, Startup } from "../data/types";

export const STATUS_ORDER: readonly MilestoneStatus[] = ["pendiente", "en curso", "validado", "logrado"];

export function nextStatus(s: MilestoneStatus): MilestoneStatus {
  const i = STATUS_ORDER.indexOf(s);
  return STATUS_ORDER[(i + 1) % STATUS_ORDER.length];
}

export function progress(m: readonly Milestone[]): { done: number; total: number; pct: number } {
  const done = m.filter((x) => x.estado === "logrado").length;
  return { done, total: m.length, pct: m.length === 0 ? 0 : Math.round((done / m.length) * 100) };
}

const fmt = (n: number): string => new Intl.NumberFormat("en-US").format(n);

function arrLine(mrr: number, arpa: number): string {
  const accounts = Math.ceil(mrr / arpa);
  return `Objetivo hipotético: USD ${fmt(mrr)} MRR = USD ${fmt(mrr * 12)} ARR ≈ ${accounts} cuentas a USD ${fmt(arpa)}/mes.`;
}

type Step = Omit<Milestone, "n" | "estado">;

function steps(s: Startup): Step[] {
  const a = s.eco.arpa;
  return [
    { etapa: "IDEA", titulo: "Idea: problema confirmado", detalle: `Entrevistas de descubrimiento con ${s.icp.toLowerCase()}`, evidencia: "10 entrevistas documentadas con dolor y costo actual", responsable: "Fundador", metrica: "≥6 de 10 confirman el problema y su costo", accion: "Agendar entrevistas y guion de descubrimiento" },
    { etapa: "PRODUCTO", titulo: "Producto: prototipo navegable", detalle: `Alcance mínimo: ${s.flujo.slice(0, 3).join(" → ")}`, evidencia: "Prototipo usable y grabación de sesión con usuario", responsable: "CTO Kiilonova", metrica: "Usuario completa el flujo sin ayuda", accion: "Construir el flujo mínimo con datos sintéticos" },
    { etapa: "DISTRIBUCIÓN", titulo: "Distribución: primeros prospectos", detalle: `Canal inicial: ${s.canal.inicial}`, evidencia: "Lista de 30 prospectos calificados", responsable: "Fundador", metrica: "30 prospectos con comprador identificado", accion: "Construir lista y primer mensaje" },
    { etapa: "DISTRIBUCIÓN", titulo: "Distribución: demos y feedback", detalle: "Demostraciones con el prototipo y registro de objeciones", evidencia: "Notas de 10 demos con objeciones y disposición a pagar", responsable: "Fundador", metrica: "≥3 piden piloto", accion: "Calendarizar demos" },
    { etapa: "DISTRIBUCIÓN", titulo: "Distribución: primer piloto", detalle: `Piloto: ${s.piloto.d30}`, evidencia: "Acuerdo de piloto con criterios de éxito firmados", responsable: "Fundador + cliente", metrica: "Criterios de éxito cumplidos al día 90", accion: "Redactar propuesta de piloto pagado" },
    { etapa: "$1K MRR", titulo: "$1K MRR: primeros contratos recurrentes", detalle: arrLine(1000, a), evidencia: "Facturas recurrentes cobradas", responsable: "Fundador", metrica: "USD 1,000 MRR cobrado 2 meses seguidos", accion: "Convertir piloto en contrato" },
    { etapa: "CONTRATACIÓN", titulo: `Primera contratación: ${s.primeraContratacion}`, detalle: "Solo cuando el margen y la carga de trabajo lo justifiquen", evidencia: "Carga medida > capacidad del fundador; margen cubre el costo", responsable: "Fundador", metrica: "Payback de la contratación < 12 meses", accion: "Definir perfil y presupuesto" },
    { etapa: "FUNDRAISING", titulo: "Fundraising: ronda preparada", detalle: "Métricas, uso de fondos y data room", evidencia: "Data room con métricas verificables", responsable: "Fundador", metrica: "Data room completo", accion: "Armar data room y modelo financiero" },
    { etapa: "$10K MRR", titulo: "$10K MRR", detalle: arrLine(10000, a), evidencia: "Ingresos recurrentes conciliados", responsable: "Fundador + finanzas", metrica: "USD 10,000 MRR con churn controlado", accion: "Escalar canal inicial" },
    { etapa: "PMF", titulo: "Ajuste producto-mercado", detalle: s.pmf, evidencia: "Retención, renovaciones, uso y disposición a pagar medidos", responsable: "Producto", metrica: "Retención 6 meses ≥ 80% y NRR ≥ 100%", accion: "Encuesta de PMF y análisis de cohortes" },
    { etapa: "DISTRIBUCIÓN", titulo: "Distribución: canal repetible", detalle: s.pcf, evidencia: "CAC y conversión estables por 2 trimestres", responsable: "Comercial", metrica: "LTV/CAC ≥ 3 en el canal", accion: "Documentar playbook de venta" },
    { etapa: "DISTRIBUCIÓN", titulo: "Distribución: alianzas", detalle: `Alianza objetivo: ${s.canal.alianza}`, evidencia: "Acuerdo de alianza firmado con metas", responsable: "Fundador", metrica: "≥20% de nuevas cuentas vía alianza", accion: "Proponer acuerdo de co-venta" },
    { etapa: "DISTRIBUCIÓN", titulo: "Distribución: expansión de cuentas", detalle: "Más usuarios, módulos o volumen por cuenta", evidencia: "Expansión de ingresos por cohorte", responsable: "Customer success", metrica: "NRR ≥ 110%", accion: "Plan de expansión por cuenta" },
    { etapa: "$100K MRR", titulo: "$100K MRR", detalle: arrLine(100000, a), evidencia: "Estados financieros revisados", responsable: "Finanzas", metrica: "USD 100,000 MRR", accion: "Preparar Serie A" },
    { etapa: "EQUIPO", titulo: "El equipo crece", detalle: "Contratación por función y productividad medida", evidencia: "Plan de headcount ligado a métricas", responsable: "Fundador", metrica: "Ingreso por empleado estable o creciente", accion: "Definir organigrama por función" },
    { etapa: "ENTERPRISE", titulo: "Ingresos empresariales", detalle: s.enterprise, evidencia: "Contratos enterprise firmados", responsable: "Comercial enterprise", metrica: "≥30% del ARR en cuentas enterprise", accion: "Preparar seguridad y compliance enterprise" },
    { etapa: "CONSEJO", titulo: "Consejo directivo", detalle: "Gobierno corporativo y supervisión", evidencia: "Consejo constituido con actas", responsable: "Fundadores e inversionistas", metrica: "Sesiones trimestrales", accion: "Definir estatutos y consejeros" },
    { etapa: "CONTRATACIÓN", titulo: "Más contrataciones", detalle: "Solo según economía unitaria", evidencia: "Payback CAC y margen sostenidos", responsable: "Dirección", metrica: "Margen bruto ≥ 70% tras contratar", accion: "Revisar economía unitaria antes de cada vacante" },
    { etapa: "DISTRIBUCIÓN", titulo: "Distribución: nuevos mercados", detalle: `Expansión: ${s.canal.expansion} · ${s.geo}`, evidencia: "Primeras cuentas en el nuevo segmento", responsable: "Dirección comercial", metrica: "CAC del nuevo segmento ≤ 1.5× el actual", accion: "Estudio de entrada al segmento" },
  ];
}

export function buildMilestones(s: Startup): Milestone[] {
  return steps(s).map((step, i) => ({ ...step, n: i + 1, estado: i === 0 ? "en curso" : "pendiente" }));
}
