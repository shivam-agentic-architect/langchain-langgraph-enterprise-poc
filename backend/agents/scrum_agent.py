from models.state import ProjectState
from services.llm_service import llm_service
from utils.logging import get_logger

logger = get_logger("scrum_agent")

def scrum_agent(state: ProjectState) -> dict:
    """
    Scrum Agent Node: Responsible for producing a Sprint Plan, 
    Story Point Estimations, and a Release Plan based on stories, architecture, and risks.
    """
    user_stories = state.get("user_stories", "")
    architecture = state.get("architecture", "")
    risks = state.get("risks", "")
    logger.info("Scrum Agent: Started processing sprint planning.")
    
    prompt = f"""You are a certified Scrum Master and Senior Agile Project Manager.
Use the following inputs to design a complete, high-quality Agile project blueprint:

User Stories & Acceptance Criteria:
{user_stories}

Architecture Design & Tech Stack:
{architecture}

Risk Assessment & Mitigation:
{risks}

Your output must be structured in clear markdown and include:
1. Sprint Plan: Logical grouping of deliverables into structured 2-week Sprints (e.g. Sprint 1 to Sprint 4).
2. Story Point Estimation: Estimate the story points (Fibonacci sequence: 1, 2, 3, 5, 8, 13) for main user stories and technical enablers, detailing the rationale behind the estimations.
3. Release Plan: Concrete milestones (MVP, Beta, Production Release) with target timelines and dependencies.

Make the output extremely professional, realistic, and structured.
"""
    try:
        response_content = llm_service.invoke(prompt)
        logger.info("Scrum Agent: Completed successfully.")
        return {"sprint_plan": response_content}
    except Exception as e:
        logger.error(f"Scrum Agent: Error encountered during sprint planning: {str(e)}")
        raise e
