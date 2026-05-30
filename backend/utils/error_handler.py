from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException
from utils.logging import get_logger

logger = get_logger("error_handler")

def register_error_handlers(app: FastAPI) -> None:
    """
    Registers global exception handlers for the FastAPI application
    to return a standardized error response format.
    """
    @app.exception_handler(StarletteHTTPException)
    async def http_exception_handler(request: Request, exc: StarletteHTTPException):
        logger.warning(f"HTTP Exception: route={request.url.path} status_code={exc.status_code} detail={exc.detail}")
        return JSONResponse(
            status_code=exc.status_code,
            content={
                "status": "error",
                "message": exc.detail
            }
        )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request: Request, exc: RequestValidationError):
        errors = exc.errors()
        error_messages = []
        for error in errors:
            loc = ".".join(str(x) for x in error.get("loc", []))
            msg = error.get("msg", "Invalid value")
            error_messages.append(f"Field '{loc}': {msg}")
        
        combined_message = " | ".join(error_messages)
        logger.warning(f"Validation Exception: route={request.url.path} errors={combined_message}")
        
        return JSONResponse(
            status_code=422,
            content={
                "status": "error",
                "message": f"Validation Error - {combined_message}"
            }
        )

    @app.exception_handler(Exception)
    async def global_exception_handler(request: Request, exc: Exception):
        logger.exception(f"Unhandled Exception: route={request.url.path} error={str(exc)}")
        return JSONResponse(
            status_code=500,
            content={
                "status": "error",
                "message": "An unexpected internal server error occurred."
            }
        )
