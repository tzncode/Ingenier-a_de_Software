/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WBS_ITEMS } from '../data';
import { WbsItem } from '../types';
import { Network, Grid, List, HelpCircle, Briefcase, Server, Monitor, Settings, CheckSquare } from 'lucide-react';

export default function WbsDiagram() {
  const [activeItem, setActiveItem] = useState<WbsItem | null>(null);
  const [viewType, setViewType] = useState<'tree' | 'grid'>('tree');

  // Direct categories mapping for visual representation
  const rootNode = { id: "0.0", title: "SISTEMA ANDREANI", subtitle: "Seguimiento y Trazabilidad Logística" };

  const level1Nodes = [
    { id: "1.0", title: "GESTIÓN DEL PROYECTO", color: "from-slate-700 to-slate-850", icon: Briefcase },
    { id: "2.0", title: "INFRAESTRUCTURA", subtitle: "GPS / BACKEND", color: "from-sky-700 to-indigo-900", icon: Server },
    { id: "3.0", title: "INTERFACES", subtitle: "DE USUARIO", color: "from-purple-700 to-pink-900", icon: Monitor },
    { id: "4.0", title: "LÓGICA", subtitle: "DE NEGOCIO", color: "from-emerald-700 to-teal-900", icon: Settings },
    { id: "5.0", title: "CALIDAD &", subtitle: "DESPLIEGUE", color: "from-rose-700 to-amber-900", icon: CheckSquare }
  ];

  // Group level 2's under level 1's
  const getSubNodes = (parentPrefix: string) => {
    return WBS_ITEMS.filter(it => it.level === 2 && it.id.startsWith(parentPrefix[0]));
  };

  const getSubTasks = (parentPrefix: string) => {
    return WBS_ITEMS.filter(it => it.level === 3 && it.id.startsWith(parentPrefix.slice(0, 3)));
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-850 relative z-10">
        <div>
          <h4 className="font-display font-bold text-xl text-sky-400">Diagrama de Desglose de Trabajo (WBS)</h4>
          <p className="text-xs text-slate-400">Estructura interactiva organizada por niveles y dependencias de rol</p>
        </div>
        <div className="flex bg-slate-800 p-1 rounded-xl">
          <button 
            id="btn_wbs_tree"
            onClick={() => setViewType('tree')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${viewType === 'tree' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <Network className="w-3.5 h-3.5" />
            Estructura Modular
          </button>
          <button 
            id="btn_wbs_grid"
            onClick={() => setViewType('grid')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${viewType === 'grid' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <Grid className="w-3.5 h-3.5" />
            Vista Desplegada
          </button>
        </div>
      </div>

      {viewType === 'tree' ? (
        <div className="relative z-10 w-full overflow-x-auto min-w-full pb-6">
          <div className="min-w-[960px] flex flex-col items-center">
            {/* Level 0: Root */}
            <div className="w-64 bg-gradient-to-r from-slate-950 to-slate-900 border-2 border-slate-700 rounded-xl p-3.5 text-center shadow-lg relative mb-10 group hover:border-sky-400 transition-all">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-slate-800 border border-slate-750 text-[10px] uppercase tracking-wider rounded-md font-bold text-sky-300">Nivel 0</span>
              <h5 className="font-display font-extrabold text-sm tracking-wide text-white">{rootNode.title}</h5>
              <p className="text-[10px] text-slate-400">{rootNode.subtitle}</p>
              {/* Connector Point */}
              <div className="absolute left-1/2 bottom-0 w-0.5 h-10 bg-slate-700 -mb-10"></div>
            </div>

            {/* Level 1 Wrapper with top straight connector bar */}
            <div className="relative w-full flex justify-between px-4">
              {/* horizontal connection line across level 1 cols */}
              <div className="absolute top-0 left-[10%] right-[10%] h-0.5 bg-slate-700"></div>

              {level1Nodes.map((n1, idx1) => {
                const subNodes = getSubNodes(n1.id);
                const Icon = n1.icon;
                return (
                  <div key={n1.id} className="flex flex-col items-center w-[18%] relative pt-10">
                    {/* Vertical link down from horizontal bar */}
                    <div className="absolute top-0 left-1/2 w-0.5 h-10 bg-slate-700"></div>

                    {/* Level 1 Node Card */}
                    <div className={`w-full bg-gradient-to-br ${n1.color} border border-white/10 rounded-xl p-3 text-center shadow-md relative group hover:scale-105 transition-all cursor-pointer`}>
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-slate-850/90 border border-white/5 text-[9px] uppercase tracking-wider rounded-md font-bold text-slate-300">
                        {n1.id}
                      </span>
                      <div className="mx-auto flex items-center justify-center w-7 h-7 bg-white/10 rounded-lg mb-1.5 text-white">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h6 className="font-display font-bold text-[11px] leading-tight text-white">{n1.title}</h6>
                      {n1.subtitle && <p className="text-[9px] text-white/70 leading-normal mt-0.5">{n1.subtitle}</p>}
                    </div>

                    {/* Level 2 Area Subtree Container */}
                    <div className="mt-8 w-full flex flex-col gap-3 relative">
                      {/* vertical timeline connector line */}
                      <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-800 -translate-x-1/2 pointer-events-none"></div>
                      
                      {subNodes.map((n2) => {
                        const tasks = getSubTasks(n2.id);
                        return (
                          <div 
                            key={n2.id} 
                            onClick={() => {
                              const found = WBS_ITEMS.find(it => it.id === n2.id);
                              if (found) setActiveItem(found);
                            }}
                            className="bg-slate-850 border border-slate-800 hover:border-sky-500 rounded-lg p-2 text-center shadow-sm relative z-10 hover:scale-[1.03] duration-155 transition-all cursor-pointer group"
                          >
                            <span className="text-[8px] font-bold text-sky-400 block mb-0.5">{n2.id}</span>
                            <span className="text-[10px] font-medium text-slate-200 group-hover:text-white leading-tight block line-clamp-2">{n2.description}</span>
                            {/* Short indicator of sub-tasks headcount */}
                            {tasks.length > 0 && (
                              <div className="mt-1 inline-flex items-center gap-1 bg-sky-950/80 border border-sky-900 text-sky-300 text-[8px] px-1.5 py-0.5 rounded-full">
                                <span>{tasks.length} sub-tareas</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Grid Display with detailed Level 3 and efforts details */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10 max-h-[500px] overflow-y-auto pr-2">
          {WBS_ITEMS.map((item) => {
            const isL1 = item.level === 1;
            const isL2 = item.level === 2;
            const isL3 = item.level === 3;

            return (
              <div 
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                  isL1 
                  ? 'bg-slate-950 border-sky-900 col-span-1 md:col-span-2 lg:col-span-3' 
                  : isL2 
                  ? 'bg-slate-850 border-slate-750 hover:border-indigo-500' 
                  : 'bg-slate-900/60 border-slate-800/80 hover:border-emerald-500'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                    isL1 ? 'bg-sky-950 text-sky-400' : isL2 ? 'bg-indigo-950 text-indigo-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    Ref {item.id}
                  </span>
                  
                  {item.effort !== '–' && (
                    <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded font-bold">
                      {item.effort}
                    </span>
                  )}
                </div>

                <p className={`mt-2 font-display ${
                  isL1 ? 'text-sm font-bold text-white' : isL2 ? 'text-[13px] font-semibold text-slate-200' : 'text-xs text-slate-300'
                }`}>
                  {item.description}
                </p>

                {item.responsible !== '–' && (
                  <div className="mt-2 text-[10px] text-slate-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                    <span>Resp: <strong className="text-slate-300">{item.responsible}</strong></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Selected Item Detail Panel Modal/Overlay */}
      {activeItem && (
        <div className="mt-4 bg-slate-950/95 border border-slate-850 p-4 rounded-xl flex items-start justify-between gap-4 z-20 relative animate-fade-in">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-sky-950 text-sky-400 text-[10px] font-mono rounded font-bold">ID WBS {activeItem.id}</span>
              <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-extrabold ${
                activeItem.level === 1 ? 'bg-sky-500/20 text-sky-400' : activeItem.level === 2 ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/20 text-emerald-400'
              }`}>
                Nivel {activeItem.level}
              </span>
            </div>
            <h5 className="font-display font-bold text-sm text-white mt-1.5">{activeItem.description}</h5>
            
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-3 text-xs pt-2 border-t border-slate-850">
              <div>
                <span className="text-slate-500 text-[11px] block">Estimación/Esfuerzo:</span>
                <span className="font-bold text-emerald-400">{activeItem.effort === '–' ? 'No aplica (Contenedor)' : activeItem.effort}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[11px] block">Responsable del Módulo:</span>
                <span className="font-bold text-indigo-300">{activeItem.responsible === '–' ? 'No asignado' : activeItem.responsible}</span>
              </div>
            </div>
          </div>
          <button 
            id="btn_wbs_close_detail"
            onClick={() => setActiveItem(null)} 
            className="text-slate-500 hover:text-white text-xs px-2 py-1 bg-slate-900 border border-slate-800 rounded-lg"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}
