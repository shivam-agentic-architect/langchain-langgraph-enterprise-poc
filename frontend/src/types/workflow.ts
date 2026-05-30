export interface AgentOutputs {
  requirement: string;
  user_stories: string;
  architecture: string;
  risks: string;
  sprint_plan: string;
  executive_summary: string;
}

export type AgentNodeId = 'requirement' | 'ba' | 'architect' | 'risk' | 'scrum' | 'executive_summary';

export interface WorkflowNode {
  id: AgentNodeId;
  label: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  timestamp?: string;
  durationMs?: number;
  agentName: string;
}

export interface WorkflowState {
  status: 'idle' | 'loading' | 'success' | 'error';
  progressPercent: number;
  activeNodeId: AgentNodeId | null;
  nodes: WorkflowNode[];
  error?: string;
  outputs?: AgentOutputs;
  estimatedSecondsLeft: number;
}

export interface HistoryItem {
  id: string;
  requirement: string;
  timestamp: string;
  status: 'success' | 'failed';
  outputs?: AgentOutputs;
  nodes?: WorkflowNode[];
}

export interface AppSettings {
  backendUrl: string;
  theme: 'light' | 'dark';
  exportFormat: 'markdown' | 'pdf' | 'both';
}
