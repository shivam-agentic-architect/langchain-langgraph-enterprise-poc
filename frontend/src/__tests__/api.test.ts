import { describe, it, expect, vi, beforeEach } from 'vitest';
import { invokeWorkflow, getBackendUrl } from '../services/api';

vi.mock('axios', () => {
  return {
    default: {
      create: vi.fn().mockReturnValue({
        interceptors: {
          request: { use: vi.fn(), eject: vi.fn() },
          response: { use: vi.fn(), eject: vi.fn() }
        },
        post: vi.fn()
      })
    }
  };
});

describe('API Service Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should resolve dynamic backend URL from settings or environment defaults', () => {
    const defaultUrl = getBackendUrl();
    expect(defaultUrl).toBe('http://localhost:8000');

    localStorage.setItem('ai_agent_settings', JSON.stringify({ backendUrl: 'https://api.production.internal' }));
    const prodUrl = getBackendUrl();
    expect(prodUrl).toBe('https://api.production.internal');
  });

  it('should immediately return high-fidelity mock data offline when VITE_USE_MOCK is enabled', async () => {
    localStorage.setItem('ai_agent_use_mock', 'true');
    const result = await invokeWorkflow("Build a healthcare appointment booking platform");
    
    expect(result.requirement).toBe("Build a healthcare appointment booking platform");
    expect(result.user_stories).toContain("Patient Identity");
    expect(result.architecture).toContain("AWS Container Clusters");
  });

  it('should use default mock when keyword match does not identify healthcare domain', async () => {
    localStorage.setItem('ai_agent_use_mock', 'true');
    const result = await invokeWorkflow("Some completely random software task");
    
    expect(result.requirement).toBe("Some completely random software task");
    expect(result.user_stories).toContain("System Baseline Setup");
    expect(result.executive_summary).toContain("Multi-agent");
  });
});
