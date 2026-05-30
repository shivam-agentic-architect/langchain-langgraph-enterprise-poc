import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dashboard } from '../pages/Dashboard';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

// Stub framer-motion animations which can interfere with JSDOM renders
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => React.createElement('div', props, children),
    span: ({ children, ...props }: any) => React.createElement('span', props, children),
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock the useWorkflow hook to return custom mock states
const mockRunWorkflow = vi.fn();
const mockResetWorkflow = vi.fn();
let mockWorkflowState = {
  status: 'idle',
  progressPercent: 0,
  activeNodeId: null,
  nodes: [],
  estimatedSecondsLeft: 0,
  outputs: undefined
};

vi.mock('../hooks/useWorkflow', () => ({
  useWorkflow: () => ({
    state: mockWorkflowState,
    isLoading: mockWorkflowState.status === 'loading',
    isSuccess: mockWorkflowState.status === 'success',
    isError: mockWorkflowState.status === 'error',
    runWorkflow: mockRunWorkflow,
    resetWorkflow: mockResetWorkflow,
    runSimulation: vi.fn()
  })
}));

const createWrapper = () => {
  const queryClient = new QueryClient();
  return ({ children }: { children: React.ReactNode }) => (
    React.createElement(QueryClientProvider, { client: queryClient }, children)
  );
};

describe('Dashboard Component Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockWorkflowState = {
      status: 'idle',
      progressPercent: 0,
      activeNodeId: null,
      nodes: [
        { id: 'requirement', label: 'Requirement Submitted', status: 'idle', agentName: 'User Portal' },
        { id: 'ba', label: 'BA Agent Completed', status: 'idle', agentName: 'Business Analyst' },
        { id: 'architect', label: 'Architect Agent Completed', status: 'idle', agentName: 'Solutions Architect' },
        { id: 'risk', label: 'Risk Agent Completed', status: 'idle', agentName: 'Risk & Delivery Analyst' },
        { id: 'scrum', label: 'Scrum Agent Completed', status: 'idle', agentName: 'Scrum Master' },
        { id: 'executive_summary', label: 'Executive Summary Completed', status: 'idle', agentName: 'CTO / Synthesizer' }
      ],
      estimatedSecondsLeft: 0,
      outputs: undefined
    };
  });

  it('should render the workspace header and core elements', () => {
    render(React.createElement(Dashboard, { loadedHistoryItem: null, onClearLoadedHistory: vi.fn() }), { wrapper: createWrapper() });
    
    expect(screen.getByText('AI Multi-Agent Workspace')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Describe your system requirements/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Execute Workflow/i })).toBeInTheDocument();
  });

  it('should allow typing requirements and prefilling from samples', () => {
    render(React.createElement(Dashboard, { loadedHistoryItem: null, onClearLoadedHistory: vi.fn() }), { wrapper: createWrapper() });
    
    const textarea = screen.getByPlaceholderText(/Describe your system requirements/i) as HTMLTextAreaElement;
    fireEvent.change(textarea, { target: { value: 'Build a system' } });
    expect(textarea.value).toBe('Build a system');

    const sampleBtn = screen.getByRole('button', { name: /Healthcare Sample/i });
    fireEvent.click(sampleBtn);
    expect(textarea.value).toContain('Build a healthcare appointment booking platform');
  });

  it('should enable execution triggers upon non-empty requirements submission', async () => {
    render(React.createElement(Dashboard, { loadedHistoryItem: null, onClearLoadedHistory: vi.fn() }), { wrapper: createWrapper() });
    
    const textarea = screen.getByPlaceholderText(/Describe your system requirements/i);
    fireEvent.change(textarea, { target: { value: 'Design a microservice platform' } });

    const submitBtn = screen.getByRole('button', { name: /Execute Workflow/i });
    fireEvent.click(submitBtn);

    expect(mockRunWorkflow).toHaveBeenCalledWith('Design a microservice platform');
  });

  it('should display the 5 agent output cards when the workflow successfully completes', () => {
    mockWorkflowState.status = 'success';
    mockWorkflowState.outputs = {
      requirement: "My project",
      user_stories: "User Stories Content",
      architecture: "Architecture Content",
      risks: "Risks Content",
      sprint_plan: "Sprint Plan Content",
      executive_summary: "Executive Summary Content"
    } as any;

    render(React.createElement(Dashboard, { loadedHistoryItem: null, onClearLoadedHistory: vi.fn() }), { wrapper: createWrapper() });

    expect(screen.getByText('Business Analyst Agent output')).toBeInTheDocument();
    expect(screen.getByText('Architect Agent output')).toBeInTheDocument();
    expect(screen.getByText('Risk Assessment Agent output')).toBeInTheDocument();
    expect(screen.getByText('Scrum Master Agent output')).toBeInTheDocument();
    expect(screen.getByText('Executive Summary Agent output')).toBeInTheDocument();
  });
});
