from fastapi import APIRouter, HTTPException
from models.request_model import WorkflowRequest
from models.response_model import WorkflowResponse
from graph.workflow import invoke_workflow
from utils.logging import get_logger

logger = get_logger("api_router")

# Define the APIRouter with prefix '/workflow' and appropriate tags
router = APIRouter(prefix="/workflow", tags=["Workflow Execution"])

@router.post(
    "/invoke",
    response_model=WorkflowResponse,
    status_code=200,
    summary="Invoke Project Multi-Agent Blueprint System",
    description="Processes raw business requirements using coordinated AI Agents (BA, Architect, Risk, Scrum, and Executive Summary)."
)
async def invoke_agent_workflow(payload: WorkflowRequest):
    """
    Endpoint to coordinate execution of the LangGraph workflow.
    """
    logger.info(f"API: Request received for workflow invocation with requirement: '{payload.requirement[:50]}...'")
    
    try:
        # Delegate execution to the LangGraph runner
        workflow_output = await invoke_workflow(payload.requirement)
        
        # Build the final response payload matching the required Response Model
        response_data = WorkflowResponse(
            requirement=workflow_output.get("requirement", payload.requirement),
            user_stories=workflow_output.get("user_stories", ""),
            architecture=workflow_output.get("architecture", ""),
            risks=workflow_output.get("risks", ""),
            sprint_plan=workflow_output.get("sprint_plan", ""),
            executive_summary=workflow_output.get("executive_summary", "")
        )
        
        logger.info("API: Workflow completed successfully. Sending response.")
        return response_data
        
    except Exception as e:
        logger.error(f"API: Error occurred while invoking workflow graph: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred during workflow agent orchestration: {str(e)}"
        )
