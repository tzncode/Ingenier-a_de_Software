/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GANTT_ITEMS } from '../data';
import { GanttItem } from '../types';
import { Calendar, HelpCircle, AlertCircle, Clock } from 'lucide-react';

export default function GanttChart() {
  const [selectedTask, setSelectedTask] = useState<GanttItem | null>(null);
  const [highlightCriticalOnly, setHighlightCriticalOnly] = useState<boolean>(false);

  // Colors based on category or critical path
  const getTaskColorClass = (item: GanttItem) => {
    if (item.critical) {
      return {
        bar: "bg-gradient-to-r from-orange-500 to-amber-500 border-2 border-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.15)]",
        badge: "bg-orange-950/80 border border-orange-500 text-orange-400"
      };
    }
    return {
      bar: "bg-gradient-to-r from-sky-500 to-indigo-600 border border-sky-400 shadow-sm",
      badge: "bg-slate-800 border border-slate-700 text-slate-400"
    };
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none"></div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-850 relative z-10 animate-fade-in">
        <div>
          <h4 className="font-display font-bold text-xl text-orange-400">Diagrama de Gantt Interactivo</h4>
          <p className="text-xs text-slate-400">Cronograma de 40 semanas con identificación visual del Camino Crítico (borde naranja)</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400 font-medium">Filtrar por:</label>
          <button 
            id="btn_gantt_filter_critical"
            onClick={() => setHighlightCriticalOnly(!highlightCriticalOnly)}
            className={`px-3 py-1 text-xs rounded-lg font-bold border transition-all ${
              highlightCriticalOnly 
              ? 'bg-orange-500/15 border-orange-500 text-orange-400' 
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            Solo Ruta Crítica
          </button>
        </div>
      </div>

      <div className="relative z-10 w-full overflow-x-auto pb-4">
        {/* The Gantt Grid */}
        <div className="min-w-[760px] pb-2">
          {/* Header Row: Weeks Timeline (1 to 40) */}
          <div className="flex text-center mb-3">
            <div className="w-32 text-left text-xs font-bold text-slate-400 uppercase tracking-wider select-none">Tarea</div>
            <div className="flex-1 grid grid-cols-40 gap-0.5 text-[9px] font-mono text-slate-500">
              {Array.from({ length: 40 }).map((_, i) => {
                const wk = i + 1;
                // Highlight month steps
                const isMonthDivider = wk === 1 || wk === 5 || wk === 9 || wk === 13 || wk === 17 || wk === 21 || wk === 25 || wk === 29 || wk === 33 || wk === 37;
                return (
                  <div key={i} className={`flex flex-col justify-end items-center pb-1 h-10 ${
                    isMonthDivider ? 'border-l border-slate-700 font-bold text-slate-300' : ''
                  }`}>
                    {isMonthDivider && <span className="text-[8px] text-slate-400 uppercase tracking-widest leading-none mb-1">M{Math.ceil(wk / 4)}</span>}
                    <span>{wk}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Task Rows */}
          <div className="space-y-2.5">
            {GANTT_ITEMS.map((item) => {
              const colors = getTaskColorClass(item);
              const isHidden = highlightCriticalOnly && !item.critical;
              
              const startPct = ((item.start - 1) / 40) * 100;
              const widthPct = (item.duration / 40) * 100;

              return (
                <div 
                  key={item.name} 
                  className={`flex items-center group transition-all duration-200 ${
                    isHidden ? 'opacity-20 pointer-events-none' : 'opacity-100'
                  }`}
                  onClick={() => setSelectedTask(item)}
                >
                  {/* Task Name Label */}
                  <div className="w-32 pr-2">
                    <p className={`text-xs font-display font-semibold cursor-pointer truncate ${
                      item.critical ? 'text-orange-300 group-hover:text-orange-400' : 'text-slate-300 group-hover:text-sky-400'
                    }`}>
                      {item.name}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      S{item.start} - S{item.end} ({item.duration}s)
                    </p>
                  </div>

                  {/* Visual Bar Column Container */}
                  <div className="flex-1 bg-slate-850/40 h-8 rounded-lg relative overflow-hidden flex items-center border border-slate-850/60">
                    {/* Vertical grid lines helper */}
                    <div className="absolute inset-0 grid grid-cols-40 gap-0.5 pointer-events-none">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <div key={i} className="h-full border-r border-slate-800/10"></div>
                      ))}
                    </div>

                    {/* Task Bar */}
                    <div 
                      className={`h-5 rounded-md absolute cursor-pointer group-hover:brightness-110 active:scale-98 transition-all duration-300 flex items-center justify-center ${colors.bar}`}
                      style={{ 
                        left: `calc(${startPct}% + 1px)`, 
                        width: `calc(${widthPct}% - 2px)` 
                      }}
                    >
                      <span className="text-[9px] font-bold text-white tracking-wide truncate px-1 select-none">
                        {item.name}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid Legend Row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 border-t border-slate-850 pt-3 relative z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded border border-orange-400"></span>
            <span>Ruta Crítica (Impacto Directo)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-gradient-to-r from-sky-500 to-indigo-600 rounded border border-sky-400"></span>
            <span>Tareas Paralelas</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          <span>Método de Estimación: Wideband Delphi</span>
        </div>
      </div>

      {/* Gantt Detail Modal Card */}
      {selectedTask && (
        <div className="mt-4 bg-slate-950 border border-slate-850 rounded-xl p-4 flex items-start justify-between gap-4 z-20 relative animate-fade-in">
          <div className="space-y-1 w-full">
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 font-mono text-[9px] rounded-full font-bold uppercase tracking-widest ${
                selectedTask.critical ? 'bg-orange-500/15 text-orange-400 border border-orange-500/20' : 'bg-sky-500/15 text-sky-400 border border-sky-500/20'
              }`}>
                {selectedTask.critical ? 'Ruta Crítica' : 'Holgura Disponible'}
              </span>
              <span className="text-slate-500 text-xs">Hito de Planificación</span>
            </div>
            
            <h5 className="font-display font-bold text-base text-white mt-1">{selectedTask.name}</h5>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3 pt-3 border-t border-slate-850 text-xs">
              <div>
                <span className="text-slate-500 text-[10px] block">Semana de Inicio:</span>
                <span className="font-bold text-slate-200">Semana {selectedTask.start}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Duración Total:</span>
                <span className="font-bold text-emerald-400">{selectedTask.duration} Semanas ({selectedTask.duration * 5} días hábiles)</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Semana de Fin:</span>
                <span className="font-bold text-slate-200">Semana {selectedTask.end}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Predecesora(s) Directa:</span>
                <span className="font-bold text-indigo-400">{selectedTask.predecessors}</span>
              </div>
            </div>
          </div>
          <button 
            id="btn_gantt_close_detail"
            onClick={() => setSelectedTask(null)} 
            className="text-slate-500 hover:text-white text-xs px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg shrink-0"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}
