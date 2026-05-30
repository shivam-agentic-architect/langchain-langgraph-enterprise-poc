from pydantic import BaseModel, Field

class WorkflowResponse(BaseModel):
    """
    Pydantic response payload schema containing output from all AI agents.
    """
    requirement: str = Field(..., description="The original input project requirement.")
    user_stories: str = Field(..., description="Generated Epics, User Stories, and Acceptance Criteria.")
    architecture: str = Field(..., description="Generated Systems Architecture, Tech Stack, and Security design.")
    risks: str = Field(..., description="Generated Technical/Delivery Risks and Mitigation Strategies.")
    sprint_plan: str = Field(..., description="Generated Sprint Plan, Story Point Estimates, and Release Plan.")
    executive_summary: str = Field(..., description="CTO-level Executive Summary, timeline, and resource recommendations.")
    
    model_config = {
        "json_schema_extra": {
            "example": {
                "requirement": "Build a healthcare appointment booking platform",
                "user_stories": "### Epic 1: Booking Flow...",
                "architecture": "### System Architecture: Microservices...",
                "risks": "### Technical Risks: Scalability...",
                "sprint_plan": "### Sprint 1: Foundation...",
                "executive_summary": "### Executive Summary: Project overview..."
            }
        }
    }
