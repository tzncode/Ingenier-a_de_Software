/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Network, ArrowRight, HelpCircle } from 'lucide-react';

interface CPMNode {
  id: string;
  name: string;
  category: 'core' | 'infra' | 'frontend' | 'logic' | 'quality' | 'start-end';
  critical: boolean;
  row: number; // 1: Top, 2: Center, 3: Bottom
  col: number; // 0 to 8 for grid placement
  predecessors: string[];
  successors: string[];
  durationText: string;
}

export default function CpmDiagram() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<CPMNode | null>(null);

  const nodes: CPMNode[] = [
    { id: "inicio", name: "INICIO", category: "start-end", critical: true, row: 2, col: 0, predecessors: [], successors: ["gps"], durationText: "Hito inicial" },
    
    // Top path
    { id: "gps", name: "GPS Hardware", category: "infra", critical: true, row: 1, col: 1, predecessors: ["inicio"], successors: ["backend", "bd_esp"], durationText: "8 semanas" },
    { id: "bd_esp", name: "BD Espacial", category: "infra", critical: false, row: 1, col: 2, predecessors: ["gps"], successors: ["portal_comp"], durationText: "8 semanas" },
    { id: "portal_comp", name: "Portal Comp.", category: "frontend", critical: true, row: 1, col: 3, predecessors: ["backend", "bd_esp"], successors: ["app_rep", "notif_wa", "devol_port"], durationText: "10 semanas" },
    { id: "devol_port", name: "Devol. Portal", category: "frontend", critical: false, row: 1, col: 5, predecessors: ["portal_comp", "vrp"], successors: ["testing"], durationText: "8 semanas" },
    
    // Center path
    { id: "backend", name: "Backend API", category: "infra", critical: true, row: 2, col: 2, predecessors: ["gps"], successors: ["vrp", "portal_comp", "chatbot", "notif_wa"], durationText: "12 semanas" },
    { id: "vrp", name: "VRP Algoritmo", category: "logic", critical: true, row: 2, col: 3, predecessors: ["backend"], successors: ["app_rep", "devol_port"], durationText: "19 semanas" },
    { id: "app_rep", name: "App Repartidor", category: "frontend", critical: true, row: 2, col: 4, predecessors: ["portal_comp", "vrp"], successors: ["testing"], durationText: "12 semanas" },
    { id: "chatbot", name: "Chatbot IA", category: "logic", critical: true, row: 2, col: 5, predecessors: ["backend"], successors: ["testing"], durationText: "15 semanas" },
    
    // Bottom path and trailing items
    { id: "notif_wa", name: "Notif. WhatsApp", category: "logic", critical: false, row: 3, col: 5, predecessors: ["backend", "portal_comp"], successors: ["testing"], durationText: "10 semanas" },
    
    // Concluding
    { id: "testing", name: "Testing QA", category: "quality", critical: true, row: 2, col: 6, predecessors: ["app_rep", "chatbot", "notif_wa", "devol_port"], successors: ["deploy"], durationText: "8 semanas" },
    { id: "deploy", name: "DEPLOY FIN", category: "start-end", critical: true, row: 2, col: 7, predecessors: ["testing"], successors: [], durationText: "6 semanas" }
  ];

  // Check state of arrows to highlight them
  const isArrowCritical = (fromId: string, toId: string) => {
    const from = nodes.find(n => n.id === fromId);
    const to = nodes.find(n => n.id === toId);
    return !!(from?.critical && to?.critical);
  };

  const getCategoryClasses = (node: CPMNode) => {
    if (node.critical) {
      return {
        card: "border-orange-500 bg-orange-950/20 shadow-[0_0_12px_rgba(249,115,22,0.25)] hover:bg-orange-950/40",
        badge: "bg-orange-900/50 text-orange-400 border border-orange-500/20",
        pill: "text-orange-400"
      };
    }
    
    switch (node.category) {
      case 'start-end':
        return { card: "border-slate-700 bg-slate-950 text-slate-300", badge: "bg-slate-800 text-slate-400", pill: "text-slate-400" };
      case 'infra':
        return { card: "border-sky-800 bg-sky-950/10 text-sky-200 hover:bg-sky-950/25", badge: "bg-sky-900/30 text-sky-400", pill: "text-sky-400" };
      case 'frontend':
        return { card: "border-purple-800 bg-purple-950/15 text-purple-200 hover:bg-purple-950/25", badge: "bg-purple-900/30 text-purple-400", pill: "text-purple-400" };
      case 'logic':
        return { card: "border-emerald-800 bg-emerald-950/10 text-emerald-200 hover:bg-emerald-950/25", badge: "bg-emerald-900/30 text-emerald-400", pill: "text-emerald-400" };
      case 'quality':
        return { card: "border-rose-800 bg-rose-950/10 text-rose-200 hover:bg-rose-950/25", badge: "bg-rose-900/30 text-rose-400", pill: "text-rose-400" };
    }
  };

  const isRelativelyHighlighted = (nodeId: string) => {
    if (!hoveredNode) return false;
    if (hoveredNode === nodeId) return true;
    const hoverNode = nodes.find(n => n.id === hoveredNode);
    return hoverNode?.predecessors.includes(nodeId) || hoverNode?.successors.includes(nodeId);
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-white relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-850 relative z-10 animate-fade-in">
        <div>
          <h4 className="font-display font-bold text-xl text-yellow-500">Diagrama de Camino Crítico (CPM)</h4>
          <p className="text-xs text-slate-400">Secuencia de dependencia lógica. Las conexiones naranjas indican la secuencia de cuello de botella crítico.</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
          <span>Haga clic en un nodo para analizar relaciones</span>
        </div>
      </div>

      {/* Grid Layout of Nodes */}
      <div className="relative z-10 overflow-x-auto pb-6 w-full">
        <div className="min-w-[1000px] grid grid-rows-3 grid-cols-8 gap-y-12 gap-x-6 relative py-4 px-2">
          
          {/* Loop over nodes and place them absolutely or using grid coordinates */}
          {nodes.map((node) => {
            const styles = getCategoryClasses(node);
            const isDimmed = hoveredNode && !isRelativelyHighlighted(node.id);
            const isCurrentSelected = selectedNode?.id === node.id;

            return (
              <div 
                key={node.id}
                style={{ gridRow: node.row, gridColumn: node.col + 1 }}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setSelectedNode(node)}
                className={`border rounded-xl p-3 shadow-md flex flex-col justify-between h-28 cursor-pointer relative transition-all duration-300 ${styles?.card} ${
                  isDimmed ? 'opacity-30 scale-95' : 'opacity-100 scale-100'
                } ${
                  isCurrentSelected ? 'ring-2 ring-sky-400 bg-slate-950/40' : ''
                }`}
              >
                {/* Node Label Info */}
                <div className="flex justify-between items-center gap-2">
                  <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded font-extrabold tracking-wider ${styles?.badge}`}>
                    {node.id.toUpperCase()}
                  </span>
                  {node.critical && (
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping"></span>
                  )}
                </div>

                <h5 className="font-display font-extrabold text-xs text-slate-100 mt-2 line-clamp-2">
                  {node.name}
                </h5>

                <div className="mt-auto flex justify-between items-center text-[9px] text-slate-400 border-t border-slate-850/60 pt-1.5 font-mono">
                  <span>DUR:</span>
                  <span className={`font-bold ${styles?.pill}`}>{node.durationText}</span>
                </div>

                {/* Draw connecting arrows to successors */}
                {/* For layout simplicity, we'll render SVG lines in background, but the relative arrow helpers work beautifully */}
              </div>
            );
          })}
        </div>
      </div>

      {/* Connection Flow Guide Overlay */}
      <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-850 text-xs flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-300 relative z-10">
        <span className="font-bold flex items-center gap-1.5"><Network className="w-3.5 h-3.5" /> Estructura de Ruta:</span>
        <span className="flex items-center gap-1 text-orange-400 font-bold">
          INICIO <ArrowRight className="w-3 h-3" /> GPS Hardware <ArrowRight className="w-3 h-3" /> Backend API <ArrowRight className="w-3 h-3" /> VRP/Portal <ArrowRight className="w-3 h-3" /> App Repartidor <ArrowRight className="w-3 h-3" /> QA <ArrowRight className="w-3 h-3" /> DEPLOY FIN
        </span>
      </div>

      {/* Selected CPM Node Analysis */}
      {selectedNode && (
        <div className="mt-4 bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-start justify-between gap-4 z-20 relative animate-fade-in">
          <div className="space-y-1 w-full">
            <span className={`px-2 py-0.5 text-[9px] rounded font-bold uppercase ${
              selectedNode.critical ? 'bg-orange-500/15 text-orange-400 border border-orange-500/20' : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}>
              {selectedNode.critical ? 'Nodo Crítico (Sin Margen de Demora)' : 'Nodo Secundario (Con Holgura)'}
            </span>
            <h5 className="font-display font-extrabold text-base text-white mt-1.5">{selectedNode.name}</h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3 pt-3 border-t border-slate-850 text-xs">
              <div>
                <span className="text-slate-500 text-[10px] block">Duración de Tarea:</span>
                <span className="font-bold text-emerald-400">{selectedNode.durationText}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Prerrequisitos (Entradas):</span>
                <div className="flex gap-1.5 flex-wrap mt-0.5">
                  {selectedNode.predecessors.length > 0 ? selectedNode.predecessors.map(p => (
                    <span key={p} className="px-1.5 py-0.2 bg-slate-900 border border-slate-850 rounded text-[9px] font-bold text-sky-400 capitalize">{p}</span>
                  )) : <span className="text-slate-500 italic">Ninguno (Origen)</span>}
                </div>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Sucesores (Salidad):</span>
                <div className="flex gap-1.5 flex-wrap mt-0.5">
                  {selectedNode.successors.length > 0 ? selectedNode.successors.map(s => (
                    <span key={s} className="px-1.5 py-0.2 bg-slate-900 border border-slate-850 rounded text-[9px] font-bold text-indigo-400 capitalize">{s}</span>
                  )) : <span className="text-slate-500 italic">Ninguno (Destino Final)</span>}
                </div>
              </div>
            </div>
          </div>
          <button 
            id="btn_cpm_close"
            onClick={() => setSelectedNode(null)} 
            className="text-slate-500 hover:text-white text-xs px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg shrink-0"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}
