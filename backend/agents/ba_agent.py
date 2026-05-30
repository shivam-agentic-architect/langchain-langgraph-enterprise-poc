from models.state import ProjectState
from services.llm_service import llm_service
from utils.logging import get_logger

logger = get_logger("ba_agent")

def ba_agent(state: ProjectState) -> dict:
    """
    BA Agent Node: Responsible for generating Epics, User Stories, 
    and Acceptance Criteria from the initial product requirement.
    """
    requirement = state.get("requirement", "")
    logger.info("BA Agent: Started processing requirement.")
    
    prompt = f"""You are a professional Senior Business Analyst / Product Owner.
Based on the following product requirement, generate detailed, professional-grade Agile requirements:

Product Requirement:
{requirement}

Your output must be structured in clear markdown and include:
1. Epics: Strategic categories grouping the product capabilities.
2. User Stories: Individual items using the format:
   - "As a [User Role], I want to [Action/Feature], so that [Value/Goal]"
3. Acceptance Criteria: For each user story, provide robust acceptance criteria, preferably in Given-When-Then format.

Ensure the requirements are production-ready, clean, and comprehensive.
"""
    try:
        response_content = llm_service.invoke(prompt)
        logger.info("BA Agent: Completed successfully.")
        return {"user_stories": response_content}
    except Exception as e:
        logger.error(f"BA Agent: Error encountered during generation: {str(e)}")
        raise e
