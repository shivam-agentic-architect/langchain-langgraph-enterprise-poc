import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Trash2, 
  HelpCircle, 
  Sparkles, 
  Workflow, 
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import { useWorkflow } from '../hooks/useWorkflow';
import { WorkflowVisualizer } from '../components/Workflow/WorkflowVisualizer';
import { AgentCard } from '../components/Agents/AgentCard';
import { ConsolidatedReport } from '../components/Reports/ConsolidatedReport';
import type { HistoryItem } from '../types/workflow';

const SAMPLE_REQUIREMENT = "Build a healthcare appointment booking platform with patient registration, doctor onboarding, appointment scheduling, payments, notifications and analytics dashboard.";

interface DashboardProps {
  loadedHistoryItem: HistoryItem | null;
  onClearLoadedHistory: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  loadedHistoryItem, 
  onClearLoadedHistory 
}) => {
  const [requirement, setRequirement] = useState('');
  const maxChars = 1000;

  // React Query service layer hook
  const { 
    state, 
    isLoading, 
    isSuccess, 
    isError, 
    runWorkflow, 
    resetWorkflow 
  } = useWorkflow();

  // Prefill if loaded from history
  useEffect(() => {
    if (loadedHistoryItem) {
      setRequirement(loadedHistoryItem.requirement);
      // Directly populate state to display output immediately!
      if (loadedHistoryItem.outputs && loadedHistoryItem.status === 'success') {
        state.status = 'success';
        state.outputs = loadedHistoryItem.outputs;
        state.nodes = loadedHistoryItem.nodes || state.nodes;
        state.progressPercent = 100;
      }
      onClearLoadedHistory();
    }
  }, [loadedHistoryItem]);

  const handleClear = () => {
    setRequirement('');
    resetWorkflow();
  };

  const handlePrefill = () => {
    setRequirement(SAMPLE_REQUIREMENT);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requirement.trim() || isLoading) return;
    runWorkflow(requirement.trim());
  };

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner / Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">AI Multi-Agent Workspace</h2>
          <p className="text-sm text-muted-foreground font-medium">Draft detailed architectural roadmaps and Scrum plans via collaborative intelligence.</p>
        </div>

        {loadedHistoryItem && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-500 text-xs font-semibold">
            <FolderOpen size={12} />
            <span>Loaded from historical archive</span>
          </div>
        )}
      </div>

      {/* Grid: Requirement Input Form */}
      <div className="rounded-2xl border bg-card p-5 sm:p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5" htmlFor="requirement-text">
              <Sparkles size={12} className="text-primary animate-pulse" />
              <span>Project Requirement Draft</span>
            </label>
            
            {/* Character Limit and Counter */}
            <span className={`text-[10px] font-mono ${requirement.length > maxChars * 0.9 ? 'text-destructive font-semibold' : 'text-muted-foreground'}`}>
              {requirement.length} / {maxChars} characters
            </span>
          </div>

          {/* Large text area */}
          <div className="relative">
            <textarea
              id="requirement-text"
              rows={4}
              maxLength={maxChars}
              placeholder="Describe your system requirements, target audiences, features, and technical constraints here..."
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl border bg-background text-sm leading-relaxed placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-y select-text selection:bg-primary/20"
              disabled={isLoading}
            />
          </div>

          {/* Quick prefills & run submission controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            
            {/* Prefills and Clear actions */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handlePrefill}
                disabled={isLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border hover:bg-muted rounded-xl transition-all disabled:opacity-50"
              >
                <HelpCircle size={13} />
                <span>Healthcare Sample</span>
              </button>
              
              {requirement && (
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isLoading}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-destructive hover:bg-destructive/10 border border-transparent hover:border-destructive/20 rounded-xl transition-all"
                >
                  <Trash2 size={13} />
                  <span>Clear Input</span>
                </button>
              )}
            </div>

            {/* Run Mutation trigger */}
            <button
              type="submit"
              disabled={!requirement.trim() || isLoading}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-semibold rounded-xl shadow-md shadow-primary/20 hover:shadow-primary/30 transition-all duration-200 disabled:opacity-50 disabled:shadow-none shrink-0"
            >
              {isLoading ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Synthesizing Architecture...</span>
                </>
              ) : (
                <>
                  <Send size={14} />
                  <span>Execute Workflow</span>
                </>
              )}
            </button>

          </div>
        </form>
      </div>

      {/* Section 2: LangGraph Execution Visualizer */}
      {(isLoading || isSuccess || isError) && (
        <WorkflowVisualizer
          nodes={state.nodes}
          activeNodeId={state.activeNodeId}
          progressPercent={state.progressPercent}
          estimatedSecondsLeft={state.estimatedSecondsLeft}
          status={state.status}
          error={state.error}
        />
      )}

      {/* Section 3: Expandable Agent Cards Output widgets */}
      {isSuccess && state.outputs && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Workflow size={16} className="text-muted-foreground" />
            <h3 className="font-bold text-sm tracking-wide uppercase text-muted-foreground">Collaborative Agent Output Cards</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* BA Agent */}
            <AgentCard
              agentId="ba"
              title="Business Analyst Agent output"
              subtitle="Detailed Agile User Stories and detailed Acceptance Criteria specs."
              content={state.outputs.user_stories}
              initiallyExpanded={true}
            />

            {/* Solutions Architect Agent */}
            <AgentCard
              agentId="architect"
              title="Architect Agent output"
              subtitle="Full System topologies, relational databases, and secure Cloud stacks."
              content={state.outputs.architecture}
              initiallyExpanded={true}
            />

            {/* Risk & Delivery Analyst Agent */}
            <AgentCard
              agentId="risk"
              title="Risk Assessment Agent output"
              subtitle="Delivery risks audit logs, security plans, and detailed mitigations."
              content={state.outputs.risks}
            />

            {/* Scrum Master Agent */}
            <AgentCard
              agentId="scrum"
              title="Scrum Master Agent output"
              subtitle="Milestones roadmaps, resources matrix schedules, and Sprint scopes."
              content={state.outputs.sprint_plan}
            />

            {/* Executive Summary Agent */}
            <AgentCard
              agentId="executive_summary"
              title="Executive Summary Agent output"
              subtitle="CTO-level synthesis, timeline recommendations, and resource allocations."
              content={state.outputs.executive_summary}
              initiallyExpanded={true}
            />

          </div>
        </div>
      )}

      {/* Section 4: Final Consolidated Dossier Report */}
      {isSuccess && state.outputs && (
        <ConsolidatedReport outputs={state.outputs} />
      )}

    </div>
  );
};
