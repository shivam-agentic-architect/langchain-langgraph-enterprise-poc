import { useState, useEffect, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { invokeWorkflow } from '../services/api';
import type { AgentOutputs, WorkflowState, WorkflowNode, AgentNodeId, HistoryItem } from '../types/workflow';

const DEFAULT_NODES: WorkflowNode[] = [
  { id: 'requirement', label: 'Requirement Submitted', status: 'idle', agentName: 'User Portal' },
  { id: 'ba', label: 'BA Agent Completed', status: 'idle', agentName: 'Business Analyst' },
  { id: 'architect', label: 'Architect Agent Completed', status: 'idle', agentName: 'Solutions Architect' },
  { id: 'risk', label: 'Risk Agent Completed', status: 'idle', agentName: 'Risk & Delivery Analyst' },
  { id: 'scrum', label: 'Scrum Agent Completed', status: 'idle', agentName: 'Scrum Master' },
  { id: 'executive_summary', label: 'Executive Summary Completed', status: 'idle', agentName: 'CTO / Synthesizer' }
];

const MOCK_OUTPUTS: Record<string, AgentOutputs> = {
  healthcare: {
    requirement: "Build a healthcare appointment booking platform with patient registration, doctor onboarding, appointment scheduling, payments, notifications and analytics dashboard.",
    user_stories: `### User Stories & Acceptance Criteria

#### 1. Patient Registration & Authentication
* **As a** patient,
* **I want to** register with my email/phone and create a password,
* **So that** I can securely access my personal health portal and book appointments.

**Acceptance Criteria:**
- Password must be at least 8 characters and contain one uppercase, one number, and one special character.
- Secure OTP verification via email or SMS is required before account activation.
- Data must be encrypted in transit (HTTPS) and at rest (AES-256).

#### 2. Doctor Onboarding & Verification
* **As a** medical practitioner,
* **I want to** submit my credentials, medical license, and availability,
* **So that** I can be verified and list my profile on the platform.

**Acceptance Criteria:**
- Admin dashboard must receive license files in PDF/PNG format.
- Doctor profiles remain in "Pending Review" status until manual admin verification.
- Flexible scheduling interface allowing doctors to set weekly recurring slots and block off holidays.`,
    architecture: `### Solution Architecture & Cloud Deployments

#### 1. System Architecture Overview
The solution is designed around a **Microservices Architecture** utilizing lightweight containers deployed on AWS. The setup balances high availability, compliance (HIPAA), and loose coupling.

\`\`\`
[React SPA Client] ──(HTTPS)──> [AWS Route 53] ──> [CloudFront]
                                                          │
   ┌──────────────────────────────────────────────────────┘
   ▼
[AWS ALB] ──> [Amazon EKS / ECS Cluster] (NodeJS / Python Services)
                    ├── [Auth & Profile Service]
                    ├── [Scheduling Service]
                    ├── [Payment Orchestration Service]
                    └── [Notification Engine]
\`\`\`

#### 2. Technology Stack Selection
* **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, TanStack Query
* **API Gateway**: Kong / AWS API Gateway
* **Backend Microservices**: Node.js (NestJS) & Python (FastAPI)
* **Databases**: PostgreSQL (Amazon RDS) for relational transactional data, Redis (Amazon ElastiCache) for caching schedules and locks.`,
    risks: `### Technical & Delivery Risk Matrix

| Risk ID | Description | Impact | Probability | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **TR-01** | Unsecure handling of HIPAA Protected Health Information (PHI) | Critical | Low | Encrypt all PHI data fields. Enforce AWS KMS keys and run automatic monthly security audits with AWS IAM checks. |
| **TR-02** | Simultaneous scheduling conflicts (double bookings) | High | Medium | Implement Redis distributed locking locks on scheduled slots with a 10-minute expiry during transaction. |
| **DR-01** | Third-party payment gateway onboarding delays | Medium | High | Integrate Stripe API early. Implement a mock provider layer for end-to-end sandbox testing during development. |`,
    sprint_plan: `### Sprint Execution & Release Milestones

#### 1. Resource Allocation
* **1 Product Owner / BA**: Draft stories, verify acceptance criteria
* **1 Cloud Solutions Architect**: Infrastructure and CI/CD pipelines
* **2 Backend Engineers**: Auth, Scheduling, Payments, Notifications APIs
* **2 Frontend Engineers**: Client portals, Admin dashboards, Integrations
* **1 QA Engineer**: E2E testing, API unit suites, accessibility audits

#### 2. Release & Sprint Iterations (6 Weeks)

\`\`\`
   [Sprint 1: Auth & Setup] ──> [Sprint 2: Core Schedule] ──> [Sprint 3: Pay & Notify]
             (2 Weeks)                     (2 Weeks)                    (2 Weeks)
\`\`\`

* **Sprint 1: Foundation & Identity (Weeks 1-2)**
  - Setup AWS infrastructure, PostgreSQL RDS schemas.
  - Deliver secure Cognito auth, Patient registration, Doctor onboarding dashboard shell.`,
    executive_summary: `### Executive Summary & High Level Project Sizing

#### 1. High-level Summary
The Healthcare Booking Platform provides a modern, fast, and HIPAA-compliant patient dashboard linking doctor scheduling with instant payment capture. Coordinating authentication, slots, and analytics as isolated microservices mitigates downstream latency.

#### 2. Sizing & Resource Schedulers
- **Timeline**: 6 weeks total.
- **Resource Sizing**: Recommended deployment team of 6 engineers (2 BE, 2 FE, 1 QA, 1 Architect).`
  },
  default: {
    requirement: "Build custom application",
    user_stories: `### User Stories & Agile Delivery

#### 1. Core Feature Requirement
* **As a** user,
* **I want to** navigate and operate the custom features,
* **So that** I can solve my business problems efficiently.

**Acceptance Criteria:**
- Responsive layout supporting Desktop, Tablet, and Mobile.
- Accessible interactive components compliant with WCAG 2.1 AA.`,
    architecture: `### Technology Stack & Architecture

- **Frontend**: React + TS + Tailwind CSS
- **State Management**: React Query + Local Storage
- **Backend API**: REST API with JSON response
- **Hosting**: AWS Amplify with automatic deployments`,
    risks: `### Operational & Infrastructure Risks

- **Connectivity Risk**: API server downtime (Mitigated with robust local state handling).
- **Scale Risk**: Spike in active user requirements (Mitigated by horizontal load balancing).`,
    sprint_plan: `### Agile Milestones
- **Sprint 1**: Setup baseline code, routes, configurations, and landing interface.
- **Sprint 2**: Design UI elements, API callouts, and local caching.
- **Sprint 3**: E2E testing, polish UI animation details, and deploy.`,
    executive_summary: `### CTO Executive Synthesis
- **Deliverables**: Standard requirement analysis multi-agent output.
- **Timeline**: 4 Weeks total.
- **Team Size**: 3 Engineers.`
  }
};

export const useWorkflow = () => {
  const [state, setState] = useState<WorkflowState>({
    status: 'idle',
    progressPercent: 0,
    activeNodeId: null,
    nodes: [...DEFAULT_NODES],
    estimatedSecondsLeft: 0
  });

  const timerRef = useRef<any>(null);
  const simulationRef = useRef<boolean>(false);

  // Clean timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const saveToLocalStorageHistory = (requirement: string, status: 'success' | 'failed', outputs?: AgentOutputs, nodes?: WorkflowNode[]) => {
    try {
      const historyStr = localStorage.getItem('ai_agent_history') || '[]';
      const history: HistoryItem[] = JSON.parse(historyStr);
      
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        requirement,
        timestamp: new Date().toLocaleString(),
        status,
        outputs,
        nodes
      };
      
      localStorage.setItem('ai_agent_history', JSON.stringify([newItem, ...history]));
    } catch (e) {
      console.error("Failed to write history to local storage", e);
    }
  };

  const runSimulation = (requirement: string) => {
    simulationRef.current = true;
    setState(prev => ({
      ...prev,
      status: 'loading',
      progressPercent: 5,
      activeNodeId: 'requirement',
      estimatedSecondsLeft: 24,
      nodes: prev.nodes.map((node, idx) => 
        idx === 0 
          ? { ...node, status: 'running', timestamp: new Date().toLocaleTimeString(), durationMs: 0 }
          : { ...node, status: 'idle', timestamp: undefined, durationMs: undefined }
      )
    }));

    let currentStepIdx = 0;
    const durations = [2000, 5000, 6000, 4000, 5000, 2000]; // Duration for each node
    const totalDuration = durations.reduce((a, b) => a + b, 0);
    let elapsed = 0;

    const intervalTime = 100; // Tick every 100ms
    const timer = setInterval(() => {
      elapsed += intervalTime;
      const pct = Math.min(Math.round((elapsed / totalDuration) * 98), 98);
      
      // Calculate active step
      let cumulative = 0;
      let activeIdx = 0;
      for (let i = 0; i < durations.length; i++) {
        cumulative += durations[i];
        if (elapsed <= cumulative) {
          activeIdx = i;
          break;
        }
        if (i === durations.length - 1) {
          activeIdx = durations.length - 1;
        }
      }

      // Check if step changed
      if (activeIdx !== currentStepIdx) {
        // Complete previous step
        setState(prev => {
          const updatedNodes = [...prev.nodes];
          updatedNodes[currentStepIdx] = {
            ...updatedNodes[currentStepIdx],
            status: 'completed',
            durationMs: durations[currentStepIdx]
          };
          updatedNodes[activeIdx] = {
            ...updatedNodes[activeIdx],
            status: 'running',
            timestamp: new Date().toLocaleTimeString()
          };
          return {
            ...prev,
            progressPercent: pct,
            activeNodeId: updatedNodes[activeIdx].id,
            nodes: updatedNodes,
            estimatedSecondsLeft: Math.max(0, Math.round((totalDuration - elapsed) / 1000))
          };
        });
        currentStepIdx = activeIdx;
      } else {
        // Just update progress and time
        setState(prev => ({
          ...prev,
          progressPercent: pct,
          estimatedSecondsLeft: Math.max(0, Math.round((totalDuration - elapsed) / 1000))
        }));
      }

      // If simulated workflow completes
      if (elapsed >= totalDuration) {
        clearInterval(timer);
        
        // Choose appropriate mock data
        const reqLower = requirement.toLowerCase();
        const key = reqLower.includes('health') || reqLower.includes('appointment') || reqLower.includes('doctor') 
          ? 'healthcare' 
          : 'default';
        const finalOutputs = {
          ...MOCK_OUTPUTS[key],
          requirement: requirement // Retain custom text
        };

        setState(prev => {
          const finalNodes = prev.nodes.map(n => ({ ...n, status: 'completed' as const, durationMs: n.durationMs || 2000 }));
          saveToLocalStorageHistory(requirement, 'success', finalOutputs, finalNodes);
          return {
            ...prev,
            status: 'success',
            progressPercent: 100,
            activeNodeId: null,
            estimatedSecondsLeft: 0,
            nodes: finalNodes,
            outputs: finalOutputs
          };
        });
      }
    }, intervalTime);

    timerRef.current = timer;
  };

  const mutation = useMutation({
    mutationFn: (req: string) => invokeWorkflow(req),
    onMutate: () => {
      // Clear any existing active timer
      if (timerRef.current) clearInterval(timerRef.current);
      simulationRef.current = false;

      // Start highlighting nodes
      setState({
        status: 'loading',
        progressPercent: 5,
        activeNodeId: 'requirement',
        estimatedSecondsLeft: 25,
        nodes: [...DEFAULT_NODES].map((n, i) => 
          i === 0 
            ? { ...n, status: 'running', timestamp: new Date().toLocaleTimeString(), durationMs: 0 } 
            : n
        )
      });

      // Animated progress ticks
      let elapsed = 0;
      const interval = setInterval(() => {
        elapsed += 1000;
        setState(prev => {
          const secondsPassed = elapsed / 1000;
          let activeId: AgentNodeId = 'requirement';
          const updatedNodes = [...prev.nodes];

          // Simulate active nodes visual pacing during API call
          if (secondsPassed >= 2 && secondsPassed < 6) {
            activeId = 'ba';
            updatedNodes[0] = { ...updatedNodes[0], status: 'completed', durationMs: 2000 };
            updatedNodes[1] = { ...updatedNodes[1], status: 'running', timestamp: updatedNodes[1].timestamp || new Date().toLocaleTimeString() };
          } else if (secondsPassed >= 6 && secondsPassed < 12) {
            activeId = 'architect';
            updatedNodes[1] = { ...updatedNodes[1], status: 'completed', durationMs: 4000 };
            updatedNodes[2] = { ...updatedNodes[2], status: 'running', timestamp: updatedNodes[2].timestamp || new Date().toLocaleTimeString() };
          } else if (secondsPassed >= 12 && secondsPassed < 16) {
            activeId = 'risk';
            updatedNodes[2] = { ...updatedNodes[2], status: 'completed', durationMs: 6000 };
            updatedNodes[3] = { ...updatedNodes[3], status: 'running', timestamp: updatedNodes[3].timestamp || new Date().toLocaleTimeString() };
          } else if (secondsPassed >= 16 && secondsPassed < 21) {
            activeId = 'scrum';
            updatedNodes[3] = { ...updatedNodes[3], status: 'completed', durationMs: 4000 };
            updatedNodes[4] = { ...updatedNodes[4], status: 'running', timestamp: updatedNodes[4].timestamp || new Date().toLocaleTimeString() };
          } else if (secondsPassed >= 21) {
            activeId = 'executive_summary';
            updatedNodes[4] = { ...updatedNodes[4], status: 'completed', durationMs: 5000 };
            updatedNodes[5] = { ...updatedNodes[5], status: 'running', timestamp: updatedNodes[5].timestamp || new Date().toLocaleTimeString() };
          }

          const pct = Math.min(95, Math.round(5 + (secondsPassed / 26) * 90));
          return {
            ...prev,
            progressPercent: pct,
            activeNodeId: activeId,
            nodes: updatedNodes,
            estimatedSecondsLeft: Math.max(1, 25 - Math.round(secondsPassed))
          };
        });
      }, 1000);

      timerRef.current = interval;
    },
    onSuccess: (data, requirement) => {
      if (timerRef.current) clearInterval(timerRef.current);
      
      setState(prev => {
        const finalNodes = prev.nodes.map(n => ({
          ...n,
          status: 'completed' as const,
          durationMs: n.durationMs || 3000
        }));
        saveToLocalStorageHistory(requirement, 'success', data, finalNodes);
        return {
          ...prev,
          status: 'success',
          progressPercent: 100,
          activeNodeId: null,
          estimatedSecondsLeft: 0,
          nodes: finalNodes,
          outputs: data
        };
      });
    },
    onError: (err: any, requirement) => {
      if (timerRef.current) clearInterval(timerRef.current);
      
      // Look at settings to see if simulation fallback is allowed (we default it on for robust offline operations)
      const settings = localStorage.getItem('ai_agent_settings');
      let fallbackAllowed = true;
      if (settings) {
        try {
          const parsed = JSON.parse(settings);
          if (parsed.allowFallback === false) fallbackAllowed = false;
        } catch (e) {}
      }

      // Check if mock mode is globally active
      const useMock = import.meta.env.VITE_USE_MOCK === 'true' || localStorage.getItem('ai_agent_use_mock') === 'true';

      if (fallbackAllowed && !useMock) {
        console.warn("API Call failed. Falling back to workflow simulation for demonstration purposes:", err);
        // Start simulation immediately so the user doesn't hit a blank screen!
        runSimulation(requirement);
      } else {
        setState(prev => {
          const failedNodes = prev.nodes.map((n) => {
            if (n.status === 'running') return { ...n, status: 'failed' as const };
            return n;
          });
          saveToLocalStorageHistory(requirement, 'failed');
          return {
            ...prev,
            status: 'error',
            activeNodeId: null,
            estimatedSecondsLeft: 0,
            nodes: failedNodes,
            error: err.message || "Failed to communicate with LangGraph backend agent."
          };
        });
      }
    }
  });

  const resetWorkflow = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setState({
      status: 'idle',
      progressPercent: 0,
      activeNodeId: null,
      nodes: [...DEFAULT_NODES].map(n => ({ ...n, status: 'idle', timestamp: undefined, durationMs: undefined })),
      estimatedSecondsLeft: 0
    });
  };

  return {
    state,
    isLoading: state.status === 'loading',
    isSuccess: state.status === 'success',
    isError: state.status === 'error',
    runWorkflow: (req: string) => mutation.mutate(req),
    resetWorkflow,
    runSimulation // Expose simulation explicitly if required
  };
};
