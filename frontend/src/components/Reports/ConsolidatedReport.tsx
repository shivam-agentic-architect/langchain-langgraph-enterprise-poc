import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  FileDown, 
  Copy, 
  Check, 
  Printer, 
  Award,
  Sparkles,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import type { AgentOutputs } from '../../types/workflow';

interface ConsolidatedReportProps {
  outputs: AgentOutputs;
}

export const ConsolidatedReport: React.FC<ConsolidatedReportProps> = ({ outputs }) => {
  const [copied, setCopied] = useState(false);

  // Compile entire markdown document
  const compileMarkdownString = (): string => {
    return `# AI Project Management Multi-Agent Report
## Core Requirement Summary
${outputs.requirement}

---

${outputs.executive_summary}

---

${outputs.user_stories}

---

${outputs.architecture}

---

${outputs.risks}

---

${outputs.sprint_plan}

---
*Report synthesized automatically by LangGraph Multi-Agent Orchestrator.*
`;
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(compileMarkdownString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy complete report text", err);
    }
  };

  const handleDownloadMarkdown = () => {
    try {
      const blob = new Blob([compileMarkdownString()], { type: 'text/markdown;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Consolidated_AI_Project_Report.md`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download complete report markdown file", err);
    }
  };

  const handlePrintPDF = () => {
    // We use a highly stylized print layout configured in index.css @media print.
    // It automatically hides sidebars, layouts, headers, and formats report blocks beautifully.
    window.print();
  };

  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-6 space-y-6 shadow-md card-container">
      
      {/* Report Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-md">
            <Award size={20} />
          </div>
          <div>
            <h3 className="font-bold text-base flex items-center gap-1.5">
              <span>Consolidated Deliverables Dossier</span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] bg-primary/10 border border-primary/20 text-primary font-mono font-bold uppercase tracking-wider">
                <Sparkles size={8} /> Synthesized
              </span>
            </h3>
            <p className="text-xs text-muted-foreground">Synthesized executive brief aggregation compiled from individual agent nodes.</p>
          </div>
        </div>

        {/* Global Export actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleCopyReport}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border hover:bg-muted rounded-xl transition-all"
            title="Copy compiled report to clipboard"
          >
            {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
            <span>Copy Dossier</span>
          </button>
          
          <button
            onClick={handleDownloadMarkdown}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border hover:bg-muted rounded-xl transition-all"
            title="Download compiled dossier as Markdown (.md)"
          >
            <FileDown size={13} />
            <span>Export MD</span>
          </button>

          <button
            onClick={handlePrintPDF}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-primary hover:bg-primary/95 text-primary-foreground rounded-xl shadow-sm hover:shadow transition-all duration-200"
            title="Trigger visual printing style templates to export PDF"
          >
            <Printer size={13} />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Main printable report body */}
      <div className="space-y-6 pt-2 select-text selection:bg-primary/20">
        
        {/* Subtitle / Document Branding in PDF Prints */}
        <div className="hidden print:block space-y-2 border-b pb-4 mb-4">
          <h1 className="text-3xl font-extrabold tracking-tight">AI Project Management System</h1>
          <p className="text-sm text-muted-foreground">Consolidated Multi-Agent Architectural Roadmap & Agile Delivery Spec</p>
          <p className="text-[10px] text-muted-foreground">Synthesized on: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
        </div>

        {/* Section 1: Executive brief details */}
        <div className="p-4 rounded-xl border bg-muted/20 space-y-2.5">
          <h4 className="font-bold text-xs uppercase text-muted-foreground tracking-wider flex items-center gap-1.5">
            <BookOpen size={12} className="text-indigo-500" />
            <span>Requirement Specification</span>
          </h4>
          <p className="text-sm text-foreground font-medium leading-relaxed leading-normal">
            "{outputs.requirement}"
          </p>
        </div>

        {/* Main tabs/cascading blocks */}
        <div className="space-y-8 divide-y">
          
          {/* Executive Summary */}
          <div className="pt-6 first:pt-0">
            <div className="flex items-center gap-2 mb-3">
              <ChevronRight size={14} className="text-primary shrink-0" />
              <span className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground">Executive Summary</span>
            </div>
            <div className="prose prose-sm dark:prose-invert">
              <ReactMarkdown>{outputs.executive_summary}</ReactMarkdown>
            </div>
          </div>

          {/* User Stories */}
          <div className="pt-6">
            <div className="flex items-center gap-2 mb-3">
              <ChevronRight size={14} className="text-primary shrink-0" />
              <span className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground">Business Strategy</span>
            </div>
            <div className="prose prose-sm dark:prose-invert">
              <ReactMarkdown>{outputs.user_stories}</ReactMarkdown>
            </div>
          </div>

          {/* Architecture */}
          <div className="pt-6 print-page-break">
            <div className="flex items-center gap-2 mb-3">
              <ChevronRight size={14} className="text-primary shrink-0" />
              <span className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground">Engineering Blueprint</span>
            </div>
            <div className="prose prose-sm dark:prose-invert">
              <ReactMarkdown>{outputs.architecture}</ReactMarkdown>
            </div>
          </div>

          {/* Risk assessment */}
          <div className="pt-6">
            <div className="flex items-center gap-2 mb-3">
              <ChevronRight size={14} className="text-primary shrink-0" />
              <span className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground">Risk Analysis</span>
            </div>
            <div className="prose prose-sm dark:prose-invert">
              <ReactMarkdown>{outputs.risks}</ReactMarkdown>
            </div>
          </div>

          {/* Sprint iteration roadmap */}
          <div className="pt-6 print-page-break">
            <div className="flex items-center gap-2 mb-3">
              <ChevronRight size={14} className="text-primary shrink-0" />
              <span className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground">Milestones & Iterations</span>
            </div>
            <div className="prose prose-sm dark:prose-invert">
              <ReactMarkdown>{outputs.sprint_plan}</ReactMarkdown>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
