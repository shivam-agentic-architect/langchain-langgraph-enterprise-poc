from typing import TypedDict

class ProjectState(TypedDict):
    """
    State representing the data passed along the LangGraph workflow.
    """
    requirement: str
    user_stories: str
    architecture: str
    risks: str
    sprint_plan: str
    executive_summary: str
