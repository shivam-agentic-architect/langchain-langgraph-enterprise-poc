import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  UserCheck, 
  Cpu, 
  ShieldAlert, 
  CalendarClock, 
  ClipboardCheck, 
  Clock, 
  AlertCircle 
} from 'lucide-react';
import type { WorkflowNode, AgentNodeId } from '../../types/workflow';

interface WorkflowVisualizerProps {
  nodes: WorkflowNode[];
  activeNodeId: AgentNodeId | null;
  progressPercent: number;
  estimatedSecondsLeft: number;
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
}

const nodeIcons: Record<AgentNodeId, React.ComponentType<{ className?: string }>> = {
  requirement: FileText,
  ba: UserCheck,
  architect: Cpu,
  risk: ShieldAlert,
  scrum: CalendarClock,
  executive_summary: ClipboardCheck
};

const nodeColors: Record<AgentNodeId, { border: string; bg: string; text: string; accent: string }> = {
  requirement: { border: 'border-blue-500', bg: 'bg-blue-500/10', text: 'text-blue-500', accent: 'blue' },
  ba: { border: 'border-cyan-500', bg: 'bg-cyan-500/10', text: 'text-cyan-500', accent: 'cyan' },
  architect: { border: 'border-indigo-500', bg: 'bg-indigo-500/10', text: 'text-indigo-500', accent: 'indigo' },
  risk: { border: 'border-amber-500', bg: 'bg-amber-500/10', text: 'text-amber-500', accent: 'amber' },
  scrum: { border: 'border-purple-500', bg: 'bg-purple-500/10', text: 'text-purple-500', accent: 'purple' },
  executive_summary: { border: 'border-emerald-500', bg: 'bg-emerald-500/10', text: 'text-emerald-500', accent: 'emerald' }
};

export const WorkflowVisualizer: React.FC<WorkflowVisualizerProps> = ({
  nodes,
  activeNodeId,
  progressPercent,
  estimatedSecondsLeft,
  status,
  error
}) => {
  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-6 space-y-6 shadow-sm">
      
      {/* Visualizer header & global loading progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base">LangGraph Workflow Execution</h3>
          <p className="text-xs text-muted-foreground">Monitor collaborative agency status changes, durations, and outputs.</p>
        </div>

        {status === 'loading' && (
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl border bg-muted/30">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Estimated Time</span>
              <span className="text-xs font-mono font-bold text-primary flex items-center gap-1">
                <Clock size={12} className="animate-spin" />
                {estimatedSecondsLeft}s remaining
              </span>
            </div>
            <span className="h-6 w-[1px] bg-border" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Overall Progress</span>
              <span className="text-xs font-mono font-bold text-foreground">{progressPercent}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar Container */}
      {status === 'loading' && (
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden relative">
          <motion.div 
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      )}

      {/* Error state wrapper */}
      <AnimatePresence>
        {status === 'error' && error && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="p-4 rounded-xl border border-destructive/20 bg-destructive/10 text-destructive text-xs font-semibold flex items-center gap-3"
          >
            <AlertCircle size={18} className="shrink-0" />
            <div>
              <p className="font-bold">Workflow Execution Halted</p>
              <p className="text-[11px] text-destructive/80 mt-0.5">{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid containing cooperative agency nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative py-2">
        {nodes.map((node, index) => {
          const IconComponent = nodeIcons[node.id];
          const isNodeActive = activeNodeId === node.id;
          const colors = nodeColors[node.id];
          
          return (
            <div key={node.id} className="relative group">
              
              {/* Desktop Connecting Arrow overlay */}
              {index < nodes.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10 text-muted-foreground/30 font-bold select-none pointer-events-none transition-transform duration-300">
                  ➔
                </div>
              )}

              {/* Node Card wrapper */}
              <motion.div
                layoutId={`node-card-${node.id}`}
                className={`p-4 rounded-2xl border flex flex-col justify-between h-32 relative overflow-hidden transition-all duration-350 select-none bg-card ${
                  isNodeActive 
                    ? `border-primary ${colors.accent === 'indigo' ? 'shadow-lg shadow-indigo-500/10' : 'shadow-lg'} scale-[1.02] z-20`
                    : node.status === 'completed'
                    ? 'border-emerald-500/30'
                    : node.status === 'failed'
                    ? 'border-destructive/30'
                    : 'border-border'
                }`}
              >
                
                {/* Active node pulsing border glows */}
                {isNodeActive && (
                  <motion.div 
                    className="absolute inset-0 bg-primary/5 pointer-events-none"
                    animate={{ opacity: [0.1, 0.25, 0.1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                )}

                {/* Node Top row metadata */}
                <div className="flex items-center justify-between z-10">
                  <div className={`p-2 rounded-xl border ${colors.bg} ${colors.text} ${isNodeActive ? 'animate-pulse' : ''}`}>
                    <IconComponent className="w-4.5 h-4.5" />
                  </div>
                  
                  {/* Status Indicator circle */}
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    isNodeActive 
                      ? 'bg-primary animate-ping'
                      : node.status === 'completed'
                      ? 'bg-emerald-500'
                      : node.status === 'failed'
                      ? 'bg-destructive animate-pulse'
                      : 'bg-muted-foreground/20'
                  }`} />
                </div>

                {/* Label metadata description */}
                <div className="space-y-1 z-10 mt-3">
                  <h4 className="font-bold text-xs leading-none truncate group-hover:text-primary transition-colors">
                    {node.label}
                  </h4>
                  <p className="text-[10px] text-muted-foreground truncate">{node.agentName}</p>
                </div>

                {/* Timestamps, state metrics */}
                <div className="flex items-center justify-between text-[9px] font-mono text-muted-foreground mt-2 border-t pt-1.5 z-10">
                  {node.status === 'completed' && node.durationMs ? (
                    <span className="text-emerald-500 font-semibold">Done ({(node.durationMs / 1000).toFixed(1)}s)</span>
                  ) : isNodeActive ? (
                    <span className="text-primary font-bold animate-pulse">Computing...</span>
                  ) : node.status === 'failed' ? (
                    <span className="text-destructive font-semibold">Error</span>
                  ) : (
                    <span>Pending</span>
                  )}
                  {node.timestamp && <span className="text-[9px]">{node.timestamp}</span>}
                </div>

              </motion.div>
            </div>
          );
        })}
      </div>
      
    </div>
  );
};
