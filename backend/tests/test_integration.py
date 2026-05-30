import pytest
from unittest.mock import patch

def test_workflow_invoke_route_success(client):
    """
    Validates that a POST to /api/v1/workflow/invoke successfully calls
    the orchestration workflow and returns valid Pydantic response payloads.
    """
    mock_workflow_return = {
        "requirement": "Build a secure healthcare portal",
        "user_stories": "Stories markdown",
        "architecture": "Architecture markdown",
        "risks": "Risks markdown",
        "sprint_plan": "Sprint plan markdown",
        "executive_summary": "CTO summary markdown"
    }

    with patch("api.router.invoke_workflow") as mock_invoke:
        mock_invoke.return_value = mock_workflow_return

        payload = {"requirement": "Build a secure healthcare portal"}
        response = client.post("/api/v1/workflow/invoke", json=payload)

        assert response.status_code == 200
        data = response.json()
        assert data["requirement"] == "Build a secure healthcare portal"
        assert data["user_stories"] == "Stories markdown"
        assert data["architecture"] == "Architecture markdown"
        assert data["risks"] == "Risks markdown"
        assert data["sprint_plan"] == "Sprint plan markdown"
        assert data["executive_summary"] == "CTO summary markdown"
        mock_invoke.assert_called_once_with("Build a secure healthcare portal")

def test_workflow_invoke_validation_failure(client):
    """
    Asserts that passing empty payload or invalid fields triggers validation errors
    and gets caught by the global error handler middleware returning standard JSON formats.
    """
    # Send empty payload to invoke validation failure (since requirement is required)
    response = client.post("/api/v1/workflow/invoke", json={})
    
    assert response.status_code == 422
    data = response.json()
    assert data["status"] == "error"
    assert "Validation Error" in data["message"]
