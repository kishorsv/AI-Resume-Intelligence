import React, { useState } from 'react';
import {
  History,
  TrendingUp,
  Plus,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  GitCommit,
  Check,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export const VersionComparisonView: React.FC = () => {
  const { currentDocument, createNewVersion, switchVersion, currentAnalysis } = useResume();
  const [newVersionModalOpen, setNewVersionModalOpen] = useState(false);
  const [versionName, setVersionName] = useState('');
  const [changeNotes, setChangeNotes] = useState('');

  const versions = currentDocument.versions;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createNewVersion(versionName, changeNotes);
    setNewVersionModalOpen(false);
    setVersionName('');
    setChangeNotes('');
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Iterative Optimization Tracker
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Resume Version Progression
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Track quantifiable score gains across revisions before submitting to recruiters.
          </p>
        </div>

        <button
          onClick={() => setNewVersionModalOpen(true)}
          className="py-2.5 px-4 bg-white hover:bg-neutral-200 text-black text-xs font-bold rounded-lg transition-colors flex items-center gap-2 self-start cursor-pointer shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Save Current State as New Version</span>
        </button>
      </div>

      {/* Score Progression Graphic Banner */}
      <div className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs">
            <TrendingUp className="w-4 h-4" />
            <span>Score Growth: +17 Points Gained Across Revisions</span>
          </div>
          <span className="text-xs text-neutral-500 font-mono">
            {versions.length} Revisions Recorded
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {versions.map((ver, idx) => {
            const isActive = currentDocument.activeVersionId === ver.id;
            return (
              <div
                key={ver.id}
                onClick={() => switchVersion(ver.id)}
                className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-neutral-900 border-white shadow-xl'
                    : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 border border-neutral-800">
                      V{ver.versionNumber}
                    </span>
                    {isActive && (
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
                        <Check className="w-3 h-3" /> ACTIVE
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading font-bold text-sm text-white mb-1">
                    {ver.versionName}
                  </h3>
                  <div className="text-[11px] text-neutral-500 font-mono mb-3">
                    {new Date(ver.createdAt).toLocaleDateString()}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                    {ver.changesDescription}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-900 flex items-center justify-between">
                  <span className="text-xs text-neutral-500 font-mono">Overall Score:</span>
                  <span className="text-lg font-heading font-bold font-mono text-white">
                    {ver.score}/100
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Version Diff Showcase */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
        <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
          Major Milestone Enhancements (V1 vs Latest)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
          <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-2">
            <div className="text-[10px] uppercase text-neutral-500 font-bold">
              Baseline Initial Upload (V1: 72/100)
            </div>
            <ul className="space-y-2 text-neutral-400">
              <li>• Passive phrasing ("Responsible for leading backend migrations")</li>
              <li>• Missing high-priority keywords: OpenTelemetry, Kafka</li>
              <li>• Non-standard header formatting in technical skills</li>
              <li>• 3 bullet points lacking numerical metrics</li>
            </ul>
          </div>

          <div className="p-4 bg-neutral-900/90 border border-emerald-800/60 rounded-xl space-y-2">
            <div className="text-[10px] uppercase text-emerald-400 font-bold">
              Current AI Optimized (Latest: {currentAnalysis.scores.overall}/100)
            </div>
            <ul className="space-y-2 text-white">
              <li>✓ Converted 4 bullets into Google X-Y-Z achievement formulas</li>
              <li>✓ Added 14 high-density industry keywords with 94% ATS compatibility</li>
              <li>✓ Quantified latency reductions (-86%) and $180k cloud cost savings</li>
              <li>✓ 100% standard ATS section headings</li>
            </ul>
          </div>
        </div>
      </div>

      {/* New Version Modal */}
      {newVersionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setNewVersionModalOpen(false)}
        >
          <div
            className="bg-neutral-950 border border-neutral-800 rounded-2xl max-w-md w-full p-6 space-y-4 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-heading font-bold text-white">
              Create New Resume Version
            </h3>
            <p className="text-xs text-neutral-400">
              Snapshot all accepted bullet improvements, keyword additions, and layout fixes into an immutable revision.
            </p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Version Label
                </label>
                <input
                  type="text"
                  required
                  value={versionName}
                  onChange={(e) => setVersionName(e.target.value)}
                  placeholder="e.g. Staff Architect Tailored V4"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Summary of Changes Applied
                </label>
                <textarea
                  rows={3}
                  required
                  value={changeNotes}
                  onChange={(e) => setChangeNotes(e.target.value)}
                  placeholder="e.g. Applied X-Y-Z bullet rewrites and inserted OpenTelemetry keywords."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewVersionModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-white text-black font-semibold text-xs rounded-lg hover:bg-neutral-200"
                >
                  Save Version
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
