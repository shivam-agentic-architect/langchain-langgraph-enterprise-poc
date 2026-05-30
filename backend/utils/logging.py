import logging
import sys
from config.settings import settings

# Determine logging level based on settings
numeric_level = getattr(logging, settings.LOG_LEVEL.upper(), None)
if not isinstance(numeric_level, int):
    numeric_level = logging.INFO

# Configure the format for logs
log_format = "[%(asctime)s] [%(levelname)s] [%(name)s] [%(filename)s:%(lineno)d] - %(message)s"

# Basic config setup for the root logger
logging.basicConfig(
    level=numeric_level,
    format=log_format,
    handlers=[
        logging.StreamHandler(sys.stdout)
    ]
)

# Control log volume from third-party packages in production
logging.getLogger("openai").setLevel(logging.WARNING)
logging.getLogger("urllib3").setLevel(logging.WARNING)
logging.getLogger("httpcore").setLevel(logging.WARNING)
logging.getLogger("httpx").setLevel(logging.WARNING)

def get_logger(name: str) -> logging.Logger:
    """
    Returns a logger instance for the given name.
    """
    return logging.getLogger(name)
