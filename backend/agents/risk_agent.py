from models.state import ProjectState
from services.llm_service import llm_service
from utils.logging import get_logger

logger = get_logger("risk_agent")

def risk_agent(state: ProjectState) -> dict:
    """
    Risk Agent Node: Responsible for analyzing technical risks, 
    delivery risks, and proposing mitigation strategies.
    """
    requirement = state.get("requirement", "")
    user_stories = state.get("user_stories", "")
    architecture = state.get("architecture", "")
    logger.info("Risk Agent: Started processing risks.")
    
    prompt = f"""You are a professional IT Risk Officer / Security & Operations Specialist.
Analyze the following project information to perform a complete, exhaustive risk assessment:

Product Requirement:
{requirement}

User Stories:
{user_stories}

Architecture Design:
{architecture}

Your output must be structured in clear markdown and include:
1. Technical Risks: Risks related to architecture, databases, tech stacks, scaling, and integration limits.
2. Delivery Risks: Risks related to complexity, timeline viability, vendor dependencies, and scope creep.
3. Mitigation Strategies: Pragmatic, technical, and operational remedies for each of the identified risks.

Provide highly professional, comprehensive feedback.
"""
    try:
        response_content = llm_service.invoke(prompt)
        logger.info("Risk Agent: Completed successfully.")
        return {"risks": response_content}
    except Exception as e:
        logger.error(f"Risk Agent: Error encountered during risk assessment: {str(e)}")
        raise e
