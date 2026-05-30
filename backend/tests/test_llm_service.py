import pytest
from unittest.mock import patch, MagicMock
from services.llm_service import llm_service

def test_llm_service_get_llm():
    """
    Verifies that get_llm returns the initialized ChatOpenAI instance.
    """
    llm = llm_service.get_llm()
    assert llm is not None

@patch("services.llm_service.ChatOpenAI.invoke")
def test_llm_service_invoke_success(mock_invoke):
    """
    Verifies successful execution and content parsing in invoke.
    """
    mock_res = MagicMock()
    mock_res.content = "AI Generated Response Content"
    mock_invoke.return_value = mock_res
    
    result = llm_service.invoke("Draft a plan")
    assert result == "AI Generated Response Content"
    mock_invoke.assert_called_once()

@patch("services.llm_service.ChatOpenAI.invoke")
def test_llm_service_invoke_error_handling(mock_invoke):
    """
    Asserts exception bubble propagation upon downstream OpenAI connectivity drops.
    """
    mock_invoke.side_effect = ValueError("Invalid Model Parameter")
    with pytest.raises(ValueError) as exc_info:
        llm_service.invoke("Draft a plan")
    assert "Invalid Model Parameter" in str(exc_info.value)
