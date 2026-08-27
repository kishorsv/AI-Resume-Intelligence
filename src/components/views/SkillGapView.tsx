import React from 'react';
import {
  GitCompare,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
  Target,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export const SkillGapView: React.FC = () => {
  const { currentAnalysis, setActiveView } = useResume();
  const gaps = currentAnalysis.skillGaps;

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Market Alignment
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Skill Gap Detection
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Target Benchmark: <span className="text-white font-mono font-medium">{currentAnalysis.targetRole}</span>
          </p>
        </div>

        <button
          onClick={() => setActiveView('job-match')}
          className="py-2.5 px-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-xs font-medium rounded-lg transition-colors flex items-center gap-2 self-start"
        >
          <Target className="w-4 h-4 text-emerald-400" />
          <span>Compare With Custom Job Spec</span>
        </button>
      </div>

      {/* Skill Coverage Breakdown Chart */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
            Benchmark Skill Coverage Matrix
          </h2>
          <span className="text-xs font-mono text-emerald-400 font-bold">
            {gaps.coveragePercentage}% Overall Coverage
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {gaps.coverage.map((item, idx) => {
            const getStatusBadge = () => {
              switch (item.status) {
                case 'strong':
                  return (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950/50 text-emerald-400 border border-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Strong
                    </span>
                  );
                case 'partial':
                  return (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-950/50 text-amber-400 border border-amber-800 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3" /> Partial
                    </span>
                  );
                default:
                  return (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-950/50 text-rose-400 border border-rose-800 flex items-center gap-1">
                      <XCircle className="w-3 h-3" /> Missing
                    </span>
                  );
              }
            };

            return (
              <div
                key={idx}
                className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-lg flex items-center justify-between"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-white">{item.skill}</div>
                  <div className="text-[10px] text-neutral-500 font-mono capitalize">
                    {item.category.replace('_', ' ')}
                  </div>
                </div>
                {getStatusBadge()}
              </div>
            );
          })}
        </div>
      </div>

      {/* Missing Skills Grid (High vs Medium) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* High Priority Missing Skills */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-rose-400">
            <XCircle className="w-4 h-4" />
            <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-white">
              Critical Skill Gaps ({gaps.missingSkills.filter((s) => s.importance === 'high').length})
            </h3>
          </div>

          <div className="space-y-3">
            {gaps.missingSkills
              .filter((s) => s.importance === 'high')
              .map((skill, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-neutral-950 border border-rose-950/60 rounded-xl space-y-2 hover:border-rose-900 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-white text-xs">{skill.name}</span>
                    <span className="text-[10px] font-mono text-rose-400 uppercase font-semibold">
                      High Priority
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{skill.reason}</p>
                  <div className="text-[11px] text-emerald-400 font-mono pt-1">
                    Recommendation: {skill.recommendation}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Medium Priority & Growth Paths */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-amber-400">
            <AlertTriangle className="w-4 h-4" />
            <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-white">
              Secondary Gaps & Learning Bridge
            </h3>
          </div>

          <div className="space-y-3">
            {gaps.missingSkills
              .filter((s) => s.importance !== 'high')
              .map((skill, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl space-y-2 hover:border-neutral-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-semibold text-white text-xs">{skill.name}</span>
                    <span className="text-[10px] font-mono text-amber-400 uppercase">
                      Recommended
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{skill.reason}</p>
                  <div className="text-[11px] text-neutral-300 font-mono pt-1">
                    Bridge Strategy: {skill.recommendation}
                  </div>
                </div>
              ))}

            {/* Quick Action Banner */}
            <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>AI Resume Injection</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                If you already have practical experience in OpenTelemetry, Kafka, or Terraform from side projects, add them to your Technical Skills section to immediately gain +8 ATS ranking points.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
