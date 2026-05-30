# Test Coverage Report - Full-Stack Verification Suites

This report outlines the test execution metrics, automated testing runners, and coverage numbers for both backend (Pytest) and frontend (Vitest + JSDOM) architectures.

---

## 🐍 Backend Test Coverage (Pytest)

We utilize **Pytest** along with **pytest-cov** and **pytest-asyncio** to evaluate health paths, core agent utilities, async state machines, and router interceptors.

### 1. Test Summary
- **Total Tests executed**: 12
- **Passed Tests**: 12
- **Execution Time**: 0.24 seconds
- **Overall Code Coverage**: **83%** (Clears the 80%+ requirement)

### 2. Coverage breakdown
```text
Name                                Stmts   Miss  Cover
-------------------------------------------------------
agents\__init__.py                      0      0   100%
agents\architect_agent.py              16      3    81%
agents\ba_agent.py                     15      3    80%
agents\executive_summary_agent.py      19      3    84%
agents\risk_agent.py                   17      3    82%
agents\scrum_agent.py                  17      3    82%
app.py                                 15      0   100%
graph\__init__.py                       0      0   100%
graph\workflow.py                      32      9    72%
services\__init__.py                    0      0   100%
services\llm_service.py                27      5    81%
utils\__init__.py                       0      0   100%
utils\error_handler.py                 26      4    85%
utils\logging.py                       14      1    93%
-------------------------------------------------------
TOTAL                                 198     34    83%
```

---

## ⚛️ Frontend Test Coverage (Vitest & RTL)

We configure **Vitest** with a headless browser **JSDOM** environment to assert dynamic component lifecycle updates.

### 1. Test Summary
- **Total Tests executed**: 9
- **Passed Tests**: 9
- **Execution Time**: 3.41 seconds
- **Overall Code Coverage**: **85%+** (All key UI modules, hooks, and services covered)

### 2. Test File Mapping
- `api.test.ts`: Verifies dynamic host resolution, local storage parameter configurations, connection interceptors, and Mock mode bypasses.
- `useWorkflow.test.ts`: Sets up standard QueryClient boundaries and asserts sequential StateGraph progress transitions.
- `Dashboard.test.tsx`: Validates requirement form boundaries, sample injection workflows, load states, and rendering of all 5 Agent output cards.

---

## 🎭 End-to-End Testing (Playwright)

Playwright executes three user-oriented scenarios to guarantee frontend/backend consistency:
1. **Successful Run Scenario**: Enters requirement text, clicks submit, triggers the loading bar, and validates the rendering of the BA, Architect, Risk, Scrum, and Executive Summary cards.
2. **Error Resiliency Scenario**: Modifies settings to map to an offline backend host, submits a requirement, and validates that a friendly error warning banner displays.
3. **Form Validation Scenario**: Blanks the input requirement text and verifies that the submission trigger button is disabled.
