from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

llm = ChatOpenAI(model="gpt-4o-mini")

def architect_agent(state):

    prompt = f"""
    Create architecture for:
    {state['requirement']}
    """

    response = llm.invoke(prompt)

    return {
        "architecture": response.content
    }