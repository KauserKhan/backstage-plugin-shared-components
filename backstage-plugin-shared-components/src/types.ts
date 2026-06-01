export interface Component {
  id: string;
  name: string;
  description: string;
  version: string;
  adoption_rate: number;
  teams_using: number;
  status: 'active' | 'deprecated' | 'beta';
  documentation_url?: string;
  github_url?: string;
  created_at: string;
  updated_at: string;
  owner?: string;
}

export interface ComponentMetrics {
  total: number;
  adopted: number;
  avgAdoptionRate: number;
  totalTeams: number;
  onboardingTimeSaved: number; // in weeks
}

export interface DependencyNode {
  id: string;
  name: string;
  version: string;
  type: 'library' | 'utility' | 'component';
}

export interface DependencyEdge {
  source: string;
  target: string;
  weight: number;
}

export interface DependencyGraph {
  nodes: DependencyNode[];
  edges: DependencyEdge[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}
