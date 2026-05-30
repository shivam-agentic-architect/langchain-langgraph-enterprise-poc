from langgraph.graph import StateGraph, END
from models.state import ProjectState
from agents.ba_agent import ba_agent
from agents.architect_agent import architect_agent
from agents.risk_agent import risk_agent
from agents.scrum_agent import scrum_agent
from agents.executive_summary_agent import executive_summary_agent
from utils.logging import get_logger

logger = get_logger("workflow")

# 1. Define StateGraph and assign our ProjectState
workflow = StateGraph(ProjectState)

# 2. Add all workflow nodes representing our specialized agents
workflow.add_node("ba", ba_agent)
workflow.add_node("architect", architect_agent)
workflow.add_node("risk", risk_agent)
workflow.add_node("scrum", scrum_agent)
workflow.add_node("executive_summary", executive_summary_agent)

# 3. Create the sequential flow connections
workflow.set_entry_point("ba")
workflow.add_edge("ba", "architect")
workflow.add_edge("architect", "risk")
workflow.add_edge("risk", "scrum")
workflow.add_edge("scrum", "executive_summary")
workflow.add_edge("executive_summary", END)

# 4. Compile the completed multi-agent graph
graph = workflow.compile()

async def invoke_workflow(requirement: str) -> dict:
    """
    Invokes the multi-agent graph with the initial requirements payload.
    Uses async ainvoke for high concurrency inside FastAPI.
    """
    logger.info("Workflow: Initiated multi-agent execution pipeline.")
    
    # Initialize state dictionary
    initial_state: ProjectState = {
        "requirement": requirement,
        "user_stories": "",
        "architecture": "",
        "risks": "",
        "sprint_plan": "",
        "executive_summary": ""
    }
    
    try:
        # Execute the workflow graph asynchronously
        result = await graph.ainvoke(initial_state)
        logger.info("Workflow: Multi-agent execution pipeline completed successfully.")
        return result
    except Exception as e:
        logger.error(f"Workflow: Multi-agent execution pipeline failed: {str(e)}")
        raise e
