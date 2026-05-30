import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  Copy, 
  Check, 
  Download, 
  ChevronDown, 
  ChevronUp, 
  UserCheck, 
  Cpu, 
  ShieldAlert, 
  CalendarClock,
  ClipboardCheck
} from 'lucide-react';

interface AgentCardProps {
  agentId: 'ba' | 'architect' | 'risk' | 'scrum' | 'executive_summary';
  title: string;
  subtitle: string;
  content: string;
  initiallyExpanded?: boolean;
}

const agentIcons = {
  ba: UserCheck,
  architect: Cpu,
  risk: ShieldAlert,
  scrum: CalendarClock,
  executive_summary: ClipboardCheck
};

const agentColorSchemes = {
  ba: 'border-cyan-500/20 hover:border-cyan-500/40 text-cyan-500 bg-cyan-500/5',
  architect: 'border-indigo-500/20 hover:border-indigo-500/40 text-indigo-500 bg-indigo-500/5',
  risk: 'border-amber-500/20 hover:border-amber-500/40 text-amber-500 bg-amber-500/5',
  scrum: 'border-purple-500/20 hover:border-purple-500/40 text-purple-500 bg-purple-500/5',
  executive_summary: 'border-emerald-500/20 hover:border-emerald-500/40 text-emerald-500 bg-emerald-500/5'
};

export const AgentCard: React.FC<AgentCardProps> = ({
  agentId,
  title,
  subtitle,
  content,
  initiallyExpanded = false
}) => {
  const [expanded, setExpanded] = useState(initiallyExpanded);
  const [copied, setCopied] = useState(false);
  const Icon = agentIcons[agentId];
  const colorScheme = agentColorSchemes[agentId];

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card toggle
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy card text", err);
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card toggle
    try {
      const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${agentId}_agent_output.md`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download file", err);
    }
  };

  return (
    <div className={`rounded-2xl border bg-card transition-all duration-300 shadow-sm overflow-hidden select-none hover:shadow-md ${
      expanded ? 'ring-1 ring-primary/10' : ''
    }`}>
      
      {/* Card Clickable Toggle Header */}
      <div 
        onClick={() => setExpanded(!expanded)}
        className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-muted/30 transition-colors"
      >
        
        {/* Left branding */}
        <div className="flex items-center gap-3.5 min-w-0">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${colorScheme}`}>
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-sm text-foreground truncate">{title}</h4>
            <p className="text-[10px] text-muted-foreground truncate">{subtitle}</p>
          </div>
        </div>

        {/* Action button triggers & Expand/Collapse Icon */}
        <div className="flex items-center gap-2">
          
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg border bg-card hover:bg-muted hover:text-foreground text-muted-foreground transition-all duration-200"
            title="Copy outputs to clipboard"
            aria-label="Copy code content"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
          </button>

          <button
            onClick={handleDownload}
            className="p-1.5 rounded-lg border bg-card hover:bg-muted hover:text-foreground text-muted-foreground transition-all duration-200"
            title="Download outputs as Markdown (.md)"
            aria-label="Download markdown output"
          >
            <Download size={14} />
          </button>

          <span className="w-[1px] h-6 bg-border mx-1" />

          <button
            className="p-1.5 rounded-lg hover:bg-muted transition-all"
            aria-expanded={expanded}
            title={expanded ? "Collapse Agent Details" : "Expand Agent Details"}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* Expandable Markdown details container */}
      {expanded && (
        <div className="px-5 pb-5 border-t bg-card/40 animate-accordion-down overflow-hidden">
          <div className="prose dark:prose-invert py-4 select-text selection:bg-primary/20">
            {content ? (
              <ReactMarkdown>{content}</ReactMarkdown>
            ) : (
              <p className="text-xs text-muted-foreground italic">No analysis data provided by this node yet.</p>
            )}
          </div>
        </div>
      )}
      
    </div>
  );
};
