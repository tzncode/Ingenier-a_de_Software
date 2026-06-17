/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  METRICS, GOALS, REQUIREMENTS, TEAM_ROLES, SPECIFIC_AI_ROLES, 
  VIABILITY_FACTORS, RISKS, BUSINESS_CASES, ROADMAP_ITEMS, TECH_LAYERS, CONCLUSIONS, NEXT_STEPS, WBS_ITEMS 
} from '../data';
import WbsDiagram from './WbsDiagram';
import GanttChart from './GanttChart';
import CpmDiagram from './CpmDiagram';
import TeamDiagram from './TeamDiagram';
import { ChevronLeft, ChevronRight, Play, Award, Zap, Cpu, Settings, MessageSquare, CheckSquare, Sparkles, HelpCircle } from 'lucide-react';

export default function PresentationLayout() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const totalSlides = 16;

  const nextSlide = () => {
    if (currentSlide < totalSlides) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="w-full flex flex-col gap-6 select-none animate-fade-in">
      
      {/* Slides View Frame */}
      <div className="w-full aspect-video bg-[#1a1a1a] border border-black/25 rounded-none p-8 md:p-12 text-white relative flex flex-col justify-between overflow-hidden shadow-2xl min-h-[500px]">
        {/* Background art layout */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse"></span>
            <span className="text-[10px] tracking-widest font-bold uppercase text-stone-300 font-serif italic">Presentación para la Dirección • Operación Logística</span>
          </div>
          <span className="text-xs font-mono font-bold bg-white/10 border border-white/10 px-3 py-1 rounded-none text-rose-400">
            Slide {currentSlide + 1} de {totalSlides + 1}
          </span>
        </div>

        {/* Core Content Area */}
        <div className="flex-1 my-6 flex flex-col justify-center relative z-10 max-h-[85%] overflow-y-auto no-scrollbar">
          
          {/* SLIDE 0: CARÁTULA */}
          {currentSlide === 0 && (
            <div className="space-y-6 text-center max-w-2xl mx-auto py-6">
              <span className="px-3.5 py-1 bg-rose-600/10 border border-rose-500/20 text-rose-400 text-xs tracking-widest uppercase rounded-none font-bold">Planificación de Proyecto</span>
              <h2 className="font-serif italic font-bold text-3xl md:text-5xl text-white tracking-tight leading-tight">
                Estructura de Desglose de Trabajo (WBS)
              </h2>
              <p className="font-serif italic text-stone-350 text-sm md:text-xl max-w-xl mx-auto">
                Sistema de Seguimiento y Trazabilidad Logística S.A.
              </p>
              
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-6 text-[11px] font-mono text-stone-400 border-t border-white/5">
                <div>EQUIPO: <strong className="text-white">Grupo 1</strong></div>
                <div>CÁTEDRA: <strong className="text-white">Ingeniería de Software II</strong></div>
                <div>EMPRESA: <strong className="text-white font-serif italic">Operadora Logística</strong></div>
                <div>PERIODO: <strong className="text-white">2025 – 2026</strong></div>
              </div>
            </div>
          )}

          {/* SLIDE 1: PROYECTO & OBJETIVOS */}
          {currentSlide === 1 && (
            <div className="space-y-4">
              <div className="flex gap-2 items-center">
                <span className="w-6 h-6 rounded-none bg-rose-600 text-white font-black text-center flex items-center justify-center text-xs">1</span>
                <h3 className="font-serif italic font-bold text-xl text-white">Descripción del Proyecto</h3>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                El proyecto consiste en el desarrollo de un <strong className="text-rose-400 font-serif italic">Sistema de Seguimiento y Trazabilidad Logística</strong> para una <strong className="text-white">empresa de logística líder</strong> para resolver brechas críticas identificadas con el cliente.
              </p>

              {/* Quick Metrics */}
              <div className="grid grid-cols-4 gap-4 py-2">
                <div className="bg-white/5 border border-white/5 p-2.5 rounded-none text-center">
                  <span className="text-[9px] text-stone-400 uppercase tracking-widest block">Plazo Total</span>
                  <span className="font-serif font-extrabold italic text-sm text-rose-400 mt-0.5 block">{METRICS.plazoTotal}</span>
                </div>
                <div className="bg-white/5 border border-white/5 p-2.5 rounded-none text-center">
                  <span className="text-[9px] text-stone-400 uppercase tracking-widest block">Módulos</span>
                  <span className="font-serif font-extrabold italic text-sm text-stone-200 mt-0.5 block">{METRICS.modulos}</span>
                </div>
                <div className="bg-white/5 border border-white/5 p-2.5 rounded-none text-center">
                  <span className="text-[9px] text-stone-400 uppercase tracking-widest block">Equipo</span>
                  <span className="font-serif font-extrabold italic text-sm text-stone-200 mt-0.5 block">{METRICS.equipo}</span>
                </div>
                <div className="bg-white/5 border border-white/5 p-2.5 rounded-none text-center">
                  <span className="text-[9px] text-stone-400 uppercase tracking-widest block">Entregables</span>
                  <span className="font-serif font-extrabold italic text-sm text-rose-400 mt-0.5 block">{METRICS.entregables}</span>
                </div>
              </div>

              {/* System Goals List */}
              <div className="bg-black/20 p-3 rounded-none border border-white/5">
                <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-2 font-mono">Objetivos de Éxito</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] text-stone-300">
                  {GOALS.slice(0, 4).map(g => (
                    <div key={g.id} className="flex gap-2 items-center bg-white/5 p-1.5 rounded-none">
                      <span className="font-mono text-rose-400 font-bold">{g.id}</span>
                      <p className="truncate font-serif italic">{g.objective}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 2: REQUERIMIENTOS */}
          {currentSlide === 2 && (
            <div className="space-y-4">
              <h3 className="font-serif italic font-extrabold text-xl text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Requerimientos Funcionales Principales
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {REQUIREMENTS.slice(0, 6).map(r => (
                  <div key={r.id} className="bg-white/5 border border-white/5 p-3 rounded-none flex justify-between items-center hover:bg-white/10 transition-all">
                    <div className="space-y-0.5">
                      <span className="font-mono text-[9px] text-rose-400 font-extrabold">{r.id}</span>
                      <p className="text-xs text-stone-200 font-semibold leading-tight font-sans">{r.func}</p>
                    </div>
                    <span className="text-[9px] bg-black/40 border border-white/10 text-rose-400 font-serif font-bold italic px-2 py-0.5 rounded-none shrink-0">
                      {r.estimation}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 3: WBS DIAGRAM */}
          {currentSlide === 3 && (
            <div className="space-y-1">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Estructura WBS - Áreas Modulares
              </h3>
              <p className="text-[10px] text-stone-400 pb-2">Haga clic en los módulos para explorar de forma interactiva.</p>
              <WbsDiagram />
            </div>
          )}

          {/* SLIDE 4: WBS TABLA DETALLADA (PART 1) */}
          {currentSlide === 4 && (
            <div className="space-y-2">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Planificación WBS Detallada (Gestión & Infraestructura)
              </h3>
              
              <div className="border border-white/10 rounded-none overflow-hidden bg-black/20 text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#1a1a1a] text-stone-300 border-b border-white/10 text-[10px] font-sans">
                      <th className="p-2 w-16 text-center font-mono">REF</th>
                      <th className="p-2 font-serif italic text-stone-200">Actividad / Tarea</th>
                      <th className="p-2 w-24 text-center font-mono">Esfuerzo</th>
                      <th className="p-2 w-32 text-center font-mono">Responsable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Render first segment of items */}
                    {WBS_ITEMS.slice(0, 10).map((item) => (
                      <tr key={item.id} className={`border-b border-white/5 text-[10px] ${item.level === 1 ? 'bg-white/5 font-extrabold text-white' : ''}`}>
                        <td className="p-2 text-center text-rose-400 font-mono font-bold">{item.id}</td>
                        <td className={`p-2 font-sans ${item.level === 3 ? 'pl-4 text-stone-300 text-[9px]' : 'text-stone-200 font-semibold'}`}>{item.description}</td>
                        <td className="p-2 text-center font-serif font-bold italic text-rose-400">{item.effort}</td>
                        <td className="p-2 text-center text-stone-400 font-mono">{item.responsible}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SLIDE 5: WBS TABLA DETALLADA (PART 2) */}
          {currentSlide === 5 && (
            <div className="space-y-2">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Planificación WBS Detallada (Interfaces de Usuario)
              </h3>
              
              <div className="border border-white/10 rounded-none overflow-hidden bg-black/20 text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#1a1a1a] text-stone-300 border-b border-white/10 text-[10px] font-sans">
                      <th className="p-2 w-16 text-center font-mono">REF</th>
                      <th className="p-2 font-serif italic text-stone-200">Actividad / Tarea</th>
                      <th className="p-2 w-24 text-center font-mono">Esfuerzo</th>
                      <th className="p-2 w-32 text-center font-mono">Responsable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Render second segment of items */}
                    {WBS_ITEMS.slice(10, 22).map((item) => (
                      <tr key={item.id} className={`border-b border-white/5 text-[10px] ${item.level === 1 ? 'bg-white/5 font-extrabold text-white' : ''}`}>
                        <td className="p-2 text-center text-rose-400 font-mono font-bold">{item.id}</td>
                        <td className={`p-2 font-sans ${item.level === 3 ? 'pl-4 text-stone-300 text-[9px]' : 'text-stone-200 font-semibold'}`}>{item.description}</td>
                        <td className="p-2 text-center font-serif font-bold italic text-rose-400">{item.effort}</td>
                        <td className="p-2 text-center text-stone-400 font-mono">{item.responsible}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SLIDE 6: WBS TABLA DETALLADA (PART 3) */}
          {currentSlide === 6 && (
            <div className="space-y-2">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Planificación WBS Detallada (Lógica & Cierre)
              </h3>
              
              <div className="border border-white/10 rounded-none overflow-hidden bg-black/20 text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#1a1a1a] text-stone-300 border-b border-white/10 text-[10px] font-sans">
                      <th className="p-2 w-16 text-center font-mono">REF</th>
                      <th className="p-2 font-serif italic text-stone-200">Actividad / Tarea</th>
                      <th className="p-2 w-24 text-center font-mono">Esfuerzo</th>
                      <th className="p-2 w-32 text-center font-mono">Responsable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Render remainder segment of items */}
                    {WBS_ITEMS.slice(22).map((item) => (
                      <tr key={item.id} className={`border-b border-white/5 text-[10px] ${item.level === 1 ? 'bg-white/5 font-extrabold text-white' : ''}`}>
                        <td className="p-2 text-center text-rose-400 font-mono font-bold">{item.id}</td>
                        <td className={`p-2 font-sans ${item.level === 3 ? 'pl-4 text-stone-300 text-[9px]' : 'text-stone-200 font-semibold'}`}>{item.description}</td>
                        <td className="p-2 text-center font-serif font-bold italic text-rose-400">{item.effort}</td>
                        <td className="p-2 text-center text-stone-400 font-mono">{item.responsible}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SLIDE 7: GANTT CHART */}
          {currentSlide === 7 && (
            <div className="space-y-1">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Proyecto Cronograma (40 Semanas de Gantt)
              </h3>
              <GanttChart />
            </div>
          )}

          {/* SLIDE 8: CPM PATHWAY */}
          {currentSlide === 8 && (
            <div className="space-y-1">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Modelo CPM (Secuencias Lógicas Críticas)
              </h3>
              <CpmDiagram />
            </div>
          )}

          {/* SLIDE 9: TEAM MODEL */}
          {currentSlide === 9 && (
            <div className="space-y-1">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Modelo de Estructuración de Equipo de Trabajo
              </h3>
              <TeamDiagram />
            </div>
          )}

          {/* SLIDE 10: PARTICIPACIÓN IA */}
          {currentSlide === 10 && (
            <div className="space-y-4">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Integración de IA (Agente Orquestador)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {SPECIFIC_AI_ROLES.slice(0, 3).map(it => (
                  <div key={it.tag} className="bg-white/5 border border-white/5 p-4 rounded-none flex flex-col justify-between">
                    <div>
                      <span className="text-[8px] font-mono bg-rose-950 border border-rose-500/25 text-rose-400 px-2 py-0.5 rounded-none font-bold">
                        {it.tag.split(" ")[0]}
                      </span>
                      <h4 className="font-serif font-bold italic text-sm text-white mt-1.5 leading-tight">{it.title}</h4>
                      <p className="text-[10px] text-stone-300 mt-1 leading-normal font-sans">{it.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 11: VIABILIDAD */}
          {currentSlide === 11 && (
            <div className="space-y-3">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Análisis de Viabilidad Organizacional
              </h3>
              
              <div className="border border-white/10 rounded-none overflow-hidden bg-black/20 text-[10px] font-sans">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#1a1a1a] text-stone-350 border-b border-white/10 font-mono">
                      <th className="p-2">Factor de Análisis</th>
                      <th className="p-2 w-24 text-center">Nivel</th>
                      <th className="p-2">Impacto en el Proyecto</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VIABILITY_FACTORS.slice(0, 6).map((f) => (
                      <tr key={f.factor} className="border-b border-white/5">
                        <td className="p-1.5 font-semibold text-stone-200">{f.factor}</td>
                        <td className="p-1.5 text-center">
                          <span className={`px-2 py-0.2 rounded-none font-extrabold font-mono text-[9px] uppercase tracking-wide ${
                            f.level === 'ALTO' || f.level === 'NO' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/35' : 'bg-[#EAEAE6] text-black font-semibold'
                          }`}>
                            {f.level}
                          </span>
                        </td>
                        <td className="p-1.5 text-stone-300 leading-normal">{f.impact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SLIDE 12: RIESGOS */}
          {currentSlide === 12 && (
            <div className="space-y-3">
              <h3 className="font-serif italic font-extrabold text-lg text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                Principales Riesgos Identificados y Mitigación
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {RISKS.slice(0, 2).map((r) => (
                  <div key={r.risk} className="bg-white/5 border border-white/5 p-4 rounded-none flex flex-col justify-between">
                    <div>
                      <span className="text-[8px] font-mono bg-rose-500/15 border border-rose-500/20 text-rose-400 px-2 py-0.5 rounded-none font-extrabold uppercase">
                        Nivel {r.level}
                      </span>
                      <h4 className="font-serif font-extrabold italic text-sm text-white mt-1.5">{r.risk}</h4>
                      <p className="text-[10px] text-stone-300 mt-1 font-sans">{r.description}</p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-white/5 bg-black/40 p-2 rounded-none text-[10px] text-rose-400 leading-normal font-sans">
                      <strong>Mitigación:</strong> {r.mitigation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 13: CASO DE NEGOCIO */}
          {currentSlide === 13 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-none">
                <h3 className="font-serif font-black text-xs text-rose-400 italic">SLIDE 1 – CASO DE NEGOCIO</h3>
                <span className="text-[9px] text-stone-400 uppercase font-mono">Presentación de Superior</span>
              </div>
              
              <h4 className="font-serif italic font-bold text-sm text-white">¿Por qué este proyecto? – Oportunidad de Mejora</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-2xs md:text-xs">
                {BUSINESS_CASES.slice(0, 3).map((bc, i) => (
                  <div key={i} className="bg-black/20 border border-white/10 rounded-none p-3.5 space-y-1 hover:border-rose-500/40 transition-all font-sans">
                    <div>
                      <span className="text-[8px] uppercase tracking-wider text-rose-400 font-bold">Problema {i+1}</span>
                      <p className="text-stone-200 font-medium leading-tight">{bc.problem}</p>
                    </div>
                    <div className="pt-2 border-t border-white/5 mt-2 flex justify-between items-end gap-2 text-[10px]">
                      <div>
                        <span className="text-[8px] text-stone-400 uppercase font-bold">Solución</span>
                        <p className="text-white font-bold">{bc.solution}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[8px] text-rose-400 uppercase font-bold block">Impacto</span>
                        <span className="text-rose-400 font-extrabold">{bc.benefit}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 14: ROADMAP HITOS */}
          {currentSlide === 14 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-none">
                <h3 className="font-serif italic font-black text-xs text-rose-400">SLIDE 2 – HOJA DE RUTA DEL PROYECTO</h3>
                <span className="text-[9px] text-stone-400 uppercase font-mono">Hitos clave por mes</span>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-6 gap-2 font-sans">
                {ROADMAP_ITEMS.map((item, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/5 p-2.5 rounded-none text-center space-y-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-black text-rose-400 block">{item.period}</span>
                      <h4 className="font-serif italic font-bold text-[10px] text-white tracking-tight mt-1 line-clamp-1">{item.milestone}</h4>
                      <p className="text-[8px] text-stone-400 leading-tight mt-0.5 line-clamp-2">{item.deliverable}</p>
                    </div>
                    <span className="text-[8px] bg-rose-955 text-rose-400 py-0.5 rounded-none font-black mt-2 block w-full border border-rose-500/20">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 15: TECNOLOGÍA */}
          {currentSlide === 15 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-none">
                <h3 className="font-serif italic font-black text-xs text-rose-400">SLIDE 3 – ARQUITECTURA TECNOLÓGICA</h3>
                <span className="text-[9px] text-stone-400 uppercase font-mono">Pilares del stack</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs font-sans">
                {TECH_LAYERS.slice(0, 4).map((tech, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 p-3 flex flex-col justify-between text-left">
                    <div>
                      <span className="text-[8px] text-stone-400 font-extrabold uppercase">{tech.layer}</span>
                      <h4 className="font-mono text-[10px] text-rose-400 font-extrabold mt-1 leading-snug">{tech.tech}</h4>
                    </div>
                    <p className="text-[9px] text-stone-300 mt-2 italic leading-tight font-serif">"{tech.justification}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 16: CONCLUSIONES */}
          {currentSlide === 16 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-none">
                <h3 className="font-serif italic font-black text-xs text-rose-400">SLIDE 4 – CONCLUSIONES Y PRÓXIMOS PASOS</h3>
                <span className="text-[9px] text-stone-400 uppercase font-mono">Resumen final para directores</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
                <div className="space-y-2">
                  <span className="text-[10px] text-stone-400 uppercase font-bold">Conclusión Clave</span>
                  <div className="bg-white/5 p-4 rounded-none border border-white/5 text-[10px] text-stone-300 leading-relaxed font-semibold">
                    {CONCLUSIONS[0]}
                  </div>
                  <div className="bg-white/5 p-4 rounded-none border border-white/5 text-[10px] text-stone-300 leading-relaxed font-semibold">
                    {CONCLUSIONS[1]}
                  </div>
                </div>

                <div className="space-y-2 font-mono text-[10px]">
                  <span className="text-[10px] text-stone-400 uppercase font-bold font-sans">Siguientes Acciones</span>
                  <div className="border border-white/10 rounded-none overflow-hidden bg-black/40">
                    <table className="w-full text-left">
                      <tbody>
                        {NEXT_STEPS.slice(0, 3).map((st) => (
                          <tr key={st.date} className="border-b border-white/5">
                            <td className="p-2 font-bold text-rose-400 bg-white/5 w-24">{st.date}</td>
                            <td className="p-2 text-stone-300 font-sans font-semibold">{st.action}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Bottom bar Slide Controllers */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4 relative z-10 font-sans">
          <button
            id="btn_slide_prev"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center gap-1 bg-white/10 border border-white/10 px-4 py-2 rounded-none text-xs font-bold transition-all ${
              currentSlide === 0 
              ? 'opacity-40 cursor-not-allowed text-stone-500' 
              : 'hover:bg-white/20 active:scale-95 text-white'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>

          {/* Dot controllers indicators */}
          <div className="hidden md:flex items-center gap-1.5">
            {Array.from({ length: totalSlides + 1 }).map((_, i) => (
              <button
                key={i}
                id={`dot_slide_${i}`}
                onClick={() => setCurrentSlide(i)}
                className={`w-2.5 h-2.5 rounded-none transition-all ${
                  currentSlide === i 
                  ? 'bg-rose-600 scale-120 shadow-[0_0_8px_rgba(225,29,72,0.5)]' 
                  : 'bg-white/20 hover:bg-white/45'
                }`}
              />
            ))}
          </div>

          <button
            id="btn_slide_next"
            onClick={nextSlide}
            disabled={currentSlide === totalSlides}
            className={`flex items-center gap-1 bg-white/10 border border-white/10 px-4 py-2 rounded-none text-xs font-bold transition-all ${
              currentSlide === totalSlides 
              ? 'opacity-40 cursor-not-allowed text-stone-500' 
              : 'hover:bg-white/20 active:scale-95 text-white'
            }`}
          >
            Siguiente
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-4 bg-[#1a1a1a] border border-black/10 rounded-none flex items-center justify-between text-xs text-stone-400 relative z-10">
        <span className="flex items-center gap-1.5 uppercase font-bold tracking-wider text-[10px] text-rose-400 font-serif italic">
          <Play className="w-3.5 h-3.5 text-rose-500" /> Atajos de Teclado Activos
        </span>
        <span className="font-mono text-[10px] bg-black/40 border border-white/10 px-2 py-0.5 rounded-none text-rose-400 font-extrabold uppercase">
          ← / → Navegación entre Diapositivas
        </span>
      </div>
    </div>
  );
}
