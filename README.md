# LangGraph Multi-Agent System POC

## Overview

This project demonstrates a simple Multi-Agent AI System built using LangChain and LangGraph.

The system simulates collaboration between multiple AI agents to transform a business requirement into:

* User Stories
* Solution Architecture
* Risk Analysis
* Sprint Planning

## Architecture

```text
User Requirement
       |
       v
+----------------+
| BA Agent       |
+----------------+
       |
       v
+----------------+
| Architect Agent|
+----------------+
       |
       v
+----------------+
| Risk Agent     |
+----------------+
       |
       v
+----------------+
| Scrum Agent    |
+----------------+
       |
       v
 Final Report
```

## Agents

### BA Agent

Generates user stories and acceptance criteria.

### Architect Agent

Creates a high-level technical architecture.

### Risk Agent

Identifies project and technical risks.

### Scrum Agent

Builds sprint plans based on stories and architecture.

## Technology Stack

* Python 3.11+
* LangChain
* LangGraph
* OpenAI GPT-4o-mini
* python-dotenv

## Installation

### Clone Repository

```bash
git clone https://github.com/<your-username>/langgraph-multi-agent-poc.git

cd langgraph-multi-agent-poc
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

Windows

```bash
venv\Scripts\activate
```

Linux/Mac

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

## Environment Configuration

Create a `.env` file.

```env
OPENAI_API_KEY=your_openai_api_key
```

## Run Application

```bash
python main.py
```

## Example Input

```text
Build a healthcare appointment booking platform
```

## Example Output

* User Stories
* Architecture Design
* Risk Assessment
* Sprint Plan

## Future Enhancements

* Streamlit UI
* FastAPI Integration
* Vector Database Support
* Memory-enabled Agents
* Human-in-the-loop Approval Workflow
* Jira Integration

## Author

Shivam Charan
AI Solution Architect | Agile Transformation Leader
