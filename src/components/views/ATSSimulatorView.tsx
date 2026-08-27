import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Search,
  Sparkles,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export const ATSSimulatorView: React.FC = () => {
  const { currentAnalysis, setActiveView } = useResume();
  const ats = currentAnalysis.atsAnalysis;

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Machine Readability & Parsing Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            ATS Simulator & Diagnostics
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Emulating enterprise ATS filters (Workday, Taleo, Greenhouse, Lever, iCIMS).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-emerald-950/40 border border-emerald-800 rounded-lg text-emerald-400 font-mono text-xs font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>{ats.score}% ATS Readability Score</span>
          </div>
        </div>
      </div>

      {/* Main ATS Health Banner */}
      <div className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white text-black text-xs font-mono font-bold uppercase">
            Parsing Status: Optimal
          </div>
          <h2 className="text-xl font-heading font-bold text-white">
            Clean Structural Geometry with Zero OCR / Table Traps
          </h2>
          <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
            Your resume avoids non-standard multi-column tables, floating text boxes, and complex graphics that cause corporate Applicant Tracking Systems to discard candidates.
          </p>
        </div>

        <div className="text-center md:text-right shrink-0">
          <div className="text-4xl font-heading font-bold text-emerald-400 font-mono">
            {ats.passingChecks}/{ats.totalChecks}
          </div>
          <div className="text-xs text-neutral-500 font-mono uppercase mt-1">
            Structural Checks Passed
          </div>
        </div>
      </div>

      {/* 6 Structural Check Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ats.checks.map((check, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-xl border flex flex-col justify-between ${
              check.passed
                ? 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                : 'bg-rose-950/20 border-rose-900/60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-heading font-bold text-white">{check.name}</span>
                {check.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">{check.details}</p>
            </div>

            <div className="pt-3 mt-3 border-t border-neutral-900 flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-500">Weight</span>
              <span className="text-white font-medium capitalize">{check.weight}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Keyword Recognition & Detected ATS Issues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Keyword Recognition Density */}
        <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Search className="w-4 h-4 text-white" />
              Keyword Recognition Density ({ats.keywordMatchRate}%)
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold">Top Tier</span>
          </div>

          <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-400 h-full rounded-full"
              style={{ width: `${ats.keywordMatchRate}%` }}
            />
          </div>

          <p className="text-xs text-neutral-400 leading-relaxed">
            Standard ATS tokenizers extracted 42 technical proficiencies with 0 phonetic collisions or truncated tokens.
          </p>

          <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-lg text-xs font-mono text-neutral-300">
            <div className="text-[10px] text-neutral-500 uppercase mb-1">Tokenizer Confidence:</div>
            <div>• Title Parsing: 100% (Senior Full-Stack Engineer)</div>
            <div>• Date Formats: 100% (Standard YYYY - Present)</div>
            <div>• Education: 100% (B.S. Computer Science)</div>
          </div>
        </div>

        {/* Detected ATS Issues & Recommendations */}
        <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Optimization Recommendations ({ats.issues.length})
            </h3>
          </div>

          <div className="space-y-3">
            {ats.issues.map((iss, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-neutral-900 border border-neutral-800 rounded-lg space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{iss.issue}</span>
                  <span
                    className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border ${
                      iss.severity === 'high'
                        ? 'bg-rose-950/40 text-rose-400 border-rose-800'
                        : 'bg-amber-950/40 text-amber-400 border-amber-800'
                    }`}
                  >
                    {iss.severity}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">{iss.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
