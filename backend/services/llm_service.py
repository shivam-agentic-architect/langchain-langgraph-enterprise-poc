from langchain_openai import ChatOpenAI
from config.settings import settings
from utils.logging import get_logger

logger = get_logger("llm_service")

class LLMService:
    """
    LLM Service Layer responsible for initializing and providing
    reusable ChatOpenAI instance with OpenAI and error handling.
    """
    def __init__(self):
        try:
            api_key = settings.OPENAI_API_KEY
            if not api_key:
                logger.error("OPENAI_API_KEY is missing or empty in configuration settings.")
                raise ValueError("OPENAI_API_KEY environment variable is required.")
            
            # Reusable instance of ChatOpenAI
            self._llm = ChatOpenAI(
                model="gpt-4o-mini",
                api_key=api_key,
                temperature=0.7
            )
            logger.info("LLMService: ChatOpenAI (gpt-4o-mini) successfully initialized.")
        except Exception as e:
            logger.exception("LLMService initialization failed.")
            raise e

    def get_llm(self) -> ChatOpenAI:
        """
        Returns the reusable ChatOpenAI instance.
        """
        return self._llm

    def invoke(self, prompt: str) -> str:
        """
        Invokes the LLM with centralized error handling.
        """
        try:
            logger.debug("LLMService: Sending request to OpenAI API...")
            response = self._llm.invoke(prompt)
            return str(response.content)
        except Exception as e:
            logger.error(f"LLMService: LLM invocation failed: {str(e)}")
            raise e

# Instantiate the service layer globally for dependency injection
llm_service = LLMService()
