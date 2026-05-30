import axios from 'axios';
import type { AgentOutputs } from '../types/workflow';

// Helper to get backend URL from local settings override or environment variables
export const getBackendUrl = (): string => {
  const savedSettings = localStorage.getItem('ai_agent_settings');
  if (savedSettings) {
    try {
      const parsed = JSON.parse(savedSettings);
      if (parsed.backendUrl) {
        return parsed.backendUrl;
      }
    } catch (e) {
      console.error("Failed to parse settings for backend URL", e);
    }
  }
  return import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
};

// Create a pre-configured Axios client instance
const apiClient = axios.create({
  timeout: 120000, // 120 seconds timeout for full multi-agent workflow orchestration
  headers: {
    'Content-Type': 'application/json',
  }
});

// Configure Request Interceptor to append correct dynamically-resolved baseURL
apiClient.interceptors.request.use(
  (config) => {
    const backendUrl = getBackendUrl();
    const cleanUrl = backendUrl.endsWith('/') ? backendUrl.slice(0, -1) : backendUrl;
    config.baseURL = cleanUrl;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Configure Response Interceptor with retry capability for network anomalies
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    if (!config) {
      return Promise.reject(error);
    }

    // Set or read retry count
    config.retryCount = config.retryCount ?? 0;

    // Retry max 2 times on timeout or general network connectivity failure
    if (config.retryCount < 2 && (error.code === 'ECONNABORTED' || !error.response)) {
      config.retryCount += 1;
      console.warn(`API Client: Connection issue. Retrying request... (Attempt ${config.retryCount}/2)`);
      
      // Delay before next attempt (exponential backoff)
      const backoffDelay = config.retryCount * 1500;
      await new Promise((resolve) => setTimeout(resolve, backoffDelay));
      
      return apiClient(config);
    }

    // Format server validation and HTTP exception responses
    if (error.response && error.response.data) {
      const serverError = error.response.data;
      if (serverError.status === 'error' && serverError.message) {
        error.message = serverError.message;
      } else if (serverError.detail) {
        error.message = typeof serverError.detail === 'string' 
          ? serverError.detail 
          : JSON.stringify(serverError.detail);
      }
    }

    return Promise.reject(error);
  }
);

// High-fidelity mock responses used for demo pipelines or when offline
export const MOCK_BLUEPRINT_OUTPUTS: Record<string, AgentOutputs> = {
  healthcare: {
    requirement: "Build a healthcare appointment booking platform",
    user_stories: `### Epics & Agile User Stories (BA Agent)

#### Epic 1: Patient Identity & Medical Portals
*   **As a** registered patient,
    **I want to** complete profile onboarding including upload of insurance cards,
    **So that** medical billing can process my coverage prior to meeting doctors.
    *   **Acceptance Criteria**:
        *   Given an uploaded JPEG/PNG insurance scan, when billing department inspects it, then optical character parsing pre-populates insurance ID fields with 95% accuracy.
        *   Given HIPPA standards, when account data is stored, then field-level encryption masks private insurance numbers.

#### Epic 2: Real-time Consultation Scheduler
*   **As a** patient,
    **I want to** query doctors by rating specialty and real-time open slots,
    **So that** I can book consultation.
    *   **Acceptance Criteria**:
        *   Given concurrent search loads, when multiple patients attempt to lock a single slot, then the system uses distributed Redis locks to assign it to the first checkout responder and notifies the other of slot expiration.`,
    architecture: `### System Topologies & Cloud Engineering (Architect Agent)

#### 1. Decoupled Containerized Services
We utilize a **Service-Oriented Microservices Architecture** deployed on AWS Container Clusters:
- **Client Side**: React SPA served via AWS Route 53 and CloudFront edge points.
- **API Gateway Layer**: Kong API Gateway handling rate-limiting and authorization checks.
- **Application Logic**: Python FastAPI microservices running in EKS or ECS Fargate private subnets.
- **Caching & Locks**: Amazon ElastiCache (Redis cluster) facilitating appointment locks.

#### 2. Technical Stack
*   **Languages & Frameworks**: React 18, TypeScript, Tailwind, FastAPI, LangGraph
*   **Database**: PostgreSQL RDS cluster configured with multi-AZ failovers
*   **Access Control**: JWT authentication mapped to Cognito Identity Pools`,
    risks: `### Technical Risk Matrix & Mitigation Actions (Risk Agent)

| Risk ID | Description | Severity | Probability | Action Plan |
| :--- | :--- | :--- | :--- | :--- |
| **TR-001** | Accidental PHI exposure via debug/error trace logs | Critical | Low | Implement custom Logging filters within FastAPI to automatically scrub string patterns resembling SSNs, medical licenses, or clinical records. |
| **TR-002** | High concurrency lock contention during morning hours | High | Medium | Implement dynamic sliding time windows for slot lockouts. If checkout isn't confirmed inside 5 minutes, release locking key instantly. |
| **DR-001** | Stripe Medical-Merchant authorization delay | Medium | High | Construct local MockPayment providers to enable comprehensive sandbox scheduling dry-runs during development. |`,
    sprint_plan: `### Agile Milestones & Delivery Schedules (Scrum Agent)

#### 1. Estimation Framework
Story sizes are estimated using standard planning poker with the Fibonacci sequence (1, 2, 3, 5, 8, 13). Main epic features are sized at 8 SP due to external service integrations.

#### 2. Six-Week Agile Roadmap
*   **Sprint 1: Secure Identity & Schemas (Weeks 1-2)**
    - Implement Cognito Auth and database relational tables with column-level HIPAA encryption.
*   **Sprint 2: Scheduler & Concurrency Locks (Weeks 3-4)**
    - Implement scheduling engine, calendars, and Redis transaction lockers.
*   **Sprint 3: Pay-out & Alerts (Weeks 5-6)**
    - Stripe transaction integrations, outbound SMS/Email alerts, and full load diagnostics.`,
    executive_summary: `### CTO Executive Synthesis (Executive Summary Agent)

#### 1. Executive Summary
The Healthcare Appointment Booking Platform leverages collaborative AI engineering to deliver a scalable, HIPAA-compliant, and high-performance booking ecosystem. By separating authentication, scheduling, and billing flows, we maximize fault tolerance and ensure seamless integration with local hospital systems.

#### 2. Estimated Capital & Sizing
- **Sizing**: 6 Weeks timeline (3 standard two-week Sprints).
- **Team**: 1 Solutions Architect, 2 Backend Engineers, 2 Frontend UI Developers, 1 QA Automation Analyst, and 1 Agile Product Manager.`
  },
  default: {
    requirement: "Custom Requirement Spec",
    user_stories: `### Epics & User Stories (BA Agent)
- **Epic 1: System Baseline Setup**: Enable core submission routes and data modeling.
- **User Story 1.1**: As a developer, I want custom inputs parsed so that the system generates plans.`,
    architecture: `### System Architecture (Architect Agent)
- **Design**: Microservices design using FastAPI and Docker.
- **Infrastructure**: AWS ECS Fargate, S3, and RDS PostgreSQL.`,
    risks: `### Risk Audit (Risk Agent)
- **Network Outage**: Connection issues to OpenAI services.
  - *Mitigation*: Enable local prompt cache policies.`,
    sprint_plan: `### Scrum Milestones (Scrum Agent)
- **Sprint 1**: Backend API setup and DB Migrations.
- **Sprint 2**: Dashboard interface completion and end-to-end integration.`,
    executive_summary: `### CTO Executive Summary (Executive Summary Agent)
- **Brief**: Unified system orchestrating Multi-agent requirements analysis.
- **Timeline**: 4 Weeks total.
- **Team**: 3 engineers and 1 product manager.`
  }
};

export const invokeWorkflow = async (requirement: string): Promise<AgentOutputs> => {
  // Check if mock mode is active via VITE_USE_MOCK or localStorage
  const useMock = import.meta.env.VITE_USE_MOCK === 'true' || localStorage.getItem('ai_agent_use_mock') === 'true';
  if (useMock) {
    console.info("API Client: [MOCK MODE] Simulating multi-agent pipeline offline...");
    // Simulate natural latency (1.5 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const reqLower = requirement.toLowerCase();
    const mockKey = reqLower.includes('health') || reqLower.includes('appointment') || reqLower.includes('doctor')
      ? 'healthcare'
      : 'default';
      
    return {
      ...MOCK_BLUEPRINT_OUTPUTS[mockKey],
      requirement
    };
  }

  try {
    // Correctly invoke backend endpoint prefix under /api/v1/workflow/invoke
    const response = await apiClient.post<AgentOutputs>('/api/v1/workflow/invoke', {
      requirement,
    });
    return response.data;
  } catch (error: any) {
    console.error("API Client: Failed to coordinate workflow backend request", error);
    throw error;
  }
};
