# Integration Report - Full-Stack Cohesion

This report documents the end-to-end integration mapping, connection flows, payload exchanges, and telemetry between the React front-end client and the FastAPI backend service.

---

## 🔗 Connection Mechanics

```text
[React Client] ────(POST /api/v1/workflow/invoke)────> [FastAPI Server]
                                                            │
   ┌────────────────────────────────────────────────────────┘
   ▼
[LangGraph Workflow]
   ├── Node 1: BA Agent ────────────> Generates Epics & User Stories
   ├── Node 2: Architect Agent ─────> Generates Stack & Cloud Topology
   ├── Node 3: Risk Agent ──────────> Generates Technical Risks & Mitigations
   ├── Node 4: Scrum Agent ─────────> Generates Sprints & Fibonacci points
   └── Node 5: Exec Summary Agent ──> Synthesizes Timeline & Staffing
                                                            │
   ┌────────────────────────────────────────────────────────┘
   ▼
[React Client] <───(JSON Response Payload mapping)─── [FastAPI Server]
```

---

## 📡 API Contract Specification

### 1. Request Payload
- **Endpoint**: `POST /api/v1/workflow/invoke`
- **Headers**: `'Content-Type': 'application/json'`
- **Payload Schema (`WorkflowRequest`)**:
  ```json
  {
    "requirement": "Build a healthcare appointment booking platform"
  }
  ```

### 2. Response Payload
- **Status**: `200 OK`
- **Response Schema (`WorkflowResponse`)**:
  ```json
  {
    "requirement": "Build a healthcare appointment booking platform",
    "user_stories": "### Epics & Agile User Stories...\n",
    "architecture": "### System Topologies & Cloud Engineering...\n",
    "risks": "### Technical Risk Matrix & Mitigation Actions...\n",
    "sprint_plan": "### Agile Milestones & Delivery Schedules...\n",
    "executive_summary": "### CTO Executive Synthesis...\n"
  }
  ```

---

## 🛡️ Connection Resiliency Features

1. **Structured Axios Interceptors**:
   - Compiles dynamic hostnames based on environment settings.
   - Standardizes response and error serialization.
2. **Exponential Backoff Retries**:
   - In the event of a transient timeout or socket disruption, the Axios client automatically schedules a retry after an incremental delay (1.5s -> 3.0s).
3. **Paced Node Highlighting**:
   - The React hook (`useWorkflow.ts`) uses active step visual pacing. As the async API call progresses, the UI highlights active nodes (`ba` → `architect` → `risk` → `scrum` → `executive_summary`) dynamically based on elapsed time estimates, offering a seamless user experience.
4. **Mock Fallback Selector**:
   - When offline or during local presentations, setting `VITE_USE_MOCK=true` or enabling the settings toggle bypasses true HTTP network requests and serves complete, high-fidelity blueprints instantly.
