from langgraph.graph import StateGraph, END
from models.state import ProjectState
from agents.ba_agent import ba_agent
from agents.architect_agent import architect_agent
from agents.risk_agent import risk_agent
from agents.scrum_agent import scrum_agent

workflow = StateGraph(ProjectState)

workflow.add_node("risk", risk_agent)
workflow.add_node("ba", ba_agent)
workflow.add_node("architect", architect_agent)
workflow.add_node("scrum", scrum_agent)

workflow.set_entry_point("ba")

workflow.add_edge("ba", "architect")
workflow.add_edge("architect", "risk")
workflow.add_edge("risk", "scrum")
workflow.add_edge("scrum", END)

graph =workflow.compile()
