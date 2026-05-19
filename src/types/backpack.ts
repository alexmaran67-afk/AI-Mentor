/**
 * Базові типи для Knowledge Backpack системи
 */

export interface CompetencyNode {
  id: string;
  name: string;
  description: string;
  mastery_level: number; // 0-1 (0% - 100%)
  prerequisites: string[]; // IDs вузлів, які мають бути засвоєні
  errors: ErrorRecord[];
  cognitive_load: number; // 0-1
  last_reviewed: Date;
}

export interface ErrorRecord {
  id: string;
  type: 'misconception' | 'calculation' | 'conceptual' | 'procedural';
  description: string;
  frequency: number;
  severity: 'low' | 'medium' | 'high';
  timestamp: Date;
}

export interface StudentBackpack {
  student_id: string;
  created_at: Date;
  last_updated: Date;
  competencies: Map<string, CompetencyNode>;
  cognitive_limit: number; // макс когнітивне навантаження
}

/**
 * And-Or граф для Student's Backpack
 * AND: усі prerequisites мають бути виконані
 * OR: можна вибрати один із альтернативних шляхів
 */
export interface AndOrGraphNode {
  id: string;
  type: 'AND' | 'OR' | 'LEAF'; // LEAF = компетенція без розгалужень
  competency_id: string; // посилання на CompetencyNode
  children: string[]; // IDs дочірніх вузлів
  parent: string | null;
  empathetic_branch?: {
    triggered: boolean;
    remediation_strategy: 'analogy' | 'real_world_example' | 'visual_representation' | 'step_by_step';
    reason: string;
  };
}

export interface StudentBackpackGraph {
  student_id: string;
  domain: string; // е.g. "physics_thermodynamics"
  root_node_id: string;
  nodes: Map<string, AndOrGraphNode>;
  edges: Map<string, string[]>; // adjacency list
  active_path: string[]; // поточний шлях навчання
  completed_nodes: Set<string>;
  failed_nodes: Set<string>; // вузли з помилками
}

/**
 * Метрики для прийняття рішень про гілкування
 */
export interface EmpathyMetrics {
  cognitive_dissonance_detected: boolean;
  confidence_level: number; // 0-1
  motivation_level: number; // 0-1
  estimated_time_to_mastery: number; // у хвилинах
  error_pattern_detected: boolean;
  recommended_remediation: string;
}
