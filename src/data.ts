/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Goal, Requirement, WbsItem, GanttItem, TeamRole, AiFeature, ViabilityFactor, RiskItem, RoadmapItem, TechLayer, NextStep } from './types';

export const METRICS = {
  plazoTotal: "40 Semanas",
  modulos: "7 REQ",
  equipo: "6 + IA",
  entregables: "17 WBS"
};

export const GOALS: Goal[] = [
  { id: "OBJ-1", objective: "Seguimiento GPS en tiempo real de toda la flota", priority: "Alta", metric: "100% flota geolocalizada (0% actual)" },
  { id: "OBJ-2", objective: "Reducir consultas por correo y llamadas", priority: "Media", metric: "15% ratio consultas/pedidos (40% actual)" },
  { id: "OBJ-3", objective: "Optimizar rutas de distribución de paquetes", priority: "Media", metric: "1.1 km/destino (1.6 km/destino actual)" },
  { id: "OBJ-4", objective: "Agilizar proceso de devoluciones al almacén", priority: "Media", metric: "24 hs resolución (72 hs actual)" },
  { id: "OBJ-5", objective: "Reducir entregas fallidas por ausencia del cliente", priority: "Alta", metric: "5% visitas fallidas (18% actual)" }
];

export const REQUIREMENTS: Requirement[] = [
  { id: "REQ-01", func: "Ingesta GPS en tiempo real (WebSockets/MQTT)", priority: "Alta", estimation: "8.5 días" },
  { id: "REQ-02", func: "Dashboard de monitoreo de flota (mapa interactivo)", priority: "Alta", estimation: "5.0 días" },
  { id: "REQ-03", func: "Portal de seguimiento + FAQ + Chatbot IA", priority: "Alta", estimation: "15.0 días" },
  { id: "REQ-04", func: "Motor VRP de optimización de rutas (n destinos × m camiones)", priority: "Alta", estimation: "19.0 días" },
  { id: "REQ-05", func: "Portal autogestión de devoluciones + etiquetas automáticas", priority: "Media", estimation: "8.5 días" },
  { id: "REQ-06", func: "Notificaciones WhatsApp de confirmación/reprogramación", priority: "Alta", estimation: "6.0 días" },
  { id: "REQ-07", func: "Reprogramación 1-Clic + actualización dinámica App repartidor", priority: "Alta", estimation: "9.0 días" }
];

export const WBS_ITEMS: WbsItem[] = [
  { id: "1.0", description: "GESTIÓN DEL PROYECTO", effort: "–", responsible: "–", level: 1 },
  { id: "1.1", description: "Planificación y Alcance", effort: "5 días", responsible: "PM", level: 2 },
  { id: "1.1.1", description: "Definición del alcance y restricciones", effort: "2 días", responsible: "PM + Arquitecto", level: 3 },
  { id: "1.1.2", description: "Plan de gestión de riesgos", effort: "2 días", responsible: "PM", level: 3 },
  { id: "1.1.3", description: "Acta de inicio (Project Charter)", effort: "1 día", responsible: "PM", level: 3 },
  { id: "1.2", description: "Documentación técnica", effort: "4 días", responsible: "PM + Dev", level: 2 },
  { id: "1.2.1", description: "Confección WBS y diccionario", effort: "2 días", responsible: "PM", level: 3 },
  { id: "1.2.2", description: "Plan de comunicaciones del proyecto", effort: "1 día", responsible: "PM", level: 3 },
  { id: "1.2.3", description: "Aprobación de stakeholders", effort: "1 día", responsible: "PM", level: 3 },
  
  { id: "2.0", description: "INFRAESTRUCTURA GPS / BACKEND", effort: "–", responsible: "–", level: 1 },
  { id: "2.1", description: "Hardware GPS / Chips de geolocalización", effort: "8 días", responsible: "Esp. GIS", level: 2 },
  { id: "2.1.1", description: "Adquisición y prueba de chips GPS IoT", effort: "4 días", responsible: "Esp. GIS", level: 3 },
  { id: "2.1.2", description: "Instalación en flota de camiones", effort: "4 días", responsible: "Esp. GIS", level: 3 },
  { id: "2.2", description: "Backend & API REST", effort: "12 días", responsible: "Dev Backend", level: 2 },
  { id: "2.2.1", description: "Endpoint WebSocket/MQTT para ingesta GPS", effort: "5 días", responsible: "Dev Backend", level: 3 },
  { id: "2.2.2", description: "API REST de gestión de pedidos", effort: "5 días", responsible: "Dev Backend", level: 3 },
  { id: "2.2.3", description: "Autenticación JWT & RBAC de roles", effort: "2 días", responsible: "Dev Backend", level: 3 },
  { id: "2.3", description: "Base de Datos Espacial (PostGIS)", effort: "8 días", responsible: "Dev Backend + Arquitecto", level: 2 },
  { id: "2.3.1", description: "Diseño del modelo de datos geoespacial", effort: "3 días", responsible: "Arquitecto", level: 3 },
  { id: "2.3.2", description: "Implementación y consultas de proximidad", effort: "5 días", responsible: "Dev Backend", level: 3 },

  { id: "3.0", description: "INTERFACES DE USUARIO", effort: "–", responsible: "–", level: 1 },
  { id: "3.1", description: "Portal de Seguimiento del Comprador", effort: "10 días", responsible: "Dev Frontend", level: 2 },
  { id: "3.1.1", description: "UI pública de tracking por número de pedido", effort: "5 días", responsible: "Dev Frontend", level: 3 },
  { id: "3.1.2", description: "Flujo de Reprogramación en 1 Clic", effort: "5 días", responsible: "Dev Frontend + Backend", level: 3 },
  { id: "3.2", description: "Dashboard Operativo (Mapa de Flota)", effort: "10 días", responsible: "Dev Frontend", level: 2 },
  { id: "3.2.1", description: "Mapa interactivo con posición GPS en tiempo real", effort: "6 días", responsible: "Dev Frontend", level: 3 },
  { id: "3.2.2", description: "Panel de métricas logísticas (KPIs)", effort: "4 días", responsible: "Dev Frontend + Data Sci.", level: 3 },
  { id: "3.3", description: "Aplicación Móvil del Repartidor", effort: "12 días", responsible: "Dev Frontend", level: 2 },
  { id: "3.3.1", description: "Interfaz de ruta activa con actualización dinámica", effort: "7 días", responsible: "Dev Frontend", level: 3 },
  { id: "3.3.2", description: "Modo oscuro (Dark Theme) y optimización de cabina", effort: "5 días", responsible: "Dev Frontend", level: 3 },
  { id: "3.4", description: "Módulo FAQ & Chatbot con IA", effort: "15 días", responsible: "Dev Backend + IA", level: 2 },
  { id: "3.4.1", description: "Módulo de preguntas frecuentes (CMS)", effort: "4 días", responsible: "Dev Frontend", level: 3 },
  { id: "3.4.2", description: "Integración de Chatbot IA para soporte", effort: "11 días", responsible: "Dev Backend + IA", level: 3 },

  { id: "4.0", description: "LÓGICA DE NEGOCIO", effort: "–", responsible: "–", level: 1 },
  { id: "4.1", description: "Motor VRP – Optimización de Rutas", effort: "19 días", responsible: "Data Scientist", level: 2 },
  { id: "4.1.1", description: "Investigación y selección de algoritmo VRP", effort: "5 días", responsible: "Data Sci. + IA", level: 3 },
  { id: "4.1.2", description: "Implementación del motor de ruteo (n×m)", effort: "9 días", responsible: "Data Scientist", level: 3 },
  { id: "4.1.3", description: "Integración con App del repartidor (recálculo <5s)", effort: "5  días", responsible: "Dev Backend + Data Sci.", level: 3 },
  { id: "4.2", description: "Sistema de Notificaciones WhatsApp", effort: "10 días", responsible: "Dev Backend", level: 2 },
  { id: "4.2.1", description: "Integración con API de WhatsApp Business", effort: "5 días", responsible: "Dev Backend", level: 3 },
  { id: "4.2.2", description: "Motor de notificaciones automáticas", effort: "5  días", responsible: "Dev Backend", level: 3 },
  { id: "4.3", description: "Portal de Autogestión de Devoluciones", effort: "8 días", responsible: "Dev Full-Stack", level: 2 },
  { id: "4.3.1", description: "Flujo de solicitud de devolución en UI comprador", effort: "4 días", responsible: "Dev Frontend", level: 3 },
  { id: "4.3.2", description: "Generador automático de etiquetas PDF", effort: "4 días", responsible: "Dev Backend", level: 3 },
  { id: "4.4", description: "Módulo de Analítica Logística", effort: "8 días", responsible: "Data Scientist", level: 2 },
  { id: "4.4.1", description: "Dashboard de KPIs: visitas fallidas, devoluciones", effort: "4 días", responsible: "Data Sci.", level: 3 },
  { id: "4.4.2", description: "Reportes exportables y alertas automáticas", effort: "4 días", responsible: "Data Sci. + Backend", level: 3 },

  { id: "5.0", description: "CALIDAD Y DESPLIEGUE", effort: "–", responsible: "–", level: 1 },
  { id: "5.1", description: "Testing & QA", effort: "8 días", responsible: "QA Engineer", level: 2 },
  { id: "5.1.1", description: "Plan de pruebas y casos de test", effort: "2 días", responsible: "QA", level: 3 },
  { id: "5.1.2", description: "Pruebas de integración y regresión", effort: "4 días", responsible: "QA + Dev", level: 3 },
  { id: "5.1.3", description: "Pruebas de carga y performance (RNF)", effort: "2 días", responsible: "QA + DevOps", level: 3 },
  { id: "5.2", description: "Deploy CI/CD y Capacitación", effort: "6 días", responsible: "DevOps + PM", level: 2 },
  { id: "5.2.1", description: "Pipeline CI/CD en producción", effort: "3 días", responsible: "DevOps", level: 3 },
  { id: "5.2.2", description: "Capacitación al equipo operativo de la empresa", effort: "2 días", responsible: "PM", level: 3 },
  { id: "5.2.3", description: "Documentación de usuario final y cierre", effort: "1 día", responsible: "PM", level: 3 }
];

export const GANTT_ITEMS: GanttItem[] = [
  { name: "GPS Hardware", start: 1, duration: 8, end: 9, predecessors: "–", critical: true },
  { name: "Backend API", start: 6, duration: 12, end: 18, predecessors: "GPS Hardware", critical: true },
  { name: "BD Espacial", start: 9, duration: 8, end: 17, predecessors: "Backend API", critical: false },
  { name: "Motor VRP", start: 11, duration: 19, end: 30, predecessors: "Backend API", critical: true },
  { name: "Portal Comprador", start: 13, duration: 10, end: 23, predecessors: "Backend API", critical: true },
  { name: "App Repartidor", start: 19, duration: 12, end: 31, predecessors: "Portal Comp. + VRP", critical: true },
  { name: "Chatbot IA", start: 16, duration: 15, end: 31, predecessors: "Backend API", critical: true },
  { name: "Notif. WhatsApp", start: 21, duration: 10, end: 31, predecessors: "Backend API + Portal", critical: false },
  { name: "Devoluciones", start: 23, duration: 8, end: 31, predecessors: "Portal Comp. + VRP", critical: false },
  { name: "Testing & QA", start: 29, duration: 8, end: 37, predecessors: "App + Chatbot", critical: true },
  { name: "Deploy / Cierre", start: 34, duration: 6, end: 40, predecessors: "Testing & QA", critical: true }
];

export const TEAM_ROLES: TeamRole[] = [
  { role: "Project Manager", professional: "Luis R.", responsibilities: "Coordinación, comunicación, gestión de riesgos, documentación WBS/Gantt", iaInteraction: "Usa IA para generación de docs y estimaciones Delphi" },
  { role: "Arquitecto de Software", professional: "Ana M.", responsibilities: "Diseño de arquitectura, BD espacial, decisiones tecnológicas, revisión de RF/RNF", iaInteraction: "Code review asistido, análisis de patrones" },
  { role: "Dev Backend (Python/Node)", professional: "Carlos P.", responsibilities: "API REST, WebSockets, motor VRP, notificaciones WhatsApp, Auth JWT", iaInteraction: "Autocomplete de código, debugging asistido" },
  { role: "Dev Frontend (React/App)", professional: "Maria L.", responsibilities: "Portal comprador, dashboard operativo, App repartidor (móvil), UX/UI", iaInteraction: "Generación de componentes, accesibilidad UI" },
  { role: "Data Scientist / GIS", professional: "Juan T.", responsibilities: "Algoritmo VRP, análisis geoespacial, dashboards KPI, integración GPS", iaInteraction: "Asistencia en modelado VRP, análisis de datos" },
  { role: "QA & Seguridad", professional: "Sofia V.", responsibilities: "Plan de pruebas, tests de carga, seguridad RBAC/RLS/TLS, CI/CD", iaInteraction: "Generación automática de casos de test" },
  { role: "[AI] Agente IA (Claude / GPT-4o)", professional: "IA Orquestador", responsibilities: "Redacción técnica, review de código, estimaciones, testing automático, chatbot del producto", iaInteraction: "ACTÚA COMO PARTICIPANTE TRANSVERSAL del equipo" }
];

export const SPECIFIC_AI_ROLES: AiFeature[] = [
  { tag: "[Doc] Documentación Automatizada", title: "Documentación Automatizada", description: "Genera borradores de documentos técnicos, especificaciones de API, informes de avance y actas de reuniones. Reduce hasta un 60% el tiempo dedicado a documentación manual." },
  { tag: "[KPI] Revisión y Análisis de Código", title: "Revisión y Análisis de Código", description: "Realiza code review continuo, identifica antipatrones, sugiere refactorizaciones y detecta vulnerabilidades de seguridad en tiempo real durante el desarrollo." },
  { tag: "[QA] Testing Automatizado", title: "Testing Automatizado", description: "Genera automáticamente casos de prueba unitaria e integración a partir de los requerimientos funcionales, aumentando la cobertura de tests y reduciendo el tiempo de QA manual." },
  { tag: "[Est] Estimación de Esfuerzo", title: "Estimación de Esfuerzo", description: "Asiste en el proceso Wideband Delphi proporcionando estimaciones iniciales basadas en proyectos similares, detecta outliers en las rondas de consenso y consolida el documento de estimación final." },
  { tag: "[+] Chatbot del Producto", title: "Chatbot del Producto", description: "Opera como el motor del chatbot de atención al comprador integrado en el portal de seguimiento de la plataforma, respondiendo consultas frecuentes y procesando solicitudes de reprogramación 24/7." }
];

export const VIABILITY_FACTORS: ViabilityFactor[] = [
  { factor: "Tamaño de la solución", level: "Medio", impact: "Sistema multi-módulo con integraciones complejas" },
  { factor: "Grado de criticidad", level: "Medio", impact: "Afecta operaciones diarias de entrega" },
  { factor: "Grado de complejidad técnica", level: "ALTO", impact: "VRP, IoT GPS, IA chatbot, BD geoespacial – tecnologías avanzadas" },
  { factor: "Grado de especificación", level: "ALTO", impact: "RF y RNF bien definidos con métricas cuantificables" },
  { factor: "Disponibilidad de recursos tecnológicos", level: "ALTO", impact: "Infraestructura cloud disponible, sin restricciones presupuestarias" },
  { factor: "Experiencia en problemas similares", level: "NO", impact: "Requiere curva de aprendizaje en VRP e IA → margen adicional en estimaciones" },
  { factor: "Disponibilidad de recurso humano", level: "SÍ", impact: "Equipo conformado; perfil IA/VRP cubierto por Data Scientist + Agente IA" },
  { factor: "Capacidad económica/financiera", level: "SÍ", impact: "Empresa con recursos suficientes para encarar el proyecto íntegro" }
];

export const RISKS: RiskItem[] = [
  { level: "ALTO", risk: "Curva de aprendizaje en VRP & IA", description: "Sin experiencia previa en algoritmos de ruteo e IA", mitigation: "Margen +30% en estimaciones de REQ-03 y REQ-04. Agente IA asiste al Data Scientist." },
  { level: "MEDIO", risk: "Latencia del sistema GPS (<2s RNF)", description: "Riesgo de degradación en picos de tráfico IoT", mitigation: "Arquitectura auto-escalable serverless. Pruebas de carga obligatorias (REQ QA)." },
  { level: "MEDIO", risk: "Dependencia de API de terceros (WhatsApp, Maps)", description: "Caídas del proveedor pueden impactar funcionalidades clave", mitigation: "Implementar Graceful Degradation (RNF-5). Fallback en texto plano para el portal." },
  { level: "BAJO", risk: "Resistencia al cambio del personal operativo", description: "Conductores y despachadores pueden rechazar adopción del sistema", mitigation: "Plan de capacitación en las 2 últimas semanas. UX mobile-first y dark mode." }
];

export interface BusinessCase {
  problem: string;
  solution: string;
  benefit: string;
}

export const BUSINESS_CASES: BusinessCase[] = [
  { problem: "18% de entregas fallidas por ausencia del cliente", solution: "Notificaciones WhatsApp + Reprogramación 1-Clic", benefit: "Reducción al 5% (−72% de fallas)" },
  { problem: "72 hs promedio para resolver una devolución", solution: "Portal de autogestión + asignación automática al camión más cercano", benefit: "Resolución en 24 hs (3x más rápido)" },
  { problem: "40% de pedidos generan consultas por llamada/correo", solution: "Portal de tracking público + Chatbot IA con FAQ", benefit: "Reducción al 15% (−62% de consultas)" },
  { problem: "1.6 km promedio por destino visitado (ineficiencia de ruta)", solution: "Algoritmo VRP de optimización para n destinos y m camiones", benefit: "Meta: 1.1 km/destino (−31% de recorrido)" }
];

export const ROADMAP_ITEMS: RoadmapItem[] = [
  { period: "MES 1-2", milestone: "Infraestructura Base", deliverable: "GPS en camiones, BD espacial, API REST basica", status: "OK" },
  { period: "MES 3-4", milestone: "Backend Completo", deliverable: "WebSockets IoT, Auth RBAC, motor VRP v1", status: "OK" },
  { period: "MES 4-6", milestone: "Frontend & UX", deliverable: "Portal comprador, Dashboard operativo, App repartidor", status: "OK" },
  { period: "MES 5-8", milestone: "Chatbot IA & WhatsApp", deliverable: "Chatbot con LLM integrado, notificaciones automatica, devoluciones", status: "OK" },
  { period: "MES 7-9", milestone: "Integracion y Pruebas", deliverable: "QA integrado, pruebas de carga (latencia <2s GPS, VRP <5s)", status: "OK" },
  { period: "MES 9-10", milestone: "Deploy & Capacitacion", deliverable: "Produccion CI/CD, entrenamiento al equipo operativo, entrega final", status: "LAUN CH" }
];

export const TECH_LAYERS: TechLayer[] = [
  { layer: "IoT / Hardware", tech: "Chips GPS LTE-M / NB-IoT + MQTT", justification: "Protocolo de bajo consumo para transmisión continua de coordenadas de la flota" },
  { layer: "Backend / API", tech: "Node.js + Python (FastAPI) + WebSockets", justification: "WebSockets garantizan latencia <2s RNF; FastAPI para el motor VRP y ML" },
  { layer: "Base de Datos", tech: "PostgreSQL + PostGIS (extensión geoespacial)", justification: "Consultas de proximidad y almacenamiento de trayectorias históricas en tiempo real" },
  { layer: "Frontend Web", tech: "React.js + Mapbox GL / Leaflet", justification: "SPA responsive para portal comprador y dashboard operativo; Mobile-First" },
  { layer: "App Móvil", tech: "React Native (iOS + Android)", justification: "Código compartido para la app del repartidor; actualización de ruta en tiempo real" },
  { layer: "IA / Chatbot", tech: "LLM (GPT-4o / Claude) + LangChain + RAG", justification: "Chatbot contextual que consulta el estado real de pedidos con RAG sobre la BD" },
  { layer: "Infraestructura", tech: "AWS / GCP Serverless + Kubernetes (auto-scaling)", justification: "Escalabilidad automática ante picos (Hot Sale) sin intervención manual" },
  { layer: "Seguridad", tech: "JWT + RBAC + TLS 1.3 + Webhook HMAC", justification: "RLS en BD: cada cliente accede únicamente a su propio envío por número de tracking" }
];

export const CONCLUSIONS: string[] = [
  "El proyecto es técnicamente viable con la infraestructura y capacidad financiera disponibles de la empresa, aunque requiere atención especial a la curva de aprendizaje en VRP e IA.",
  "La integración de un Agente de IA como participante activo del equipo reduce significativamente los tiempos de documentación, testing y estimación, compensando parcialmente la falta de experiencia previa del equipo en algoritmos de ruteo.",
  "La Ruta Crítica del proyecto pasa por GPS → Backend API → Motor VRP → App Repartidor → QA → Deploy. Cualquier retraso en estos módulos impactará directamente en la fecha de entrega.",
  "Las estimaciones Wideband Delphi consensuadas (71 días/hombre en total) incluyen un margen del 30% para los REQ más complejos (Chatbot IA y VRP) dado que el equipo no cuenta con experiencia previa en esos dominios.",
  "Se recomienda iniciar de inmediato con la adquisición de hardware GPS (camino crítico) y la configuración del entorno de desarrollo para no comprometer la fecha de entrega en el mes 10."
];

export const NEXT_STEPS: NextStep[] = [
  { date: "Semana 1", action: "Firma del Project Charter y constitución formal del equipo de proyecto" },
  { date: "Semana 1–2", action: "Proceso de licitación/compra de chips GPS LTE-M para la flota completa" },
  { date: "Semana 2", action: "Configuración del entorno de desarrollo, repositorios y pipeline CI/CD base" },
  { date: "Semana 3", action: "Kick-off técnico: definición de arquitectura y primeros sprints del backend" },
  { date: "Semana 4", action: "Primera revisión de avance con stakeholders y directivos de la empresa" }
];
