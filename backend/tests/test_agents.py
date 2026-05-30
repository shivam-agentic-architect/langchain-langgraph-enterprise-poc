import pytest
from unittest.mock import patch, MagicMock
from models.state import ProjectState
from agents.ba_agent import ba_agent
from agents.architect_agent import architect_agent
from agents.risk_agent import risk_agent
from agents.scrum_agent import scrum_agent
from agents.executive_summary_agent import executive_summary_agent

@pytest.fixture
def base_state() -> ProjectState:
    return {
        "requirement": "Build a healthcare booking system",
        "user_stories": "Mock Stories Content",
        "architecture": "Mock Architecture Content",
        "risks": "Mock Risks Content",
        "sprint_plan": "Mock Sprint Plan Content",
        "executive_summary": ""
    }

@patch("agents.ba_agent.llm_service")
def test_ba_agent_node(mock_llm, base_state):
    mock_llm.invoke.return_value = "### Detailed Epics and User Stories"
    
    result = ba_agent(base_state)
    assert "user_stories" in result
    assert result["user_stories"] == "### Detailed Epics and User Stories"
    mock_llm.invoke.assert_called_once()

@patch("agents.architect_agent.llm_service")
def test_architect_agent_node(mock_llm, base_state):
    mock_llm.invoke.return_value = "### Technical Topologies and DB Schemas"
    
    result = architect_agent(base_state)
    assert "architecture" in result
    assert result["architecture"] == "### Technical Topologies and DB Schemas"
    mock_llm.invoke.assert_called_once()

@patch("agents.risk_agent.llm_service")
def test_risk_agent_node(mock_llm, base_state):
    mock_llm.invoke.return_value = "### Technical Risks Assessment"
    
    result = risk_agent(base_state)
    assert "risks" in result
    assert result["risks"] == "### Technical Risks Assessment"
    mock_llm.invoke.assert_called_once()

@patch("agents.scrum_agent.llm_service")
def test_scrum_agent_node(mock_llm, base_state):
    mock_llm.invoke.return_value = "### Sprint Plan Roadmap"
    
    result = scrum_agent(base_state)
    assert "sprint_plan" in result
    assert result["sprint_plan"] == "### Sprint Plan Roadmap"
    mock_llm.invoke.assert_called_once()

@patch("agents.executive_summary_agent.llm_service")
def test_executive_summary_agent_node(mock_llm, base_state):
    mock_llm.invoke.return_value = "### Executive Synthesized Brief"
    
    result = executive_summary_agent(base_state)
    assert "executive_summary" in result
    assert result["executive_summary"] == "### Executive Synthesized Brief"
    mock_llm.invoke.assert_called_once()
