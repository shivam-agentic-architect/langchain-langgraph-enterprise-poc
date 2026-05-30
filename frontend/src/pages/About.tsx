import React from 'react';
import { 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Workflow, 
  BookOpen,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const About: React.FC = () => {
  const agents = [
    {
      title: "Business Analyst Agent",
      role: "Drafts high-fidelity Agile User Stories and detailed Acceptance Criteria based on customer requests.",
      icon: BookOpen,
      color: "bg-blue-500/10 border-blue-500/30 text-blue-500"
    },
    {
      title: "Solutions Architect Agent",
      role: "Maps out microservices components, custom technology stacks, and diagrams optimal cloud services topologies.",
      icon: Cpu,
      color: "bg-indigo-500/10 border-indigo-500/30 text-indigo-500"
    },
    {
      title: "Risk & Compliance Agent",
      role: "Performs technical vulnerability investigations and delivery timelines auditing to produce mitigations matrices.",
      icon: ShieldCheck,
      color: "bg-amber-500/10 border-amber-500/30 text-amber-500"
    },
    {
      title: "Scrum Master Agent",
      role: "Constructs resource schedules, release roadmap estimates, and tracks iterative sprints (6-week delivery scopes).",
      icon: Workflow,
      color: "bg-purple-500/10 border-purple-500/30 text-purple-500"
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">System Architecture</h2>
        <p className="text-sm text-muted-foreground">Deep dive into the LangGraph collaborative AI workflow that synthesizes your requirement reports.</p>
      </div>

      {/* Hero section */}
      <div className="rounded-2xl border bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
          <Sparkles size={14} />
          <span>LangGraph State Orchestration</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
          How Cooperative AI Agents Build Enterprise Roadmaps
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
          Unlike single-prompt LLMs, this system utilizes a sequential LangGraph state network. Each node represents a specialized AI agent loaded with domain-specific system prompts. The output of one agent automatically cascades into the shared Graph State, letting succeeding agents inspect, criticize, and build upon previous answers to produce a high-cohesion final system design.
        </p>
      </div>

      {/* Graph Visualizer Section */}
      <div className="rounded-2xl border bg-card p-5 sm:p-6 space-y-6">
        <h4 className="font-bold text-sm tracking-wide uppercase text-muted-foreground">
          Graph Node Data Flow Diagram
        </h4>

        {/* Visual Line Nodes */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 max-w-4xl mx-auto py-4 bg-muted/20 rounded-2xl p-4 border border-dashed">
          
          <div className="flex flex-col items-center p-3.5 rounded-xl border bg-card w-full lg:w-40 text-center shadow-sm">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">01. Start</span>
            <span className="text-xs font-semibold mt-1">Requirement</span>
          </div>

          <ArrowRight className="hidden lg:block text-muted-foreground/60 shrink-0" size={18} />

          <div className="flex flex-col items-center p-3.5 rounded-xl border bg-card w-full lg:w-40 text-center shadow-sm border-blue-500/30">
            <span className="text-[10px] uppercase font-bold text-blue-500">02. Analyst</span>
            <span className="text-xs font-semibold mt-1">BA Agent</span>
          </div>

          <ArrowRight className="hidden lg:block text-muted-foreground/60 shrink-0" size={18} />

          <div className="flex flex-col items-center p-3.5 rounded-xl border bg-card w-full lg:w-40 text-center shadow-sm border-indigo-500/30">
            <span className="text-[10px] uppercase font-bold text-indigo-500">03. Engineering</span>
            <span className="text-xs font-semibold mt-1">Architect Agent</span>
          </div>

          <ArrowRight className="hidden lg:block text-muted-foreground/60 shrink-0" size={18} />

          <div className="flex flex-col items-center p-3.5 rounded-xl border bg-card w-full lg:w-40 text-center shadow-sm border-amber-500/30">
            <span className="text-[10px] uppercase font-bold text-amber-500">04. Risk</span>
            <span className="text-xs font-semibold mt-1">Risk Agent</span>
          </div>

          <ArrowRight className="hidden lg:block text-muted-foreground/60 shrink-0" size={18} />

          <div className="flex flex-col items-center p-3.5 rounded-xl border bg-card w-full lg:w-40 text-center shadow-sm border-purple-500/30">
            <span className="text-[10px] uppercase font-bold text-purple-500">05. Delivery</span>
            <span className="text-xs font-semibold mt-1">Scrum Agent</span>
          </div>

          <ArrowRight className="hidden lg:block text-muted-foreground/60 shrink-0" size={18} />

          <div className="flex flex-col items-center p-3.5 rounded-xl border bg-card w-full lg:w-40 text-center shadow-sm border-emerald-500/30">
            <span className="text-[10px] uppercase font-bold text-emerald-500">06. End</span>
            <span className="text-xs font-semibold mt-1">Final Synthesis</span>
          </div>

        </div>
      </div>

      {/* Agents cards grid */}
      <div className="space-y-4">
        <h4 className="font-bold text-sm tracking-wide uppercase text-muted-foreground">
          Active Multi-Agent Domain Directives
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {agents.map((agent, i) => {
            const Icon = agent.icon;
            return (
              <div key={i} className="p-5 rounded-2xl border bg-card hover:bg-muted/30 transition-all shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${agent.color}`}>
                    <Icon size={20} />
                  </div>
                  <h4 className="font-bold text-sm">{agent.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {agent.role}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Technology footer */}
      <div className="rounded-2xl border bg-muted/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Terminal size={18} className="text-indigo-500" />
          <span className="text-xs font-semibold text-muted-foreground">API Backend Schema Compatibility</span>
        </div>
        <div className="flex gap-3 text-[10px] font-mono font-semibold text-muted-foreground">
          <span>Python 3.11</span>
          <span>•</span>
          <span>FastAPI</span>
          <span>•</span>
          <span>LangChain</span>
          <span>•</span>
          <span>LangGraph</span>
        </div>
      </div>
      
    </div>
  );
};
