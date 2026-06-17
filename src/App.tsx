/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import DocumentLayout from './components/DocumentLayout';
import PresentationLayout from './components/PresentationLayout';
import { LayoutGrid, Presentation, FileText, Globe, GraduationCap, Github } from 'lucide-react';

export default function App() {
  const [viewMode, setViewMode] = useState<'document' | 'presentation'>('document');

  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#1a1a1a] pb-16 selection:bg-rose-100 selection:text-rose-900 border-[12px] border-white relative">
      
      {/* Top Brand Banner Header - Artistic Editorial Style */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end px-6 md:px-12 pt-10 pb-6 border-b border-black/10 no-print bg-white/50 backdrop-blur-xs">
        <div className="space-y-1">
          <p className="text-[10px] tracking-[0.2em] font-bold text-rose-600 uppercase">
            Ingeniería de Software II • Grupo 1 • 2025-2026
          </p>
          <h1 className="text-4xl md:text-5xl font-serif italic font-light tracking-tight text-[#1a1a1a] mt-1">
            Logística <span className="font-bold not-italic text-rose-600">Corporativa</span>
            <span className="font-sans font-light text-2xl md:text-3xl text-black/30 mx-3">|</span>
            <span className="font-serif italic font-bold text-3xl md:text-4xl">Trazabilidad</span>
          </h1>
          <p className="text-xs text-[#1a1a1a]/60 font-serif italic max-w-xl">
            Estructura de Desglose de Trabajo (WBS), Camino Crítico CPM, Hitos de Gantt y Modelo de Equipo con Copiloto IA (Claude/GPT)
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3 mt-6 md:mt-0">
          <div className="text-left md:text-right">
            <p className="text-[9px] tracking-widest uppercase opacity-50">Planificación de Proyecto</p>
            <p className="font-bold text-xs tracking-tighter text-[#1a1a1a]">REPORTE DE TRAZABILIDAD CORPORATIVO</p>
          </div>

          {/* Desktop/Mobile switcher buttons */}
          <div className="flex bg-[#EAEAE6] p-1 rounded-sm border border-black/10">
            <button
              id="btn_app_mode_document"
              onClick={() => setViewMode('document')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xs text-[11px] uppercase tracking-wider font-bold transition-all duration-250 ${
                viewMode === 'document' 
                  ? 'bg-rose-600 text-white font-extrabold shadow-xs' 
                  : 'text-[#1a1a1a]/60 hover:text-[#1a1a1a] hover:bg-black/5'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Documento
            </button>
            <button
              id="btn_app_mode_presentation"
              onClick={() => setViewMode('presentation')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xs text-[11px] uppercase tracking-wider font-bold transition-all duration-250 ${
                viewMode === 'presentation' 
                  ? 'bg-rose-600 text-white font-extrabold shadow-xs' 
                  : 'text-[#1a1a1a]/60 hover:text-[#1a1a1a] hover:bg-black/5'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              Diapositivas
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-10">
        
        {/* Toggleable Layout view components */}
        {viewMode === 'document' ? (
          <DocumentLayout />
        ) : (
          <PresentationLayout />
        )}

      </main>

      {/* Footer Info Statement (No-print to prevent paper clutter) */}
      <footer className="mt-20 border-t border-black/10 pt-8 pb-12 text-center text-[10px] uppercase tracking-widest text-[#1a1a1a]/60 space-y-3 no-print max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-wrap justify-center items-center gap-6">
          <span className="flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-rose-600" /> Ingeniería de Software II
          </span>
          <span>•</span>
          <span className="font-semibold text-[#1a1a1a]">Grupo 1</span>
          <span>•</span>
          <span>Servicios Logísticos © 2025</span>
          <span>•</span>
          <span className="font-mono">SYS-UID: 9942-01A-LOGISTICA</span>
        </div>
        <p className="text-[10px] lowercase max-w-lg mx-auto leading-relaxed italic text-black/40">
          * Reporte interactivo desarrollado en estricta conformidad con el contenido redactivo de los hilos de planificación de proyecto de la empresa de transporte logístico.
        </p>
      </footer>

    </div>
  );
}
