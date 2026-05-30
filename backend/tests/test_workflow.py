import pytest
from unittest.mock import patch
from graph.workflow import graph, invoke_workflow

@pytest.mark.asyncio
@patch("services.llm_service.LLMService.invoke")
async def test_workflow_state_machine_execution(mock_llm_invoke):
    """
    Verifies that the compiled LangGraph completes execution of all five nodes
    sequentially, populating all expected outputs.
    """
    # Setup mock returns for sequential agent triggers
    mock_llm_invoke.side_effect = [
        "BA Agent User Stories output",
        "Architect Agent Architecture output",
        "Risk Agent Risks output",
        "Scrum Agent Sprint Plan output",
        "Executive Summary Agent Synthesis output"
    ]

    initial_state = {
        "requirement": "Build a secure patient portal",
        "user_stories": "",
        "architecture": "",
        "risks": "",
        "sprint_plan": "",
        "executive_summary": ""
    }

    # Run the compiled graph asynchronously
    result = await graph.ainvoke(initial_state)

    assert result["requirement"] == "Build a secure patient portal"
    assert result["user_stories"] == "BA Agent User Stories output"
    assert result["architecture"] == "Architect Agent Architecture output"
    assert result["risks"] == "Risk Agent Risks output"
    assert result["sprint_plan"] == "Scrum Agent Sprint Plan output"
    assert result["executive_summary"] == "Executive Summary Agent Synthesis output"
    assert mock_llm_invoke.call_count == 5
