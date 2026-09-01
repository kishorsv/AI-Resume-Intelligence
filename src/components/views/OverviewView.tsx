import React, { useState } from 'react';
import {
  Upload,
  Sparkles,
  ShieldCheck,
  Cpu,
  Target,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Zap,
  ChevronRight,
  Eye,
  Check,
  X,
  Camera,
  User,
  Layout,
  Printer,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { RESUME_TEMPLATES } from '../../data/resumeTemplates';
import { SpotlightCard } from '../SpotlightCard';

export const OverviewView: React.FC = () => {
  const {
    currentDocument,
    currentAnalysis,
    setActiveView,
    updateRecommendationStatus,
    openHeadshotStudio,
    openPrintPreview,
    user,
    resumeTemplate,
    templateDensity,
  } = useResume();

  const activeTemplateConfig =
    RESUME_TEMPLATES.find((t) => t.id === resumeTemplate) || RESUME_TEMPLATES[0];

  const [activeAnnotationId, setActiveAnnotationId] = useState<string | null>(null);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const scores = currentAnalysis.scores;
  const criticalIssues = currentAnalysis.recommendations.filter(
    (r) => r.priority === 'CRITICAL' || r.priority === 'HIGH' || r.priority === 'MEDIUM'
  );

  return (
    <div className="space-y-8 pb-16">
      {/* 1. TOP HEADER & PRIMARY ACTION */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#171717] pb-8">
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Personalized Headshot Avatar */}
          <div
            onClick={openHeadshotStudio}
            title="Click to open AI Headshot Studio"
            className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-sm overflow-hidden border-2 border-[#262626] hover:border-white transition-all cursor-pointer group shrink-0 bg-black shadow-lg"
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            ) : (
              <div className="w-full h-full bg-[#171717] text-white flex items-center justify-center font-bold text-lg font-mono">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'AM'}
              </div>
            )}
            {/* Hover overlay with Camera icon */}
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
              <Camera className="w-4 h-4 mb-0.5" />
              <span className="text-[8px] uppercase tracking-wider font-bold">AI Studio</span>
            </div>
            {/* Live verified indicator */}
            <div className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-black" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#737373] font-mono">
                Candidate Profile
              </span>
              <span className="px-2 py-0.5 bg-[#171717] border border-[#262626] text-[9px] font-mono text-green-400 font-bold uppercase rounded-sm">
                Pro Verified
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-[#F5F5F5] tracking-tight">
              {getGreeting()}, <span className="font-semibold text-white">{user?.name || 'Alex Mercer'}</span>.
            </h2>
            <p className="text-[#737373] text-xs sm:text-sm mt-0.5">
              Resume intelligence is <span className="text-white font-medium">{scores.overall}% optimized</span> for{' '}
              <span className="text-[#F5F5F5] font-mono">{user?.targetRole || currentAnalysis.targetRole || 'Senior Full-Stack Engineer'}</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            id="overview-btn-print-preview"
            onClick={openPrintPreview}
            className="bg-[#171717] hover:bg-[#262626] border border-white/20 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all rounded-sm flex items-center gap-2 cursor-pointer shadow-sm group"
          >
            <Printer className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>Print Preview</span>
          </button>
          <button
            id="overview-btn-open-headshot-studio"
            onClick={openHeadshotStudio}
            className="bg-[#171717] hover:bg-[#262626] border border-white/20 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all rounded-sm flex items-center gap-2 cursor-pointer shadow-sm group"
          >
            <Sparkles className="w-3.5 h-3.5 text-green-400 group-hover:rotate-12 transition-transform" />
            <span>AI Headshot Studio</span>
          </button>
          <button
            id="overview-btn-analyze-new"
            onClick={() => setActiveView('upload')}
            className="bg-white text-black px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-[#F5F5F5] transition-all rounded-sm shadow-sm cursor-pointer"
          >
            Analyze New Resume
          </button>
        </div>
      </header>

      {/* 2. FOUR CORE ANALYTICS CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Resume Score */}
        <SpotlightCard
          onClick={() => setActiveView('score')}
          spotlightColor="rgba(255, 255, 255, 0.1)"
          spotlightSize={320}
          className="p-5 hover:border-neutral-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] uppercase tracking-wider text-[#737373] font-bold">Resume Score</p>
            <Cpu className="w-3.5 h-3.5 text-[#737373] group-hover:text-white transition-colors" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white">{scores.overall}</span>
            <span className="text-[#737373] text-sm">/100</span>
          </div>
          <div className="w-full bg-black h-1 mt-4">
            <div className="bg-white h-1 transition-all duration-500" style={{ width: `${scores.overall}%` }} />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-[#737373]">
            <span className="text-green-500 font-bold uppercase">+17 pts vs V1</span>
            <span>Top 8% candidate</span>
          </div>
        </SpotlightCard>

        {/* ATS Score */}
        <SpotlightCard
          onClick={() => setActiveView('ats')}
          spotlightColor="rgba(16, 185, 129, 0.12)"
          spotlightSize={320}
          className="p-5 hover:border-emerald-600 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] uppercase tracking-wider text-[#737373] font-bold">ATS Score</p>
            <ShieldCheck className="w-3.5 h-3.5 text-green-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white">{currentAnalysis.atsAnalysis.score}%</span>
            <span className="text-green-500 text-[10px] font-bold uppercase">Optimal</span>
          </div>
          <div className="w-full bg-black h-1 mt-4">
            <div className="bg-green-500 h-1 transition-all duration-500" style={{ width: `${currentAnalysis.atsAnalysis.score}%` }} />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-[#737373]">
            <span>{currentAnalysis.atsAnalysis.passingChecks}/{currentAnalysis.atsAnalysis.totalChecks} checks pass</span>
            <span className="text-green-500">Zero Parsing Traps</span>
          </div>
        </SpotlightCard>

        {/* Job Match */}
        <SpotlightCard
          onClick={() => setActiveView('job-match')}
          spotlightColor="rgba(245, 158, 11, 0.12)"
          spotlightSize={320}
          className="p-5 hover:border-amber-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] uppercase tracking-wider text-[#737373] font-bold">Job Match</p>
            <Target className="w-3.5 h-3.5 text-[#737373] group-hover:text-white transition-colors" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white">{currentAnalysis.jobMatch?.overallMatchScore || 82}%</span>
            <span className="text-[#737373] text-xs font-mono">{currentAnalysis.targetRole || 'Senior Full-Stack'}</span>
          </div>
          <div className="w-full bg-black h-1 mt-4">
            <div className="bg-amber-500 h-1 transition-all duration-500" style={{ width: `${currentAnalysis.jobMatch?.overallMatchScore || 82}%` }} />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-[#737373]">
            <span>{currentAnalysis.jobMatch?.matchingKeywords.length || 10} matched</span>
            <span className="text-amber-500 font-bold uppercase">4 keywords gap</span>
          </div>
        </SpotlightCard>

        {/* Skills Detected */}
        <SpotlightCard
          onClick={() => setActiveView('skills')}
          spotlightColor="rgba(56, 189, 248, 0.12)"
          spotlightSize={320}
          className="p-5 hover:border-sky-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] uppercase tracking-wider text-[#737373] font-bold">Skills Detected</p>
            <Zap className="w-3.5 h-3.5 text-[#737373] group-hover:text-white transition-colors" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white">{currentAnalysis.skills.length}</span>
            <span className="text-[#737373] text-xs">Unique Proficiencies</span>
          </div>
          <div className="w-full bg-black h-1 mt-4">
            <div className="bg-white h-1 opacity-60" style={{ width: '85%' }} />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-[#737373]">
            <span>6 Languages, 5 Cloud</span>
            <span className="text-green-500">Verified</span>
          </div>
        </SpotlightCard>
      </section>

      {/* 3. MAIN WORKSPACE: RESUME INTELLIGENCE PREVIEW + CRITICAL IMPROVEMENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Resume Intelligence Visualizer */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#F5F5F5]">Resume Intelligence Preview</h3>
              <button
                onClick={() => setActiveView('settings')}
                title="Change active template in Settings"
                className="flex items-center gap-1.5 px-2 py-0.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-green-400 text-[10px] font-mono rounded cursor-pointer transition-colors"
              >
                <Layout className="w-3 h-3" />
                <span>{activeTemplateConfig.name}</span>
                <span className="text-[8px] text-neutral-500">• {templateDensity}</span>
              </button>
            </div>
            <span className="text-[10px] text-[#737373] uppercase font-mono">{currentDocument.fileName}</span>
          </div>

          <div className="flex-1 bg-[#171717] border border-[#262626] p-6 sm:p-8 relative overflow-hidden rounded-sm min-h-[480px]">
            <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-black/20 to-transparent pointer-events-none" />

            {/* Document Skeleton / Simulated Resume Page */}
            <div
              className={`max-w-md mx-auto bg-black/80 border border-[#262626] shadow-2xl relative transition-all ${
                templateDensity === 'compact'
                  ? 'p-4 space-y-3'
                  : templateDensity === 'spacious'
                  ? 'p-8 space-y-6'
                  : 'p-6 space-y-4'
              }`}
            >
              {/* Header depending on Template */}
              {activeTemplateConfig.layoutType === 'header-accent' ? (
                <div className="border-l-2 border-white pl-3 py-1 bg-neutral-900/60 rounded-r">
                  <div className="text-sm font-bold tracking-tight text-white uppercase font-sans">
                    {currentAnalysis.parsedContent.contact.name || 'Alex Mercer'}
                  </div>
                  <div className="text-[10px] text-green-400 font-mono mt-0.5">
                    {user?.targetRole || 'Senior Full-Stack Engineer'} • {currentAnalysis.parsedContent.contact.location}
                  </div>
                </div>
              ) : activeTemplateConfig.layoutType === 'code-dense' ? (
                <div className="border-b border-green-900/60 pb-2 font-mono">
                  <div className="text-xs text-green-400 font-bold">$ whoami</div>
                  <div className="text-sm font-bold text-white tracking-tight">
                    {currentAnalysis.parsedContent.contact.name || 'Alex Mercer'}
                  </div>
                  <div className="text-[9px] text-[#737373] mt-0.5">
                    {currentAnalysis.parsedContent.contact.location} | {currentAnalysis.parsedContent.contact.email}
                  </div>
                </div>
              ) : activeTemplateConfig.layoutType === 'serif-clean' ? (
                <div className="border-b border-[#262626] pb-3 text-center">
                  <div className="text-base font-serif font-bold tracking-normal text-white">
                    {currentAnalysis.parsedContent.contact.name || 'Alex Mercer'}
                  </div>
                  <div className="text-[10px] text-[#737373] font-serif italic mt-0.5">
                    {currentAnalysis.parsedContent.contact.location} • {currentAnalysis.parsedContent.contact.email}
                  </div>
                </div>
              ) : (
                <div className="border-b border-[#262626] pb-3">
                  <div className="text-sm font-bold tracking-tight text-white uppercase font-sans">
                    {currentAnalysis.parsedContent.contact.name || 'Alex Mercer'}
                  </div>
                  <div className="text-[10px] text-[#737373] font-mono mt-0.5">
                    {currentAnalysis.parsedContent.contact.location} • {currentAnalysis.parsedContent.contact.email}
                  </div>
                </div>
              )}

              {/* Summary Block */}
              <div className="space-y-1.5">
                <div className="text-[9px] uppercase tracking-wider text-[#737373] font-bold">Summary</div>
                <p className="text-[10px] text-neutral-300 leading-relaxed line-clamp-3">
                  {currentAnalysis.parsedContent.summary}
                </p>
              </div>

              {/* Experience Item 1 with Inline Annotations */}
              <div className="space-y-2 pt-2 border-t border-[#262626]">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] font-bold text-white uppercase">Apex Cloud Systems</span>
                  <span className="text-[9px] text-[#737373] font-mono">2022 – Present</span>
                </div>
                <div className="text-[10px] text-neutral-400 font-medium">Senior Full-Stack Engineer</div>

                <div className="space-y-2 text-[10px] text-neutral-300">
                  {/* Bullet with Strong Achievement Tag */}
                  <div
                    onClick={() => setActiveAnnotationId(activeAnnotationId === 'ann_1' ? null : 'ann_1')}
                    className="p-2 bg-green-950/20 border border-green-800/40 rounded-sm relative cursor-pointer hover:border-green-500 transition-colors"
                  >
                    <p className="text-[10px] leading-relaxed">
                      • Architected multi-tenant microservices platform processing 45M daily requests with 99.99% uptime.
                    </p>
                    <span className="inline-block mt-1 text-[9px] font-bold text-green-500 uppercase tracking-tight">
                      ✓ STRONG IMPACT METRIC (45M REQ / 99.99% SLA)
                    </span>
                  </div>

                  {/* Bullet with Missing Metric callout */}
                  <div
                    onClick={() => setActiveAnnotationId(activeAnnotationId === 'ann_4' ? null : 'ann_4')}
                    className="p-2 bg-amber-950/20 border border-amber-800/40 rounded-sm relative cursor-pointer hover:border-amber-500 transition-colors"
                  >
                    <p className="text-[10px] leading-relaxed">
                      • Helped junior developers with code reviews and wrote automated testing suites.
                    </p>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-[9px] font-bold text-amber-500 uppercase tracking-tight">
                        ⚠ MISSING METRIC & WEAK VERB
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveView('bullets');
                        }}
                        className="text-[9px] bg-white text-black font-bold uppercase px-1.5 py-0.5 rounded-sm hover:bg-[#F5F5F5]"
                      >
                        Optimize
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Item 2 */}
              <div className="space-y-1.5 pt-2 border-t border-[#262626]">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] font-bold text-white uppercase">Nexus Scale Labs</span>
                  <span className="text-[9px] text-[#737373] font-mono">2019 – 2022</span>
                </div>
                <div className="p-2 bg-black border border-[#262626] rounded-sm text-[10px] text-neutral-300">
                  • Engineered PostgreSQL indexing strategies reducing CPU by 28% and speeding queries by 3.4x.
                </div>
              </div>

              {/* ATS Compliance Badge in document preview */}
              <div className="pt-2 flex items-center justify-between border-t border-[#262626] text-[9px]">
                <span className="text-[#737373] uppercase font-mono">
                  Layout: {activeTemplateConfig.name} ({activeTemplateConfig.atsScoreTier})
                </span>
                <span className="text-green-500 font-bold uppercase">Parser Compliant</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Critical Improvements & Skill Intelligence */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {/* Critical Improvements Card */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#F5F5F5]">Critical Improvements</h3>
              <button
                onClick={() => setActiveView('recommendations')}
                className="text-[10px] text-[#737373] hover:text-white uppercase tracking-wider font-semibold"
              >
                View All ({criticalIssues.length})
              </button>
            </div>

            <div className="space-y-3">
              {criticalIssues.slice(0, 3).map((rec) => (
                <div
                  key={rec.id}
                  className={`flex space-x-3 items-start p-3.5 bg-[#171717] border-l-2 ${
                    rec.priority === 'CRITICAL'
                      ? 'border-red-500'
                      : rec.priority === 'HIGH'
                      ? 'border-amber-500'
                      : 'border-white/40'
                  } rounded-sm`}
                >
                  <div
                    className={`p-1 text-[10px] font-bold shrink-0 ${
                      rec.priority === 'CRITICAL'
                        ? 'bg-red-500/10 text-red-500'
                        : rec.priority === 'HIGH'
                        ? 'bg-amber-500/10 text-amber-500'
                        : 'bg-white/10 text-[#F5F5F5]'
                    }`}
                  >
                    {rec.priority.slice(0, 4)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#F5F5F5]">{rec.title}</p>
                    <p className="text-[10px] text-[#737373] mt-0.5 leading-relaxed">{rec.description}</p>
                    {rec.suggestedVersion && (
                      <div className="mt-2 p-2 bg-black border border-[#262626] rounded-sm text-[10px] text-green-400 font-mono">
                        ✓ {rec.suggestedVersion}
                      </div>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[9px] font-mono text-[#737373] uppercase">Section: {rec.section}</span>
                      <button
                        onClick={() => updateRecommendationStatus(rec.id, 'accepted')}
                        className="text-[10px] font-bold uppercase tracking-wider bg-white text-black px-2.5 py-1 rounded-sm hover:bg-[#F5F5F5] transition-colors"
                      >
                        Apply Fix
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Intelligence Card */}
          <div className="bg-[#171717] p-5 border border-[#262626] rounded-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#F5F5F5]">Skill Intelligence</h3>
              <button
                onClick={() => setActiveView('skills')}
                className="text-[10px] text-[#737373] hover:text-white uppercase tracking-wider font-semibold"
              >
                Explore Taxonomy →
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-green-500">
                TYPESCRIPT
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-green-500">
                REACT 18
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-green-500">
                NODE.JS
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-green-500">
                AWS (ECS/LAMBDA)
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-green-500">
                DOCKER & K8S
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-amber-500">
                GRAPHQL (PARTIAL)
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-red-500">
                OPENTELEMETRY (MISSING)
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-[#737373]">
                POSTGRESQL
              </span>
              <span className="px-2.5 py-1 bg-black border border-[#262626] text-[10px] font-bold text-[#737373]">
                REDIS STREAMS
              </span>
            </div>

            {/* Quick Link to Skill Gaps */}
            <div className="mt-4 pt-4 border-t border-[#262626] flex items-center justify-between">
              <span className="text-[10px] text-[#737373] font-mono">1 High Priority Gap Detected</span>
              <button
                onClick={() => setActiveView('skill-gaps')}
                className="text-[10px] text-amber-400 hover:text-amber-300 font-bold uppercase tracking-wider"
              >
                Resolve Gaps →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

