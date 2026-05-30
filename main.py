
# from graph.workflow import graph


# result = graph.invoke(
#     {
#         "requirement":
#         "Build a healthcare appointment booking platform"
#     }
# )




# print(result)




from graph.workflow import graph

result = graph.invoke({
    "requirement": "Build a healthcare appointment booking platform"
})

print("\n" + "="*80)
print("PROJECT REQUIREMENT")
print("="*80)
print(result.get("requirement", ""))

print("\n" + "="*80)
print("USER STORIES")
print("="*80)
print(result.get("user_stories", ""))

print("\n" + "="*80)
print("ARCHITECTURE")
print("="*80)
print(result.get("architecture", ""))

print("\n" + "="*80)
print("RISKS")
print("="*80)
print(result.get("risks", ""))

print("\n" + "="*80)
print("SPRINT PLAN")
print("="*80)
print(result.get("sprint_plan", ""))