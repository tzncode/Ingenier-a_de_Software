/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TEAM_ROLES } from '../data';
import { TeamRole } from '../types';
import { Shield, Sparkles, User, UserCheck, Code, Layers, MessageSquare, Database } from 'lucide-react';

export default function TeamDiagram() {
  const [activeRole, setActiveRole] = useState<TeamRole | null>(TEAM_ROLES.find(r => r.role.includes("Agente")) || TEAM_ROLES[0]);

  // Positions on circle: (cx, cy) on an absolute coordinates or using CSS grid
  // center represents AI Orchestrator
  const rolesWithPos = TEAM_ROLES.map((r, i) => {
    let icon = User;
    if (r.role.includes("Manager")) icon = UserCheck;
    else if (r.role.includes("Arquitecto")) icon = Layers;
    else if (r.role.includes("Backend")) icon = Code;
    else if (r.role.includes("Frontend")) icon = MessageSquare;
    else if (r.role.includes("Data Scientist") || r.role.includes("GIS")) icon = Database;
    else if (r.role.includes("QA")) icon = Shield;
    else if (r.role.includes("Agente")) icon = Sparkles;

    return { ...r, icon };
  });

  const aiOrchestrator = rolesWithPos.find(r => r.role.includes("Agente"));
  const teamMembers = rolesWithPos.filter(r => !r.role.includes("Agente"));

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-25 pointer-events-none"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-850 relative z-10 animate-fade-in">
        <div>
          <h4 className="font-display font-bold text-xl text-amber-500">Modelo de Equipo con Integración de IA</h4>
          <p className="text-xs text-slate-400">Modelo ágil multidisciplinario con participación de IA como Agente Orquestador activo.</p>
        </div>
        <div className="text-xs bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg text-amber-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          IA Orquestador en el Centro
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
        
        {/* Visual Map (Desktop/lg uses 7cols, Mobile stacked) */}
        <div className="lg:col-span-7 flex justify-center items-center py-6 min-h-[380px] bg-slate-950/40 rounded-xl relative border border-slate-850 overflow-hidden">
          
          {/* Connecting Line SVGs in background */}
          <div className="absolute inset-0 pointer-events-none">
            <svg className="w-full h-full opacity-40">
              {/* Lines from center (50%, 50%) to surrounding items */}
              {/* Draw 6 lines radially */}
              <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="50%" y1="50%" x2="85%" y2="30%" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="50%" y1="50%" x2="85%" y2="70%" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="50%" y1="50%" x2="15%" y2="70%" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="50%" y1="50%" x2="15%" y2="30%" stroke="#d97706" strokeWidth="2" strokeDasharray="3,3" />
              
              {/* Outer boundary circular layout */}
              <circle cx="50%" cy="50%" r="35%" fill="none" stroke="#1e293b" strokeWidth="1" />
            </svg>
          </div>

          {/* Center Orchestrator Node */}
          {aiOrchestrator && (
            <div 
              onClick={() => setActiveRole(aiOrchestrator)}
              className={`absolute w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center text-center cursor-pointer p-2 z-20 hover:scale-105 transition-all outline-dashed outline-2 outline-amber-500/40 outline-offset-4 ${
                activeRole?.role === aiOrchestrator.role
                ? 'bg-amber-500 text-slate-950 border-white shadow-[0_0_25px_rgba(245,158,11,0.5)]'
                : 'bg-slate-900 text-amber-400 border-amber-500 hover:bg-slate-850 hover:shadow-[0_0_15px_rgba(245,158,11,0.2)]'
              }`}
            >
              <Sparkles className="w-6 h-6 mb-1" />
              <h6 className="font-display font-extrabold text-[10px] leading-tight uppercase tracking-wider">Agente IA</h6>
              <span className="text-[8px] opacity-85 mt-0.5">Orquestador</span>
            </div>
          )}

          {/* Suroounding 6 Nodes arranged radially in coordinates */}
          {/* Nodes placed according to circular clock positions */}
          {teamMembers.map((member, idx) => {
            const MemberIcon = member.icon;
            const positions = [
              { top: "8%", left: "50%", transform: "translateX(-50%)" },   // PM
              { top: "25%", right: "8%" },                                  // Arch
              { bottom: "25%", right: "8%" },                               // Dev Backend
              { bottom: "8%", left: "50%", transform: "translateX(-50%)" },// Dev Frontend
              { bottom: "25%", left: "8%" },                                // Data Sci
              { top: "25%", left: "8%" },                                   // QA
            ];
            const pos = positions[idx];
            const isCurrent = activeRole?.role === member.role;

            return (
              <div
                key={member.role}
                onClick={() => setActiveRole(member)}
                style={pos}
                className={`absolute w-20 h-20 rounded-full border flex flex-col items-center justify-center text-center p-1.5 cursor-pointer z-20 hover:scale-105 transition-all ${
                  isCurrent
                  ? 'bg-sky-500 text-slate-950 border-white shadow-[0_0_15px_rgba(14,165,233,0.4)]'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                <MemberIcon className="w-4 h-4 mb-1" />
                <h6 className="font-display font-bold text-[8px] leading-tight line-clamp-2 max-w-[65px]">{member.role}</h6>
                <span className="text-[7px] text-slate-400 block mt-0.5">{member.professional}</span>
              </div>
            );
          })}
        </div>

        {/* Selected Role details panel (Desktop/lg 5cols) */}
        <div className="lg:col-span-5 h-full flex flex-col justify-between">
          {activeRole ? (
            <div className="bg-slate-950/60 border border-slate-850 p-5 rounded-xl flex-1 flex flex-col justify-between min-h-[300px] animate-fade-in relative">
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-3 border-b border-slate-850 pb-3">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">Rol del Proyecto</span>
                    <h5 className="font-display font-extrabold text-base text-white mt-0.5">{activeRole.role}</h5>
                  </div>
                  <span className="text-xl bg-slate-900 border border-slate-800 text-sky-400 p-2 rounded-lg">
                    {React.createElement(activeRole.role.includes("Agente") ? Sparkles : User, { className: "w-5 h-5 text-amber-400" })}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Profesional Asignado</span>
                  <p className="font-display font-semibold text-sm text-slate-200 mt-0.5">{activeRole.professional}</p>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Responsabilidades Principales</span>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{activeRole.responsibilities}</p>
                </div>

                <div className="bg-slate-900/40 border border-slate-85 0/60 p-3 rounded-lg">
                  <span className="text-amber-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Interacción con IA
                  </span>
                  <p className="text-xs text-slate-300 mt-1 italic leading-relaxed">"{activeRole.iaInteraction}"</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between text-[11px] text-slate-500">
                <span>Modo de Equipo: Ágil Scrum + Copiloto</span>
                <span>Desarrollo G1</span>
              </div>
            </div>
          ) : (
            <div className="bg-slate-950/20 border border-dashed border-slate-850 p-6 rounded-xl flex items-center justify-center text-center min-h-[300px]">
              <p className="text-sm text-slate-500">Haz clic en un miembro del equipo para ver su ficha técnica</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
