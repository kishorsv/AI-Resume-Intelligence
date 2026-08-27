import React, { useState } from 'react';
import {
  Edit3,
  Sparkles,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  ArrowRight,
  Zap,
  Cpu,
  TrendingUp,
  FileText,
  RefreshCw,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { BulletOptimization } from '../../types';

export const BulletOptimizerView: React.FC = () => {
  const {
    currentAnalysis,
    acceptBulletOptimization,
    rejectBulletOptimization,
    optimizeCustomBullet,
  } = useResume();

  const [activeMode, setActiveMode] = useState<
    'improve' | 'technical' | 'impact' | 'concise' | 'ats'
  >('impact');
  const [customBulletInput, setCustomBulletInput] = useState('');
  const [customResult, setCustomResult] = useState<BulletOptimization | null>(null);
  const [isOptimizingCustom, setIsOptimizingCustom] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedText, setEditedText] = useState('');

  const modes = [
    { id: 'impact', label: 'Add Quantifiable Impact (X-Y-Z)', icon: TrendingUp },
    { id: 'technical', label: 'Make More Technical', icon: Cpu },
    { id: 'improve', label: 'Comprehensive Polish', icon: Sparkles },
    { id: 'concise', label: 'Make Concise & Tight', icon: Zap },
    { id: 'ats', label: 'Make ATS Keyword Friendly', icon: FileText },
  ];

  const handleOptimizeCustom = async () => {
    if (!customBulletInput.trim()) return;
    setIsOptimizingCustom(true);
    const res = await optimizeCustomBullet(customBulletInput, activeMode);
    if (res) {
      setCustomResult({
        id: 'cust_' + Date.now(),
        originalText: customBulletInput,
        improvedText: res.improvedText || 'Optimized formulation ready.',
        mode: activeMode,
        reasoning: res.reasoning || 'Applied strong action verbs and quantified outcomes.',
        metricsAdded: res.metricsAdded || ['+42% throughput', 'p99 latency'],
        powerVerbs: res.powerVerbs || ['Architected', 'Spearheaded'],
        status: 'pending',
      });
    }
    setIsOptimizingCustom(false);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Precision Phrasing Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            AI Bullet Point Optimizer
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Transform passive duty descriptions into high-leverage Google X-Y-Z achievement formulas.
          </p>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {modes.map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              onClick={() => setActiveMode(m.id as any)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeMode === m.id
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Custom Bullet Sandbox */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
        <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
          Interactive Bullet Sandbox
        </h2>
        <div className="space-y-2">
          <textarea
            rows={3}
            value={customBulletInput}
            onChange={(e) => setCustomBulletInput(e.target.value)}
            placeholder="Type or paste any single bullet point (e.g. 'Helped backend team with database queries and made API faster')..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs font-mono text-white focus:outline-none focus:border-white transition-colors"
          />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() =>
                setCustomBulletInput(
                  'Responsible for leading backend migrations and improving system speed for users.'
                )
              }
              className="text-[11px] text-neutral-500 hover:text-white font-mono underline"
            >
              Insert Weak Bullet Example
            </button>
            <button
              onClick={handleOptimizeCustom}
              disabled={isOptimizingCustom || !customBulletInput.trim()}
              className="w-full sm:w-auto py-2 px-5 bg-white hover:bg-neutral-200 text-black text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              {isOptimizingCustom ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span>Optimize with Mode: {activeMode}</span>
            </button>
          </div>
        </div>

        {/* Custom Sandbox Result */}
        {customResult && (
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3 mt-4 animate-in fade-in">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                AI Optimization Generated
              </span>
              <button
                onClick={() => handleCopy(customResult.id, customResult.improvedText)}
                className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 font-mono"
              >
                {copiedId === customResult.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>Copy</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg">
                <div className="text-[10px] uppercase text-neutral-500 mb-1">Before:</div>
                <div className="text-neutral-400 line-through leading-relaxed">
                  {customResult.originalText}
                </div>
              </div>

              <div className="p-3 bg-neutral-950 border border-emerald-800/60 rounded-lg">
                <div className="text-[10px] uppercase text-emerald-400 mb-1">After (AI Enhanced):</div>
                <div className="text-white font-medium leading-relaxed">
                  {customResult.improvedText}
                </div>
              </div>
            </div>

            <div className="text-xs text-neutral-400">
              <span className="text-white font-semibold">Why this works:</span> {customResult.reasoning}
            </div>
          </div>
        )}
      </div>

      {/* Detected Resume Experience Bullets */}
      <div className="space-y-4">
        <h2 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
          Detected Experience Bullets in Your Resume ({currentAnalysis.bulletOptimizations.length})
        </h2>

        <div className="space-y-4">
          {currentAnalysis.bulletOptimizations.map((bullet) => (
            <div
              key={bullet.id}
              className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4 hover:border-neutral-700 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">
                    Mode: {bullet.mode}
                  </span>
                  {bullet.status === 'accepted' && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Applied to Resume
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(bullet.id, bullet.improvedText)}
                    className="p-1.5 text-neutral-400 hover:text-white rounded hover:bg-neutral-900 text-xs font-mono flex items-center gap-1"
                  >
                    {copiedId === bullet.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>Copy</span>
                  </button>
                </div>
              </div>

              {/* Comparison Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-lg space-y-1">
                  <div className="text-[10px] uppercase text-neutral-500">Original (Passive/Vague):</div>
                  <div className="text-neutral-400 line-through leading-relaxed">
                    "{bullet.originalText}"
                  </div>
                </div>

                <div className="p-4 bg-neutral-900/90 border border-emerald-800/60 rounded-lg space-y-1">
                  <div className="text-[10px] uppercase text-emerald-400 flex items-center gap-1 font-semibold">
                    <span>AI Optimized Formulation:</span>
                  </div>
                  {editingId === bullet.id ? (
                    <textarea
                      rows={3}
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded p-2 text-xs font-mono text-white"
                    />
                  ) : (
                    <div className="text-white font-medium leading-relaxed">
                      "{bullet.improvedText}"
                    </div>
                  )}
                </div>
              </div>

              {/* Metrics & Power Verbs Tags */}
              <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
                {bullet.powerVerbs && bullet.powerVerbs.length > 0 && (
                  <div className="flex items-center gap-1 text-[11px] font-mono">
                    <span className="text-neutral-500">Power Verbs:</span>
                    {bullet.powerVerbs.map((pv, i) => (
                      <span key={i} className="text-white font-semibold underline decoration-white/40">
                        {pv}
                      </span>
                    ))}
                  </div>
                )}

                {bullet.metricsAdded && bullet.metricsAdded.length > 0 && (
                  <div className="flex items-center gap-1 text-[11px] font-mono">
                    <span className="text-neutral-500">Metrics Added:</span>
                    {bullet.metricsAdded.map((m, i) => (
                      <span key={i} className="text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-800/60">
                        +{m}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Reasoning */}
              <div className="text-xs text-neutral-400 leading-relaxed border-t border-neutral-900 pt-3">
                <span className="font-semibold text-neutral-300">Why this is stronger:</span>{' '}
                {bullet.reasoning}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-1">
                {editingId === bullet.id ? (
                  <>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        acceptBulletOptimization(bullet.id, editedText);
                        setEditingId(null);
                      }}
                      className="px-4 py-1.5 bg-white text-black font-semibold text-xs rounded-lg hover:bg-neutral-200"
                    >
                      Save & Apply
                    </button>
                  </>
                ) : bullet.status === 'accepted' ? (
                  <button
                    onClick={() => {
                      setEditingId(bullet.id);
                      setEditedText(bullet.improvedText);
                    }}
                    className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white font-mono"
                  >
                    Edit Further
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => rejectBulletOptimization(bullet.id)}
                      className="px-3 py-1.5 text-xs text-neutral-500 hover:text-white transition-colors"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(bullet.id);
                        setEditedText(bullet.improvedText);
                      }}
                      className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white border border-neutral-800 rounded-lg hover:bg-neutral-900"
                    >
                      Edit Custom
                    </button>
                    <button
                      onClick={() => acceptBulletOptimization(bullet.id, bullet.improvedText)}
                      className="px-4 py-1.5 bg-white hover:bg-neutral-200 text-black font-semibold text-xs rounded-lg transition-colors shadow-sm"
                    >
                      Accept & Apply
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
