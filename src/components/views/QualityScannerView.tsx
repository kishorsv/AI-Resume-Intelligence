import React, { useState } from 'react';
import {
  CheckCheck,
  AlertTriangle,
  AlertCircle,
  Sparkles,
  Search,
  Filter,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { QualityIssue } from '../../types';

export const QualityScannerView: React.FC = () => {
  const { currentAnalysis } = useResume();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [fixedIds, setFixedIds] = useState<string[]>([]);

  const issues: QualityIssue[] = currentAnalysis.qualityIssues;

  const filters = [
    { id: 'all', label: 'All Issues' },
    { id: 'weak_verb', label: 'Weak Verbs' },
    { id: 'filler', label: 'Filler Phrases' },
    { id: 'metrics', label: 'Missing Metrics' },
    { id: 'formatting', label: 'Formatting / Dates' },
  ];

  const filteredIssues = issues.filter((iss) => {
    if (activeFilter === 'all') return true;
    return iss.category === activeFilter;
  });

  const handleFix = (id: string) => {
    setFixedIds((prev) => [...prev, id]);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Linguistic & Syntax Quality Lint
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Quality & Grammar Scanner ({issues.length})
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Deterministic code-style linting for grammar, fluff phrases, repetitive verbs, and format anomalies.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeFilter === f.id
                  ? 'bg-white text-black font-semibold'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Issues Grid */}
      <div className="space-y-4">
        {filteredIssues.map((iss) => {
          const isFixed = fixedIds.includes(iss.id);
          return (
            <div
              key={iss.id}
              className={`p-6 bg-neutral-950 border rounded-xl space-y-4 transition-colors ${
                isFixed ? 'border-emerald-800/60 bg-emerald-950/10' : 'border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                      iss.severity === 'high'
                        ? 'bg-rose-950/40 text-rose-400 border-rose-800'
                        : iss.severity === 'medium'
                        ? 'bg-amber-950/40 text-amber-400 border-amber-800'
                        : 'bg-neutral-900 text-neutral-400 border-neutral-800'
                    }`}
                  >
                    {iss.severity} Severity
                  </span>
                  <span className="text-xs font-heading font-semibold text-white">
                    Category: {iss.category.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className="text-[11px] text-neutral-500 font-mono">
                    (Line ~{iss.lineNumber})
                  </span>
                </div>

                {isFixed && (
                  <span className="text-xs text-emerald-400 font-medium flex items-center gap-1 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Marked as Resolved
                  </span>
                )}
              </div>

              {/* Problem Snippet */}
              <div className="p-3 bg-neutral-900/80 border border-neutral-800 rounded-lg text-xs font-mono">
                <div className="text-[10px] uppercase text-neutral-500 mb-1">Detected Fragment:</div>
                <div className="text-neutral-300 font-medium italic">"{iss.snippet}"</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-neutral-500 font-semibold mb-0.5">Problem:</div>
                  <p className="text-neutral-400 leading-relaxed">{iss.issue}</p>
                </div>
                <div>
                  <div className="text-emerald-400 font-semibold mb-0.5">Suggested Fix:</div>
                  <p className="text-white font-medium leading-relaxed font-mono text-[11px]">
                    {iss.suggestedFix}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              {!isFixed && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleFix(iss.id)}
                    className="py-1.5 px-4 bg-white hover:bg-neutral-200 text-black text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply Resolution</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
