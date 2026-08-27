import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Filter,
  Check,
  Edit2,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { AIRecommendation } from '../../types';

export const RecommendationsView: React.FC = () => {
  const { currentAnalysis, updateRecommendationStatus } = useResume();
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [customText, setCustomText] = useState('');

  const recommendations: AIRecommendation[] = currentAnalysis.recommendations;

  const filteredRecs = recommendations.filter((r) => {
    if (priorityFilter === 'all') return true;
    return r.priority === priorityFilter;
  });

  const totalPotentialBoost = recommendations
    .filter((r) => r.status !== 'accepted')
    .reduce((acc, curr) => acc + curr.scoreImpact, 0);

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Prioritized Action Center
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            AI Recommendations ({recommendations.length})
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            High-leverage structural, phrasing, and keyword optimizations ranked by recruiter impact.
          </p>
        </div>

        {totalPotentialBoost > 0 && (
          <div className="flex items-center gap-2 px-3.5 py-2 bg-emerald-950/40 border border-emerald-800 rounded-lg text-emerald-400 font-mono text-xs font-bold self-start">
            <TrendingUp className="w-4 h-4" />
            <span>+{totalPotentialBoost} Score Points Available</span>
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'All Recommendations' },
          { id: 'critical', label: 'Critical' },
          { id: 'high', label: 'High Priority' },
          { id: 'medium', label: 'Medium Priority' },
          { id: 'low', label: 'Polish & Style' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setPriorityFilter(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              priorityFilter === tab.id
                ? 'bg-white text-black font-semibold'
                : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Recommendations List */}
      <div className="space-y-6">
        {filteredRecs.map((rec) => (
          <div
            key={rec.id}
            className={`p-6 sm:p-8 bg-neutral-950 border rounded-2xl space-y-6 transition-all ${
              rec.status === 'accepted'
                ? 'border-emerald-800/60 bg-emerald-950/10'
                : 'border-neutral-800 hover:border-neutral-700'
            }`}
          >
            {/* Top Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-900 pb-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border ${
                    rec.priority === 'critical'
                      ? 'bg-rose-950/60 text-rose-400 border-rose-800'
                      : rec.priority === 'high'
                      ? 'bg-amber-950/60 text-amber-400 border-amber-800'
                      : 'bg-neutral-900 text-neutral-400 border-neutral-800'
                  }`}
                >
                  {rec.priority}
                </span>
                <h2 className="text-base font-heading font-bold text-white tracking-tight">
                  {rec.title}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  +{rec.scoreImpact} Score Points
                </span>
                <span className="text-[11px] font-mono text-neutral-500 uppercase">
                  Section: {rec.section}
                </span>
              </div>
            </div>

            {/* What is wrong & Why it matters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase text-neutral-400 font-semibold">
                  What is Wrong:
                </div>
                <p className="text-neutral-300 leading-relaxed">{rec.description}</p>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase text-neutral-400 font-semibold">
                  Why it Matters:
                </div>
                <p className="text-neutral-300 leading-relaxed">{rec.whyItMatters}</p>
              </div>
            </div>

            {/* How to improve */}
            <div className="text-xs text-neutral-300">
              <span className="font-mono uppercase text-[11px] text-neutral-500 font-semibold block mb-1">
                How to Improve:
              </span>
              <p className="leading-relaxed">{rec.howToImprove}</p>
            </div>

            {/* Suggested Formulation / Code Diff */}
            {rec.originalText && rec.suggestedText && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-1">
                  <div className="text-[10px] uppercase text-neutral-500 mb-1">
                    Current Resume Phrasing:
                  </div>
                  <div className="text-neutral-400 line-through leading-relaxed">
                    "{rec.originalText}"
                  </div>
                </div>

                <div className="p-4 bg-neutral-900 border border-emerald-800/60 rounded-xl space-y-1">
                  <div className="text-[10px] uppercase text-emerald-400 mb-1 font-semibold">
                    AI Recommended Upgrade:
                  </div>
                  {editingId === rec.id ? (
                    <textarea
                      rows={3}
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded p-2 text-xs font-mono text-white"
                    />
                  ) : (
                    <div className="text-white font-medium leading-relaxed">
                      "{rec.customText || rec.suggestedText}"
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-2 border-t border-neutral-900">
              <div>
                {rec.status === 'accepted' && (
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Recommendation Applied
                  </span>
                )}
                {rec.status === 'rejected' && (
                  <span className="text-xs text-neutral-500">Suggestion Dismissed</span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {editingId === rec.id ? (
                  <>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        updateRecommendationStatus(rec.id, 'accepted', customText);
                        setEditingId(null);
                      }}
                      className="px-4 py-1.5 bg-white text-black font-semibold text-xs rounded-lg hover:bg-neutral-200"
                    >
                      Save & Apply
                    </button>
                  </>
                ) : rec.status === 'accepted' ? (
                  <button
                    onClick={() => {
                      setEditingId(rec.id);
                      setCustomText(rec.customText || rec.suggestedText || '');
                    }}
                    className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white font-mono"
                  >
                    Edit Custom
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => updateRecommendationStatus(rec.id, 'rejected')}
                      className="px-3 py-1.5 text-xs text-neutral-500 hover:text-white transition-colors"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(rec.id);
                        setCustomText(rec.suggestedText || '');
                      }}
                      className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white border border-neutral-800 rounded-lg hover:bg-neutral-900"
                    >
                      Edit Text
                    </button>
                    <button
                      onClick={() => updateRecommendationStatus(rec.id, 'accepted')}
                      className="px-4 py-1.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-colors shadow-sm cursor-pointer"
                    >
                      Accept Fix
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
