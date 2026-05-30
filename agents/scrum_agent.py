
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

llm = ChatOpenAI(model="gpt-4o-mini")

def scrum_agent(state):

    prompt = f"""
    Create sprint plan using:

    user_stories:
    {state['user_stories']}

    architecture:
    {state['architecture']}
    """

    response = llm.invoke(prompt)

    return {
        "sprint_plan": response.content
    }