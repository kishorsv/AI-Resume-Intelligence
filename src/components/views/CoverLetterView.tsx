import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  Download,
  Printer,
  Trash2,
  RefreshCw,
  Sliders,
  Send,
  Building2,
  Briefcase,
  User,
  CheckCircle2,
  Layers,
  ArrowRight,
  TrendingUp,
  Clock,
  Edit3,
  Eye,
  FileCode,
  Zap,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { CoverLetterData, CoverLetterParagraph } from '../../types';

const SAMPLE_JOB_TEMPLATES = [
  {
    company: 'Stripe',
    title: 'Staff Full-Stack & Infrastructure Engineer',
    hiringManager: 'Core Payments Engineering Team',
    description: `We are looking for a Staff Engineer to scale our global checkout infrastructure and low-latency payments engine.
Requirements:
- 6+ years building high-throughput, fault-tolerant distributed web applications using TypeScript, Node.js, and Redis.
- Proven experience optimizing high-volume APIs (p99 < 100ms) and multi-tenant architectures.
- Experience with microservices, event streaming (Kafka/Redis streams), and automated CI/CD testing.
- Track record of technical mentorship and cross-functional leadership across product and security teams.`,
  },
  {
    company: 'Datadog',
    title: 'Senior Distributed Systems Architect',
    hiringManager: 'Platform Infrastructure Lead',
    description: `Seeking an experienced Architect to design high-scale telemetry ingestion pipelines and distributed caching layers.
Requirements:
- Deep expertise in distributed storage systems, Go/Node.js, and Redis/Kafka clustering.
- Demonstrated success scaling systems processing over 50M+ metrics/events per day.
- Focus on zero-downtime deployments, observability with OpenTelemetry, and concurrency models.`,
  },
  {
    company: 'Anthropic / AI Lab',
    title: 'AI Full-Stack Systems Engineer',
    hiringManager: 'AI Applications & Orchestration Team',
    description: `Join our applied AI team to deploy cutting-edge model workflows and real-time agent platforms into production.
Requirements:
- Strong full-stack engineering in TypeScript, React, and server-side Python/Node APIs.
- Experience building low-latency LLM agent graphs, vector search retrieval (pgvector/Pinecone), and prompt orchestration.
- Focus on clean architecture, resilient fallback pipelines, and UI ergonomics.`,
  },
];

export const CoverLetterView: React.FC = () => {
  const {
    currentDocument,
    currentAnalysis,
    coverLetters,
    currentCoverLetter,
    isGeneratingCoverLetter,
    generateCoverLetter,
    setCurrentCoverLetter,
    updateCoverLetterParagraph,
    updateCoverLetterFullText,
    deleteCoverLetter,
    addToast,
  } = useResume();

  // Generator form state
  const [companyName, setCompanyName] = useState('Apex Cloud Technologies');
  const [jobTitle, setJobTitle] = useState('Senior Full-Stack Engineer');
  const [hiringManager, setHiringManager] = useState('Engineering Hiring Team');
  const [jobDescription, setJobDescription] = useState(SAMPLE_JOB_TEMPLATES[0].description);
  const [tone, setTone] = useState<'professional' | 'technical' | 'enthusiastic' | 'executive' | 'concise'>('technical');
  const [length, setLength] = useState<'compact' | 'standard' | 'detailed'>('standard');
  const [selectedHighlights, setSelectedHighlights] = useState<string[]>([
    'Apex Cloud Systems 86% latency reduction across 45M daily requests',
    'HyperScale Cache Engine (120k req/sec, 1.4k GitHub stars)',
    'Automated CI/CD security pipelines increasing sprint velocity by 35%',
  ]);

  // View & editor states
  const [viewMode, setViewMode] = useState<'preview' | 'structured' | 'plain'>('preview');
  const [copied, setCopied] = useState(false);
  const [editingParagraphId, setEditingParagraphId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');

  // If there are existing cover letters and none selected, auto-select the latest
  useEffect(() => {
    if (!currentCoverLetter && coverLetters.length > 0) {
      setCurrentCoverLetter(coverLetters[0]);
    }
  }, [coverLetters, currentCoverLetter, setCurrentCoverLetter]);

  // Update inputs if selecting from presets
  const handleApplyPreset = (preset: typeof SAMPLE_JOB_TEMPLATES[0]) => {
    setCompanyName(preset.company);
    setJobTitle(preset.title);
    setHiringManager(preset.hiringManager);
    setJobDescription(preset.description);
  };

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      addToast({
        type: 'warning',
        title: 'Job Description Required',
        description: 'Please paste or select a job description before generating.',
      });
      return;
    }

    await generateCoverLetter({
      companyName,
      jobTitle,
      hiringManager,
      jobDescription,
      tone,
      length,
      focusHighlights: selectedHighlights,
    });
  };

  const handleCopy = () => {
    if (!currentCoverLetter) return;
    const letterToCopy =
      viewMode === 'preview'
        ? `${currentCoverLetter.applicantName}\n${currentCoverLetter.applicantTitle}\n${currentCoverLetter.applicantEmail} | ${currentCoverLetter.applicantPhone} | ${currentCoverLetter.applicantLocation}\n\n${currentCoverLetter.date}\n\n${currentCoverLetter.hiringManager || 'Hiring Team'}\n${currentCoverLetter.companyName}\n\n${currentCoverLetter.fullText}`
        : currentCoverLetter.fullText;

    navigator.clipboard.writeText(letterToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast({
      type: 'success',
      title: 'Copied to Clipboard',
      description: 'Tailored cover letter text copied to your clipboard.',
    });
  };

  const handleDownloadText = () => {
    if (!currentCoverLetter) return;
    const content = `${currentCoverLetter.applicantName}\n${currentCoverLetter.applicantTitle}\n${currentCoverLetter.applicantEmail} | ${currentCoverLetter.applicantPhone} | ${currentCoverLetter.applicantLocation}\n\n${currentCoverLetter.date}\n\n${currentCoverLetter.hiringManager || 'Hiring Team'}\n${currentCoverLetter.companyName}\n\n${currentCoverLetter.fullText}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Cover_Letter_${currentCoverLetter.companyName.replace(/\s+/g, '_')}_${currentCoverLetter.jobTitle.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleHighlight = (highlight: string) => {
    if (selectedHighlights.includes(highlight)) {
      setSelectedHighlights(selectedHighlights.filter((h) => h !== highlight));
    } else {
      setSelectedHighlights([...selectedHighlights, highlight]);
    }
  };

  const startEditParagraph = (paragraph: CoverLetterParagraph) => {
    setEditingParagraphId(paragraph.id);
    setEditingContent(paragraph.content);
  };

  const saveEditParagraph = (id: string) => {
    updateCoverLetterParagraph(id, editingContent);
    setEditingParagraphId(null);
  };

  // Available resume highlights for quick toggle
  const availableHighlights = [
    'Apex Cloud Systems 86% latency reduction across 45M daily requests',
    'HyperScale Cache Engine (120k req/sec, 1.4k GitHub stars)',
    'Automated CI/CD security pipelines increasing sprint velocity by 35%',
    'Multi-tenant microservices with 99.99% uptime SLA',
    'OmniAI Workflow Orchestrator with <45ms vector search indexing',
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 bg-sky-950/60 border border-sky-800/40 px-2 py-0.5 rounded">
              Gemini 3.7 Flash Engine
            </span>
            <span className="text-xs text-neutral-500 font-mono">Tailored Generation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight flex items-center gap-3">
            <FileText className="w-7 h-7 text-sky-400" />
            <span>Tailored Cover Letter Studio</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-2xl">
            Synthesize an authentic, metric-grounded cover letter mapped directly to target job requirements, architectural scale, and company vision.
          </p>
        </div>

        {/* Quick Top Stats / Status */}
        <div className="flex items-center gap-3 self-start lg:self-auto">
          {currentCoverLetter && (
            <div className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-neutral-300 font-mono">
                Relevance: <strong className="text-emerald-400">{currentCoverLetter.relevanceScore}%</strong>
              </span>
            </div>
          )}

          <button
            id="btn-generate-cover-letter-primary"
            onClick={handleGenerate}
            disabled={isGeneratingCoverLetter}
            className="px-4 py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-sky-500/20 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGeneratingCoverLetter ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Synthesizing with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-white" />
                <span>Generate Cover Letter</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Form Inputs / Presets (Left) & Live Letter Preview / Editor (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Job Description & Tuning Parameters (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Target Role & Company Card */}
          <div className="p-5 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
              <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-sky-400" />
                Target Role & Company
              </h2>
              <span className="text-[10px] font-mono text-neutral-500">Step 1 of 2</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono text-neutral-400 mb-1">Company Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Stripe, Netflix, OpenAI"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-neutral-400 mb-1">Job Title</label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Senior Full-Stack Engineer"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-1">Hiring Manager / Addressee</label>
              <input
                type="text"
                value={hiringManager}
                onChange={(e) => setHiringManager(e.target.value)}
                placeholder="e.g. Engineering Hiring Team or Alex Rivera"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            {/* Quick Preset Roles */}
            <div>
              <div className="text-[11px] font-mono text-neutral-400 mb-1.5 flex items-center justify-between">
                <span>Quick Role Presets:</span>
                <span className="text-[10px] text-sky-400">Click to fill</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_JOB_TEMPLATES.map((tmpl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPreset(tmpl)}
                    className="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 rounded text-[11px] text-neutral-300 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                  >
                    <Briefcase className="w-3 h-3 text-sky-400 shrink-0" />
                    <span>{tmpl.company} - {tmpl.title.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Job Description Textarea */}
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-1 flex items-center justify-between">
                <span>Job Description & Requirements</span>
                <span className="text-[10px] text-neutral-500 font-mono">{jobDescription.length} chars</span>
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={6}
                placeholder="Paste the job description, required qualifications, and company mission here..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-sky-500 transition-colors font-mono leading-relaxed resize-y"
              />
            </div>
          </div>

          {/* Tone & Metric Grounding Tuning */}
          <div className="p-5 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
              <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-400" />
                Tone & Emphasis Tuning
              </h2>
              <span className="text-[10px] font-mono text-neutral-500">Step 2 of 2</span>
            </div>

            {/* Tone Selector */}
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-2">Writing Tone</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'technical', label: 'Technical & Rigorous', desc: 'Architecture & metrics' },
                  { id: 'professional', label: 'Professional Standard', desc: 'Balanced & formal' },
                  { id: 'executive', label: 'Executive Strategic', desc: 'High-level leadership' },
                  { id: 'enthusiastic', label: 'High Growth Startup', desc: 'Energetic & mission-driven' },
                  { id: 'concise', label: 'Concise & Direct', desc: 'Brief high-impact bulleted' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTone(t.id as any)}
                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      tone === t.id
                        ? 'bg-indigo-950/40 border-indigo-500/60 text-white shadow-sm'
                        : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-neutral-100">{t.label}</div>
                    <div className="text-[10px] text-neutral-500 mt-0.5">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Length Selector */}
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-1.5">Target Length</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'compact', label: 'Compact (~250 words)' },
                  { id: 'standard', label: 'Standard (~400 words)' },
                  { id: 'detailed', label: 'Detailed (~550 words)' },
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLength(l.id as any)}
                    className={`py-1.5 px-2 rounded-lg border text-center text-[11px] transition-all cursor-pointer ${
                      length === l.id
                        ? 'bg-sky-950/40 border-sky-500 text-sky-300 font-semibold'
                        : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Resume Metric Highlights To Weave In */}
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-1.5">
                Priority Resume Highlights to Weave In:
              </label>
              <div className="space-y-1.5">
                {availableHighlights.map((hl, idx) => {
                  const isChecked = selectedHighlights.includes(hl);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleHighlight(hl)}
                      className={`p-2 rounded-lg border text-xs flex items-center gap-2.5 cursor-pointer transition-colors ${
                        isChecked
                          ? 'bg-neutral-900 border-sky-500/40 text-neutral-200'
                          : 'bg-neutral-900/40 border-neutral-900 text-neutral-500 hover:text-neutral-400'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isChecked ? 'bg-sky-500 border-sky-400 text-black' : 'border-neutral-700'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="text-[11px] leading-tight font-mono">{hl}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              id="btn-generate-cover-letter-secondary"
              onClick={handleGenerate}
              disabled={isGeneratingCoverLetter}
              className="w-full py-3 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {isGeneratingCoverLetter ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Synthesizing Cover Letter with Gemini 3.7...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Generate Tailored Cover Letter</span>
                </>
              )}
            </button>
          </div>

          {/* Saved Cover Letters History */}
          {coverLetters.length > 0 && (
            <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-neutral-500" />
                  Generated Letters ({coverLetters.length})
                </span>
                <span className="text-[10px] text-neutral-600 font-mono">Saved in Storage</span>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {coverLetters.map((cl) => {
                  const isSelected = currentCoverLetter?.id === cl.id;
                  return (
                    <div
                      key={cl.id}
                      onClick={() => setCurrentCoverLetter(cl)}
                      className={`p-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-neutral-900 border-sky-500/50 text-white'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'
                      }`}
                    >
                      <div className="truncate">
                        <div className="text-xs font-medium text-white truncate">
                          {cl.jobTitle} @ {cl.companyName}
                        </div>
                        <div className="text-[10px] text-neutral-500 font-mono flex items-center gap-2 mt-0.5">
                          <span>{cl.date || 'Recent'}</span>
                          <span>•</span>
                          <span className="text-emerald-400">{cl.relevanceScore}% fit</span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteCoverLetter(cl.id);
                        }}
                        title="Delete cover letter"
                        className="p-1 text-neutral-600 hover:text-rose-400 transition-colors rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Interactive Letterhead Preview & Editor Studio (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Studio View Toolbar */}
          <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl flex flex-wrap items-center justify-between gap-3">
            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 bg-neutral-900 p-1 rounded-lg border border-neutral-800">
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1 text-xs rounded font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'preview'
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Letterhead View</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('structured')}
                className={`px-3 py-1 text-xs rounded font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'structured'
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Paragraph Editor</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('plain')}
                className={`px-3 py-1 text-xs rounded font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'plain'
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>Raw Text</span>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                disabled={!currentCoverLetter}
                className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-medium rounded-lg border border-neutral-800 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              <button
                onClick={handleDownloadText}
                disabled={!currentCoverLetter}
                className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-medium rounded-lg border border-neutral-800 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .txt</span>
              </button>

              <button
                onClick={handlePrint}
                disabled={!currentCoverLetter}
                className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-medium rounded-lg border border-neutral-800 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* Letterhead Output Container */}
          {currentCoverLetter ? (
            <div className="space-y-4">
              {/* Matched Signals Bar */}
              {currentCoverLetter.matchedKeywords && currentCoverLetter.matchedKeywords.length > 0 && (
                <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Keywords Mapped:
                  </span>
                  {currentCoverLetter.matchedKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-emerald-950/30 border border-emerald-800/40 rounded text-[11px] text-emerald-300 font-mono"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {/* Mode 1: Clean Formal Letterhead Preview */}
              {viewMode === 'preview' && (
                <div className="p-8 sm:p-12 bg-white text-neutral-900 rounded-xl shadow-2xl space-y-6 font-serif border border-neutral-200">
                  {/* Candidate Letterhead Header */}
                  <div className="border-b-2 border-neutral-900 pb-5">
                    <h2 className="text-2xl font-bold text-neutral-900 tracking-tight font-sans">
                      {currentCoverLetter.applicantName || 'Alex Mercer'}
                    </h2>
                    <div className="text-sm font-semibold text-neutral-700 font-sans mt-0.5">
                      {currentCoverLetter.applicantTitle || 'Senior Full-Stack Engineer'}
                    </div>
                    <div className="text-xs text-neutral-500 font-sans mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span>{currentCoverLetter.applicantEmail || 'alex.mercer@devmail.io'}</span>
                      <span>•</span>
                      <span>{currentCoverLetter.applicantPhone || '+1 (555) 439-8201'}</span>
                      <span>•</span>
                      <span>{currentCoverLetter.applicantLocation || 'San Francisco, CA'}</span>
                    </div>
                  </div>

                  {/* Date & Recipient */}
                  <div className="text-xs font-sans text-neutral-600 space-y-1">
                    <div className="font-medium">{currentCoverLetter.date}</div>
                    <div className="pt-2 font-bold text-neutral-800">{currentCoverLetter.hiringManager || 'Hiring Team'}</div>
                    <div className="text-neutral-700">{currentCoverLetter.companyName}</div>
                    <div className="text-neutral-500">Re: Application for {currentCoverLetter.jobTitle}</div>
                  </div>

                  {/* Body Paragraphs */}
                  <div className="text-[13px] sm:text-sm text-neutral-800 leading-relaxed space-y-4 font-sans text-justify">
                    {currentCoverLetter.paragraphs && currentCoverLetter.paragraphs.length > 0 ? (
                      currentCoverLetter.paragraphs.map((p) => (
                        <p key={p.id} className="leading-relaxed">
                          {p.content}
                        </p>
                      ))
                    ) : (
                      <div className="whitespace-pre-line leading-relaxed">
                        {currentCoverLetter.fullText}
                      </div>
                    )}
                  </div>

                  {/* Sign-off */}
                  <div className="pt-4 border-t border-neutral-200 text-xs font-sans text-neutral-800 space-y-1">
                    <div>Sincerely,</div>
                    <div className="font-bold text-sm text-neutral-900 pt-2">
                      {currentCoverLetter.applicantName || 'Alex Mercer'}
                    </div>
                  </div>
                </div>
              )}

              {/* Mode 2: Paragraph by Paragraph Interactive Studio */}
              {viewMode === 'structured' && (
                <div className="space-y-4">
                  {currentCoverLetter.paragraphs?.map((p, index) => {
                    const isEditing = editingParagraphId === p.id;
                    return (
                      <div
                        key={p.id}
                        className="p-5 bg-neutral-950 border border-neutral-800 rounded-xl space-y-3 shadow-sm hover:border-neutral-700 transition-colors"
                      >
                        <div className="flex items-center justify-between border-b border-neutral-900 pb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-sky-950 text-sky-400 border border-sky-800 text-[10px] font-mono flex items-center justify-center font-bold">
                              {index + 1}
                            </span>
                            <span className="text-xs font-heading font-bold text-white uppercase tracking-wider">
                              {p.title || `Section ${index + 1}`}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 uppercase">
                              {p.type}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {isEditing ? (
                              <button
                                onClick={() => saveEditParagraph(p.id)}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Save Changes</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => startEditParagraph(p)}
                                className="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded text-xs border border-neutral-800 flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit Text</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {isEditing ? (
                          <textarea
                            value={editingContent}
                            onChange={(e) => setEditingContent(e.target.value)}
                            rows={5}
                            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-sky-500 font-mono leading-relaxed"
                          />
                        ) : (
                          <p className="text-xs text-neutral-300 leading-relaxed whitespace-pre-line">
                            {p.content}
                          </p>
                        )}

                        {/* Bullet highlights for this section */}
                        {p.keyPoints && p.keyPoints.length > 0 && (
                          <div className="pt-2 border-t border-neutral-900 flex flex-wrap gap-1.5">
                            {p.keyPoints.map((pt, kIdx) => (
                              <span
                                key={kIdx}
                                className="text-[10px] font-mono px-2 py-0.5 bg-neutral-900 border border-neutral-800 text-neutral-400 rounded"
                              >
                                • {pt}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Mode 3: Raw Full Text Editor */}
              {viewMode === 'plain' && (
                <div className="p-5 bg-neutral-950 border border-neutral-800 rounded-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                    <span className="text-xs font-mono text-neutral-400">Direct Full-Text Editor</span>
                    <span className="text-[11px] font-mono text-neutral-500">
                      {currentCoverLetter.fullText.split(/\s+/).filter(Boolean).length} words
                    </span>
                  </div>
                  <textarea
                    value={currentCoverLetter.fullText}
                    onChange={(e) => updateCoverLetterFullText(e.target.value)}
                    rows={16}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-4 text-xs text-neutral-200 font-mono leading-relaxed focus:outline-none focus:border-sky-500"
                  />
                </div>
              )}
            </div>
          ) : (
            /* Empty State */
            <div className="p-12 bg-neutral-950 border border-neutral-850 rounded-xl text-center space-y-4 border-dashed">
              <div className="w-12 h-12 rounded-xl bg-sky-950/60 border border-sky-800/40 text-sky-400 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-heading font-bold text-white">No Cover Letter Generated Yet</h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto mt-1">
                  Configure your target company and job requirements on the left, then click{' '}
                  <strong className="text-sky-400">Generate Cover Letter</strong> to draft an authentic letter mapped to your resume.
                </p>
              </div>
              <button
                onClick={handleGenerate}
                disabled={isGeneratingCoverLetter}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Draft Cover Letter Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
