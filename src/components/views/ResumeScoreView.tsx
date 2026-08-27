import React, { useState } from 'react';
import {
  Cpu,
  TrendingUp,
  ShieldAlert,
  Zap,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Filter,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { ScoreCategory } from '../../types';

export const ResumeScoreView: React.FC = () => {
  const { currentAnalysis, setActiveView } = useResume();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'high' | 'needs_work'>('all');

  const scores = currentAnalysis.scores;

  const categories: { key: keyof typeof scores; data: ScoreCategory; categoryName: string }[] = [
    { key: 'impact', data: scores.impact, categoryName: 'Impact & Quantification' },
    { key: 'brevity', data: scores.brevity, categoryName: 'Brevity & Conciseness' },
    { key: 'style', data: scores.style, categoryName: 'Style & Tone' },
    { key: 'sections', data: scores.sections, categoryName: 'Section Completeness' },
    { key: 'skills', data: scores.skills, categoryName: 'Skills Alignment' },
    { key: 'atsCompatibility', data: scores.atsCompatibility, categoryName: 'ATS Compatibility' },
    { key: 'experience', data: scores.experience, categoryName: 'Experience Quality' },
    { key: 'projects', data: scores.projects, categoryName: 'Project Complexity' },
    { key: 'education', data: scores.education, categoryName: 'Education & Certifications' },
  ];

  const filteredCategories = categories.filter((c) => {
    if (selectedFilter === 'high') return c.data.score >= 85;
    if (selectedFilter === 'needs_work') return c.data.score < 85;
    return true;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Scoring Intelligence
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Multi-Vector Resume Score
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Comprehensive algorithmic evaluation across 9 weighted career dimensions.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedFilter === 'all'
                ? 'bg-white text-black font-semibold'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            All 9 Categories
          </button>
          <button
            onClick={() => setSelectedFilter('needs_work')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedFilter === 'needs_work'
                ? 'bg-white text-black font-semibold'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            Needs Work (&lt;85)
          </button>
          <button
            onClick={() => setSelectedFilter('high')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedFilter === 'high'
                ? 'bg-white text-black font-semibold'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            Strong (85+)
          </button>
        </div>
      </div>

      {/* Main Overall Score Card */}
      <div className="p-8 bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-28 h-28 rounded-full bg-neutral-900 border-4 border-white flex flex-col items-center justify-center shrink-0 shadow-2xl">
            <span className="text-4xl font-heading font-bold text-white tracking-tight">
              {scores.overall}
            </span>
            <span className="text-[10px] text-neutral-400 font-mono">OUT OF 100</span>
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-950/40 border border-emerald-800 text-emerald-400 text-xs font-mono mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Ranked in Top 8% of Applicants</span>
            </div>
            <h2 className="text-xl font-heading font-bold text-white">
              Senior-Ready Profile with High Technical Depth
            </h2>
            <p className="text-xs text-neutral-400 mt-1 max-w-xl leading-relaxed">
              Your resume demonstrates strong technical depth, high architectural scale, and clean ATS parseability. The main headroom is tightening quantifiable metrics in mid-level roles.
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveView('recommendations')}
          className="py-3 px-6 bg-white hover:bg-neutral-200 text-black text-xs font-bold rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-lg"
        >
          <Sparkles className="w-4 h-4" />
          <span>Apply Priority Fixes</span>
        </button>
      </div>

      {/* 9 Category Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map(({ key, data, categoryName }) => (
          <div
            key={key}
            className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4 flex flex-col justify-between hover:border-neutral-700 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-heading font-bold text-white">{categoryName}</span>
                <span
                  className={`text-sm font-mono font-bold ${
                    data.score >= 85
                      ? 'text-white'
                      : data.score >= 70
                      ? 'text-amber-400'
                      : 'text-rose-400'
                  }`}
                >
                  {data.score}/100
                </span>
              </div>

              <div className="w-full bg-neutral-900 h-1.5 rounded-full mb-3 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    data.score >= 85
                      ? 'bg-white'
                      : data.score >= 70
                      ? 'bg-amber-400'
                      : 'bg-rose-400'
                  }`}
                  style={{ width: `${data.score}%` }}
                />
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                {data.explanation || (data as any).description}
              </p>

              {data.issues.length > 0 && (
                <div className="mt-4 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase text-amber-400 font-semibold">
                    Detected Issues ({data.issues.length})
                  </div>
                  {data.issues.map((issue, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-neutral-300 bg-neutral-900/80 p-2 rounded border border-neutral-800/80 flex items-start gap-2"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{issue}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {data.recommendations.length > 0 && (
              <div className="pt-3 border-t border-neutral-900">
                <div className="text-[10px] font-mono uppercase text-emerald-400 font-semibold mb-1">
                  AI Recommendation
                </div>
                <div className="text-xs text-neutral-400 italic">
                  "{data.recommendations[0]}"
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
