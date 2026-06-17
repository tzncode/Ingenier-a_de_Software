/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  METRICS, GOALS, REQUIREMENTS, WBS_ITEMS, GANTT_ITEMS, TEAM_ROLES, 
  SPECIFIC_AI_ROLES, VIABILITY_FACTORS, RISKS, BUSINESS_CASES, ROADMAP_ITEMS, TECH_LAYERS, CONCLUSIONS, NEXT_STEPS 
} from '../data';
import { Goal, Requirement, WbsItem, TeamRole, ViabilityFactor, RiskItem } from '../types';
import WbsDiagram from './WbsDiagram';
import GanttChart from './GanttChart';
import CpmDiagram from './CpmDiagram';
import TeamDiagram from './TeamDiagram';
import { FileText, Printer, ChevronRight, HelpCircle, CheckCircle, AlertTriangle, Layers, Award, ShieldAlert, Cpu } from 'lucide-react';

export default function DocumentLayout() {
  const [activeSection, setActiveSection] = useState<string>("sec-welcome");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const sections = [
    { id: "sec-welcome", title: "Portada", num: "0" },
    { id: "sec-desc", title: "1. Descripción del Proyecto", num: "1" },
    { id: "sec-wbs", title: "2. WBS & Tabla de Desglose", num: "2" },
    { id: "sec-gantt", title: "3. Diagrama de Gantt", num: "3" },
    { id: "sec-cpm", title: "4. Camino Crítico (CPM)", num: "4" },
    { id: "sec-team", title: "5. Modelo de Equipo & IA", num: "5" },
    { id: "sec-risk", title: "6. Análisis de Riesgos", num: "6" },
    { id: "sec-exec", title: "7. Presentación Ejecutiva", num: "7" },
    { id: "sec-export", title: "8. Exportar a PDF", num: "8" }
  ];

  const handlePrint = () => {
    window.print();
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredWbsItems = WBS_ITEMS.filter(item => 
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.id.includes(searchTerm) ||
    item.responsible.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
      
      {/* Sidebar navigation list (Left, desktop sticky) - Artistic Editorial Style */}
      <div className="lg:col-span-3 lg:sticky lg:top-24 gap-4 flex flex-col no-print">
        <div className="bg-white border border-black/10 rounded-sm p-4 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-black/5">
            <FileText className="w-4 h-4 text-rose-600" />
            <span className="font-serif font-bold text-xs uppercase tracking-wider text-[#1a1a1a]">Secciones del Reporte</span>
          </div>

          <nav className="space-y-1">
            {sections.map((sec) => (
              <button
                key={sec.id}
                id={`nav_${sec.id}`}
                onClick={() => scrollToSection(sec.id)}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-none text-left text-xs font-semibold tracking-wide transition-all border-l-2 ${
                  activeSection === sec.id 
                  ? 'bg-[#1a1a1a] text-white border-rose-600 font-bold' 
                  : 'text-[#1a1a1a]/70 border-transparent hover:bg-black/5 hover:text-[#1a1a1a]'
                }`}
              >
                <span>{sec.title}</span>
                <ChevronRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </nav>

          <button 
            id="btn_print_document"
            onClick={handlePrint}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white rounded-none py-2 text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            Imprimir Reporte (A4)
          </button>
        </div>

        {/* Brand stamp Info card - Artistic Ink highlight */}
        <div className="bg-[#1a1a1a] border border-black/10 rounded-none p-4 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 bg-rose-600/10 rounded-full blur-2xl"></div>
          <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-rose-500">Entrega de Cátedra • G1</p>
          <h5 className="font-serif italic font-bold text-sm mt-1">Ingeniería de Software II</h5>
          <p className="text-[10px] text-white/70 mt-1 leading-relaxed">Cátedra de Gestión Estratégica de Proyectos Tecnológicos. Planificación Logística</p>
          <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
            <span className="text-[9px] uppercase tracking-wider text-rose-500">Grupo 1</span>
            <span className="text-[9px] text-white/30">•</span>
            <span className="text-[9px] uppercase tracking-wider text-white/60">Período 2025 - 2026</span>
          </div>
        </div>
      </div>

      {/* Pages Container (Center/Right, lg col-span-9) */}
      <div className="lg:col-span-9 space-y-12">
        
        {/* ================= PAGE 1: PORTADA ================= */}
        <section 
          id="sec-welcome" 
          className="print-page bg-white border-[12px] border-[#EAEAE6] rounded-sm text-[#1a1a1a] p-8 md:p-16 min-h-[640px] flex flex-col justify-between relative shadow-sm overflow-hidden"
        >
          {/* Circular abstract art background represent WBS badge - Artistic style */}
          <div className="absolute top-1/2 right-12 -translate-y-1/2 w-80 h-80 flex items-center justify-center pointer-events-none opacity-20 md:opacity-100">
            <div className="w-64 h-64 rounded-full border-[10px] border-rose-600/15 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border-[20px] border-rose-600/85 flex items-center justify-center">
                <span className="text-xl font-serif italic font-bold tracking-[0.1em] text-[#1a1a1a]">Logística</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 relative z-10">
            <div className="h-2 bg-rose-600 w-full mb-10"></div>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-rose-600">CONFIDENTIAL REPORT / G1-2025</p>
            <h1 className="font-serif italic font-light text-5xl md:text-6xl text-[#1a1a1a] leading-tight tracking-tight mt-4 max-w-xl">
              Estructura de Desglose <span className="font-bold not-italic">de Trabajo</span>
            </h1>
            <h2 className="font-serif italic text-base md:text-lg text-[#1a1a1a]/80 mt-4 max-w-xl leading-relaxed">
              Proyecto: Sistema de Seguimiento y Trazabilidad Logística
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 border-t border-black/10 mt-12 relative z-10 bg-[#F4F4F1]/70 p-5 rounded-xs">
            <div>
              <span className="text-black/50 text-[9px] tracking-wider block uppercase font-bold">Cátedra</span>
              <span className="font-serif italic font-bold text-xs text-[#1a1a1a]">Ing. de Software II</span>
            </div>
            <div>
              <span className="text-black/50 text-[9px] tracking-wider block uppercase font-bold">Equipo</span>
              <span className="font-serif italic font-bold text-xs text-[#1a1a1a]">Grupo 1</span>
            </div>
            <div>
              <span className="text-black/50 text-[9px] tracking-wider block uppercase font-bold">Organización</span>
              <span className="font-serif italic font-bold text-xs text-[#1a1a1a]">Logística S.A.</span>
            </div>
            <div>
              <span className="text-black/50 text-[9px] tracking-wider block uppercase font-bold">Período</span>
              <span className="font-serif italic font-bold text-xs text-[#1a1a1a]">2025 – 2026</span>
            </div>
          </div>

          <div className="mt-10 space-y-2.5 relative z-10">
            <span className="text-rose-600 font-bold text-[10px] tracking-wider uppercase block">Este documento contiene:</span>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#1a1a1a]/85">
              <li className="flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 bg-rose-600"></span>
                WBS con objetivos y funcionalidades
              </li>
              <li className="flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 bg-rose-600"></span>
                Diagrama de Gantt con camino crítico
              </li>
              <li className="flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 bg-rose-600"></span>
                Modelo de equipo con participación de IA
              </li>
              <li className="flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 bg-rose-600"></span>
                Presentación integrada para superiores
              </li>
            </ul>
          </div>
        </section>


        {/* ================= PAGE 2: DESCRIPCIÓN DEL PROYECTO ================= */}
        <section id="sec-desc" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-8 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Módulo de Planificación • 01</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">Descripción del Proyecto</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-white px-2 py-0.5 rounded-sm">01 / Plan</span>
            </div>
          </div>

          <p className="text-sm text-[#1a1a1a]/80 leading-relaxed font-sans">
            El proyecto consiste en el desarrollo de un <strong className="text-rose-600 font-bold">Sistema de Seguimiento y Trazabilidad Logística</strong> para una de las principales <strong className="text-[#1a1a1a] font-bold">operadoras de logística</strong> de cobertura nacional. El sistema aborda cinco brechas operativas críticas identificadas mediante la Matriz de Expectativas del cliente.
          </p>

          {/* Key Metrics Dashboard Row - Artistic Flair Style */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#EAEAE6] border border-black/5 p-4 rounded-none text-center">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest block">Plazo Total</span>
              <span className="font-serif font-extrabold italic text-2xl text-[#1a1a1a] tracking-tight mt-1 block">{METRICS.plazoTotal}</span>
            </div>
            <div className="bg-[#EAEAE6] border border-black/5 p-4 rounded-none text-center">
              <span className="text-[10px] font-bold text-[#1a1a1a]/70 uppercase tracking-widest block">Módulos</span>
              <span className="font-serif font-extrabold italic text-2xl text-[#1a1a1a] tracking-tight mt-1 block">{METRICS.modulos}</span>
            </div>
            <div className="bg-[#EAEAE6] border border-black/5 p-4 rounded-none text-center">
              <span className="text-[10px] font-bold text-[#1a1a1a]/70 uppercase tracking-widest block">Equipo</span>
              <span className="font-serif font-extrabold italic text-2xl text-[#1a1a1a] tracking-tight mt-1 block">{METRICS.equipo}</span>
            </div>
            <div className="bg-[#EAEAE6] border border-black/5 p-4 rounded-none text-center">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest block">Entregables</span>
              <span className="font-serif font-extrabold italic text-2xl text-[#1a1a1a] tracking-tight mt-1 block">{METRICS.entregables}</span>
            </div>
          </div>

          {/* Table 1: Objetivos del Sistema */}
          <div className="space-y-4">
            <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Objetivos del Sistema
            </h4>
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 w-16 text-center font-mono uppercase tracking-wider text-[10px]">ID</th>
                    <th className="p-3 font-serif italic text-sm">Objetivo del Sistema</th>
                    <th className="p-3 w-28 text-center uppercase tracking-wider text-[10px]">Prioridad</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Métrica Meta de Éxito</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95">
                  {GOALS.map((g) => (
                    <tr key={g.id} className="hover:bg-[#F4F4F1]/40 transition-colors">
                      <td className="p-3 font-mono font-bold text-rose-600 text-center bg-[#F4F4F1]/20">{g.id}</td>
                      <td className="p-3 font-semibold text-[#1a1a1a] font-sans">{g.objective}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded-none text-[9px] font-bold uppercase tracking-wider ${
                          g.priority === 'Alta' ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-[#EAEAE6] text-black/70 border border-black/10'
                        }`}>
                          {g.priority}
                        </span>
                      </td>
                      <td className="p-3 text-black/70 font-medium font-serif italic">{g.metric}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Funcionalidades Requeridas */}
          <div className="space-y-4">
            <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Funcionalidades Requeridas (Requerimientos Funcionales Principales)
            </h4>
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 w-20 text-center font-mono uppercase tracking-wider text-[10px]">ID</th>
                    <th className="p-3 font-serif italic text-sm">Funcionalidad</th>
                    <th className="p-3 w-28 text-center uppercase tracking-wider text-[10px]">Prioridad</th>
                    <th className="p-3 w-28 text-center uppercase tracking-wider text-[10px]">Estimación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95">
                  {REQUIREMENTS.map((r) => (
                    <tr key={r.id} className="hover:bg-[#F4F4F1]/40 transition-colors">
                      <td className="p-3 font-mono font-bold text-rose-600 text-center bg-[#F4F4F1]/20">{r.id}</td>
                      <td className="p-3 font-semibold text-[#1a1a1a] font-sans">{r.func}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded-none text-[9px] font-bold uppercase tracking-wider ${
                          r.priority === 'Alta' ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-[#EAEAE6] text-black/70 border border-black/10'
                        }`}>
                          {r.priority}
                        </span>
                      </td>
                      <td className="p-3 text-center text-rose-600 font-serif font-extrabold italic">{r.estimation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>


        {/* ================= PAGE 3: WBS DIAGRAM & TABLE ================= */}
        <section id="sec-wbs" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-8 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Módulo de Estructura • 02</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">WBS – Estructura de Desglose de Trabajo</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-white px-2 py-0.5 rounded-sm">02 / WBS</span>
            </div>
          </div>

          <p className="text-sm text-[#1a1a1a]/80 leading-relaxed font-sans">
            La WBS descompone el proyecto en cinco áreas principales, cada una con sus módulos y tareas asociadas. La descomposición llega hasta el nivel 3 para los módulos de mayor complejidad.
          </p>

          {/* Interactive visual WBS diagram inside report */}
          <div className="no-print">
            <WbsDiagram />
          </div>

          {/* Search table query */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Tabla Detallada de la WBS
              </h4>
              <div className="no-print relative">
                <input
                  id="inp_wbs_search"
                  type="text"
                  placeholder="Buscar Tarea, ID o Responsable..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-[#EAEAE6] border border-black/10 text-xs px-3.5 py-1.5 rounded-none text-[#1a1a1a] w-64 focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600 font-sans"
                />
              </div>
            </div>

            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs max-h-[640px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-xs relative">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 w-20 text-center font-mono uppercase tracking-wider text-[10px]">ID</th>
                    <th className="p-3 font-serif italic text-sm">Descripción de Actividad / Tarea</th>
                    <th className="p-3 w-24 text-center uppercase tracking-wider text-[10px]">Esfuerzo</th>
                    <th className="p-3 w-40 text-center uppercase tracking-wider text-[10px]">Responsable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/90 bg-white">
                  {filteredWbsItems.map((item) => {
                    const isL1 = item.level === 1;
                    const isL2 = item.level === 2;
                    return (
                      <tr 
                        key={item.id} 
                        className={`transition-colors hover:bg-rose-50/20 ${
                          isL1 
                          ? 'bg-[#EAEAE6]/30 font-bold text-[#1a1a1a]' 
                          : isL2 
                          ? 'bg-[#F4F4F1]/30 font-semibold text-[#1a1a1a]/90' 
                          : 'text-black/70'
                        }`}
                      >
                        <td className={`p-3 font-mono font-bold text-center ${
                          isL1 
                          ? 'text-rose-600' 
                          : isL2 
                          ? 'text-[#1a1a1a]' 
                          : 'text-black/50 pl-4'
                        }`}>
                          {item.id}
                        </td>
                        <td className={`p-3 ${isL1 ? 'text-[12px] uppercase tracking-wide font-serif italic font-bold text-rose-600' : isL2 ? 'text-[11px] pl-6 font-serif font-semibold' : 'pl-10 text-[11px] font-sans'}`}>
                          {item.description}
                        </td>
                        <td className="p-3 text-center font-bold text-[#1a1a1a]/95 bg-[#F4F4F1]/20 font-serif italic">
                          {item.effort}
                        </td>
                        <td className="p-3 text-center font-medium text-black/70 font-sans">
                          {item.responsible}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>


        {/* ================= PAGE 4: GANTT CHART ================= */}
        <section id="sec-gantt" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-8 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Módulo de Cronograma • 03</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">Diagrama de Gantt y Planificación</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-white px-2 py-0.5 rounded-sm">03 / Cronograma</span>
            </div>
          </div>

          <p className="text-sm text-[#1a1a1a]/80 leading-relaxed font-sans">
            El cronograma cubre <strong className="text-[#1a1a1a] font-bold">40 semanas</strong> (≈10 meses) de trabajo. Las tareas con borde naranja representan la <strong className="text-rose-600 font-bold">Ruta Crítica</strong> del proyecto, cuyo retraso impactará directamente en la fecha de entrega final. La estimación de esfuerzo se basa en los valores consensuados mediante el método <strong className="text-rose-600 font-bold">Wideband Delphi</strong> ejecutado por el equipo.
          </p>

          {/* Interactive Gantt visual */}
          <div className="no-print">
            <GanttChart />
          </div>

          {/* Gantt Table summary */}
          <div className="space-y-4">
            <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Resumen de Esfuerzo por Área y Relaciones entre Tareas
            </h4>
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold flex-row">
                    <th className="p-3 font-serif italic text-sm">Tarea de Desarrollo</th>
                    <th className="p-3 w-20 text-center uppercase tracking-wider text-[10px]">Inicio</th>
                    <th className="p-3 w-24 text-center uppercase tracking-wider text-[10px]">Duración</th>
                    <th className="p-3 w-20 text-center uppercase tracking-wider text-[10px]">Fin</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Predecesora(s)</th>
                    <th className="p-3 w-24 text-center uppercase tracking-wider text-[10px]">Ruta Crítica</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95 bg-white">
                  {GANTT_ITEMS.map((g) => (
                    <tr key={g.name} className="hover:bg-[#F4F4F1]/30 transition-colors">
                      <td className="p-3 font-semibold text-[#1a1a1a] font-sans">{g.name}</td>
                      <td className="p-3 text-center font-mono text-[#1a1a1a]/80">{`Sem ${g.start}`}</td>
                      <td className="p-3 text-center font-serif font-extrabold italic text-rose-600 bg-[#F4F4F1]/20">{`${g.duration} sem`}</td>
                      <td className="p-3 text-center font-mono text-[#1a1a1a]/80">{`Sem ${g.end}`}</td>
                      <td className="p-3 text-[#1a1a1a]/70 font-mono text-[11px]">{g.predecessors}</td>
                      <td className="p-3 text-center font-bold">
                        <span className={`px-2 py-0.5 rounded-none text-[9px] font-bold ${
                          g.critical 
                          ? 'bg-rose-100 text-rose-700 border border-rose-200' 
                          : 'bg-[#EAEAE6] text-black/50 border border-black/5'
                        }`}>
                          {g.critical ? 'CRÍTICA' : '–'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>


        {/* ================= PAGE 5: CAMINO CRÍTICO NODE VIEW ================= */}
        <section id="sec-cpm" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-8 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Módulo de Camino Crítico • 04</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">Diagrama de Camino Crítico (CPM)</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-white px-2 py-0.5 rounded-sm">04 / CPM</span>
            </div>
          </div>

          <p className="text-sm text-[#1a1a1a]/80 leading-relaxed font-sans">
            Abajo se visualiza el flujo secuencial de tareas por el método <strong className="text-[#1a1a1a]">CPM (Critical Path Method)</strong>. Las conexiones rojas marcan el camino sin holgura (cuello de botella de tiempo) y las grises indican dependencias secundarias en paralelo.
          </p>

          <div className="no-print">
            <CpmDiagram />
          </div>

          <div className="bg-[#EAEAE6] p-6 rounded-none border border-black/10 space-y-2">
            <h5 className="font-serif italic font-bold text-xs text-rose-600 uppercase tracking-wider">Interpretación Científica de CPM</h5>
            <p className="text-xs text-[#1a1a1a]/85 leading-relaxed">
              Cualquier aplazamiento en una de las tareas del camino crítico retrasará inevitablemente la salida del producto en la Semana 40. Las tareas del camino secundario poseen la máxima flexibilidad de reasignación de recursos ante contingencias.
            </p>
          </div>
        </section>


        {/* ================= PAGE 6: MODELO DE EQUIPO & IA ================= */}
        <section id="sec-team" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-8 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Módulo De Personas & Agentes • 05</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">Modelo de Equipo y Copilotos IA</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-white px-2 py-0.5 rounded-sm">05 / Equipo</span>
            </div>
          </div>

          <p className="text-sm text-[#1a1a1a]/80 leading-relaxed font-sans">
            Se adopta un modelo de equipo <strong className="text-[#1a1a1a] font-bold">ágil multidisciplinario</strong> con Inteligencia Artificial como participante activo. La IA no opera como una herramienta pasiva sino como un <strong className="text-rose-600 font-bold">Agente Orquestador</strong> que asiste a cada miembro del equipo y optimiza flujos de entrega.
          </p>

          {/* Core Interactive Circle Map */}
          <div className="no-print">
            <TeamDiagram />
          </div>

          {/* Team Roles Table */}
          <div className="space-y-4">
            <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Ficha Técnica de Roles y Responsabilidades
            </h4>
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 w-40 font-serif italic text-sm">Rol Teórico</th>
                    <th className="p-3 w-28 text-center uppercase tracking-wider text-[10px]">Profesional</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Responsabilidades Principales</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Interacción activa con IA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95 bg-white">
                  {TEAM_ROLES.map((r) => (
                    <tr key={r.role} className="hover:bg-[#F4F4F1]/30 transition-colors">
                      <td className="p-3 font-bold text-[#1a1a1a] font-serif italic">{r.role}</td>
                      <td className="p-3 text-center font-semibold text-black/70 bg-[#F4F4F1]/20 font-sans">{r.professional}</td>
                      <td className="p-3 text-black/80 leading-relaxed font-sans">{r.responsibilities}</td>
                      <td className="p-3 text-rose-700 font-medium italic bg-rose-500/5 border-l-2 border-rose-500 font-serif">{r.iaInteraction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Specific tasks section */}
          <div className="space-y-4">
            <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Roles Específicos de la IA en el Proyecto
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SPECIFIC_AI_ROLES.map((it) => (
                <div key={it.tag} className="border border-black/10 p-4 rounded-none bg-[#F4F4F1]/30 hover:border-rose-600 transition-all">
                  <span className="text-[10px] font-mono bg-rose-50 border border-rose-200 text-rose-700 px-2.5 py-0.5 rounded-none font-bold">
                    {it.tag.split(" ")[0]}
                  </span>
                  <h5 className="font-serif font-bold text-sm text-[#1a1a1a] mt-2 italic">{it.title}</h5>
                  <p className="text-xs text-black/70 mt-1.5 leading-relaxed font-sans">{it.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ================= PAGE 7: RIESGOS Y VIABILIDAD ================= */}
        <section id="sec-risk" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-8 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Módulo De Seguridad & Mitigación • 06</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">Análisis de Riesgos y Viabilidad</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-white px-2 py-0.5 rounded-sm">06 / Riesgos</span>
            </div>
          </div>

          {/* Table 1: Viabilidad Organizacional */}
          <div className="space-y-4">
            <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Resumen del Análisis de Viabilidad Organizacional
            </h4>
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 font-serif italic text-sm">Factor de Análisis</th>
                    <th className="p-3 w-28 text-center uppercase tracking-wider text-[10px]">Nivel de Viabilidad</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Impacto Predictivo en el Proyecto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95 bg-white">
                  {VIABILITY_FACTORS.map((f) => (
                    <tr key={f.factor} className="hover:bg-[#F4F4F1]/30 transition-colors">
                      <td className="p-3 font-semibold text-[#1a1a1a] font-sans">{f.factor}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded-none text-[9px] font-bold uppercase tracking-wider ${
                          f.level === 'ALTO' || f.level === 'NO' 
                          ? 'bg-rose-105 text-rose-700 border border-rose-200' 
                          : f.level === 'SÍ' 
                          ? 'bg-rose-50 text-rose-800 font-extrabold border border-rose-100' 
                          : 'bg-[#EAEAE6] text-[#1a1a1a]/70 font-medium'
                        }`}>
                          {f.level}
                        </span>
                      </td>
                      <td className="p-3 text-black/70 font-medium leading-relaxed font-sans">{f.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Principales Riesgos */}
          <div className="space-y-4">
            <h4 className="font-serif font-black italic text-base text-[#1a1a1a] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Principales Riesgos Identificados y Mitigación
            </h4>
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 w-24 text-center uppercase tracking-wider text-[10px]">Nivel</th>
                    <th className="p-3 w-48 font-serif italic text-sm">Riesgo Identificado</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Descripción de Amenaza</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Estrategia Detallada de Mitigación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95 bg-white">
                  {RISKS.map((r) => (
                    <tr key={r.risk} className="hover:bg-[#F4F4F1]/30 transition-colors">
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded-none text-[9px] font-bold tracking-wider ${
                          r.level === 'ALTO' 
                          ? 'bg-rose-100 text-rose-700 border border-rose-300 font-black' 
                          : r.level === 'MEDIO' 
                          ? 'bg-[#EAEAE6] text-[#1a1a1a] border border-black/10 font-bold' 
                          : 'bg-stone-100 text-[#1a1a1a]/70 border border-stone-200'
                        }`}>
                          {r.level}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-[#1a1a1a] leading-snug font-serif italic">{r.risk}</td>
                      <td className="p-3 text-black/70 leading-relaxed font-semibold font-sans">{r.description}</td>
                      <td className="p-3 text-[#1a1a1a]/90 leading-relaxed font-medium bg-[#F4F4F1]/20 border-l-2 border-rose-600 font-sans">{r.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>


        {/* ================= PAGE 8: PRESENTACIÓN EJECUTIVA PARA LA DIRECCIÓN ================= */}
        <section id="sec-exec" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-10 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Presentación Ejecutiva • 07</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">Presentación para la Dirección</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-rose-600 text-white px-2 py-0.5 rounded-sm">07 / slides</span>
            </div>
          </div>

          <p className="text-sm text-[#1a1a1a]/80 leading-relaxed font-sans">
            Las siguientes sub-secciones resumen el proyecto como una presentación formal de diapositivas comprimidas para los directivos de la organización.
          </p>

          {/* SLIDE 1 - Business Case */}
          <div className="bg-[#F4F4F1]/30 border border-black/10 p-6 rounded-none space-y-4">
            <div className="flex justify-between items-center bg-[#1a1a1a] text-white rounded-none px-4 py-2">
              <span className="font-mono text-xs font-bold text-rose-400">SLIDE 1 – CASO DE NEGOCIO</span>
              <span className="text-[10px] uppercase font-black text-white/55">Presentación Ejecutiva</span>
            </div>
            
            <h4 className="font-serif italic font-bold text-base text-[#1a1a1a]">¿Por qué este proyecto? – La Oportunidad de Mejora</h4>
            
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs bg-white">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 font-serif italic">Problema Actual</th>
                    <th className="p-3 font-serif italic">Solución Propuesta</th>
                    <th className="p-3 font-serif italic">Beneficio Esperado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95">
                  {BUSINESS_CASES.map((bc, idx) => (
                    <tr key={idx} className="hover:bg-[#F4F4F1]/30 transition-colors">
                      <td className="p-3 font-semibold text-black/70 font-sans">{bc.problem}</td>
                      <td className="p-3 font-bold text-[#1a1a1a] font-sans">{bc.solution}</td>
                      <td className="p-3 font-serif italic text-rose-700 font-medium bg-rose-50/20">{bc.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SLIDE 2 - Roadmap */}
          <div className="bg-[#F4F4F1]/30 border border-black/10 p-6 rounded-none space-y-4">
            <div className="flex justify-between items-center bg-[#1a1a1a] text-white rounded-none px-4 py-2">
              <span className="font-mono text-xs font-bold text-rose-400">SLIDE 2 – HOJA DE RUTA DEL PROYECTO</span>
              <span className="text-[10px] uppercase font-black text-white/55">Presentación Ejecutiva</span>
            </div>
            
            <h4 className="font-serif italic font-bold text-base text-[#1a1a1a]">Cronograma de Hitos Principales (10 meses)</h4>
 
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs bg-white">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 w-28 uppercase tracking-wider text-[10px]">Periodo</th>
                    <th className="p-3 w-40 font-serif italic">Hito Clave</th>
                    <th className="p-3 uppercase tracking-wider text-[10px]">Entregable Relevante</th>
                    <th className="p-3 w-28 text-center uppercase tracking-wider text-[10px]">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95">
                  {ROADMAP_ITEMS.map((item) => (
                    <tr key={item.period} className="hover:bg-[#F4F4F1]/30 transition-colors">
                      <td className="p-3 font-mono font-black text-rose-600">{item.period}</td>
                      <td className="p-3 font-bold text-[#1a1a1a] font-serif italic">{item.milestone}</td>
                      <td className="p-3 text-black/70 font-semibold font-sans">{item.deliverable}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2.5 py-0.5 rounded-none text-[9px] font-bold ${
                          item.status === 'OK' 
                          ? 'bg-rose-100 text-rose-800 border border-rose-200' 
                          : 'bg-[#EAEAE6] text-black/70'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SLIDE 3 - Stack Tecnológico */}
          <div className="bg-[#F4F4F1]/30 border border-black/10 p-6 rounded-none space-y-4">
            <div className="flex justify-between items-center bg-[#1a1a1a] text-white rounded-none px-4 py-2">
              <span className="font-mono text-xs font-bold text-rose-400">SLIDE 3 – ARQUITECTURA TECNOLÓGICA</span>
              <span className="text-[10px] uppercase font-black text-white/55">Presentación Ejecutiva</span>
            </div>
            
            <h4 className="font-serif italic font-bold text-base text-[#1a1a1a]">Stack Tecnológico Propuesto</h4>
 
            <div className="border border-black/10 rounded-none overflow-hidden shadow-xs bg-white">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white font-semibold">
                    <th className="p-3 w-36 uppercase tracking-wider text-[10px]">Capa</th>
                    <th className="p-3 w-64 uppercase tracking-wider text-[10px]">Tecnología de Vanguardia</th>
                    <th className="p-3 font-serif italic">Justificación Técnica Clave</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95">
                  {TECH_LAYERS.map((layer) => (
                    <tr key={layer.layer} className="hover:bg-[#F4F4F1]/30 transition-colors">
                      <td className="p-3 font-bold text-[#1a1a1a] bg-[#F4F4F1]/20 font-serif italic">{layer.layer}</td>
                      <td className="p-3 font-mono text-rose-600 font-bold text-[11px]">{layer.tech}</td>
                      <td className="p-3 text-black/70 leading-normal font-medium font-sans">{layer.justification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SLIDE 4 - Conclusiones */}
          <div className="bg-[#F4F4F1]/30 border border-black/10 p-6 rounded-none space-y-6">
            <div className="flex justify-between items-center bg-[#1a1a1a] text-white rounded-none px-4 py-2">
              <span className="font-mono text-xs font-bold text-rose-400">SLIDE 4 – CONCLUSIONES Y PRÓXIMOS PASOS</span>
              <span className="text-[10px] uppercase font-black text-white/55">Presentación Ejecutiva</span>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-serif italic font-bold text-base text-[#1a1a1a]">Conclusiones del Análisis de Planificación</h4>
              <div className="space-y-3">
                {CONCLUSIONS.map((conclusion, i) => (
                  <div key={i} className="flex gap-4 items-start bg-white p-4 rounded-none border border-black/10 shadow-xs">
                    <span className="flex-shrink-0 w-6 h-6 bg-[#EAEAE6] text-rose-600 text-xs font-black rounded-none flex items-center justify-center font-mono">
                      {i + 1}
                    </span>
                    <p className="text-xs text-black/80 leading-relaxed font-semibold font-sans">{conclusion}</p>
                  </div>
                ))}
              </div>
            </div>
 
            <div className="space-y-4 pt-4 border-t border-black/10">
              <h4 className="font-serif italic font-bold text-base text-[#1a1a1a]">Próximos Pasos Inmediatos</h4>
              <div className="border border-black/10 rounded-none overflow-hidden shadow-xs bg-white">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#1a1a1a] text-white font-semibold">
                      <th className="p-3 w-40 uppercase tracking-wider text-[10px]">Periodo Estimado</th>
                      <th className="p-3 font-serif italic">Acción Inmediata Requerida</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 text-[#1a1a1a]/95">
                    {NEXT_STEPS.map((step) => (
                      <tr key={step.date} className="hover:bg-[#F4F4F1]/30 transition-colors">
                        <td className="p-3 font-bold text-rose-600 bg-[#F4F4F1]/20 font-mono">{step.date}</td>
                        <td className="p-3 text-black/80 font-semibold font-sans">{step.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PAGE 9: EXPORTAR A PDF ================= */}
        <section id="sec-export" className="print-page bg-white rounded-none p-6 md:p-12 border border-black/10 space-y-8 relative shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black/10 pb-4 gap-2">
            <div>
              <p className="text-[9px] tracking-[0.2em] font-bold text-rose-600 uppercase mb-1">Exportación Profesional • 08</p>
              <h3 className="text-2xl md:text-3xl font-serif italic font-bold text-[#1a1a1a]">Exportar Reporte a PDF</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-white px-2 py-0.5 rounded-sm">08 / Export</span>
            </div>
          </div>

          <p className="text-sm text-[#1a1a1a]/80 leading-relaxed font-sans">
            La plataforma cuenta con hojas de estilo personalizadas para impresión (<code className="font-mono text-xs bg-black/5 px-1 py-0.5">@media print</code>). Al exportar a PDF, todos los componentes interactivos y dinámicos se convierten de manera fluida y adaptativa en páginas de informe estilo corporativo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#F4F4F1]/40 border border-black/10 p-6 rounded-none no-print">
            <div className="space-y-3">
              <h4 className="font-serif italic font-bold text-base text-rose-600">Recomendaciones para Guardar como PDF</h4>
              <ul className="text-xs text-[#1a1a1a]/85 space-y-2.5 leading-relaxed font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0">✔</span>
                  <span><strong>Destino:</strong> Selecciona <em>Guardar como PDF</em> (Save as PDF) en tu navegador.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0">✔</span>
                  <span><strong>Tamaño de papel:</strong> Configúralo en <strong>A4</strong> para respetar los márgenes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0">✔</span>
                  <span><strong>Gráficos de fondo:</strong> Activa la opción <em>Gráficos de fondo</em> (Background graphics) en la configuración de impresión para conservar los sombreados y acentos de color.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0">✔</span>
                  <span><strong>Márgenes:</strong> Ajústalos en <strong>Ninguno</strong> (None) o <strong>Predeterminado</strong> para lograr el máximo aprovechamiento del papel.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-center items-center p-6 border border-dashed border-black/15 bg-white">
              <Printer className="w-12 h-12 text-rose-600 stroke-[1.5] mb-3 animate-pulse" />
              <p className="text-center text-[11px] text-black/60 mb-4 max-w-xs leading-relaxed">
                El motor renderiza la portada, tablas Wideband Delphi, diagramas vectoriales Gantt/CPM y la presentación en folios numerados listos para entrega directiva.
              </p>
              <button
                id="btn_export_full_pdf"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white rounded-none px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                <Printer className="w-4 h-4" />
                Generar Documento PDF
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
