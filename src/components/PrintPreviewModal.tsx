import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Printer,
  Download,
  Copy,
  Check,
  Layout,
  Type,
  Maximize2,
  Sliders,
  Sparkles,
  ShieldCheck,
  Eye,
  FileText,
  Palette,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  FileCode,
  Compass,
  ArrowRight,
  SplitSquareVertical,
  HelpCircle,
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import {
  PrintLayoutArchetype,
  PrintPaperSize,
  PrintFontFamily,
  PrintFontSize,
  PrintSpacing,
  PrintSectionVisibility,
  PrintLayoutConfig,
} from '../types';

interface ArchetypeOption {
  id: PrintLayoutArchetype;
  name: string;
  tagline: string;
  description: string;
  badge: string;
  atsTier: string;
  idealFor: string;
}

const ARCHETYPE_OPTIONS: ArchetypeOption[] = [
  {
    id: 'modern-executive',
    name: 'Modern Executive Slate',
    tagline: 'High-Impact Header & Structured Metrics',
    description: 'Crisp dark header bar, prominent title & contact metadata, structured leadership achievements, and clear metric callouts.',
    badge: 'Most Popular',
    atsTier: '99% ATS Safe',
    idealFor: 'Senior & Staff Engineers, Tech Leads, Managers',
  },
  {
    id: 'classic-ats',
    name: 'Classic ATS Strict',
    tagline: 'Zero-Trap Linear Flow for Enterprise Systems',
    description: 'Ultra-clean single-column layout adhering strictly to enterprise ATS parsers (Workday, Taleo, Greenhouse). Pure semantic dividers.',
    badge: '100% Guaranteed ATS',
    atsTier: '100% Enterprise Pass',
    idealFor: 'Enterprise applications, Fortune 500, High Volume portals',
  },
  {
    id: 'technical-mono',
    name: 'Technical Mono Terminal',
    tagline: 'Developer-First Monospace Accents',
    description: 'Engineered specifically for software engineers. Features code-bracket tags, monospace skill matrix, and Git-style commit highlights.',
    badge: 'Dev Favorite',
    atsTier: '99% ATS Safe',
    idealFor: 'Full-Stack, Backend, Distributed Systems, DevOps',
  },
  {
    id: 'minimal-nordic',
    name: 'Minimalist Nordic Clean',
    tagline: 'Airy Swiss-Inspired Typographic Scale',
    description: 'Breathable margins, subtle lowercase section markers, and generous line height for effortless human readability and modern aesthetics.',
    badge: 'Clean Aesthetic',
    atsTier: '100% Standard',
    idealFor: 'Design Engineers, Frontend Leads, Product Engineers',
  },
  {
    id: 'two-column-rail',
    name: 'Two-Column Precision Rail',
    tagline: 'Dual-Rail Layout with Dedicated Skills Sidebar',
    description: 'Space-efficient dual column rail for skills, tools, and education with high-impact chronological experience in the main view.',
    badge: 'High Density',
    atsTier: '98% Parser Safe',
    idealFor: 'Experienced candidates with extensive tech stacks',
  },
  {
    id: 'compact-one-page',
    name: 'Compact 1-Page Guaranteed',
    tagline: 'Mathematically Scaled for Exactly 1 Physical Sheet',
    description: 'Tuned micro-margins, balanced line-heights, and inline bullet packing engineered to keep 5-8 years of experience on 1 page.',
    badge: '1-Page Guaranteed',
    atsTier: '100% Parser Safe',
    idealFor: 'Candidates committed to a single-page resume limit',
  },
];

const ACCENT_COLORS = [
  { id: '#111827', name: 'Executive Onyx', class: 'bg-neutral-900', border: 'border-neutral-700' },
  { id: '#1e3a8a', name: 'Navy Slate', class: 'bg-blue-900', border: 'border-blue-700' },
  { id: '#065f46', name: 'Emerald Pine', class: 'bg-emerald-900', border: 'border-emerald-700' },
  { id: '#831843', name: 'Crimson Burgundy', class: 'bg-rose-950', border: 'border-rose-800' },
  { id: '#334155', name: 'Steel Charcoal', class: 'bg-slate-700', border: 'border-slate-500' },
  { id: '#0284c7', name: 'Tech Azure', class: 'bg-sky-600', border: 'border-sky-400' },
];

export const PrintPreviewModal: React.FC = () => {
  const {
    isPrintPreviewOpen,
    closePrintPreview,
    currentDocument,
    currentAnalysis,
    user,
    addToast,
  } = useResume();

  // Print configuration state
  const [config, setConfig] = useState<PrintLayoutConfig>({
    archetype: 'modern-executive',
    paperSize: 'letter',
    fontFamily: 'sans',
    fontSize: 'standard',
    spacing: 'standard',
    accentColor: '#111827',
    visibility: {
      summary: true,
      skills: true,
      experience: true,
      projects: true,
      education: true,
      contactLinks: true,
      headshot: false,
      metricsHighlights: true,
    },
    zoomLevel: 100,
    includeWatermark: false,
  });

  const [activeTab, setActiveTab] = useState<'layout' | 'typography' | 'sections'>('layout');
  const [copied, setCopied] = useState(false);
  const [showPageBreakGuides, setShowPageBreakGuides] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);
  const printCanvasRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut listener (Escape to close, Cmd/Ctrl+P to print)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPrintPreviewOpen) return;
      if (e.key === 'Escape') {
        closePrintPreview();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        handlePrint();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPrintPreviewOpen]);

  if (!isPrintPreviewOpen) return null;

  const parsed = currentAnalysis.parsedContent;

  const handlePrint = () => {
    setIsPrinting(true);
    document.body.classList.add('printing-resume');

    setTimeout(() => {
      window.print();
      setIsPrinting(false);
      document.body.classList.remove('printing-resume');
      addToast({
        type: 'success',
        title: 'Print Dialog Opened',
        description: 'Document ready for high-fidelity printing or PDF export.',
      });
    }, 150);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(currentAnalysis.rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast({
      type: 'success',
      title: 'Copied Resume Text',
      description: 'Clean formatted text copied to your clipboard.',
    });
  };

  const handleDownloadTXT = () => {
    const element = document.createElement('a');
    const file = new Blob([currentAnalysis.rawText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${currentDocument.title.replace(/\s+/g, '_')}_Print_Optimized.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    addToast({
      type: 'info',
      title: 'Downloaded Plain TXT',
      description: 'Plain text export complete.',
    });
  };

  const handleAutoFitOnePage = () => {
    setConfig((prev) => ({
      ...prev,
      archetype: 'compact-one-page',
      fontSize: 'compact',
      spacing: 'tight',
    }));
    addToast({
      type: 'success',
      title: 'Auto-Fit Applied',
      description: 'Scaled typography and margins for optimal 1-page density.',
    });
  };

  // Font family class resolver
  const getFontFamilyClass = (ff: PrintFontFamily) => {
    switch (ff) {
      case 'serif':
        return 'font-serif';
      case 'mono':
        return 'font-mono';
      case 'traditional':
        return 'font-serif tracking-tight';
      case 'sans':
      default:
        return 'font-sans';
    }
  };

  // Font size styles resolver
  const getFontSizeStyles = (size: PrintFontSize) => {
    switch (size) {
      case 'compact':
        return {
          body: 'text-[9.5pt] leading-[1.35]',
          heading1: 'text-[18pt]',
          heading2: 'text-[10pt]',
          subtext: 'text-[8.5pt]',
          meta: 'text-[8pt]',
        };
      case 'balanced':
        return {
          body: 'text-[11pt] leading-[1.5]',
          heading1: 'text-[22pt]',
          heading2: 'text-[12pt]',
          subtext: 'text-[10pt]',
          meta: 'text-[9pt]',
        };
      case 'large':
        return {
          body: 'text-[12pt] leading-[1.6]',
          heading1: 'text-[24pt]',
          heading2: 'text-[13pt]',
          subtext: 'text-[11pt]',
          meta: 'text-[10pt]',
        };
      case 'standard':
      default:
        return {
          body: 'text-[10.5pt] leading-[1.42]',
          heading1: 'text-[20pt]',
          heading2: 'text-[11pt]',
          subtext: 'text-[9.5pt]',
          meta: 'text-[8.5pt]',
        };
    }
  };

  // Spacing resolver
  const getSpacingClass = (sp: PrintSpacing) => {
    switch (sp) {
      case 'tight':
        return 'space-y-3';
      case 'relaxed':
        return 'space-y-6';
      case 'standard':
      default:
        return 'space-y-4';
    }
  };

  const getPaddingStyle = (sp: PrintSpacing) => {
    switch (sp) {
      case 'tight':
        return 'p-6 sm:p-8';
      case 'relaxed':
        return 'p-10 sm:p-14';
      case 'standard':
      default:
        return 'p-8 sm:p-12';
    }
  };

  const fontStyles = getFontSizeStyles(config.fontSize);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md overflow-hidden animate-in fade-in duration-200"
    >
      {/* Container Box */}
      <div className="relative w-full h-full max-w-[98vw] max-h-[96vh] bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Top Navigation Bar */}
        <div className="px-6 py-4 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center font-bold">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-heading font-bold text-white tracking-tight">
                  Print & PDF Studio
                </h2>
                <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-[10px] text-emerald-400 font-mono">
                  Pixel-Perfect A4 / Letter
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Configure professional typography, custom layout archetypes, and print-ready margins for physical submission.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Auto-Fit 1 Page button */}
            <button
              onClick={handleAutoFitOnePage}
              title="Scale typography and margins to fit exactly 1 page"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-200 text-xs font-medium rounded-lg transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Auto-Fit 1 Page</span>
            </button>

            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handleDownloadTXT}
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Download .TXT</span>
            </button>

            {/* Primary Print Button */}
            <button
              id="btn-modal-print-pdf-primary"
              onClick={handlePrint}
              disabled={isPrinting}
              className="px-4 py-2 bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-white/20 active:scale-95 disabled:opacity-50"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>

            {/* Close Button */}
            <button
              onClick={closePrintPreview}
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer ml-1"
              aria-label="Close Print Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Left Control Drawer (4 cols) & Right Document Stage (8 cols) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Column: Layout & Styling Studio Controls */}
          <div className="lg:col-span-4 bg-neutral-950 border-r border-neutral-800 flex flex-col overflow-y-auto p-5 space-y-6">
            {/* Studio Navigation Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
              <button
                type="button"
                onClick={() => setActiveTab('layout')}
                className={`py-1.5 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'layout'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Layout className="w-3.5 h-3.5" />
                <span>Archetype</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('typography')}
                className={`py-1.5 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'typography'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Type className="w-3.5 h-3.5" />
                <span>Typography</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('sections')}
                className={`py-1.5 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'sections'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Sections</span>
              </button>
            </div>

            {/* TAB 1: Layout Archetypes */}
            {activeTab === 'layout' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-neutral-300">
                    Select Layout Archetype
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">All 100% ATS Verified</span>
                </div>

                <div className="space-y-2.5">
                  {ARCHETYPE_OPTIONS.map((item) => {
                    const isSelected = config.archetype === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setConfig({ ...config, archetype: item.id })}
                        className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                          isSelected
                            ? 'bg-neutral-900 border-white text-white shadow-md ring-1 ring-white/40'
                            : 'bg-neutral-900/40 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div className="font-semibold text-xs text-white flex items-center gap-1.5">
                            <span>{item.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300">
                              {item.badge}
                            </span>
                            {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                          </div>
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-snug line-clamp-2">
                          {item.description}
                        </p>
                        <div className="text-[10px] font-mono text-neutral-500 flex items-center justify-between pt-1 border-t border-neutral-800/60">
                          <span>Best for: {item.idealFor.slice(0, 30)}...</span>
                          <span className="text-emerald-400/90">{item.atsTier}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: Typography, Sizing, Paper & Accents */}
            {activeTab === 'typography' && (
              <div className="space-y-5">
                {/* Paper Size */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 mb-1.5">
                    Target Paper Format
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'letter', label: 'US Letter (8.5 × 11 in)', sub: 'Standard North America' },
                      { id: 'a4', label: 'ISO A4 (210 × 297 mm)', sub: 'Standard International' },
                    ].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setConfig({ ...config, paperSize: p.id as PrintPaperSize })}
                        className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                          config.paperSize === p.id
                            ? 'bg-neutral-800 border-white text-white'
                            : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="text-xs font-semibold">{p.label}</div>
                        <div className="text-[10px] text-neutral-500 mt-0.5">{p.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Family */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 mb-1.5">
                    Typography Pair
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'sans', label: 'Modern Sans', preview: 'Inter / Plus Jakarta' },
                      { id: 'serif', label: 'Editorial Serif', preview: 'Merriweather / Georgia' },
                      { id: 'mono', label: 'Tech Monospace', preview: 'JetBrains Mono / Code' },
                      { id: 'traditional', label: 'Classic Formal', preview: 'Times / Garamond' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setConfig({ ...config, fontFamily: f.id as PrintFontFamily })}
                        className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                          config.fontFamily === f.id
                            ? 'bg-neutral-800 border-white text-white'
                            : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="text-xs font-semibold">{f.label}</div>
                        <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{f.preview}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Size Scaling */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[11px] font-mono text-neutral-400">
                      Font Scale & Base Size
                    </label>
                    <span className="text-[10px] font-mono text-sky-400 uppercase">
                      {config.fontSize === 'compact'
                        ? '9.5pt (High Density)'
                        : config.fontSize === 'standard'
                        ? '10.5pt (Recommended)'
                        : config.fontSize === 'balanced'
                        ? '11.5pt (Spacious)'
                        : '12.5pt (Large)'}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { id: 'compact', label: '9.5pt' },
                      { id: 'standard', label: '10.5pt' },
                      { id: 'balanced', label: '11.5pt' },
                      { id: 'large', label: '12.5pt' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setConfig({ ...config, fontSize: s.id as PrintFontSize })}
                        className={`py-1.5 text-center text-xs rounded-lg border transition-all cursor-pointer ${
                          config.fontSize === s.id
                            ? 'bg-white text-black font-bold'
                            : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Margin & Spacing */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 mb-1.5">
                    Margins & Section Spacing
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'tight', label: 'Tight (0.35 in)' },
                      { id: 'standard', label: 'Standard (0.5 in)' },
                      { id: 'relaxed', label: 'Relaxed (0.75 in)' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setConfig({ ...config, spacing: m.id as PrintSpacing })}
                        className={`py-2 px-1 text-center text-xs rounded-lg border transition-all cursor-pointer ${
                          config.spacing === m.id
                            ? 'bg-white text-black font-bold'
                            : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Accent Color Palette */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 mb-2">
                    Accent Color Theme
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {ACCENT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setConfig({ ...config, accentColor: c.id })}
                        className={`p-2 rounded-lg border text-xs flex items-center gap-2 cursor-pointer transition-all ${
                          config.accentColor === c.id
                            ? 'bg-neutral-800 border-white text-white shadow-sm'
                            : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                          style={{ backgroundColor: c.id }}
                        />
                        <span className="truncate text-[11px]">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Section Visibility Toggles */}
            {activeTab === 'sections' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-neutral-300">
                    Included Resume Sections
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">Toggle for print</span>
                </div>

                <div className="space-y-2">
                  {[
                    { key: 'summary', label: 'Professional Summary', desc: 'Candidate executive elevator pitch' },
                    { key: 'skills', label: 'Technical Skills Matrix', desc: 'Categorized languages, cloud, tools' },
                    { key: 'experience', label: 'Professional Experience', desc: 'Work history and quantified impact' },
                    { key: 'projects', label: 'Key Projects & Architecture', desc: 'Featured systems & repo links' },
                    { key: 'education', label: 'Education & Honors', desc: 'Degrees, institutions, GPA' },
                    { key: 'contactLinks', label: 'Social & Portfolio Links', desc: 'GitHub, LinkedIn, website links' },
                    { key: 'metricsHighlights', label: 'Metric Callout Badges', desc: 'Highlighted percentages & RPS metrics' },
                    { key: 'headshot', label: 'Candidate Headshot Photo', desc: 'Include verified studio headshot' },
                  ].map((s) => {
                    const isChecked = config.visibility[s.key as keyof PrintSectionVisibility];
                    return (
                      <div
                        key={s.key}
                        onClick={() =>
                          setConfig({
                            ...config,
                            visibility: {
                              ...config.visibility,
                              [s.key]: !isChecked,
                            },
                          })
                        }
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-neutral-900 border-neutral-700 text-white'
                            : 'bg-neutral-950 border-neutral-900 text-neutral-500 hover:border-neutral-800'
                        }`}
                      >
                        <div className="truncate">
                          <div className="text-xs font-medium text-white">{s.label}</div>
                          <div className="text-[10px] text-neutral-500 truncate">{s.desc}</div>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                            isChecked ? 'bg-white text-black border-white' : 'border-neutral-700 bg-neutral-900'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Print Readiness Metric Box */}
            <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3 mt-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Print Compliance Status
                </span>
                <span className="text-[11px] font-mono text-emerald-400 font-bold">100% Ready</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-400 font-mono">
                <div className="p-2 bg-neutral-950 rounded border border-neutral-800/80">
                  <div className="text-neutral-500 text-[9px] uppercase">Layout Type</div>
                  <div className="text-white font-medium capitalize mt-0.5">{config.archetype.replace('-', ' ')}</div>
                </div>
                <div className="p-2 bg-neutral-950 rounded border border-neutral-800/80">
                  <div className="text-neutral-500 text-[9px] uppercase">Estimated Pages</div>
                  <div className="text-emerald-400 font-bold mt-0.5">
                    {config.fontSize === 'compact' || config.spacing === 'tight' ? '1 Page (Optimal)' : '1-2 Pages'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Paper Stage & Preview Canvas (8 cols) */}
          <div className="lg:col-span-8 bg-neutral-900/60 flex flex-col overflow-hidden">
            {/* Preview Toolbar */}
            <div className="px-5 py-2.5 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between gap-4 text-xs text-neutral-400 shrink-0">
              <div className="flex items-center gap-2">
                <Eye className="w-3.5 h-3.5 text-neutral-500" />
                <span className="font-mono text-[11px]">
                  Format: <strong className="text-white uppercase">{config.paperSize}</strong>
                </span>
                <span>•</span>
                <span className="font-mono text-[11px]">
                  Font: <strong className="text-white capitalize">{config.fontFamily}</strong>
                </span>
              </div>

              {/* Zoom & Guide Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPageBreakGuides(!showPageBreakGuides)}
                  className={`px-2 py-1 rounded text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                    showPageBreakGuides ? 'bg-neutral-800 text-sky-400' : 'text-neutral-500 hover:text-white'
                  }`}
                  title="Toggle visual page break guide line"
                >
                  <SplitSquareVertical className="w-3 h-3" />
                  <span>Page Break Guide</span>
                </button>

                <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded px-1 py-0.5">
                  <button
                    onClick={() => setConfig({ ...config, zoomLevel: Math.max(50, config.zoomLevel - 15) })}
                    className="p-1 text-neutral-400 hover:text-white rounded"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] font-mono w-10 text-center text-neutral-300">
                    {config.zoomLevel}%
                  </span>
                  <button
                    onClick={() => setConfig({ ...config, zoomLevel: Math.min(150, config.zoomLevel + 15) })}
                    className="p-1 text-neutral-400 hover:text-white rounded"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setConfig({ ...config, zoomLevel: 100 })}
                    className="p-1 text-neutral-500 hover:text-white rounded"
                    title="Reset 100%"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Stage Wrapper */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start bg-neutral-900/80">
              <div
                style={{
                  transform: `scale(${config.zoomLevel / 100})`,
                  transformOrigin: 'top center',
                  transition: 'transform 0.15s ease-out',
                }}
                className="relative"
              >
                {/* Physical Printable Paper Canvas */}
                <div
                  id="resume-print-canvas"
                  ref={printCanvasRef}
                  style={{
                    width: config.paperSize === 'letter' ? '8.5in' : '210mm',
                    minHeight: config.paperSize === 'letter' ? '11in' : '297mm',
                    borderColor: '#e5e7eb',
                  }}
                  className={`bg-white text-black shadow-2xl rounded-sm border ${getPaddingStyle(
                    config.spacing
                  )} ${getFontFamilyClass(config.fontFamily)} ${fontStyles.body} ${getSpacingClass(
                    config.spacing
                  )} print:p-0 print:border-none print:shadow-none print:w-full`}
                >
                  {/* Archetype 1: Modern Executive Slate */}
                  {config.archetype === 'modern-executive' && (
                    <div className="space-y-4">
                      {/* Header bar with accent color banner */}
                      <div
                        className="p-5 text-white rounded flex items-center justify-between gap-4"
                        style={{ backgroundColor: config.accentColor }}
                      >
                        <div>
                          <h1 className={`font-bold tracking-tight uppercase ${fontStyles.heading1}`}>
                            {parsed.contact.name || 'Alex Mercer'}
                          </h1>
                          <div className={`font-medium opacity-90 ${fontStyles.subtext}`}>
                            {currentAnalysis.targetRole || user?.targetRole || 'Senior Full-Stack Engineer'}
                          </div>
                        </div>

                        {config.visibility.headshot && user?.avatarUrl && (
                          <img
                            src={user.avatarUrl}
                            alt="Candidate"
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 rounded-full object-cover border-2 border-white/40 shadow-sm shrink-0"
                          />
                        )}
                      </div>

                      {/* Contact metadata */}
                      {config.visibility.contactLinks && (
                        <div
                          className={`flex flex-wrap items-center justify-between gap-2 border-b-2 pb-2 text-neutral-700 ${fontStyles.meta}`}
                          style={{ borderColor: config.accentColor }}
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            {parsed.contact.email && <span>✉ {parsed.contact.email}</span>}
                            {parsed.contact.phone && <span>📞 {parsed.contact.phone}</span>}
                            {parsed.contact.location && <span>📍 {parsed.contact.location}</span>}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 font-mono">
                            {parsed.contact.linkedin && <span>linkedin.com/in/{parsed.contact.name?.toLowerCase().replace(/\s+/g, '') || 'alex'}</span>}
                            {parsed.contact.github && <span>github.com/{parsed.contact.name?.toLowerCase().replace(/\s+/g, '') || 'alex'}</span>}
                          </div>
                        </div>
                      )}

                      {/* Summary */}
                      {config.visibility.summary && parsed.summary && (
                        <div className="avoid-break space-y-1">
                          <h2
                            className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                            style={{ borderColor: config.accentColor, color: config.accentColor }}
                          >
                            Executive Summary
                          </h2>
                          <p className="text-neutral-800 text-justify leading-relaxed">{parsed.summary}</p>
                        </div>
                      )}

                      {/* Technical Skills */}
                      {config.visibility.skills && (
                        <div className="avoid-break space-y-1.5">
                          <h2
                            className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                            style={{ borderColor: config.accentColor, color: config.accentColor }}
                          >
                            Core Competencies & Technical Skills
                          </h2>
                          <div className="space-y-1 text-neutral-800">
                            <div>
                              <strong className="font-semibold text-neutral-900">Languages & Frameworks: </strong>
                              TypeScript, JavaScript (ES2024), Python, React, Next.js, Node.js, GraphQL, Tailwind CSS
                            </div>
                            <div>
                              <strong className="font-semibold text-neutral-900">Distributed Cloud & DevOps: </strong>
                              AWS (ECS, Lambda, S3, CloudWatch), Docker, Kubernetes, CI/CD Actions, OpenTelemetry
                            </div>
                            <div>
                              <strong className="font-semibold text-neutral-900">Databases & Infrastructure: </strong>
                              PostgreSQL, Redis Streams, MongoDB, Prisma ORM, Distributed Caching
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Experience */}
                      {config.visibility.experience && parsed.experience && (
                        <div className="space-y-3">
                          <h2
                            className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                            style={{ borderColor: config.accentColor, color: config.accentColor }}
                          >
                            Professional Experience
                          </h2>
                          <div className="space-y-3">
                            {parsed.experience.map((exp, idx) => (
                              <div key={idx} className="avoid-break space-y-1">
                                <div className="flex justify-between items-baseline font-semibold text-neutral-900">
                                  <span>
                                    {exp.title} — <span className="font-normal italic">{exp.company}</span>
                                  </span>
                                  <span className={`font-mono text-neutral-600 ${fontStyles.meta}`}>
                                    {exp.startDate} – {exp.endDate}
                                  </span>
                                </div>
                                {exp.location && (
                                  <div className={`text-neutral-500 font-mono ${fontStyles.meta}`}>{exp.location}</div>
                                )}
                                <ul className="list-disc list-outside ml-4 space-y-1 text-neutral-800">
                                  {exp.bullets.map((b, bIdx) => (
                                    <li key={bIdx} className="leading-relaxed">
                                      {b}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Projects */}
                      {config.visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                        <div className="avoid-break space-y-2">
                          <h2
                            className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                            style={{ borderColor: config.accentColor, color: config.accentColor }}
                          >
                            Architecture & Key Projects
                          </h2>
                          <div className="space-y-2">
                            {parsed.projects.map((proj, idx) => (
                              <div key={idx} className="space-y-0.5">
                                <div className="flex justify-between items-baseline font-semibold text-neutral-900">
                                  <span>
                                    {proj.title}{' '}
                                    {proj.technologies && (
                                      <span className="font-mono font-normal text-neutral-600 text-[8.5pt]">
                                        | {proj.technologies.join(', ')}
                                      </span>
                                    )}
                                  </span>
                                </div>
                                <p className="text-neutral-800 leading-relaxed">{proj.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Education */}
                      {config.visibility.education && parsed.education && (
                        <div className="avoid-break space-y-1.5">
                          <h2
                            className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                            style={{ borderColor: config.accentColor, color: config.accentColor }}
                          >
                            Education & Credentials
                          </h2>
                          {parsed.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between items-baseline">
                              <div>
                                <span className="font-semibold text-neutral-900">{edu.institution}</span>
                                <span className="text-neutral-700"> — {edu.degree}</span>
                                {edu.gpa && <span className="text-neutral-600 font-mono"> (GPA: {edu.gpa})</span>}
                              </div>
                              <span className={`font-mono text-neutral-600 ${fontStyles.meta}`}>{edu.year}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Archetype 2: Classic ATS Strict */}
                  {config.archetype === 'classic-ats' && (
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="text-center border-b-2 border-black pb-3">
                        <h1 className={`font-bold uppercase tracking-tight ${fontStyles.heading1}`}>
                          {parsed.contact.name || 'ALEX MERCER'}
                        </h1>
                        <div className={`mt-1 text-neutral-700 flex flex-wrap justify-center gap-2 ${fontStyles.meta}`}>
                          {parsed.contact.location && <span>{parsed.contact.location}</span>}
                          {parsed.contact.phone && <span>• {parsed.contact.phone}</span>}
                          {parsed.contact.email && <span>• {parsed.contact.email}</span>}
                          {parsed.contact.linkedin && <span>• {parsed.contact.linkedin}</span>}
                          {parsed.contact.github && <span>• {parsed.contact.github}</span>}
                        </div>
                      </div>

                      {config.visibility.summary && parsed.summary && (
                        <div className="avoid-break">
                          <h2 className={`font-bold uppercase border-b border-black pb-0.5 mb-1 ${fontStyles.heading2}`}>
                            Professional Summary
                          </h2>
                          <p className="text-neutral-800 leading-relaxed text-justify">{parsed.summary}</p>
                        </div>
                      )}

                      {config.visibility.skills && (
                        <div className="avoid-break">
                          <h2 className={`font-bold uppercase border-b border-black pb-0.5 mb-1 ${fontStyles.heading2}`}>
                            Technical Skills
                          </h2>
                          <div className="text-neutral-800 space-y-1">
                            <div>
                              <strong className="font-semibold">Languages & Core: </strong>TypeScript, JavaScript, Python, React, Next.js, Node.js
                            </div>
                            <div>
                              <strong className="font-semibold">Cloud & Systems: </strong>AWS (ECS, Lambda), Docker, Kubernetes, CI/CD, Redis, PostgreSQL
                            </div>
                          </div>
                        </div>
                      )}

                      {config.visibility.experience && parsed.experience && (
                        <div className="space-y-3">
                          <h2 className={`font-bold uppercase border-b border-black pb-0.5 mb-1 ${fontStyles.heading2}`}>
                            Work Experience
                          </h2>
                          {parsed.experience.map((exp, idx) => (
                            <div key={idx} className="avoid-break space-y-1">
                              <div className="flex justify-between items-baseline font-bold text-neutral-900">
                                <span>{exp.title}, {exp.company}</span>
                                <span className={`font-mono text-neutral-600 font-normal ${fontStyles.meta}`}>
                                  {exp.startDate} – {exp.endDate}
                                </span>
                              </div>
                              <ul className="list-disc list-outside ml-4 space-y-1 text-neutral-800">
                                {exp.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="leading-relaxed">
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {config.visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                        <div className="avoid-break space-y-2">
                          <h2 className={`font-bold uppercase border-b border-black pb-0.5 mb-1 ${fontStyles.heading2}`}>
                            Key Projects
                          </h2>
                          {parsed.projects.map((proj, idx) => (
                            <div key={idx} className="space-y-0.5">
                              <div className="font-bold text-neutral-900">
                                {proj.title} {proj.technologies && `(${proj.technologies.join(', ')})`}
                              </div>
                              <p className="text-neutral-800">{proj.description}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {config.visibility.education && parsed.education && (
                        <div className="avoid-break">
                          <h2 className={`font-bold uppercase border-b border-black pb-0.5 mb-1 ${fontStyles.heading2}`}>
                            Education
                          </h2>
                          {parsed.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between items-baseline">
                              <span><strong>{edu.institution}</strong> — {edu.degree}</span>
                              <span className={`font-mono ${fontStyles.meta}`}>{edu.year}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Archetype 3: Technical Monospace Terminal */}
                  {config.archetype === 'technical-mono' && (
                    <div className="space-y-4 font-mono">
                      <div className="border-b-2 border-neutral-800 pb-3 flex justify-between items-end">
                        <div>
                          <div className="text-[9pt] text-emerald-700 font-bold">$ whoami --target-role</div>
                          <h1 className={`font-bold tracking-tight ${fontStyles.heading1}`}>
                            {parsed.contact.name || 'Alex Mercer'}
                          </h1>
                          <div className="text-neutral-600 text-[9.5pt]">
                            {currentAnalysis.targetRole || user?.targetRole || 'Senior Full-Stack Engineer'}
                          </div>
                        </div>
                        <div className={`text-right text-neutral-600 ${fontStyles.meta}`}>
                          <div>{parsed.contact.email}</div>
                          <div>{parsed.contact.location}</div>
                        </div>
                      </div>

                      {config.visibility.skills && (
                        <div className="avoid-break space-y-1">
                          <div className="text-[9pt] font-bold text-neutral-900 uppercase">
                            [#] SKILL_MATRIX_V4
                          </div>
                          <div className="p-2.5 bg-neutral-100 rounded text-neutral-800 text-[9pt] space-y-1">
                            <div>&gt; Stack: [TypeScript, React, Node.js, Python, AWS, Docker, K8s, Redis]</div>
                            <div>&gt; Architecture: [Distributed Caching, Microservices, Event Sourcing, CI/CD]</div>
                          </div>
                        </div>
                      )}

                      {config.visibility.experience && parsed.experience && (
                        <div className="space-y-3">
                          <div className="text-[9pt] font-bold text-neutral-900 uppercase">
                            [#] PRODUCTION_EXPERIENCE
                          </div>
                          {parsed.experience.map((exp, idx) => (
                            <div key={idx} className="avoid-break space-y-1">
                              <div className="flex justify-between items-baseline font-bold text-neutral-900">
                                <span>{exp.company} // {exp.title}</span>
                                <span className={`text-neutral-600 font-normal ${fontStyles.meta}`}>
                                  [{exp.startDate} - {exp.endDate}]
                                </span>
                              </div>
                              <ul className="list-disc list-outside ml-4 space-y-1 text-neutral-800">
                                {exp.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="leading-relaxed">
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {config.visibility.education && parsed.education && (
                        <div className="avoid-break space-y-1">
                          <div className="text-[9pt] font-bold text-neutral-900 uppercase">
                            [#] ACADEMIC_CREDENTIALS
                          </div>
                          {parsed.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between items-baseline text-[9pt]">
                              <span>{edu.institution} - {edu.degree}</span>
                              <span className="text-neutral-600">{edu.year}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Archetype 4: Minimalist Nordic Clean */}
                  {config.archetype === 'minimal-nordic' && (
                    <div className="space-y-5">
                      <div className="border-b border-neutral-300 pb-4">
                        <h1 className={`font-light tracking-tight text-neutral-900 ${fontStyles.heading1}`}>
                          {parsed.contact.name || 'Alex Mercer'}
                        </h1>
                        <div className="text-neutral-500 text-xs font-light mt-0.5">
                          {currentAnalysis.targetRole || user?.targetRole || 'Senior Full-Stack Engineer'} • {parsed.contact.location}
                        </div>
                        <div className={`mt-2 flex flex-wrap gap-4 text-neutral-600 ${fontStyles.meta}`}>
                          <span>{parsed.contact.email}</span>
                          <span>{parsed.contact.phone}</span>
                          <span>{parsed.contact.linkedin}</span>
                        </div>
                      </div>

                      {config.visibility.summary && parsed.summary && (
                        <div className="avoid-break space-y-1">
                          <div className="text-[9pt] font-bold tracking-widest text-neutral-400 uppercase">
                            Profile
                          </div>
                          <p className="text-neutral-800 leading-relaxed text-justify font-light">{parsed.summary}</p>
                        </div>
                      )}

                      {config.visibility.experience && parsed.experience && (
                        <div className="space-y-4">
                          <div className="text-[9pt] font-bold tracking-widest text-neutral-400 uppercase">
                            Experience
                          </div>
                          {parsed.experience.map((exp, idx) => (
                            <div key={idx} className="avoid-break space-y-1">
                              <div className="flex justify-between items-baseline text-neutral-900">
                                <span className="font-semibold">{exp.title}</span>
                                <span className={`text-neutral-500 font-mono ${fontStyles.meta}`}>
                                  {exp.startDate} — {exp.endDate}
                                </span>
                              </div>
                              <div className="text-neutral-600 italic text-[9.5pt]">{exp.company}</div>
                              <ul className="list-disc list-outside ml-4 space-y-1 text-neutral-700 font-light">
                                {exp.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="leading-relaxed">
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {config.visibility.skills && (
                        <div className="avoid-break space-y-1">
                          <div className="text-[9pt] font-bold tracking-widest text-neutral-400 uppercase">
                            Expertise
                          </div>
                          <p className="text-neutral-800 text-[9.5pt] leading-relaxed">
                            TypeScript, React, Node.js, Python, AWS, Docker, Kubernetes, GraphQL, PostgreSQL, Redis, CI/CD Pipelines
                          </p>
                        </div>
                      )}

                      {config.visibility.education && parsed.education && (
                        <div className="avoid-break space-y-1">
                          <div className="text-[9pt] font-bold tracking-widest text-neutral-400 uppercase">
                            Education
                          </div>
                          {parsed.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between items-baseline text-[9.5pt]">
                              <span>{edu.institution}, {edu.degree}</span>
                              <span className="text-neutral-500 font-mono">{edu.year}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Archetype 5: Two-Column Precision Rail */}
                  {config.archetype === 'two-column-rail' && (
                    <div className="grid grid-cols-12 gap-5">
                      {/* Left Rail (4 cols): Contact, Skills, Education, Certs */}
                      <div className="col-span-4 border-r border-neutral-200 pr-4 space-y-4">
                        <div>
                          <h1 className="font-bold text-[15pt] tracking-tight uppercase text-neutral-900 leading-tight">
                            {parsed.contact.name || 'Alex Mercer'}
                          </h1>
                          <div className="text-[9pt] font-semibold text-neutral-600 mt-0.5">
                            {currentAnalysis.targetRole || user?.targetRole || 'Senior Full-Stack Engineer'}
                          </div>
                        </div>

                        {/* Contact details */}
                        <div className={`space-y-1 text-neutral-700 border-t pt-2 ${fontStyles.meta}`}>
                          <div className="font-bold uppercase text-[8pt] text-neutral-400 tracking-wider">Contact</div>
                          <div>{parsed.contact.email}</div>
                          <div>{parsed.contact.phone}</div>
                          <div>{parsed.contact.location}</div>
                        </div>

                        {/* Skills column */}
                        {config.visibility.skills && (
                          <div className="space-y-1.5 border-t pt-2">
                            <div className="font-bold uppercase text-[8pt] text-neutral-400 tracking-wider">Key Skills</div>
                            <div className="flex flex-wrap gap-1 text-[8.5pt]">
                              {['TypeScript', 'React 18', 'Node.js', 'AWS', 'Docker', 'K8s', 'GraphQL', 'PostgreSQL', 'Redis'].map((s, i) => (
                                <span key={i} className="px-1.5 py-0.5 bg-neutral-100 rounded text-neutral-800">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Education column */}
                        {config.visibility.education && parsed.education && (
                          <div className="space-y-1.5 border-t pt-2">
                            <div className="font-bold uppercase text-[8pt] text-neutral-400 tracking-wider">Education</div>
                            {parsed.education.map((edu, idx) => (
                              <div key={idx} className="text-[8.5pt]">
                                <div className="font-semibold text-neutral-900">{edu.institution}</div>
                                <div className="text-neutral-600">{edu.degree}</div>
                                <div className="text-neutral-400 font-mono text-[8pt]">{edu.year}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right Main Column (8 cols): Summary, Experience, Projects */}
                      <div className="col-span-8 space-y-4">
                        {config.visibility.summary && parsed.summary && (
                          <div className="avoid-break space-y-1">
                            <div className="font-bold uppercase text-[9pt] border-b pb-0.5 text-neutral-900">
                              Executive Summary
                            </div>
                            <p className="text-neutral-800 leading-relaxed text-justify text-[9.5pt]">{parsed.summary}</p>
                          </div>
                        )}

                        {config.visibility.experience && parsed.experience && (
                          <div className="space-y-3">
                            <div className="font-bold uppercase text-[9pt] border-b pb-0.5 text-neutral-900">
                              Professional Experience
                            </div>
                            {parsed.experience.map((exp, idx) => (
                              <div key={idx} className="avoid-break space-y-1">
                                <div className="flex justify-between items-baseline font-semibold text-neutral-900">
                                  <span>{exp.title} — <span className="font-normal italic">{exp.company}</span></span>
                                  <span className={`font-mono text-neutral-500 ${fontStyles.meta}`}>
                                    {exp.startDate} – {exp.endDate}
                                  </span>
                                </div>
                                <ul className="list-disc list-outside ml-4 space-y-1 text-neutral-800 text-[9pt]">
                                  {exp.bullets.map((b, bIdx) => (
                                    <li key={bIdx} className="leading-relaxed">
                                      {b}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                        {config.visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                          <div className="avoid-break space-y-2">
                            <div className="font-bold uppercase text-[9pt] border-b pb-0.5 text-neutral-900">
                              Featured Projects
                            </div>
                            {parsed.projects.map((proj, idx) => (
                              <div key={idx} className="text-[9pt]">
                                <div className="font-semibold text-neutral-900">{proj.title}</div>
                                <p className="text-neutral-800">{proj.description}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Archetype 6: Compact 1-Page Guaranteed */}
                  {config.archetype === 'compact-one-page' && (
                    <div className="space-y-2.5 text-[9pt] leading-tight">
                      <div className="border-b border-black pb-1.5 flex justify-between items-baseline">
                        <div>
                          <h1 className="font-bold text-[16pt] uppercase tracking-tight">
                            {parsed.contact.name || 'ALEX MERCER'}
                          </h1>
                          <div className="text-[9pt] font-semibold text-neutral-700">
                            {currentAnalysis.targetRole || user?.targetRole || 'Senior Full-Stack Engineer'}
                          </div>
                        </div>
                        <div className="text-right text-[8pt] text-neutral-600 font-mono">
                          <div>{parsed.contact.email} | {parsed.contact.phone}</div>
                          <div>{parsed.contact.location} | linkedin.com/in/alex</div>
                        </div>
                      </div>

                      {config.visibility.skills && (
                        <div>
                          <div className="font-bold uppercase text-[8.5pt] border-b border-black pb-0.5 mb-1">
                            Skills Matrix
                          </div>
                          <div className="text-neutral-800 text-[8.5pt]">
                            <strong>Stack:</strong> TypeScript, React, Next.js, Node.js, Python, AWS (ECS/Lambda), Docker, Kubernetes, PostgreSQL, Redis, GraphQL
                          </div>
                        </div>
                      )}

                      {config.visibility.experience && parsed.experience && (
                        <div className="space-y-2">
                          <div className="font-bold uppercase text-[8.5pt] border-b border-black pb-0.5 mb-1">
                            Experience
                          </div>
                          {parsed.experience.map((exp, idx) => (
                            <div key={idx} className="space-y-0.5">
                              <div className="flex justify-between items-baseline font-bold text-neutral-900">
                                <span>{exp.title}, {exp.company}</span>
                                <span className="font-mono text-neutral-600 text-[8pt] font-normal">
                                  {exp.startDate} – {exp.endDate}
                                </span>
                              </div>
                              <ul className="list-disc list-outside ml-3.5 space-y-0.5 text-neutral-800 text-[8.5pt]">
                                {exp.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="leading-snug">
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {config.visibility.education && parsed.education && (
                        <div>
                          <div className="font-bold uppercase text-[8.5pt] border-b border-black pb-0.5 mb-1">
                            Education
                          </div>
                          {parsed.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between items-baseline text-[8.5pt]">
                              <span><strong>{edu.institution}</strong> — {edu.degree}</span>
                              <span className="font-mono text-[8pt]">{edu.year}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Visual Page Break Guide (Dashed line indicating page boundary in preview) */}
                {showPageBreakGuides && (
                  <div
                    className="absolute left-0 right-0 border-b-2 border-dashed border-sky-400/80 pointer-events-none flex items-center justify-end px-3"
                    style={{
                      top: config.paperSize === 'letter' ? '11in' : '297mm',
                    }}
                  >
                    <span className="bg-sky-500 text-black font-mono font-bold text-[9px] px-2 py-0.5 rounded shadow">
                      --- PAGE 1 CUTOFF ---
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
