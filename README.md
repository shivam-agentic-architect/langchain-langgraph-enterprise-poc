# AI Project Management Multi-Agent System

An enterprise-ready, open-source multi-agent software blueprint and requirement analyzer. The system coordinates five specialized AI Agents orchestrated via a sequential **LangGraph** workflow to transform unstructured project requirements into highly structured project deliverables.

---

## 🏗️ Architecture Design

```text
       ┌────────────────────────┐
       │   React 18 SPA Client  │ (Vite + TypeScript + Tailwind + ShadCN)
       └───────────┬────────────┘
                   │
                   │ (HTTP / JSON Endpoint Triggers)
                   ▼
       ┌────────────────────────┐
       │   FastAPI Backend API  │ (Routing, Logging & Error Middlewares)
       └───────────┬────────────┘
                   │
                   │ (Async ainvoke state loop)
                   ▼
       ┌────────────────────────┐
       │   LangGraph Workflow   │ (ProjectState State Machine)
       └───────────┬────────────┘
                   │
         ┌─────────┴─────────┬───────────────────┬───────────────────┐
         ▼                   ▼                   ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐ ┌──────────────────┐
│    BA Agent     │ │ Architect Agent │ │   Risk Agent    │ │   Scrum Agent    │
└────────┬────────┘ └────────┬────────┘ └────────┬────────┘ └────────┬─────────┘
         │                   │                   │                   │
         └─────────┬─────────┴───────────────────┴───────────────────┘
                   │ (Consolidated output synthesis)
                   ▼
       ┌────────────────────────┐
       │Executive Summary Agent │ (CTO High-Level Report & Staffing Sizer)
       └───────────┬────────────┘
                   │
                   ▼
       ┌────────────────────────┐
       │ Consolidated Response  │ (Rendered output cards & exports)
       └────────────────────────┘
```

---

## 🚀 Key Features

- **Coordinated Agency**: Five autonomous LLM agents (BA, Architect, Risk, Scrum, and Executive Summary) collaborate to deliver comprehensive specs.
- **State-machine Orchestration**: Coordinated via LangGraph `StateGraph` to ensure loose coupling and perfect sequential consistency.
- **Unified Logging & Error Catching**: Built-in centralized logging and global error intercepts that capture and map exceptions into standardized response formats.
- **Resilient Client Architecture**: Axios-based React API client supporting dynamic host bindings, exponential retry limits, and global timeout tolerances.
- **Instant Offline Mock Mode**: Local sandbox simulation enabled via `VITE_USE_MOCK=true` or UI settings switches, returning complete blueprint models instantly.
- **Unified Dossier Exporting**: Supports clipboard copy actions, printable document setups, and raw Markdown (`.md`) file downloads.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, ShadCN UI, TanStack Query, Axios, Framer Motion, Lucide icons.
- **Backend**: Python 3.11+, FastAPI, LangChain, LangGraph, OpenAI GPT-4o-mini, Pydantic v2, Uvicorn, Python Dotenv.
- **Testing**: Vitest & React Testing Library (Frontend), Pytest & Pytest-cov & Pytest-asyncio (Backend), Playwright (E2E Integration).
- **Deployment**: Docker, Docker Compose, AWS Amplify, AWS ECS Fargate, AWS App Runner.

---

## 📁 Repository Structure

```
project-root/
├── .github/
│   └── workflows/
│       ├── frontend.yml         # CI Pipeline for React
│       └── backend.yml          # CI Pipeline for FastAPI
├── backend/                     # Core Backend Service
│   ├── app.py                   # FastAPI Application initialization
│   ├── requirements.txt         # Package requirements
│   ├── pytest.ini               # Pytest configurations
│   ├── .env.example             # Safe backend env variables template
│   ├── config/                  # Settings loaders
│   ├── utils/                   # Loggers and error boundaries
│   ├── services/                # LLM service layers
│   ├── models/                  # Pydantic and TypedDict states
│   ├── agents/                  # Agent nodes (BA, Architect, Risk, Scrum, Exec Summary)
│   ├── graph/                   # Sequential workflow state graph
│   └── tests/                   # Pytest suites
├── frontend/                    # Core Frontend Application
│   ├── Dockerfile               # Production static assets container
│   ├── nginx.conf               # SPA routing Nginx configs
│   ├── package.json             # Locked scripts and package dependencies
│   ├── tsconfig.json            # Compiler configurations
│   ├── vite.config.ts           # Vitest and build configurations
│   ├── src/                     # React application codebase
│   └── e2e/                     # Playwright integration specs
├── docs/                        # Compliance & Architecture Dossiers
│   ├── validation_report.md
│   ├── test_coverage_report.md
│   ├── integration_report.md
│   ├── performance_report.md
│   ├── security_report.md
│   └── deployment_readiness_report.md
├── assets/                      # System diagrams and branding
├── LICENSE                      # MIT Open Source License
└── .gitignore                   # Locked git ignore definitions
```

---

## 🚀 Local Quickstart Guide

### 1. Prerequisites
- **Node.js**: v18+
- **Python**: v3.11+
- **Docker** & **Docker Compose** (Optional for container runs)
- **OpenAI API Key** (`OPENAI_API_KEY`)

---

### 2. Backend Setup
1. Navigate into the backend subdirectory:
   ```bash
   cd backend
   ```
2. Create and activate a python virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file inside `backend/` and configure your API key (or duplicate `backend/.env.example`):
   ```env
   ENV=development
   LOG_LEVEL=INFO
   OPENAI_API_KEY=your_openai_api_key_here
   ```
5. Launch the FastAPI development server:
   ```bash
   uvicorn app:app --reload --host 127.0.0.1 --port 8000
   ```

---

### 3. Frontend Setup
1. Navigate into the frontend subdirectory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Launch the Vite development server:
   ```bash
   npm run dev
   ```
4. Visit `http://localhost:5173` in your browser (or `http://localhost:5174` if port 5173 is occupied).

---

## 🧪 Testing Manual

### 1. Backend Pytest Suites
Run unit, integration, and mocked LLM agent validations inside `/backend`:
```bash
# Run all tests
pytest

# Run tests with code coverage metrics
pytest --cov=app --cov=agents --cov=graph --cov=services --cov=utils --cov-report=term-missing
```

### 2. Frontend Vitest Suites
Run component, API client, and hook state machine tests inside `/frontend`:
```bash
# Run all tests
npm run test

# Run code coverage
npm run coverage
```

### 3. Playwright E2E Tests
Validate three complete user interface scenarios (successful execution, backend offline warnings, form inputs) inside `/frontend`:
```bash
# Install Playwright drivers
npx playwright install

# Run E2E scenarios
npm run test:e2e
```

---

## ☁️ Production AWS Deployments

### 1. AWS Amplify (Frontend Static Hosting)
Amplify automatically reads the root or sub-directory `amplify.yml` manifest to deploy React:
1. Connect this repository to **AWS Amplify Console**.
2. Set Environment Variables in Amplify:
   - `VITE_API_BASE_URL`: The active secure URL pointing to your deployed backend (e.g. `https://api.yourdomain.com`).
   - `VITE_USE_MOCK`: Set to `false` (or `true` for offline demo showcases).
3. Amplify will execute `npm ci` -> `npm run build` and distribute the `dist/` directory on CloudFront Edge networks.

---

### 2. AWS Backend container Deployments (ECS Fargate / App Runner)
We build a highly secure, multi-stage Docker image that exposes port `8000` and defines native Python health checks:

#### A. AWS ECS Fargate
1. Build and push the backend image to **AWS ECR**:
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <ecr_repo_url>
   docker build -t ai-agent-backend ./backend
   docker tag ai-agent-backend:latest <ecr_repo_url>/ai-agent-backend:latest
   docker push <ecr_repo_url>/ai-agent-backend:latest
   ```
2. Configure an **ECS Task Definition**:
   - Launch type: `FARGATE`
   - CPU/Memory: `0.5 vCPU / 1 GB`
   - Map container port `8000`.
   - Inject environment variables securely via AWS Systems Manager Parameter Store or Secrets Manager (`OPENAI_API_KEY`).
3. Deploy behind an **Application Load Balancer (ALB)** mapping HTTPS traffic on port 443 down to container port 8000.

#### B. AWS App Runner
1. Create an App Runner service pointing directly to the backend **AWS ECR** repository.
2. Select automatic or manual deployment triggers.
3. Configure environment variables (`OPENAI_API_KEY`) within the App Runner console.
4. AWS automatically routes, provisions, and exposes a secure HTTPS URL endpoint.

---

## 📄 Compliance & Performance Reports
For exhaustive audits regarding system properties, please review our compliance dossiers inside the `/docs` folder:
*   📄 **[Validation Report](file:///docs/validation_report.md)** - Code validations and automated fixes.
*   📊 **[Test Coverage Report](file:///docs/test_coverage_report.md)** - Vitest, Pytest, and Playwright metrics.
*   📡 **[Integration Report](file:///docs/integration_report.md)** - Full-stack data structures and client pacing hookups.
*   🕒 **[Performance Report](file:///docs/performance_report.md)** - Page loads and agent latency distributions.
*   🔒 **[Security Report](file:///docs/security_report.md)** - CORS policies, input validations, and threat mitigations.
*   ☁️ **[Deployment Readiness Report](file:///docs/deployment_readiness_report.md)** - Detailed AWS hosting layouts.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](file:///LICENSE) file for details.

---

## 👤 Author
**Shivam Charan**  
*AI Solution Architect | Agile Transformation Leader*
