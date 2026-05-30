from pydantic import BaseModel, Field

class WorkflowRequest(BaseModel):
    """
    Pydantic request payload validation schema for the workflow execution.
    """
    requirement: str = Field(
        ...,
        min_length=1,
        description="The core project requirement to analyze and estimate.",
        examples=["Build a healthcare appointment booking platform"]
    )
