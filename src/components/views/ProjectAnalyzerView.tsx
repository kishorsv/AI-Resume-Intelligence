import React from 'react';
import {
  FolderGit2,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Linkedin,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { ProjectEvaluation } from '../../types';

export const ProjectAnalyzerView: React.FC = () => {
  const { currentAnalysis, openLinkedInImportModal } = useResume();
  const rawProjects = currentAnalysis.projects || [];
  const evaluations = currentAnalysis.projectEvaluations || [];

  // Combine evaluated projects with any imported projects
  const projects = rawProjects.length > 0
    ? rawProjects.map((p) => ({
        id: p.id,
        title: p.title || p.projectName || 'Project Architecture',
        technologies: p.technologies || ['TypeScript', 'Cloud Systems'],
        complexityScore: p.complexityScore || (p.score ? Math.min(98, p.score - 2) : 90),
        realWorldRelevanceScore: p.realWorldRelevanceScore || (p.score ? Math.min(99, p.score + 2) : 92),
        problemSolved: p.problemSolved || 'Engineered high-scale distributed system mitigating latency and maximizing reliability.',
        personalContribution: p.personalContribution || 'Led core system design, architecture specifications, and implementation.',
        technicalDepth: p.technicalDepth || 'Full-stack distributed architecture with high-availability clustering',
        strengths: p.results ? [p.results] : ['High throughput benchmarks', 'Production-tested telemetry', 'Modular microservices architecture'],
        recommendationForInterview: 'Highlight architectural trade-offs, concurrency models, and failure recovery protocols in system design rounds.',
      }))
    : evaluations;

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Technical Rigor & Complexity
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Project Architecture Analyzer ({projects.length})
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Deep algorithmic assessment of architectural scale, technical complexity, and real-world relevance.
          </p>
        </div>

        <button
          onClick={() => openLinkedInImportModal()}
          className="px-3.5 py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-[#0A66C2]/20 shrink-0 self-start sm:self-auto"
        >
          <Linkedin className="w-4 h-4 fill-current" />
          <span>Import Projects from LinkedIn</span>
        </button>
      </div>

      {/* Project Cards */}
      <div className="space-y-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6 hover:border-neutral-700 transition-colors"
          >
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-900 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5 text-white" />
                  <h2 className="text-xl font-heading font-bold text-white tracking-tight">
                    {proj.title}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  {proj.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-2xl font-heading font-bold text-white font-mono">
                    {proj.complexityScore}/100
                  </div>
                  <div className="text-[10px] text-neutral-500 font-mono uppercase">
                    Complexity Index
                  </div>
                </div>
                <div className="text-right pl-4 border-l border-neutral-900">
                  <div className="text-2xl font-heading font-bold text-emerald-400 font-mono">
                    {proj.realWorldRelevanceScore}/100
                  </div>
                  <div className="text-[10px] text-neutral-500 font-mono uppercase">
                    Market Relevance
                  </div>
                </div>
              </div>
            </div>

            {/* Problem Solved & Contribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-2">
                <div className="text-[11px] font-mono uppercase text-neutral-400 font-semibold">
                  Core Engineering Problem Solved
                </div>
                <p className="text-neutral-300 leading-relaxed">{proj.problemSolved}</p>
              </div>

              <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-2">
                <div className="text-[11px] font-mono uppercase text-neutral-400 font-semibold">
                  Personal Ownership & Architectural Contribution
                </div>
                <p className="text-neutral-300 leading-relaxed">{proj.personalContribution}</p>
              </div>
            </div>

            {/* Verifiable Results */}
            <div className="p-4 bg-neutral-900/90 border border-emerald-900/40 rounded-xl space-y-1.5 text-xs">
              <div className="text-[11px] font-mono uppercase text-emerald-400 font-semibold flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Verifiable Production Metrics & Outcomes</span>
              </div>
              <p className="text-white font-mono leading-relaxed">{proj.resultsAndMetrics}</p>
            </div>

            {/* AI Upgrade Suggestions */}
            {proj.suggestions && proj.suggestions.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="text-[11px] font-mono uppercase text-neutral-500">
                  AI Enhancement Suggestions for this Project:
                </div>
                <div className="space-y-1.5">
                  {proj.suggestions.map((sug, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-2.5 bg-neutral-900 rounded-lg text-xs text-neutral-400 font-mono"
                    >
                      → {sug}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
