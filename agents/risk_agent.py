from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

llm = ChatOpenAI(model="gpt-4o-mini")

def risk_agent(state):

    prompt = f"""
    Analyze risks for:
    {state['requirement']}
    """

    response = llm.invoke(prompt)

    return {
        "risks": response.content
    }