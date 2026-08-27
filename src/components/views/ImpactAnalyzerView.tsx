import React from 'react';
import {
  Zap,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Target,
  BarChart2,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export const ImpactAnalyzerView: React.FC = () => {
  const { currentAnalysis, setActiveView } = useResume();
  const impact = currentAnalysis.impactAnalysis;

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Quantifiable Evidence Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Impact & Quantification Analyzer
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Validating business outcomes, metrics density, and Google X-Y-Z achievement formulas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-white font-mono text-xs font-bold flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>{impact.quantifiedBulletsCount}/{impact.totalBulletsAnalyzed} Bullets Quantified</span>
          </div>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-2">
          <div className="text-xs font-mono uppercase text-neutral-500">Impact Score</div>
          <div className="text-4xl font-heading font-bold text-white font-mono">
            {impact.overallImpactScore}/100
          </div>
          <div className="text-xs text-neutral-400">High density in recent senior role</div>
        </div>

        <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-2">
          <div className="text-xs font-mono uppercase text-neutral-500">Weak / Passive Statements</div>
          <div className="text-4xl font-heading font-bold text-amber-400 font-mono">
            {impact.weakStatements.length} Detected
          </div>
          <div className="text-xs text-neutral-400">Lacking numerical metric proof</div>
        </div>

        <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-2">
          <div className="text-xs font-mono uppercase text-neutral-500">Google X-Y-Z Ready</div>
          <div className="text-4xl font-heading font-bold text-emerald-400 font-mono">
            {impact.xyzFormulations.length} Formulas
          </div>
          <div className="text-xs text-neutral-400">Ready to replace passive duties</div>
        </div>
      </div>

      {/* Google X-Y-Z Formula Showcase */}
      <div className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
        <div className="border-b border-neutral-900 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/40 border border-emerald-800 text-emerald-400 rounded-full text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Google Executive Hiring Formula</span>
          </div>
          <h2 className="text-xl font-heading font-bold text-white">
            "Accomplished [X] as measured by [Y], by doing [Z]"
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Hiring managers scan for verifiable business outcomes rather than generic task lists.
          </p>
        </div>

        <div className="space-y-4">
          {impact.xyzFormulations.map((item, idx) => (
            <div
              key={idx}
              className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-neutral-500">
                  Instance #{idx + 1}
                </span>
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  +12% Recruiter Attention
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg">
                  <div className="text-[10px] uppercase text-neutral-500 mb-1">
                    Passive Duty Statement:
                  </div>
                  <div className="text-neutral-400 line-through leading-relaxed">
                    "{item.original}"
                  </div>
                </div>

                <div className="p-3 bg-neutral-950 border border-emerald-800/60 rounded-lg">
                  <div className="text-[10px] uppercase text-emerald-400 mb-1 font-semibold">
                    Google X-Y-Z Formulation:
                  </div>
                  <div className="text-white font-medium leading-relaxed">
                    "{item.suggestedXYZ}"
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weak Action Verbs Detected */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
            Weak & Passive Verbs Flagged ({impact.weakActionVerbs.length})
          </h3>
          <span className="text-xs font-mono text-amber-400">Replace with High-Impact Verbs</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {impact.weakActionVerbs.map((verb, idx) => (
            <div
              key={idx}
              className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs font-mono flex items-center gap-2"
            >
              <span className="text-amber-400 line-through">{verb.verb}</span>
              <span className="text-neutral-500">→</span>
              <span className="text-emerald-400 font-bold">{verb.replacements.join(', ')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
