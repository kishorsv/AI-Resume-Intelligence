import React, { useState } from 'react';
import {
  User,
  Shield,
  Briefcase,
  Key,
  Trash2,
  Check,
  Save,
  RotateCcw,
  Sparkles,
  Camera,
  Layout,
  Layers,
  FileText,
  Sliders,
  CheckCircle2,
  ArrowRight,
  Code,
  Award,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { RESUME_TEMPLATES } from '../../data/resumeTemplates';
import { ResumeTemplateId, TemplateDensity } from '../../types';

export const SettingsView: React.FC = () => {
  const {
    user,
    updateProfile,
    loadSampleResume,
    addToast,
    openHeadshotStudio,
    resumeTemplate,
    setResumeTemplate,
    templateDensity,
    setTemplateDensity,
    currentAnalysis,
  } = useResume();

  const [name, setName] = useState(user?.name || 'Alex Mercer');
  const [email, setEmail] = useState(user?.email || 'alex.mercer@devmail.io');
  const [targetRole, setTargetRole] = useState(user?.targetRole || 'Senior Full-Stack Engineer');
  const [experienceLevel, setExperienceLevel] = useState(user?.experienceLevel || 'Senior (6+ years)');

  // Template section filter state
  const [templateCategoryFilter, setTemplateCategoryFilter] = useState<string>('All');
  const [previewingTemplateId, setPreviewingTemplateId] = useState<ResumeTemplateId>(resumeTemplate);

  const selectedTemplateConfig =
    RESUME_TEMPLATES.find((t) => t.id === previewingTemplateId) || RESUME_TEMPLATES[0];

  const filteredTemplates =
    templateCategoryFilter === 'All'
      ? RESUME_TEMPLATES
      : RESUME_TEMPLATES.filter((t) => t.category === templateCategoryFilter);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      targetRole,
      experienceLevel,
      resumeTemplate: previewingTemplateId,
      templateDensity,
    });
    setResumeTemplate(previewingTemplateId);
    addToast({
      type: 'success',
      title: 'Profile & Template Preferences Saved',
      description: 'Your changes and active layout template have been synchronized.',
    });
  };

  const handleSelectAndApplyTemplate = (id: ResumeTemplateId) => {
    setPreviewingTemplateId(id);
    setResumeTemplate(id);
    updateProfile({ resumeTemplate: id });
    addToast({
      type: 'success',
      title: 'Template Activated',
      description: `Activated "${RESUME_TEMPLATES.find((t) => t.id === id)?.name}" layout across dashboard and visualizers.`,
    });
  };

  const handleDensityChange = (density: TemplateDensity) => {
    setTemplateDensity(density);
    updateProfile({ templateDensity: density });
    addToast({
      type: 'info',
      title: 'Layout Density Updated',
      description: `Spacing density adjusted to ${density.toUpperCase()}.`,
    });
  };

  const handleResetData = () => {
    localStorage.clear();
    loadSampleResume();
    addToast({
      type: 'info',
      title: 'Workspace Reset',
      description: 'Restored default sample workspace state.',
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-neutral-900 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
          Account & Customization
        </div>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
          Settings & Profile
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 mt-1">
          Manage your candidate identity, visual resume templates, benchmark targeting, and privacy preferences.
        </p>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-4">
          <div>
            <h2 className="text-sm font-heading font-bold uppercase tracking-wider text-white">
              Candidate Identity & Target Benchmark
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Personalize your name, AI headshot avatar, and experience benchmarks.
            </p>
          </div>

          <button
            type="button"
            onClick={openHeadshotStudio}
            className="py-2 px-3.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Camera className="w-3.5 h-3.5 text-green-400" />
            <span>AI Headshot Studio</span>
          </button>
        </div>

        {/* Headshot Quick Preview */}
        <div className="flex items-center gap-4 p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl">
          <div
            onClick={openHeadshotStudio}
            className="relative w-14 h-14 rounded-lg overflow-hidden border border-neutral-700 hover:border-white transition-all cursor-pointer group bg-black shrink-0"
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user?.name || 'User'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            ) : (
              <div className="w-full h-full bg-neutral-800 text-white flex items-center justify-center font-bold text-sm">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'AM'}
              </div>
            )}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
              <Camera className="w-4 h-4" />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white truncate">{user?.name || 'Alex Mercer'}</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-green-950/60 border border-green-800/60 text-green-400 font-mono rounded">
                Active Headshot
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 mt-0.5">
              Personalizes your executive dashboard header, visualizer, and navigation cards.
            </p>
          </div>

          <button
            type="button"
            onClick={openHeadshotStudio}
            className="text-xs text-neutral-300 hover:text-white font-medium underline underline-offset-4 cursor-pointer hidden sm:block"
          >
            Change photo
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Default Target Role Title
            </label>
            <input
              type="text"
              required
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Experience Bracket
            </label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            >
              <option value="Entry (0-2 years)">Entry Level (0–2 years)</option>
              <option value="Mid-Level (3-5 years)">Mid-Level (3–5 years)</option>
              <option value="Senior (6+ years)">Senior (6+ years)</option>
              <option value="Staff / Principal (10+ years)">Staff / Principal (10+ years)</option>
              <option value="Executive / VP / Director">Engineering Executive / Director</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="py-2.5 px-6 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Preferences</span>
          </button>
        </div>
      </form>

      {/* ========================================================================= */}
      {/* NEW RESUME TEMPLATES & AESTHETIC LAYOUTS SECTION */}
      {/* ========================================================================= */}
      <div id="resume-templates-settings-section" className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Layout className="w-4 h-4 text-green-400" />
                <span>Resume Templates & Aesthetic Layouts</span>
              </h2>
              <span className="text-[9px] px-2 py-0.5 bg-[#171717] border border-[#262626] text-green-400 font-mono font-bold rounded-sm uppercase">
                {RESUME_TEMPLATES.length} Styles Available
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              Toggle between curated typographic layouts, spacing densities, and aesthetic structures for your resume visualizers.
            </p>
          </div>

          {/* Spacing Density Selector */}
          <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 p-1 rounded-lg">
            <span className="text-[10px] text-neutral-400 uppercase font-mono px-2 font-bold">Density:</span>
            {(['compact', 'balanced', 'spacious'] as TemplateDensity[]).map((density) => (
              <button
                key={density}
                type="button"
                onClick={() => handleDensityChange(density)}
                className={`px-2.5 py-1 text-[10px] uppercase font-bold rounded transition-colors cursor-pointer ${
                  templateDensity === density
                    ? 'bg-white text-black shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {density}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {['All', 'Pure ATS', 'Executive', 'Engineering', 'Minimalist', 'Classic'].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setTemplateCategoryFilter(category)}
              className={`px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-md transition-colors cursor-pointer ${
                templateCategoryFilter === category
                  ? 'bg-white text-black'
                  : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map((template) => {
            const isActive = resumeTemplate === template.id;
            const isPreviewing = previewingTemplateId === template.id;

            return (
              <div
                key={template.id}
                onClick={() => setPreviewingTemplateId(template.id)}
                className={`relative p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-neutral-900/90 border-white ring-1 ring-white'
                    : isPreviewing
                    ? 'bg-neutral-900/60 border-neutral-400'
                    : 'bg-neutral-900/30 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                {/* Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[9px] px-2 py-0.5 bg-black border border-neutral-700 text-neutral-300 font-mono uppercase font-bold rounded">
                    {template.category}
                  </span>
                  {template.badgeText && (
                    <span className="text-[9px] px-2 py-0.5 bg-green-950/80 border border-green-800 text-green-400 font-mono font-bold rounded">
                      {template.badgeText}
                    </span>
                  )}
                  {isActive && (
                    <span className="text-[9px] px-2 py-0.5 bg-white text-black font-bold uppercase rounded flex items-center gap-1">
                      <Check className="w-3 h-3 stroke-[3]" /> Active
                    </span>
                  )}
                </div>

                {/* Template Title & Tagline */}
                <div className="space-y-1 mb-4">
                  <h3 className="text-sm font-bold text-white tracking-tight">{template.name}</h3>
                  <div className="text-[11px] text-green-400 font-mono">{template.tagline}</div>
                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed pt-1">
                    {template.description}
                  </p>
                </div>

                {/* Mini Visual Architecture Graphic */}
                <div className="p-3 bg-black border border-neutral-800 rounded-lg mb-4 space-y-2">
                  <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500">
                    <span>Font: {template.fontFamily}</span>
                    <span className="text-green-400 font-bold">{template.atsScoreTier}</span>
                  </div>

                  {/* Visual Skeleton Representation */}
                  <div className="h-14 w-full bg-neutral-950 border border-neutral-800/80 rounded p-1.5 flex flex-col justify-between overflow-hidden">
                    {template.layoutType === 'header-accent' && (
                      <>
                        <div className="h-3 w-full bg-neutral-800 rounded-xs" />
                        <div className="space-y-1">
                          <div className="h-1.5 w-3/4 bg-neutral-700 rounded-xs" />
                          <div className="h-1.5 w-full bg-neutral-800/70 rounded-xs" />
                        </div>
                      </>
                    )}

                    {template.layoutType === 'code-dense' && (
                      <div className="space-y-1 font-mono text-[8px] text-green-500/80">
                        <div className="h-2 w-1/2 bg-green-950/60 border border-green-800/40 rounded-xs" />
                        <div className="flex gap-1">
                          <div className="h-1.5 w-1/3 bg-neutral-800 rounded-xs" />
                          <div className="h-1.5 w-1/3 bg-neutral-800 rounded-xs" />
                          <div className="h-1.5 w-1/4 bg-neutral-800 rounded-xs" />
                        </div>
                        <div className="h-1.5 w-5/6 bg-neutral-800/80 rounded-xs" />
                      </div>
                    )}

                    {template.layoutType === 'two-column' && (
                      <div className="grid grid-cols-3 gap-1 h-full">
                        <div className="col-span-1 bg-neutral-800/60 rounded-xs p-0.5 space-y-1">
                          <div className="h-1.5 w-full bg-neutral-700 rounded-xs" />
                          <div className="h-1.5 w-3/4 bg-neutral-700 rounded-xs" />
                        </div>
                        <div className="col-span-2 space-y-1">
                          <div className="h-2 w-full bg-neutral-700 rounded-xs" />
                          <div className="h-1.5 w-4/5 bg-neutral-800 rounded-xs" />
                          <div className="h-1.5 w-full bg-neutral-800/70 rounded-xs" />
                        </div>
                      </div>
                    )}

                    {(template.layoutType === 'single-column' || template.layoutType === 'serif-clean') && (
                      <div className="space-y-1.5">
                        <div className="h-2 w-2/5 bg-neutral-600 rounded-xs" />
                        <div className="h-0.5 w-full bg-neutral-800" />
                        <div className="h-1.5 w-full bg-neutral-800 rounded-xs" />
                        <div className="h-1.5 w-4/5 bg-neutral-800/80 rounded-xs" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Key Bullet Features */}
                <div className="space-y-1 mb-4 text-[10px] text-neutral-400">
                  {template.keyFeatures.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-neutral-500" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectAndApplyTemplate(template.id);
                  }}
                  className={`w-full py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-neutral-800 text-neutral-300 border border-neutral-700 cursor-default'
                      : 'bg-white hover:bg-neutral-200 text-black shadow'
                  }`}
                >
                  {isActive ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                      <span>Current Template</span>
                    </>
                  ) : (
                    <>
                      <span>Activate Template</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Live Interactive Preview Box for the Selected Template */}
        <div className="mt-8 border border-neutral-800 bg-neutral-900/40 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-green-400 font-bold">
                Live Interactive Sandbox Preview
              </div>
              <h3 className="text-base font-bold text-white">
                {selectedTemplateConfig.name} • {templateDensity.toUpperCase()} Density
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-400 font-mono">
                Best For: <strong className="text-white">{selectedTemplateConfig.bestFor}</strong>
              </span>
              {resumeTemplate !== selectedTemplateConfig.id && (
                <button
                  type="button"
                  onClick={() => handleSelectAndApplyTemplate(selectedTemplateConfig.id)}
                  className="px-3 py-1.5 bg-white text-black font-bold text-xs uppercase rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Activate Now
                </button>
              )}
            </div>
          </div>

          {/* Rendered Resume Document Mockup */}
          <div className="bg-black border border-neutral-800 rounded-xl p-6 max-w-2xl mx-auto shadow-2xl space-y-4 text-neutral-200">
            {/* Dynamic Template Header */}
            {selectedTemplateConfig.layoutType === 'header-accent' ? (
              <div className="p-4 bg-neutral-900 border-l-4 border-white rounded-r space-y-1">
                <div className="text-lg font-bold text-white tracking-tight uppercase">
                  {name || 'Alex Mercer'}
                </div>
                <div className="text-xs text-neutral-400 font-mono">
                  {targetRole || 'Senior Full-Stack Engineer'} • {email || 'alex.mercer@devmail.io'}
                </div>
              </div>
            ) : selectedTemplateConfig.layoutType === 'code-dense' ? (
              <div className="border-b border-neutral-800 pb-3 font-mono space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 text-xs">$ candidate.profile --verbose</span>
                </div>
                <div className="text-base font-bold text-white">{name || 'Alex Mercer'}</div>
                <div className="text-xs text-neutral-400">
                  Role: <span className="text-green-400">{targetRole}</span> | Email: {email}
                </div>
              </div>
            ) : selectedTemplateConfig.layoutType === 'serif-clean' ? (
              <div className="text-center border-b border-neutral-800 pb-4 space-y-1">
                <div className="text-xl font-serif font-bold text-white tracking-wide">
                  {name || 'Alex Mercer'}
                </div>
                <div className="text-xs text-neutral-400 font-serif italic">
                  {targetRole || 'Senior Full-Stack Engineer'} • {email}
                </div>
              </div>
            ) : (
              <div className="border-b border-neutral-800 pb-3 space-y-1">
                <div className="text-base font-bold tracking-tight text-white uppercase">
                  {name || 'Alex Mercer'}
                </div>
                <div className="text-xs text-neutral-400 font-mono">
                  {targetRole} • {email} • San Francisco, CA
                </div>
              </div>
            )}

            {/* Dynamic Summary Section */}
            <div className="space-y-1 text-xs">
              <div className="font-bold uppercase tracking-wider text-neutral-400 text-[10px]">
                Professional Summary
              </div>
              <p className="text-neutral-300 leading-relaxed">
                {currentAnalysis.parsedContent.summary ||
                  'Results-driven Software Engineer with 6+ years architecting scalable cloud platforms, distributed systems, and real-time microservices.'}
              </p>
            </div>

            {/* Dynamic Experience Preview */}
            <div className="space-y-2 pt-2 border-t border-neutral-900 text-xs">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-white uppercase">Apex Cloud Systems — Senior Engineer</span>
                <span className="text-[10px] text-neutral-500 font-mono">2022 – Present</span>
              </div>
              <ul className="space-y-1 text-neutral-300 text-[11px] list-disc list-inside">
                <li>Architected multi-tenant microservices processing 45M daily requests with 99.99% uptime.</li>
                <li>Engineered automated CI/CD deployment pipelines reducing build cycles by 64%.</li>
              </ul>
            </div>

            {/* Dynamic Skills Matrix */}
            <div className="pt-2 border-t border-neutral-900 space-y-1.5">
              <div className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                Core Competencies & Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['TypeScript', 'React', 'Node.js', 'Go', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS'].map(
                  (skill) => (
                    <span
                      key={skill}
                      className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                        selectedTemplateConfig.layoutType === 'code-dense'
                          ? 'bg-green-950/60 border border-green-800 text-green-300'
                          : 'bg-neutral-900 border border-neutral-800 text-neutral-300'
                      }`}
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Security & Data Section */}
      <div className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
        <h2 className="text-sm font-heading font-bold uppercase tracking-wider text-white">
          Security & Privacy
        </h2>

        <div className="space-y-4 text-xs text-neutral-400">
          <div className="flex items-start justify-between gap-4 p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
            <div>
              <div className="font-semibold text-white">Zero Third-Party Model Training</div>
              <div className="mt-0.5 leading-relaxed">
                Your resume text and contact credentials are processed via private server-side inference and never utilized for public AI fine-tuning.
              </div>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold shrink-0">
              Enforced
            </span>
          </div>

          <div className="flex items-start justify-between gap-4 p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
            <div>
              <div className="font-semibold text-white">Reset Local Workspace State</div>
              <div className="mt-0.5 leading-relaxed">
                Clear all stored analyses, custom version branches, and cached resumes from your browser.
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetData}
              className="py-1.5 px-3 bg-neutral-950 hover:bg-rose-950/40 text-rose-400 border border-rose-900/60 rounded-lg text-xs font-mono shrink-0 transition-colors"
            >
              Reset Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

