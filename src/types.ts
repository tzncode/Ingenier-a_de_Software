/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Goal {
  id: string;
  objective: string;
  priority: 'Alta' | 'Media' | 'Bajo' | string;
  metric: string;
}

export interface Requirement {
  id: string;
  func: string;
  priority: 'Alta' | 'Media' | 'Bajo' | string;
  estimation: string;
}

export interface WbsItem {
  id: string;
  description: string;
  effort: string;
  responsible: string;
  level: 1 | 2 | 3;
}

export interface GanttItem {
  name: string;
  start: number; // In weeks
  duration: number; // In weeks
  end: number; // In weeks
  predecessors: string;
  critical: boolean;
}

export interface TeamRole {
  role: string;
  professional: string;
  responsibilities: string;
  iaInteraction: string;
}

export interface AiFeature {
  tag: string;
  title: string;
  description: string;
}

export interface ViabilityFactor {
  factor: string;
  level: 'Bajo' | 'Medio' | 'ALTO' | 'SÍ' | 'NO' | string;
  impact: string;
}

export interface RiskItem {
  level: 'ALTO' | 'MEDIO' | 'BAJO' | string;
  risk: string;
  description: string;
  mitigation: string;
}

export interface RoadmapItem {
  period: string;
  milestone: string;
  deliverable: string;
  status: 'OK' | 'LAUN CH' | string;
}

export interface TechLayer {
  layer: string;
  tech: string;
  justification: string;
}

export interface NextStep {
  date: string;
  action: string;
}
