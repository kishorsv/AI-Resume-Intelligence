import React, { useState } from 'react';
import {
  ListTree,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { ResumeSectionAnalysis } from '../../types';

export const SectionAnalyzerView: React.FC = () => {
  const { currentAnalysis } = useResume();
  const [selectedSectionKey, setSelectedSectionKey] = useState<string>('experience');

  const sections: ResumeSectionAnalysis[] = currentAnalysis.sectionAnalyses;

  const activeSection =
    sections.find((s) => s.sectionKey === selectedSectionKey) || sections[0];

  const getSectionIcon = (key: string) => {
    switch (key) {
      case 'summary':
        return User;
      case 'skills':
        return Cpu;
      case 'experience':
        return Briefcase;
      case 'projects':
        return FolderGit2;
      case 'education':
        return GraduationCap;
      default:
        return Award;
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Structural Hierarchy Analysis
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Section-by-Section Diagnostics
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Granular evaluation of content completeness, ordering, and impact for every major resume section.
          </p>
        </div>
      </div>

      {/* Section Selection Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {sections.map((sec) => {
          const Icon = getSectionIcon(sec.sectionKey);
          return (
            <button
              key={sec.sectionKey}
              onClick={() => setSelectedSectionKey(sec.sectionKey)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                selectedSectionKey === sec.sectionKey
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{sec.sectionName}</span>
              <span className="font-mono text-[10px]">({sec.score}%)</span>
            </button>
          );
        })}
      </div>

      {/* Active Section Detail Card */}
      {activeSection && (
        <div className="p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-6">
            <div>
              <div className="text-xs font-mono uppercase text-neutral-500 mb-1">
                Section Diagnostic: {activeSection.sectionKey.toUpperCase()}
              </div>
              <h2 className="text-2xl font-heading font-bold text-white">
                {activeSection.sectionName}
              </h2>
            </div>
            <div className="text-right">
              <div className="text-3xl font-heading font-bold font-mono text-white">
                {activeSection.score}/100
              </div>
              <div className="text-xs text-neutral-500 font-mono">
                {activeSection.score >= 85 ? 'Strong Rating' : 'Room for Optimization'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Strengths */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                  Identified Strengths ({activeSection.strengths.length})
                </h3>
              </div>

              <div className="space-y-2">
                {activeSection.strengths.map((str, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-neutral-900/80 border border-neutral-800 rounded-lg text-xs text-neutral-200 leading-relaxed"
                  >
                    ✓ {str}
                  </div>
                ))}
              </div>
            </div>

            {/* Identified Problems */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                  Identified Weaknesses ({activeSection.problems.length})
                </h3>
              </div>

              <div className="space-y-2">
                {activeSection.problems.map((prob, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-neutral-900/80 border border-neutral-800 rounded-lg text-xs text-neutral-300 leading-relaxed"
                  >
                    • {prob}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations Banner */}
          <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-white">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>AI Recommendations for {activeSection.sectionName}</span>
            </div>

            <div className="space-y-2">
              {activeSection.recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="text-xs text-neutral-300 font-mono bg-neutral-950 p-3 rounded-lg border border-neutral-800 leading-relaxed"
                >
                  → {rec}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
