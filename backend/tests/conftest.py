import os
import sys
import pytest
from fastapi.testclient import TestClient

# Add parent directory to sys.path so that we can run tests directly
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

# Ensure mock environment variables are set before importing application modules
os.environ["ENV"] = "development"
os.environ["OPENAI_API_KEY"] = "sk-mock-key-for-testing-purposes-only-1234567890"
os.environ["LOG_LEVEL"] = "WARNING"

from app import app

@pytest.fixture(scope="module")
def client():
    """
    Standard FastAPI TestClient fixture.
    """
    with TestClient(app) as c:
        yield c
