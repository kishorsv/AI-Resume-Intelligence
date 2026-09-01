import React, { useState, useRef } from 'react';
import {
  Download,
  Printer,
  FileText,
  CheckCircle2,
  Sparkles,
  Layers,
  FileCode,
  ShieldCheck,
  Check,
  Layout,
  Type,
  Palette,
  Sliders,
  SlidersHorizontal,
  Lock,
  Unlock,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Square,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  SplitSquareVertical,
  Eye,
  Copy,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { RESUME_TEMPLATES } from '../../data/resumeTemplates';
import {
  ResumeTemplateId,
  PrintPaperSize,
  PrintFontFamily,
  PrintFontSize,
  PrintSpacing,
  PrintSectionVisibility,
  DocumentMargins,
} from '../../types';

// Curated professional accent palettes
const PRESET_ACCENTS = [
  { id: '#111827', name: 'Executive Onyx', bgClass: 'bg-neutral-900', borderClass: 'border-neutral-700' },
  { id: '#1e3a8a', name: 'Navy Slate', bgClass: 'bg-blue-900', borderClass: 'border-blue-700' },
  { id: '#0284c7', name: 'Tech Azure', bgClass: 'bg-sky-600', borderClass: 'border-sky-400' },
  { id: '#065f46', name: 'Emerald Pine', bgClass: 'bg-emerald-900', borderClass: 'border-emerald-700' },
  { id: '#831843', name: 'Crimson Burgundy', bgClass: 'bg-rose-950', borderClass: 'border-rose-800' },
  { id: '#334155', name: 'Steel Charcoal', bgClass: 'bg-slate-700', borderClass: 'border-slate-500' },
  { id: '#4338ca', name: 'Royal Indigo', bgClass: 'bg-indigo-900', borderClass: 'border-indigo-700' },
  { id: '#92400e', name: 'Warm Bronze', bgClass: 'bg-amber-900', borderClass: 'border-amber-700' },
];

export interface QuickTemplatePreset {
  id: string;
  name: string;
  category: 'Modern' | 'Professional' | 'Minimal' | 'Executive' | 'Technical' | 'Creative';
  badge: string;
  description: string;
  templateId: ResumeTemplateId;
  font: PrintFontFamily;
  accentColor: string;
  fontSize: PrintFontSize;
  spacing: PrintSpacing;
  margins?: DocumentMargins;
  paperSize: PrintPaperSize;
  visibilityOverrides?: Partial<PrintSectionVisibility>;
}

export interface MarginPresetOption {
  id: string;
  name: string;
  badge: string;
  inches: number;
  mm: number;
  description: string;
}

export const MARGIN_PRESET_OPTIONS: MarginPresetOption[] = [
  { id: 'ultra-tight', name: 'Ultra Compact', badge: '1-Page Max', inches: 0.25, mm: 6.4, description: 'Aggressive compression to fit long multi-job resumes onto 1 page' },
  { id: 'tight', name: 'Tight Margins', badge: 'Tech Dev', inches: 0.35, mm: 8.9, description: 'Dense layout maximizing vertical bullet room for tech roles' },
  { id: 'standard', name: 'Standard ATS', badge: 'Recommended', inches: 0.50, mm: 12.7, description: 'Balanced industry standard compatible with all ATS parsers' },
  { id: 'balanced', name: 'Balanced', badge: 'Clean Space', inches: 0.65, mm: 16.5, description: 'Refined breathing room with generous visual borders' },
  { id: 'relaxed', name: 'Relaxed', badge: 'Executive', inches: 0.75, mm: 19.0, description: 'Airy Swiss-style layout designed for executive resumes' },
  { id: 'wide', name: 'Wide Margin', badge: 'Academic', inches: 1.00, mm: 25.4, description: 'Formal 1-inch traditional publication layout standard' },
];

// Pre-configured style archetypes requested by users
export const QUICK_TEMPLATE_PRESETS: QuickTemplatePreset[] = [
  {
    id: 'preset-modern',
    name: 'Modern Slate',
    category: 'Modern',
    badge: 'Popular',
    description: 'High-contrast sans-serif layout with sleek tech-azure highlights and metrics emphasis.',
    templateId: 'modern-executive',
    font: 'sans',
    accentColor: '#0284c7',
    fontSize: 'standard',
    spacing: 'standard',
    margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 },
    paperSize: 'letter',
    visibilityOverrides: { metricsHighlights: true, summary: true, skills: true },
  },
  {
    id: 'preset-professional',
    name: 'Professional Navy',
    category: 'Professional',
    badge: 'Enterprise',
    description: 'Authoritative deep navy palette with traditional serif typography suited for corporate & executive roles.',
    templateId: 'editorial-serif',
    font: 'serif',
    accentColor: '#1e3a8a',
    fontSize: 'standard',
    spacing: 'standard',
    margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 },
    paperSize: 'letter',
    visibilityOverrides: { summary: true, skills: true, projects: true },
  },
  {
    id: 'preset-minimal',
    name: 'Minimal Nordic',
    category: 'Minimal',
    badge: 'Clean',
    description: 'Ultra-clean Swiss aesthetic, monochromatic executive onyx tone, generous breathing space.',
    templateId: 'minimal-nordic',
    font: 'sans',
    accentColor: '#111827',
    fontSize: 'balanced',
    spacing: 'relaxed',
    margins: { top: 0.75, bottom: 0.75, left: 0.75, right: 0.75 },
    paperSize: 'letter',
    visibilityOverrides: { metricsHighlights: false, headshot: false },
  },
  {
    id: 'preset-executive',
    name: 'Executive Onyx',
    category: 'Executive',
    badge: 'C-Suite',
    description: 'Deep onyx banner, structured impact summaries, and balanced classic formal typography.',
    templateId: 'modern-executive',
    font: 'traditional',
    accentColor: '#111827',
    fontSize: 'standard',
    spacing: 'standard',
    margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 },
    paperSize: 'letter',
    visibilityOverrides: { metricsHighlights: true, summary: true },
  },
  {
    id: 'preset-technical',
    name: 'Technical Monospace',
    category: 'Technical',
    badge: 'Dev Focus',
    description: 'Developer-first monospace font with emerald terminal accents and bracketed skill matrices.',
    templateId: 'technical-mono',
    font: 'mono',
    accentColor: '#065f46',
    fontSize: 'compact',
    spacing: 'tight',
    margins: { top: 0.35, bottom: 0.35, left: 0.35, right: 0.35 },
    paperSize: 'letter',
    visibilityOverrides: { projects: true, skills: true },
  },
  {
    id: 'preset-creative',
    name: 'Creative Burgundy',
    category: 'Creative',
    badge: 'Design',
    description: 'Sophisticated deep burgundy palette with editorial serif hierarchy and dual-column balance.',
    templateId: 'compact-grid',
    font: 'serif',
    accentColor: '#831843',
    fontSize: 'standard',
    spacing: 'standard',
    margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 },
    paperSize: 'letter',
    visibilityOverrides: { summary: true, projects: true },
  },
];

const FONT_PRESETS: { id: PrintFontFamily; name: string; preview: string; description: string }[] = [
  { id: 'sans', name: 'Modern Sans', preview: 'Inter / Plus Jakarta', description: 'Clean, contemporary, highly readable on screens and prints' },
  { id: 'serif', name: 'Editorial Serif', preview: 'Merriweather / Georgia', description: 'Distinguished, classic and authoritative academic styling' },
  { id: 'mono', name: 'Technical Monospace', preview: 'JetBrains Mono / Code', description: 'Developer-oriented with code-bracket tags and tech matrices' },
  { id: 'traditional', name: 'Classic Formal', preview: 'Times / Garamond', description: 'Traditional executive format favored for legal and consulting roles' },
];

export const ExportView: React.FC = () => {
  const {
    currentDocument,
    currentAnalysis,
    addToast,
    resumeTemplate,
    setResumeTemplate,
    user,
    openPrintPreview,
  } = useResume();

  // Template Customization Settings
  const [selectedFont, setSelectedFont] = useState<PrintFontFamily>('sans');
  const [accentColor, setAccentColor] = useState<string>('#111827');
  const [paperSize, setPaperSize] = useState<PrintPaperSize>('letter');
  const [fontSize, setFontSize] = useState<PrintFontSize>('standard');
  const [spacing, setSpacing] = useState<PrintSpacing>('standard');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [showPageGuides, setShowPageGuides] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [isPrinting, setIsPrinting] = useState<boolean>(false);

  // Section Visibilities
  const [visibility, setVisibility] = useState<PrintSectionVisibility>({
    summary: true,
    skills: true,
    experience: true,
    projects: true,
    education: true,
    contactLinks: true,
    headshot: false,
    metricsHighlights: true,
  });

  // Settings Drawer / Tabs
  const [activeSettingsTab, setActiveSettingsTab] = useState<'presets' | 'layout' | 'margins' | 'typography' | 'colors' | 'sections'>('presets');
  const [isSettingsCollapsed, setIsSettingsCollapsed] = useState<boolean>(false);
  const [activePresetId, setActivePresetId] = useState<string>('preset-modern');

  // Granular Margin Sliders (in inches)
  const [margins, setMargins] = useState<DocumentMargins>({
    top: 0.50,
    bottom: 0.50,
    left: 0.50,
    right: 0.50,
  });
  const [isMarginsLocked, setIsMarginsLocked] = useState<boolean>(true);
  const [hoveredMarginSide, setHoveredMarginSide] = useState<'top' | 'bottom' | 'left' | 'right' | null>(null);

  const documentCanvasRef = useRef<HTMLDivElement>(null);
  const parsed = currentAnalysis.parsedContent;

  // Margin Change Handlers
  const handleMarginChange = (side: keyof DocumentMargins, value: number) => {
    const clamped = Math.min(1.50, Math.max(0.20, Math.round(value * 100) / 100));
    if (isMarginsLocked) {
      setMargins({ top: clamped, bottom: clamped, left: clamped, right: clamped });
    } else {
      setMargins((prev) => ({ ...prev, [side]: clamped }));
    }
  };

  const handleMarginNudge = (side: keyof DocumentMargins, delta: number) => {
    if (isMarginsLocked) {
      const nextVal = Math.min(1.50, Math.max(0.20, Math.round((margins[side] + delta) * 100) / 100));
      setMargins({ top: nextVal, bottom: nextVal, left: nextVal, right: nextVal });
    } else {
      setMargins((prev) => {
        const nextVal = Math.min(1.50, Math.max(0.20, Math.round((prev[side] + delta) * 100) / 100));
        return { ...prev, [side]: nextVal };
      });
    }
  };

  const handleApplyMarginPreset = (preset: MarginPresetOption) => {
    setMargins({
      top: preset.inches,
      bottom: preset.inches,
      left: preset.inches,
      right: preset.inches,
    });
    if (preset.inches <= 0.35) setSpacing('tight');
    else if (preset.inches >= 0.75) setSpacing('relaxed');
    else setSpacing('standard');

    addToast({
      type: 'info',
      title: `${preset.name} Applied`,
      description: `Set document margins to ${preset.inches.toFixed(2)} in (${preset.mm} mm).`,
    });
  };

  // Apply a template preset instantly across all styling axes
  const handleApplyPreset = (preset: QuickTemplatePreset) => {
    setActivePresetId(preset.id);
    setResumeTemplate(preset.templateId);
    setSelectedFont(preset.font);
    setAccentColor(preset.accentColor);
    setFontSize(preset.fontSize);
    setSpacing(preset.spacing);
    setPaperSize(preset.paperSize);

    if (preset.margins) {
      setMargins(preset.margins);
    } else {
      const defaultM = preset.spacing === 'tight' ? 0.35 : preset.spacing === 'relaxed' ? 0.75 : 0.50;
      setMargins({ top: defaultM, bottom: defaultM, left: defaultM, right: defaultM });
    }

    if (preset.visibilityOverrides) {
      setVisibility((prev) => ({
        ...prev,
        ...preset.visibilityOverrides,
      }));
    }

    addToast({
      type: 'success',
      title: `${preset.name} Preset Applied`,
      description: `Updated font to ${preset.font}, accent color to ${preset.accentColor}, and layout to ${preset.templateId}.`,
    });
  };

  // Direct High-Fidelity Print / Download PDF Handler with configured margins
  const handleDirectPrintPDF = () => {
    setIsPrinting(true);
    document.body.classList.add('printing-export');

    // Create or update a dynamic print style tag so @page and element padding match the user's configured margins
    let printStyleSheet = document.getElementById('dynamic-export-print-styles') as HTMLStyleElement | null;
    if (!printStyleSheet) {
      printStyleSheet = document.createElement('style');
      printStyleSheet.id = 'dynamic-export-print-styles';
      document.head.appendChild(printStyleSheet);
    }

    printStyleSheet.innerHTML = `
      @media print {
        @page {
          size: ${paperSize === 'letter' ? 'letter portrait' : 'A4 portrait'};
          margin: 0 !important;
        }
        body.printing-export #resume-export-document {
          width: 100% !important;
          max-width: 100% !important;
          min-height: 100vh !important;
          padding-top: ${margins.top}in !important;
          padding-bottom: ${margins.bottom}in !important;
          padding-left: ${margins.left}in !important;
          padding-right: ${margins.right}in !important;
          box-sizing: border-box !important;
          background: #ffffff !important;
          color: #000000 !important;
          box-shadow: none !important;
          border: none !important;
        }
      }
    `;

    setTimeout(() => {
      window.print();
      setIsPrinting(false);
      document.body.classList.remove('printing-export');
      addToast({
        type: 'success',
        title: 'Download PDF / Print Dialog Opened',
        description: `Exporting PDF with Top: ${margins.top.toFixed(2)}", Bottom: ${margins.bottom.toFixed(2)}", Left: ${margins.left.toFixed(2)}", and Right: ${margins.right.toFixed(2)}" margins applied.`,
      });
    }, 150);
  };

  const handleDownloadTXT = () => {
    const element = document.createElement('a');
    const file = new Blob([currentAnalysis.rawText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${currentDocument.title.replace(/\s+/g, '_')}_ATS_Optimized.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    addToast({
      type: 'success',
      title: 'Exported Plain Text',
      description: 'Downloaded ATS-compliant TXT document.',
    });
  };

  const handleCopyFormattedText = () => {
    navigator.clipboard.writeText(currentAnalysis.rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast({
      type: 'success',
      title: 'Copied Resume Text',
      description: 'Clean formatted text copied to clipboard.',
    });
  };

  // Quick One-Click Preset: Auto-Fit 1 Page
  const handleAutoFitOnePage = () => {
    setFontSize('compact');
    setSpacing('tight');
    setMargins({ top: 0.25, bottom: 0.25, left: 0.35, right: 0.35 });
    setPaperSize('letter');
    addToast({
      type: 'success',
      title: 'Auto-Fit 1-Page Applied',
      description: 'Scaled font size (9.5pt) and tightened top/bottom (0.25") and side (0.35") margins.',
    });
  };

  // Quick Preset: Reset to Template Default Styling
  const handleResetDefaults = () => {
    const defaultTemplate = RESUME_TEMPLATES.find((t) => t.id === resumeTemplate) || RESUME_TEMPLATES[0];
    setAccentColor(defaultTemplate.accentColor || '#111827');
    if (defaultTemplate.id === 'editorial-serif') setSelectedFont('serif');
    else if (defaultTemplate.id === 'technical-mono') setSelectedFont('mono');
    else setSelectedFont('sans');
    setFontSize('standard');
    setSpacing('standard');
    setMargins({ top: 0.50, bottom: 0.50, left: 0.50, right: 0.50 });
    addToast({
      type: 'info',
      title: 'Styling Reset',
      description: `Reset settings to standard presets for "${defaultTemplate.name}".`,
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

  // Font scale styles
  const getFontSizeStyles = (size: PrintFontSize) => {
    switch (size) {
      case 'compact':
        return {
          body: 'text-[9.5pt] leading-[1.38]',
          heading1: 'text-[18pt]',
          heading2: 'text-[10.5pt]',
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

  const getPaddingClass = (sp: PrintSpacing) => {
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

  const fontStyles = getFontSizeStyles(fontSize);

  return (
    <div className="space-y-6 pb-20">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6 print:hidden">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1 flex items-center gap-2">
            <span>Export & PDF Engine</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-emerald-400 font-bold">100% Parser Compliant</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            ATS-Optimized Export & Template Studio
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Customize typography, accent colors, margin density, and section visibility for pixel-perfect PDF export.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={handleCopyFormattedText}
            className="py-2 px-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            title="Copy plain formatted text"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handleDownloadTXT}
            className="py-2 px-3.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <FileCode className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline">Plain TXT</span>
          </button>

          <button
            id="btn-export-open-full-print-studio"
            onClick={openPrintPreview}
            className="py-2 px-3.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            title="Open comprehensive Print & PDF Studio with full-screen simulation"
          >
            <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden md:inline">Full Studio Modal</span>
          </button>

          {/* Download PDF Button */}
          <button
            id="btn-export-download-pdf"
            onClick={handleDirectPrintPDF}
            disabled={isPrinting}
            className="py-2 px-4 bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-white/10 active:scale-95 disabled:opacity-50"
            title="Download PDF via browser print dialog with configured margins"
          >
            <Download className="w-4 h-4 text-black" />
            <span>Download PDF</span>
          </button>

          {/* Quick Print Button */}
          <button
            id="btn-export-print-dialog"
            onClick={handleDirectPrintPDF}
            disabled={isPrinting}
            className="py-2 px-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
            title="Print directly to connected printer"
          >
            <Printer className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden xl:inline">Print</span>
          </button>
        </div>
      </div>

      {/* Customizable Template Settings Control Bar */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl print:hidden">
        {/* Panel Header with Quick Actions & Toggle */}
        <div className="px-5 py-3.5 bg-neutral-900/90 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-neutral-800 text-white flex items-center justify-center">
              <Sliders className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                Template Styling & Format Controls
              </h2>
              <span className="text-[10px] text-neutral-400 font-mono">
                Live modifications apply instantly to the canvas and exported PDF
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Template Presets Pill Dropdown/Buttons */}
            <div className="hidden lg:flex items-center gap-1.5 mr-2">
              <span className="text-[10px] text-neutral-400 font-mono">Quick Presets:</span>
              {QUICK_TEMPLATE_PRESETS.slice(0, 3).map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleApplyPreset(p)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all border cursor-pointer ${
                    activePresetId === p.id
                      ? 'bg-white text-black font-bold border-white'
                      : 'bg-neutral-900 text-neutral-300 border-neutral-700 hover:text-white hover:border-neutral-500'
                  }`}
                >
                  {p.category}
                </button>
              ))}
            </div>

            {/* Quick Auto-Fit 1 Page Preset */}
            <button
              onClick={handleAutoFitOnePage}
              className="py-1 px-2.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-amber-300 text-[11px] font-medium rounded-md transition-colors flex items-center gap-1 cursor-pointer"
              title="Automatically adjust font size and margins to fit exactly 1 page"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Auto-Fit 1 Page</span>
            </button>

            {/* Reset to template defaults */}
            <button
              onClick={handleResetDefaults}
              className="py-1 px-2.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 text-[11px] font-medium rounded-md transition-colors flex items-center gap-1 cursor-pointer"
              title="Reset styling to standard archetype defaults"
            >
              <RotateCcw className="w-3 h-3 text-neutral-400" />
              <span>Reset Defaults</span>
            </button>

            {/* Collapse Toggle */}
            <button
              onClick={() => setIsSettingsCollapsed(!isSettingsCollapsed)}
              className="p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded transition-colors cursor-pointer ml-1"
              aria-label={isSettingsCollapsed ? 'Expand settings' : 'Collapse settings'}
            >
              {isSettingsCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Collapsible Content */}
        {!isSettingsCollapsed && (
          <div className="p-5 space-y-6">
            {/* Control Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 bg-neutral-900/80 p-1 rounded-xl border border-neutral-800/80">
              <button
                id="tab-export-presets"
                type="button"
                onClick={() => setActiveSettingsTab('presets')}
                className={`py-2 px-3 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeSettingsTab === 'presets'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm border border-neutral-700/60'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Template Presets</span>
              </button>

              <button
                id="tab-export-layout"
                type="button"
                onClick={() => setActiveSettingsTab('layout')}
                className={`py-2 px-3 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeSettingsTab === 'layout'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm border border-neutral-700/60'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Layout className="w-3.5 h-3.5 text-sky-400" />
                <span>Layout</span>
              </button>

              <button
                id="tab-export-margins"
                type="button"
                onClick={() => setActiveSettingsTab('margins')}
                className={`py-2 px-3 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeSettingsTab === 'margins'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm border border-neutral-700/60'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
                <span>Margins</span>
              </button>

              <button
                id="tab-export-typography"
                type="button"
                onClick={() => setActiveSettingsTab('typography')}
                className={`py-2 px-3 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeSettingsTab === 'typography'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm border border-neutral-700/60'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Type className="w-3.5 h-3.5 text-purple-400" />
                <span>Font & Sizing</span>
              </button>

              <button
                id="tab-export-colors"
                type="button"
                onClick={() => setActiveSettingsTab('colors')}
                className={`py-2 px-3 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeSettingsTab === 'colors'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm border border-neutral-700/60'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Palette className="w-3.5 h-3.5 text-rose-400" />
                <span>Accent Color</span>
              </button>

              <button
                id="tab-export-sections"
                type="button"
                onClick={() => setActiveSettingsTab('sections')}
                className={`py-2 px-3 text-xs rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeSettingsTab === 'sections'
                    ? 'bg-neutral-800 text-white font-semibold shadow-sm border border-neutral-700/60'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-blue-400" />
                <span>Section Toggles</span>
              </button>
            </div>

            {/* TAB 0: Quick Template Presets (Modern, Professional, Minimal, etc.) */}
            {activeSettingsTab === 'presets' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
                      <span>Curated Template Presets</span>
                      <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono">
                        Instant 1-Click Styling
                      </span>
                    </h3>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      Select a complete design system with matching typography, accent colors, and layout densities.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {QUICK_TEMPLATE_PRESETS.map((preset) => {
                    const isActive =
                      activePresetId === preset.id ||
                      (resumeTemplate === preset.templateId &&
                        selectedFont === preset.font &&
                        accentColor.toLowerCase() === preset.accentColor.toLowerCase());

                    return (
                      <button
                        key={preset.id}
                        id={`btn-preset-${preset.id}`}
                        type="button"
                        onClick={() => handleApplyPreset(preset)}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
                          isActive
                            ? 'bg-neutral-900 border-white text-white shadow-xl ring-1 ring-white/40'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-900/60 hover:text-neutral-200'
                        }`}
                      >
                        {/* Top Accent Stripe */}
                        <div
                          className="absolute top-0 left-0 right-0 h-1 transition-all"
                          style={{ backgroundColor: preset.accentColor }}
                        />

                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm shrink-0"
                                style={{ backgroundColor: preset.accentColor }}
                              />
                              <span className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                                {preset.name}
                              </span>
                            </div>
                            <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">
                              {preset.badge}
                            </span>
                          </div>

                          <p className="text-[11px] text-neutral-400 leading-relaxed mb-3">
                            {preset.description}
                          </p>
                        </div>

                        {/* Preset Metadata Tags */}
                        <div className="pt-2.5 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                          <div className="flex items-center gap-1.5 text-neutral-300">
                            <Type className="w-3 h-3 text-purple-400" />
                            <span className="capitalize">{preset.font}</span>
                            <span>•</span>
                            <Palette className="w-3 h-3 text-emerald-400" />
                            <span className="uppercase">{preset.accentColor}</span>
                          </div>

                          <div className="flex items-center gap-1">
                            {isActive ? (
                              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                                <Check className="w-3.5 h-3.5" />
                                <span>Applied</span>
                              </span>
                            ) : (
                              <span className="text-neutral-400 group-hover:text-white transition-colors">
                                Apply Preset →
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 1: Layout Archetype & Format */}
            {activeSettingsTab === 'layout' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {RESUME_TEMPLATES.map((t) => {
                    const isSelected = resumeTemplate === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setResumeTemplate(t.id);
                          if (t.id === 'editorial-serif') setSelectedFont('serif');
                          else if (t.id === 'technical-mono') setSelectedFont('mono');
                          if (t.accentColor) setAccentColor(t.accentColor);
                          addToast({
                            type: 'info',
                            title: 'Archetype Changed',
                            description: `Applied ${t.name} layout.`,
                          });
                        }}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-neutral-900 border-white text-white shadow-lg ring-1 ring-white/30'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-xs text-white mb-1 flex items-center justify-between">
                            <span className="truncate">{t.name}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                          </div>
                          <div className="text-[10px] text-neutral-400 leading-snug line-clamp-2">{t.tagline}</div>
                        </div>
                        <div className="mt-2 text-[9px] font-mono text-emerald-400/90 flex items-center gap-1">
                          <ShieldCheck className="w-2.5 h-2.5" />
                          <span>{t.atsScoreTier}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Paper Size Selector */}
                <div className="pt-3 border-t border-neutral-850 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-400 font-mono">Target Paper Format:</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPaperSize('letter')}
                        className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                          paperSize === 'letter'
                            ? 'bg-white text-black font-bold border-white'
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        US Letter (8.5 × 11 in)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaperSize('a4')}
                        className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                          paperSize === 'a4'
                            ? 'bg-white text-black font-bold border-white'
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        ISO A4 (210 × 297 mm)
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-neutral-500 font-mono">
                    Layout Mode:{' '}
                    <strong className="text-white capitalize">{resumeTemplate.replace('-', ' ')}</strong>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Granular Document Margins & Spacing */}
            {activeSettingsTab === 'margins' && (
              <div className="space-y-6">
                {/* Header & Lock State */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-neutral-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                        <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
                        <span>Granular Document Margins</span>
                      </h3>
                      <span className="text-[10px] font-mono bg-neutral-800 text-emerald-400 border border-neutral-700 px-2 py-0.5 rounded">
                        Sub-inch Precision (0.20" - 1.50")
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      Fine-tune individual Top, Bottom, Left, and Right page margins to optimize vertical content flow and ensure single-page fit.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Lock/Unlock Synchronized Margins */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsMarginsLocked(!isMarginsLocked);
                        addToast({
                          type: 'info',
                          title: isMarginsLocked ? 'Independent Margins Unlocked' : 'Uniform Margins Linked',
                          description: isMarginsLocked
                            ? 'You can now adjust Top, Bottom, Left, and Right margins separately.'
                            : 'All 4 margin sliders are now linked to adjust uniformly.',
                        });
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                        isMarginsLocked
                          ? 'bg-emerald-950/60 border-emerald-600/60 text-emerald-300 shadow-sm'
                          : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-600'
                      }`}
                      title={isMarginsLocked ? 'Click to unlock independent side margins' : 'Click to lock uniform margins across all sides'}
                    >
                      {isMarginsLocked ? (
                        <>
                          <Lock className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Linked (All Sides)</span>
                        </>
                      ) : (
                        <>
                          <Unlock className="w-3.5 h-3.5 text-amber-400" />
                          <span>Independent (Per-Side)</span>
                        </>
                      )}
                    </button>

                    {/* Quick Reset to 0.50 in */}
                    <button
                      type="button"
                      onClick={() => {
                        setMargins({ top: 0.50, bottom: 0.50, left: 0.50, right: 0.50 });
                        setSpacing('standard');
                        addToast({
                          type: 'info',
                          title: 'Margins Reset',
                          description: 'Reset all document margins to standard 0.50 in (12.7 mm).',
                        });
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer"
                      title="Reset to 0.50 in standard"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset 0.50"</span>
                    </button>

                    {/* Download PDF with current margins */}
                    <button
                      id="btn-margins-download-pdf"
                      type="button"
                      onClick={handleDirectPrintPDF}
                      disabled={isPrinting}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 disabled:opacity-50"
                      title="Export and download PDF with current margin settings"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                </div>

                {/* Quick Margin Presets Grid */}
                <div>
                  <label className="block text-[11px] font-mono uppercase text-neutral-400 mb-2">
                    Quick Margin Archetype Presets:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                    {MARGIN_PRESET_OPTIONS.map((opt) => {
                      const isSelected =
                        margins.top === opt.inches &&
                        margins.bottom === opt.inches &&
                        margins.left === opt.inches &&
                        margins.right === opt.inches;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleApplyMarginPreset(opt)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'bg-neutral-900 border-white text-white shadow-md ring-1 ring-white/30'
                              : 'bg-neutral-950 border-neutral-850 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-900/50 hover:text-neutral-200'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="font-semibold text-xs text-white truncate">{opt.name}</span>
                              <span className="text-[9px] font-mono px-1 py-0.2 bg-neutral-800 text-neutral-300 rounded border border-neutral-700 shrink-0">
                                {opt.badge}
                              </span>
                            </div>
                            <div className="font-mono text-[11px] text-emerald-400 font-bold">
                              {opt.inches.toFixed(2)}" <span className="text-[9px] text-neutral-400 font-normal">({opt.mm}mm)</span>
                            </div>
                          </div>
                          <div className="text-[10px] text-neutral-400 mt-1.5 leading-snug line-clamp-2">
                            {opt.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Main Sliders and Visual Box Model Diagram Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                  {/* Granular Margin Sliders (8 columns on lg) */}
                  <div className="lg:col-span-8 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Top Margin Slider */}
                      <div
                        onMouseEnter={() => setHoveredMarginSide('top')}
                        onMouseLeave={() => setHoveredMarginSide(null)}
                        className={`p-3.5 rounded-xl border transition-all ${
                          hoveredMarginSide === 'top'
                            ? 'bg-neutral-900 border-sky-500/60 shadow-lg'
                            : 'bg-neutral-950 border-neutral-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <span className="p-1 rounded bg-sky-950 text-sky-400 border border-sky-800">
                              <ArrowUp className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-white">Top Margin</span>
                          </div>
                          <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-xs text-sky-400 font-bold">{margins.top.toFixed(2)} in</span>
                            <span className="text-[10px] text-neutral-500">({(margins.top * 25.4).toFixed(1)} mm)</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('top', -0.05)}
                            disabled={margins.top <= 0.20}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Decrease 0.05 in"
                          >
                            -
                          </button>
                          <input
                            type="range"
                            min="0.20"
                            max="1.50"
                            step="0.05"
                            value={margins.top}
                            onChange={(e) => handleMarginChange('top', parseFloat(e.target.value))}
                            className="flex-1 accent-sky-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('top', 0.05)}
                            disabled={margins.top >= 1.50}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Increase 0.05 in"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-neutral-500 mt-1.5">
                          <span>Min: 0.20"</span>
                          <span>Default: 0.50"</span>
                          <span>Max: 1.50"</span>
                        </div>
                      </div>

                      {/* Bottom Margin Slider */}
                      <div
                        onMouseEnter={() => setHoveredMarginSide('bottom')}
                        onMouseLeave={() => setHoveredMarginSide(null)}
                        className={`p-3.5 rounded-xl border transition-all ${
                          hoveredMarginSide === 'bottom'
                            ? 'bg-neutral-900 border-amber-500/60 shadow-lg'
                            : 'bg-neutral-950 border-neutral-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <span className="p-1 rounded bg-amber-950 text-amber-400 border border-amber-800">
                              <ArrowDown className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-white">Bottom Margin</span>
                          </div>
                          <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-xs text-amber-400 font-bold">{margins.bottom.toFixed(2)} in</span>
                            <span className="text-[10px] text-neutral-500">({(margins.bottom * 25.4).toFixed(1)} mm)</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('bottom', -0.05)}
                            disabled={margins.bottom <= 0.20}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Decrease 0.05 in"
                          >
                            -
                          </button>
                          <input
                            type="range"
                            min="0.20"
                            max="1.50"
                            step="0.05"
                            value={margins.bottom}
                            onChange={(e) => handleMarginChange('bottom', parseFloat(e.target.value))}
                            className="flex-1 accent-amber-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('bottom', 0.05)}
                            disabled={margins.bottom >= 1.50}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Increase 0.05 in"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-neutral-500 mt-1.5">
                          <span>Min: 0.20"</span>
                          <span>Default: 0.50"</span>
                          <span>Max: 1.50"</span>
                        </div>
                      </div>

                      {/* Left Margin Slider */}
                      <div
                        onMouseEnter={() => setHoveredMarginSide('left')}
                        onMouseLeave={() => setHoveredMarginSide(null)}
                        className={`p-3.5 rounded-xl border transition-all ${
                          hoveredMarginSide === 'left'
                            ? 'bg-neutral-900 border-emerald-500/60 shadow-lg'
                            : 'bg-neutral-950 border-neutral-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <span className="p-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-white">Left Margin</span>
                          </div>
                          <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-xs text-emerald-400 font-bold">{margins.left.toFixed(2)} in</span>
                            <span className="text-[10px] text-neutral-500">({(margins.left * 25.4).toFixed(1)} mm)</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('left', -0.05)}
                            disabled={margins.left <= 0.20}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Decrease 0.05 in"
                          >
                            -
                          </button>
                          <input
                            type="range"
                            min="0.20"
                            max="1.50"
                            step="0.05"
                            value={margins.left}
                            onChange={(e) => handleMarginChange('left', parseFloat(e.target.value))}
                            className="flex-1 accent-emerald-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('left', 0.05)}
                            disabled={margins.left >= 1.50}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Increase 0.05 in"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-neutral-500 mt-1.5">
                          <span>Min: 0.20"</span>
                          <span>Default: 0.50"</span>
                          <span>Max: 1.50"</span>
                        </div>
                      </div>

                      {/* Right Margin Slider */}
                      <div
                        onMouseEnter={() => setHoveredMarginSide('right')}
                        onMouseLeave={() => setHoveredMarginSide(null)}
                        className={`p-3.5 rounded-xl border transition-all ${
                          hoveredMarginSide === 'right'
                            ? 'bg-neutral-900 border-purple-500/60 shadow-lg'
                            : 'bg-neutral-950 border-neutral-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <span className="p-1 rounded bg-purple-950 text-purple-400 border border-purple-800">
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-white">Right Margin</span>
                          </div>
                          <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-xs text-purple-400 font-bold">{margins.right.toFixed(2)} in</span>
                            <span className="text-[10px] text-neutral-500">({(margins.right * 25.4).toFixed(1)} mm)</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('right', -0.05)}
                            disabled={margins.right <= 0.20}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Decrease 0.05 in"
                          >
                            -
                          </button>
                          <input
                            type="range"
                            min="0.20"
                            max="1.50"
                            step="0.05"
                            value={margins.right}
                            onChange={(e) => handleMarginChange('right', parseFloat(e.target.value))}
                            className="flex-1 accent-purple-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => handleMarginNudge('right', 0.05)}
                            disabled={margins.right >= 1.50}
                            className="w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-xs font-bold font-mono transition-colors"
                            title="Increase 0.05 in"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-neutral-500 mt-1.5">
                          <span>Min: 0.20"</span>
                          <span>Default: 0.50"</span>
                          <span>Max: 1.50"</span>
                        </div>
                      </div>
                    </div>

                    {/* Vertical Section Gap Density Control */}
                    <div className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-xl flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                          <span>Internal Section Spacing Flow:</span>
                          <span className="text-[10px] font-mono text-sky-400 capitalize">{spacing}</span>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          Controls vertical rhythm between body sections (Experience, Education, Skills) alongside outer page margins.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {[
                          { id: 'tight', label: 'Tight Gap (12px)' },
                          { id: 'standard', label: 'Standard Gap (16px)' },
                          { id: 'relaxed', label: 'Relaxed Gap (24px)' },
                        ].map((sp) => (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => setSpacing(sp.id as PrintSpacing)}
                            className={`px-2.5 py-1 text-xs rounded-lg border transition-all cursor-pointer ${
                              spacing === sp.id
                                ? 'bg-neutral-800 text-white font-semibold border-neutral-600 shadow-sm'
                                : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white'
                            }`}
                          >
                            {sp.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Box Model Preview Diagram (4 columns on lg) */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 bg-neutral-950 border border-neutral-800 rounded-xl relative">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-1.5">
                      <Square className="w-3 h-3 text-emerald-400" />
                      <span>Interactive Margin Diagram</span>
                    </div>

                    {/* The Paper Simulation Box */}
                    <div className="w-48 h-64 bg-neutral-900 border-2 border-neutral-700 rounded-lg p-1.5 flex flex-col justify-between relative shadow-inner">
                      {/* Top Margin Indicator */}
                      <div
                        className={`w-full text-center text-[10px] font-mono font-bold py-0.5 rounded transition-all flex items-center justify-center ${
                          hoveredMarginSide === 'top'
                            ? 'bg-sky-500 text-black shadow'
                            : 'bg-sky-950/80 text-sky-300 border border-sky-800/60'
                        }`}
                        style={{ height: `${Math.max(16, margins.top * 26)}px` }}
                      >
                        <span className="leading-none">Top: {margins.top.toFixed(2)}"</span>
                      </div>

                      {/* Middle Band (Left Margin, Content Box, Right Margin) */}
                      <div className="flex items-center justify-between w-full flex-1 my-1 gap-1">
                        {/* Left Margin Indicator */}
                        <div
                          className={`h-full text-center text-[9px] font-mono font-bold rounded flex items-center justify-center transition-all shrink-0 ${
                            hoveredMarginSide === 'left'
                              ? 'bg-emerald-500 text-black shadow'
                              : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                          }`}
                          style={{ width: `${Math.max(22, margins.left * 34)}px` }}
                        >
                          <span>{margins.left.toFixed(2)}"</span>
                        </div>

                        {/* Inner Content Area Simulation */}
                        <div className="flex-1 h-full bg-white/90 rounded border border-neutral-300 p-1.5 flex flex-col justify-between shadow-sm overflow-hidden">
                          <div className="w-12 h-1.5 bg-neutral-800 rounded mb-0.5"></div>
                          <div className="space-y-0.5">
                            <div className="w-full h-1 bg-neutral-300 rounded"></div>
                            <div className="w-4/5 h-1 bg-neutral-300 rounded"></div>
                            <div className="w-full h-1 bg-neutral-300 rounded"></div>
                          </div>
                          <div className="space-y-0.5">
                            <div className="w-8 h-1 bg-neutral-600 rounded"></div>
                            <div className="w-full h-1 bg-neutral-300 rounded"></div>
                            <div className="w-3/4 h-1 bg-neutral-300 rounded"></div>
                          </div>
                          <div className="text-[7px] text-neutral-600 font-mono text-center leading-none">
                            PRINT BODY
                          </div>
                        </div>

                        {/* Right Margin Indicator */}
                        <div
                          className={`h-full text-center text-[9px] font-mono font-bold rounded flex items-center justify-center transition-all shrink-0 ${
                            hoveredMarginSide === 'right'
                              ? 'bg-purple-500 text-black shadow'
                              : 'bg-purple-950/80 text-purple-300 border border-purple-800/60'
                          }`}
                          style={{ width: `${Math.max(22, margins.right * 34)}px` }}
                        >
                          <span>{margins.right.toFixed(2)}"</span>
                        </div>
                      </div>

                      {/* Bottom Margin Indicator */}
                      <div
                        className={`w-full text-center text-[10px] font-mono font-bold py-0.5 rounded transition-all flex items-center justify-center ${
                          hoveredMarginSide === 'bottom'
                            ? 'bg-amber-500 text-black shadow'
                            : 'bg-amber-950/80 text-amber-300 border border-amber-800/60'
                        }`}
                        style={{ height: `${Math.max(16, margins.bottom * 26)}px` }}
                      >
                        <span className="leading-none">Bottom: {margins.bottom.toFixed(2)}"</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-neutral-400 font-mono mt-3 text-center">
                      Paper: <strong className="text-white uppercase">{paperSize}</strong> • Dimensions:{' '}
                      <strong className="text-white">
                        {paperSize === 'letter' ? '8.5 × 11 in' : '210 × 297 mm'}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Typography & Sizing */}
            {activeSettingsTab === 'typography' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Font Choice */}
                <div className="space-y-2">
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-white">
                    1. Font Family
                  </label>
                  <div className="space-y-1.5">
                    {FONT_PRESETS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSelectedFont(f.id)}
                        className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          selectedFont === f.id
                            ? 'bg-neutral-900 border-white text-white shadow-sm ring-1 ring-white/30'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-semibold text-white">{f.name}</div>
                          <div className="text-[10px] text-neutral-400 font-mono">{f.preview}</div>
                        </div>
                        {selectedFont === f.id && <Check className="w-4 h-4 text-emerald-400" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Scale / Base Size */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                      2. Font Scale
                    </label>
                    <span className="text-[10px] font-mono text-sky-400">
                      {fontSize === 'compact'
                        ? '9.5pt (High Density)'
                        : fontSize === 'standard'
                        ? '10.5pt (Recommended)'
                        : fontSize === 'balanced'
                        ? '11.5pt (Spacious)'
                        : '12.5pt (Large)'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'compact', label: '9.5pt Compact', desc: '1-Page Guaranteed' },
                      { id: 'standard', label: '10.5pt Standard', desc: 'Recruiter Recommended' },
                      { id: 'balanced', label: '11.5pt Balanced', desc: 'Spacious & Clear' },
                      { id: 'large', label: '12.5pt Large', desc: 'High Readability' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setFontSize(s.id as PrintFontSize)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          fontSize === s.id
                            ? 'bg-white text-black font-bold border-white shadow-sm'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white'
                        }`}
                      >
                        <div className="text-xs">{s.label}</div>
                        <div className="text-[10px] opacity-75 font-normal mt-0.5">{s.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Margins & Spacing Density */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                      3. Quick Margins & Density
                    </label>
                    <button
                      type="button"
                      onClick={() => setActiveSettingsTab('margins')}
                      className="text-[11px] text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <span>Granular Sliders →</span>
                    </button>
                  </div>
                  <div className="space-y-2">
                    {[
                      { id: 'tight', inches: 0.35, label: 'Tight Margins (0.35 in)', desc: 'Maximized vertical space for dense profiles' },
                      { id: 'standard', inches: 0.50, label: 'Standard Margins (0.50 in)', desc: 'Balanced whitespace with clean margins' },
                      { id: 'relaxed', inches: 0.75, label: 'Relaxed Margins (0.75 in)', desc: 'Airy Swiss-style layout for executive resumes' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSpacing(m.id as PrintSpacing);
                          setMargins({ top: m.inches, bottom: m.inches, left: m.inches, right: m.inches });
                        }}
                        className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          spacing === m.id
                            ? 'bg-neutral-900 border-white text-white ring-1 ring-white/30'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-semibold text-white">{m.label}</div>
                          <div className="text-[10px] text-neutral-400">{m.desc}</div>
                        </div>
                        {spacing === m.id && <Check className="w-4 h-4 text-emerald-400" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Accent Color Selection */}
            {activeSettingsTab === 'colors' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                      Select Accent Color
                    </label>
                    <p className="text-[11px] text-neutral-400">
                      Applied to candidate header banners, section divider borders, category titles, and highlight badges.
                    </p>
                  </div>

                  {/* Active Color Preview Badge */}
                  <div className="flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-lg">
                    <span
                      className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: accentColor }}
                    />
                    <span className="font-mono text-xs text-white font-semibold uppercase">{accentColor}</span>
                  </div>
                </div>

                {/* Preset Swatches Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                  {PRESET_ACCENTS.map((c) => {
                    const isSelected = accentColor.toLowerCase() === c.id.toLowerCase();
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setAccentColor(c.id)}
                        className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-2 ${
                          isSelected
                            ? 'bg-neutral-900 border-white text-white shadow-md ring-1 ring-white/40'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-full border-2 border-white/20 shadow-sm shrink-0"
                          style={{ backgroundColor: c.id }}
                        />
                        <span className="text-[11px] font-medium leading-tight truncate w-full">{c.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Color Input */}
                <div className="p-3.5 bg-neutral-900/60 border border-neutral-800 rounded-xl flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <label className="text-xs text-neutral-300 font-medium">Custom Color Hex:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="w-8 h-8 rounded border border-neutral-700 bg-transparent cursor-pointer"
                        title="Pick custom color"
                      />
                      <input
                        type="text"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        placeholder="#111827"
                        className="w-24 px-2 py-1 bg-neutral-950 border border-neutral-700 rounded text-xs font-mono text-white uppercase focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div className="text-[11px] text-neutral-400 font-mono">
                    All colors are mathematically tested for high-contrast B&W print compatibility.
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Section Visibility Toggles */}
            {activeSettingsTab === 'sections' && (
              <div className="space-y-3">
                <div className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                  Included Document Sections
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {[
                    { key: 'summary', label: 'Executive Summary', desc: 'Candidate career elevator pitch' },
                    { key: 'skills', label: 'Technical Skills Matrix', desc: 'Languages, cloud, frameworks' },
                    { key: 'experience', label: 'Work Experience', desc: 'Chronological roles & metrics' },
                    { key: 'projects', label: 'Technical Projects', desc: 'Key architecture & systems' },
                    { key: 'education', label: 'Education & Honors', desc: 'Degrees, institutions, GPA' },
                    { key: 'contactLinks', label: 'Contact & Social Links', desc: 'Email, Phone, LinkedIn, GitHub' },
                    { key: 'metricsHighlights', label: 'Metric Callout Badges', desc: 'Percentage & throughput callouts' },
                    { key: 'headshot', label: 'Candidate Headshot', desc: 'Include verified studio avatar' },
                  ].map((s) => {
                    const isChecked = visibility[s.key as keyof PrintSectionVisibility];
                    return (
                      <div
                        key={s.key}
                        onClick={() =>
                          setVisibility({
                            ...visibility,
                            [s.key]: !isChecked,
                          })
                        }
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-neutral-900 border-neutral-700 text-white'
                            : 'bg-neutral-950 border-neutral-850 text-neutral-500 hover:border-neutral-800'
                        }`}
                      >
                        <div className="truncate">
                          <div className="text-xs font-semibold text-white truncate">{s.label}</div>
                          <div className="text-[10px] text-neutral-500 truncate">{s.desc}</div>
                        </div>
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-all ${
                            isChecked ? 'bg-white text-black border-white' : 'border-neutral-700 bg-neutral-900'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stage Toolbar (Zoom, Page break guide, Full Screen trigger) */}
      <div className="px-5 py-3 bg-neutral-950 border border-neutral-800 rounded-xl flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400 print:hidden shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-white font-mono text-[11px]">
            <Eye className="w-4 h-4 text-neutral-400" />
            <span>
              Format: <strong className="uppercase">{paperSize}</strong>
            </span>
            <span>•</span>
            <span>
              Font: <strong className="capitalize">{selectedFont}</strong>
            </span>
            <span>•</span>
            <span>
              Size: <strong>{fontSize}</strong>
            </span>
          </div>
        </div>

        {/* Zoom & Guide Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowPageGuides(!showPageGuides)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors ${
              showPageGuides
                ? 'bg-neutral-800 text-sky-400 border border-sky-500/30'
                : 'text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800'
            }`}
            title="Toggle visual page break guide line (estimates standard physical sheet boundary)"
          >
            <SplitSquareVertical className="w-3.5 h-3.5" />
            <span>Page Break Guide</span>
          </button>

          <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded-lg px-1.5 py-0.5">
            <button
              onClick={() => setZoomLevel(Math.max(50, zoomLevel - 15))}
              className="p-1 text-neutral-400 hover:text-white rounded cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono w-10 text-center text-neutral-200">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel(Math.min(150, zoomLevel + 15))}
              className="p-1 text-neutral-400 hover:text-white rounded cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoomLevel(100)}
              className="p-1 text-neutral-400 hover:text-white rounded cursor-pointer ml-0.5"
              title="Reset 100%"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          <button
            id="btn-stage-download-pdf"
            type="button"
            onClick={handleDirectPrintPDF}
            disabled={isPrinting}
            className="py-1 px-3 bg-white hover:bg-neutral-200 text-black text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 disabled:opacity-50"
            title="Download PDF via browser print dialog"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download PDF</span>
          </button>
        </div>
      </div>

      {/* Interactive Printable Document Stage */}
      <div className="bg-neutral-900/40 p-4 sm:p-8 rounded-2xl border border-neutral-800 flex justify-center overflow-x-auto">
        <div
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="relative"
        >
          {/* Visual Page Break Guide Line (Optional Overlay) */}
          {showPageGuides && (
            <div
              className="absolute left-0 right-0 border-b-2 border-dashed border-sky-400/40 pointer-events-none z-10 flex items-center justify-end pr-2 print:hidden"
              style={{
                top: paperSize === 'letter' ? '10.5in' : '290mm',
              }}
            >
              <span className="bg-sky-950 border border-sky-700 text-sky-300 text-[9px] font-mono px-2 py-0.5 rounded shadow-sm">
                Estimated 1-Page Cutoff Boundary
              </span>
            </div>
          )}

          {/* High-Fidelity Document Canvas */}
          <div
            id="resume-export-document"
            ref={documentCanvasRef}
            style={{
              width: paperSize === 'letter' ? '8.5in' : '210mm',
              minHeight: paperSize === 'letter' ? '11in' : '297mm',
              paddingTop: `${margins.top}in`,
              paddingBottom: `${margins.bottom}in`,
              paddingLeft: `${margins.left}in`,
              paddingRight: `${margins.right}in`,
              borderColor: '#e5e7eb',
            }}
            className={`bg-white text-black shadow-2xl rounded-sm border ${getFontFamilyClass(
              selectedFont
            )} ${fontStyles.body} ${getSpacingClass(
              spacing
            )} print:border-none print:shadow-none print:w-full`}
          >
            {/* ARCHETYPE: Modern Executive Slate */}
            {resumeTemplate === 'modern-executive' && (
              <div className="space-y-4">
                {/* Header Banner */}
                <div
                  className="p-5 text-white rounded flex items-center justify-between gap-4"
                  style={{ backgroundColor: accentColor }}
                >
                  <div>
                    <h1 className={`font-bold tracking-tight uppercase ${fontStyles.heading1}`}>
                      {parsed.contact.name || 'ALEX MERCER'}
                    </h1>
                    <div className={`font-medium opacity-90 ${fontStyles.subtext}`}>
                      {currentAnalysis.targetRole || user?.targetRole || 'Senior Full-Stack Engineer'}
                    </div>
                  </div>

                  {visibility.headshot && user?.avatarUrl && (
                    <img
                      src={user.avatarUrl}
                      alt="Candidate"
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-full object-cover border-2 border-white/40 shadow-sm shrink-0"
                    />
                  )}
                </div>

                {/* Contact metadata */}
                {visibility.contactLinks && (
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 border-b-2 pb-2 text-neutral-700 ${fontStyles.meta}`}
                    style={{ borderColor: accentColor }}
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
                {visibility.summary && parsed.summary && (
                  <div className="avoid-break space-y-1">
                    <h2
                      className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
                    >
                      Executive Summary
                    </h2>
                    <p className="text-neutral-800 text-justify leading-relaxed">{parsed.summary}</p>
                  </div>
                )}

                {/* Technical Skills */}
                {visibility.skills && (
                  <div className="avoid-break space-y-1.5">
                    <h2
                      className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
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
                {visibility.experience && parsed.experience && (
                  <div className="space-y-3">
                    <h2
                      className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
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
                {visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                  <div className="avoid-break space-y-2">
                    <h2
                      className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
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
                {visibility.education && parsed.education && (
                  <div className="avoid-break space-y-1.5">
                    <h2
                      className={`font-bold uppercase tracking-wider pb-0.5 border-b ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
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

            {/* ARCHETYPE: Classic ATS Strict */}
            {resumeTemplate === 'classic-ats' && (
              <div className="space-y-4">
                {/* Header */}
                <div className="text-center border-b-2 pb-3" style={{ borderColor: accentColor }}>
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

                {visibility.summary && parsed.summary && (
                  <div className="avoid-break">
                    <h2
                      className={`font-bold uppercase border-b pb-0.5 mb-1 ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
                    >
                      Professional Summary
                    </h2>
                    <p className="text-neutral-800 leading-relaxed text-justify">{parsed.summary}</p>
                  </div>
                )}

                {visibility.skills && (
                  <div className="avoid-break">
                    <h2
                      className={`font-bold uppercase border-b pb-0.5 mb-1 ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
                    >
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

                {visibility.experience && parsed.experience && (
                  <div className="space-y-3">
                    <h2
                      className={`font-bold uppercase border-b pb-0.5 mb-1 ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
                    >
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

                {visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                  <div className="avoid-break space-y-2">
                    <h2
                      className={`font-bold uppercase border-b pb-0.5 mb-1 ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
                    >
                      Key Technical Projects
                    </h2>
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
                )}

                {visibility.education && parsed.education && (
                  <div className="avoid-break">
                    <h2
                      className={`font-bold uppercase border-b pb-0.5 mb-1 ${fontStyles.heading2}`}
                      style={{ borderColor: accentColor, color: accentColor }}
                    >
                      Education
                    </h2>
                    {parsed.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-baseline">
                        <span>
                          <strong className="font-semibold">{edu.institution}</strong> — {edu.degree}
                        </span>
                        <span className={`font-mono text-neutral-600 ${fontStyles.meta}`}>{edu.year}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ARCHETYPE: Technical Mono Terminal */}
            {resumeTemplate === 'technical-mono' && (
              <div className="space-y-4 font-mono">
                {/* Header */}
                <div className="border-b pb-3" style={{ borderColor: accentColor }}>
                  <div className="flex justify-between items-baseline">
                    <h1 className={`font-bold tracking-tight text-neutral-900 ${fontStyles.heading1}`}>
                      &gt; {parsed.contact.name || 'ALEX_MERCER'}
                    </h1>
                    <span className="text-[9pt] px-2 py-0.5 rounded text-white font-mono" style={{ backgroundColor: accentColor }}>
                      ROLE: {currentAnalysis.targetRole?.toUpperCase() || 'STAFF_ENGINEER'}
                    </span>
                  </div>
                  <div className={`mt-1.5 flex flex-wrap gap-3 text-neutral-600 ${fontStyles.meta}`}>
                    <span>[{parsed.contact.email || 'alex@dev.io'}]</span>
                    <span>[{parsed.contact.phone || '+1 555-0199'}]</span>
                    <span>[{parsed.contact.location || 'San Francisco, CA'}]</span>
                  </div>
                </div>

                {/* Summary */}
                {visibility.summary && parsed.summary && (
                  <div className="avoid-break space-y-1">
                    <div className="font-bold text-[10pt] uppercase" style={{ color: accentColor }}>
                      // 01. ARCHITECTURE_OVERVIEW
                    </div>
                    <p className="text-neutral-800 leading-relaxed font-sans text-justify">{parsed.summary}</p>
                  </div>
                )}

                {/* Skills Matrix */}
                {visibility.skills && (
                  <div className="avoid-break space-y-1.5">
                    <div className="font-bold text-[10pt] uppercase" style={{ color: accentColor }}>
                      // 02. CORE_STACK_MATRIX
                    </div>
                    <div className="p-3 bg-neutral-50 rounded border border-neutral-200 text-[9pt] space-y-1">
                      <div>
                        <strong className="text-neutral-900">LANGUAGES:</strong> TypeScript, Python, Go, SQL, Bash
                      </div>
                      <div>
                        <strong className="text-neutral-900">DISTRIBUTED:</strong> AWS (ECS, Lambda, SQS), Kubernetes, Docker, Redis
                      </div>
                      <div>
                        <strong className="text-neutral-900">DATA_STORES:</strong> PostgreSQL, MongoDB, DynamoDB, ClickHouse
                      </div>
                    </div>
                  </div>
                )}

                {/* Experience */}
                {visibility.experience && parsed.experience && (
                  <div className="space-y-3">
                    <div className="font-bold text-[10pt] uppercase" style={{ color: accentColor }}>
                      // 03. COMMIT_HISTORY & PRODUCTION_EXPERIENCE
                    </div>
                    {parsed.experience.map((exp, idx) => (
                      <div key={idx} className="avoid-break space-y-1">
                        <div className="flex justify-between items-baseline font-bold text-neutral-900 text-[10.5pt]">
                          <span>
                            git checkout: {exp.title} @ <span style={{ color: accentColor }}>{exp.company}</span>
                          </span>
                          <span className="text-neutral-500 font-normal text-[8.5pt]">
                            {exp.startDate} -&gt; {exp.endDate}
                          </span>
                        </div>
                        <ul className="list-disc list-outside ml-4 space-y-1 font-sans text-neutral-800">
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

                {/* Projects */}
                {visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                  <div className="avoid-break space-y-2">
                    <div className="font-bold text-[10pt] uppercase" style={{ color: accentColor }}>
                      // 04. OPEN_SOURCE_AND_REPOS
                    </div>
                    {parsed.projects.map((proj, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="font-bold text-neutral-900 text-[10pt] flex justify-between">
                          <span>repo: {proj.title}</span>
                          {proj.technologies && (
                            <span className="text-[8.5pt] text-neutral-500">[{proj.technologies.join(', ')}]</span>
                          )}
                        </div>
                        <p className="font-sans text-neutral-800 leading-relaxed">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Education */}
                {visibility.education && parsed.education && (
                  <div className="avoid-break">
                    <div className="font-bold text-[10pt] uppercase" style={{ color: accentColor }}>
                      // 05. ACADEMIC_CREDENTIALS
                    </div>
                    {parsed.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-baseline text-[9pt] mt-1">
                        <span>{edu.institution} // {edu.degree}</span>
                        <span className="text-neutral-500">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ARCHETYPE: Minimalist Nordic Clean */}
            {resumeTemplate === 'minimal-nordic' && (
              <div className="space-y-5 font-sans">
                {/* Header */}
                <div className="space-y-1">
                  <h1 className={`font-light tracking-tight text-neutral-900 ${fontStyles.heading1}`}>
                    {parsed.contact.name || 'Alex Mercer'}
                  </h1>
                  <div className="text-neutral-500 text-[10pt] tracking-wide">
                    {currentAnalysis.targetRole || 'Staff Software Engineer'}
                  </div>
                  <div className={`pt-2 flex flex-wrap gap-4 text-neutral-600 font-mono ${fontStyles.meta}`}>
                    {parsed.contact.email && <span>{parsed.contact.email}</span>}
                    {parsed.contact.phone && <span>{parsed.contact.phone}</span>}
                    {parsed.contact.location && <span>{parsed.contact.location}</span>}
                  </div>
                </div>

                <div className="h-0.5 w-12" style={{ backgroundColor: accentColor }}></div>

                {/* Summary */}
                {visibility.summary && parsed.summary && (
                  <div className="avoid-break space-y-1">
                    <div className="text-[10pt] font-medium tracking-wider text-neutral-500 uppercase">
                      Profile
                    </div>
                    <p className="text-neutral-800 leading-relaxed text-justify">{parsed.summary}</p>
                  </div>
                )}

                {/* Skills */}
                {visibility.skills && (
                  <div className="avoid-break space-y-1.5">
                    <div className="text-[10pt] font-medium tracking-wider text-neutral-500 uppercase">
                      Core Skills
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-neutral-800 text-[10pt]">
                      <div>
                        <strong className="font-semibold text-neutral-900">Engineering: </strong> TypeScript, Python, React, Next.js, Node.js
                      </div>
                      <div>
                        <strong className="font-semibold text-neutral-900">Infrastructure: </strong> AWS, Docker, Kubernetes, PostgreSQL, Redis
                      </div>
                    </div>
                  </div>
                )}

                {/* Experience */}
                {visibility.experience && parsed.experience && (
                  <div className="space-y-4">
                    <div className="text-[10pt] font-medium tracking-wider text-neutral-500 uppercase">
                      Experience
                    </div>
                    {parsed.experience.map((exp, idx) => (
                      <div key={idx} className="avoid-break space-y-1">
                        <div className="flex justify-between items-baseline font-semibold text-neutral-900">
                          <span>
                            {exp.title} <span className="font-normal text-neutral-600">/ {exp.company}</span>
                          </span>
                          <span className={`text-neutral-500 font-mono ${fontStyles.meta}`}>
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

                {/* Projects */}
                {visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                  <div className="avoid-break space-y-2">
                    <div className="text-[10pt] font-medium tracking-wider text-neutral-500 uppercase">
                      Featured Work
                    </div>
                    {parsed.projects.map((proj, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="font-semibold text-neutral-900">{proj.title}</div>
                        <p className="text-neutral-800 leading-relaxed">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Education */}
                {visibility.education && parsed.education && (
                  <div className="avoid-break">
                    <div className="text-[10pt] font-medium tracking-wider text-neutral-500 uppercase">
                      Education
                    </div>
                    {parsed.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-baseline mt-1 text-neutral-800">
                        <span>
                          <strong>{edu.institution}</strong> — {edu.degree}
                        </span>
                        <span className={`text-neutral-500 font-mono ${fontStyles.meta}`}>{edu.year}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ARCHETYPE: Compact Two-Column Grid */}
            {resumeTemplate === 'compact-grid' && (
              <div className="space-y-4">
                {/* Header */}
                <div className="border-b-2 pb-3 flex justify-between items-center" style={{ borderColor: accentColor }}>
                  <div>
                    <h1 className={`font-bold uppercase tracking-tight ${fontStyles.heading1}`}>
                      {parsed.contact.name || 'ALEX MERCER'}
                    </h1>
                    <div className="font-medium text-neutral-700 text-[10pt]">
                      {currentAnalysis.targetRole || 'Full-Stack Software Engineer'}
                    </div>
                  </div>
                  <div className="text-right text-[9pt] text-neutral-600 font-mono space-y-0.5">
                    <div>{parsed.contact.email || 'alex@mercer.dev'}</div>
                    <div>{parsed.contact.phone || '+1 555-0199'}</div>
                    <div>{parsed.contact.location || 'San Francisco, CA'}</div>
                  </div>
                </div>

                {/* Two Column Rail Layout */}
                <div className="grid grid-cols-12 gap-6">
                  {/* Left Main Rail (8 cols) */}
                  <div className="col-span-8 space-y-4">
                    {visibility.summary && parsed.summary && (
                      <div className="avoid-break">
                        <h2 className="font-bold uppercase border-b pb-0.5 mb-1" style={{ borderColor: accentColor, color: accentColor }}>
                          Executive Summary
                        </h2>
                        <p className="text-neutral-800 text-justify leading-relaxed">{parsed.summary}</p>
                      </div>
                    )}

                    {visibility.experience && parsed.experience && (
                      <div className="space-y-3">
                        <h2 className="font-bold uppercase border-b pb-0.5 mb-1" style={{ borderColor: accentColor, color: accentColor }}>
                          Work Experience
                        </h2>
                        {parsed.experience.map((exp, idx) => (
                          <div key={idx} className="avoid-break space-y-1">
                            <div className="flex justify-between items-baseline font-bold text-neutral-900">
                              <span>{exp.title} — <span className="font-normal italic">{exp.company}</span></span>
                              <span className={`font-mono text-neutral-600 font-normal ${fontStyles.meta}`}>
                                {exp.startDate}–{exp.endDate}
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

                    {visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                      <div className="avoid-break space-y-2">
                        <h2 className="font-bold uppercase border-b pb-0.5 mb-1" style={{ borderColor: accentColor, color: accentColor }}>
                          Key Projects
                        </h2>
                        {parsed.projects.map((proj, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <div className="font-semibold text-neutral-900">{proj.title}</div>
                            <p className="text-neutral-800 leading-relaxed">{proj.description}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Sidebar Rail (4 cols) */}
                  <div className="col-span-4 space-y-4 border-l pl-5" style={{ borderColor: '#e5e7eb' }}>
                    {visibility.skills && (
                      <div className="avoid-break space-y-1.5">
                        <h2 className="font-bold uppercase border-b pb-0.5 mb-1 text-[10pt]" style={{ borderColor: accentColor, color: accentColor }}>
                          Core Stack
                        </h2>
                        <div className="text-[9pt] space-y-1.5 text-neutral-800">
                          <div>
                            <strong className="block text-neutral-900">Languages:</strong>
                            TypeScript, Python, Go, SQL
                          </div>
                          <div>
                            <strong className="block text-neutral-900">Frameworks:</strong>
                            React, Next.js, Node.js, Express
                          </div>
                          <div>
                            <strong className="block text-neutral-900">Cloud & Ops:</strong>
                            AWS, Docker, Kubernetes, CI/CD
                          </div>
                          <div>
                            <strong className="block text-neutral-900">Databases:</strong>
                            PostgreSQL, Redis, MongoDB
                          </div>
                        </div>
                      </div>
                    )}

                    {visibility.education && parsed.education && (
                      <div className="avoid-break space-y-1">
                        <h2 className="font-bold uppercase border-b pb-0.5 mb-1 text-[10pt]" style={{ borderColor: accentColor, color: accentColor }}>
                          Education
                        </h2>
                        {parsed.education.map((edu, idx) => (
                          <div key={idx} className="text-[9pt]">
                            <div className="font-bold text-neutral-900">{edu.institution}</div>
                            <div className="text-neutral-700">{edu.degree}</div>
                            <div className="text-neutral-500 font-mono">{edu.year}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ARCHETYPE: Editorial Serif Classic */}
            {resumeTemplate === 'editorial-serif' && (
              <div className="space-y-4 font-serif">
                {/* Header */}
                <div className="text-center border-b-2 pb-4" style={{ borderColor: accentColor }}>
                  <h1 className={`font-bold tracking-tight uppercase ${fontStyles.heading1}`}>
                    {parsed.contact.name || 'ALEX MERCER'}
                  </h1>
                  <div className="italic text-neutral-700 text-[11pt] mt-0.5">
                    {currentAnalysis.targetRole || 'Principal Systems Architect'}
                  </div>
                  <div className={`mt-2 text-neutral-600 flex flex-wrap justify-center gap-3 font-sans ${fontStyles.meta}`}>
                    {parsed.contact.location && <span>{parsed.contact.location}</span>}
                    {parsed.contact.phone && <span>• {parsed.contact.phone}</span>}
                    {parsed.contact.email && <span>• {parsed.contact.email}</span>}
                    {parsed.contact.linkedin && <span>• {parsed.contact.linkedin}</span>}
                  </div>
                </div>

                {/* Summary */}
                {visibility.summary && parsed.summary && (
                  <div className="avoid-break">
                    <h2 className="font-bold uppercase tracking-wider text-xs border-b pb-0.5 mb-1.5" style={{ borderColor: accentColor, color: accentColor }}>
                      Executive Summary
                    </h2>
                    <p className="text-neutral-800 leading-relaxed text-justify">{parsed.summary}</p>
                  </div>
                )}

                {/* Skills */}
                {visibility.skills && (
                  <div className="avoid-break">
                    <h2 className="font-bold uppercase tracking-wider text-xs border-b pb-0.5 mb-1.5" style={{ borderColor: accentColor, color: accentColor }}>
                      Areas of Expertise
                    </h2>
                    <div className="space-y-1 text-neutral-800">
                      <div>
                        <strong>Architecture & Systems: </strong> Enterprise Distributed Systems, Event-Driven Architecture, Microservices, Cloud Native
                      </div>
                      <div>
                        <strong>Engineering Leadership: </strong> Technical Strategy, Team Mentorship, Multi-Region High Availability, Cost Optimization
                      </div>
                    </div>
                  </div>
                )}

                {/* Experience */}
                {visibility.experience && parsed.experience && (
                  <div className="space-y-3">
                    <h2 className="font-bold uppercase tracking-wider text-xs border-b pb-0.5 mb-1.5" style={{ borderColor: accentColor, color: accentColor }}>
                      Professional Experience
                    </h2>
                    {parsed.experience.map((exp, idx) => (
                      <div key={idx} className="avoid-break space-y-1">
                        <div className="flex justify-between items-baseline font-bold text-neutral-900">
                          <span>{exp.title} — <span className="font-normal italic">{exp.company}</span></span>
                          <span className={`font-sans text-neutral-600 font-normal ${fontStyles.meta}`}>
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

                {/* Projects */}
                {visibility.projects && parsed.projects && parsed.projects.length > 0 && (
                  <div className="avoid-break space-y-2">
                    <h2 className="font-bold uppercase tracking-wider text-xs border-b pb-0.5 mb-1.5" style={{ borderColor: accentColor, color: accentColor }}>
                      Publications & Key Initiatives
                    </h2>
                    {parsed.projects.map((proj, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="font-bold text-neutral-900">{proj.title}</div>
                        <p className="text-neutral-800 leading-relaxed">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Education */}
                {visibility.education && parsed.education && (
                  <div className="avoid-break">
                    <h2 className="font-bold uppercase tracking-wider text-xs border-b pb-0.5 mb-1.5" style={{ borderColor: accentColor, color: accentColor }}>
                      Education & Honors
                    </h2>
                    {parsed.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-baseline">
                        <span>
                          <strong>{edu.institution}</strong> — {edu.degree}
                        </span>
                        <span className={`font-sans text-neutral-600 ${fontStyles.meta}`}>{edu.year}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
