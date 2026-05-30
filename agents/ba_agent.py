from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

llm = ChatOpenAI(model="gpt-4o-mini")


def ba_agent(state):
    prompt = f"""
create use stories for:
{state['requirement']}
"""
    response = llm.invoke(prompt)
    return{
    "user_stories": response.content
    }