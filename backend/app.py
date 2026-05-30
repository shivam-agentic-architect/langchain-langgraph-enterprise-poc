from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.router import router as api_router
from utils.error_handler import register_error_handlers
from utils.logging import get_logger

# Retrieve the configured logger
logger = get_logger("app")

# Create FastAPI application instance
app = FastAPI(
    title="AI Project Management Multi-Agent System API",
    description=(
        "A robust, production-grade enterprise API that leverages LangGraph and LangChain "
        "to coordinate five specialized AI agents. Together, they transform unstructured "
        "business project requirements into structured Epics, User Stories, Cloud Architecture, "
        "Risk Mitigations, Sprint Plans, and Executive Deliverables."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/api/v1/openapi.json"
)

# Configure Cross-Origin Resource Sharing (CORS) Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to allowed origins e.g., config.settings.ALLOWED_ORIGINS
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register global standardized error/validation handlers
register_error_handlers(app)

# Register versioned routes under /api/v1 prefix
app.include_router(api_router, prefix="/api/v1")

@app.get(
    "/health",
    status_code=200,
    tags=["System Health"],
    summary="Microservice Health Status Checker",
    response_description="JSON detailing status indicator"
)
async def health_check():
    """
    Standard health check endpoint ensuring deployment and dependency viability.
    """
    logger.debug("System Health check queried successfully.")
    return {"status": "healthy"}

logger.info("FastAPI Application initialization complete.")
