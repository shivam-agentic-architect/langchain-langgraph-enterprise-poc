import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useWorkflow } from '../hooks/useWorkflow';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

// Mock our API client invoke method to avoid making true HTTP calls during unit tests
vi.mock('../services/api', () => ({
  invokeWorkflow: vi.fn().mockImplementation(async (req) => {
    return {
      requirement: req,
      user_stories: "## Mock Stories",
      architecture: "## Mock Architecture",
      risks: "## Mock Risks",
      sprint_plan: "## Mock Sprints",
      executive_summary: "## Mock Summary"
    };
  })
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      mutations: { retry: false }
    }
  });
  return ({ children }: { children: React.ReactNode }) => (
    React.createElement(QueryClientProvider, { client: queryClient }, children)
  );
};

describe('useWorkflow Hook Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with standard idle workflow state', () => {
    const { result } = renderHook(() => useWorkflow(), { wrapper: createWrapper() });
    
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isSuccess).toBe(false);
    expect(result.current.state.status).toBe('idle');
    expect(result.current.state.progressPercent).toBe(0);
    expect(result.current.state.nodes).toHaveLength(6);
  });

  it('should trigger simulation model and pace sequential node transitions successfully', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useWorkflow(), { wrapper: createWrapper() });

    act(() => {
      result.current.runSimulation("Test app requirement");
    });

    expect(result.current.state.status).toBe('loading');
    expect(result.current.state.progressPercent).toBe(5);
    expect(result.current.state.activeNodeId).toBe('requirement');

    // Fast-forward simulation timing increments
    act(() => {
      vi.advanceTimersByTime(3000); // Progresses past BA
    });
    expect(result.current.state.progressPercent).toBeGreaterThan(5);

    act(() => {
      vi.advanceTimersByTime(25000); // Fully completes simulated execution
    });

    expect(result.current.state.status).toBe('success');
    expect(result.current.state.progressPercent).toBe(100);
    expect(result.current.state.outputs).toBeDefined();
    
    vi.useRealTimers();
  });
});
