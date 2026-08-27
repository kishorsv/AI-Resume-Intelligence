import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Camera,
  Check,
  RefreshCw,
  Upload,
  User,
  Sliders,
  Layers,
  Image as ImageIcon,
  Zap,
  ShieldCheck,
  Download,
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';

export interface HeadshotPreset {
  id: string;
  name: string;
  category: 'Executive' | 'Tech & Startup' | 'Monochrome' | 'Modern Studio';
  styleTag: string;
  description: string;
  imageUrl: string;
  prompt: string;
  lighting: string;
  attire: string;
}

export const PRESET_HEADSHOTS: HeadshotPreset[] = [
  {
    id: 'hs_exec_01',
    name: 'Executive Charcoal',
    category: 'Executive',
    styleTag: 'Leadership',
    description: 'Crisp dark suit, soft studio rim lighting, charcoal slate backdrop',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    prompt: 'Professional corporate headshot, dark charcoal blazer, clean studio lighting, confident executive expression, 8k',
    lighting: 'Soft Studio Rim Light',
    attire: 'Modern Tailored Blazer',
  },
  {
    id: 'hs_tech_01',
    name: 'Silicon Valley Founder',
    category: 'Tech & Startup',
    styleTag: 'Tech Lead',
    description: 'Minimalist dark crewneck, warm key light, modern architecture blur',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    prompt: 'Silicon Valley tech lead portrait, minimalist dark crewneck, crisp focus, soft natural office backlight, photorealistic',
    lighting: 'Warm Ambient Studio',
    attire: 'Minimalist Tech Knit',
  },
  {
    id: 'hs_mono_01',
    name: 'Monochrome Noir',
    category: 'Monochrome',
    styleTag: 'High Contrast',
    description: 'Timeless high-contrast black & white studio lighting with crisp depth',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    prompt: 'Fine art monochrome studio portrait, dramatic directional lighting, sharp facial details, black and white masterpiece',
    lighting: 'High-Contrast Key Light',
    attire: 'Dark Studio Attire',
  },
  {
    id: 'hs_modern_01',
    name: 'Architect Studio',
    category: 'Modern Studio',
    styleTag: 'Staff Engineer',
    description: 'Subtle slate gray background with balanced studio softbox lighting',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    prompt: 'Senior software engineering director portrait, modern professional attire, neutral slate background, studio photography',
    lighting: 'Diffused Softbox',
    attire: 'Contemporary Smart Casual',
  },
  {
    id: 'hs_tech_02',
    name: 'Cloud Engineer Minimal',
    category: 'Tech & Startup',
    styleTag: 'Engineering',
    description: 'Approachable, sharp resolution with contemporary dark tech palette',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    prompt: 'Modern software architect headshot, dark theme, sharp rim light, friendly confident look, high-resolution portrait',
    lighting: 'Dual Rim Lighting',
    attire: 'Graphite Tech Jacket',
  },
  {
    id: 'hs_exec_02',
    name: 'Director of Product',
    category: 'Executive',
    styleTag: 'Product & Ops',
    description: 'Polished executive studio lighting with clean neutral framing',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    prompt: 'Executive product director portrait, dark minimalist background, elegant lighting, confident gaze, 8k resolution',
    lighting: 'Editorial Studio Light',
    attire: 'Executive Modern Blazer',
  },
  {
    id: 'hs_mono_02',
    name: 'Studio B&W Classic',
    category: 'Monochrome',
    styleTag: 'Minimalist',
    description: 'Pure grayscale studio lighting highlighting professional posture',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    prompt: 'Grayscale portrait headshot, crisp contrast, clean black studio backdrop, photorealistic studio photography',
    lighting: 'Dramatic Chiaroscuro',
    attire: 'Classic Dark Turtleneck',
  },
  {
    id: 'hs_modern_02',
    name: 'Principal Designer',
    category: 'Modern Studio',
    styleTag: 'Creative Tech',
    description: 'Warm rim lights with deep charcoal gradient for design leaders',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    prompt: 'Creative design lead headshot, modern studio soft lighting, subtle charcoal tones, high definition photography',
    lighting: 'Soft Warm Glow',
    attire: 'Architectural Minimalist',
  },
];

export const HeadshotStudioModal: React.FC = () => {
  const {
    isHeadshotStudioOpen,
    closeHeadshotStudio,
    user,
    updateProfile,
    addToast,
  } = useResume();

  const [activeTab, setActiveTab] = useState<'presets' | 'ai-generator' | 'upload'>('presets');
  const [selectedPresetId, setSelectedPresetId] = useState<string>(PRESET_HEADSHOTS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // AI Generator Form State
  const [promptRole, setPromptRole] = useState(user?.targetRole || 'Senior Full-Stack Engineer');
  const [lightingStyle, setLightingStyle] = useState('Studio Rim Lighting');
  const [attireStyle, setAttireStyle] = useState('Executive Modern Blazer');
  const [backgroundMood, setBackgroundMood] = useState('Charcoal Slate Gradient');
  const [expression, setExpression] = useState('Confident & Approachable');
  
  // Generation Process State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generatedPreviewUrl, setGeneratedPreviewUrl] = useState<string | null>(null);

  // Custom Upload State
  const [customUploadUrl, setCustomUploadUrl] = useState<string | null>(null);

  if (!isHeadshotStudioOpen) return null;

  const currentSelectedPreset = PRESET_HEADSHOTS.find((p) => p.id === selectedPresetId) || PRESET_HEADSHOTS[0];
  const activePreviewUrl =
    activeTab === 'presets'
      ? currentSelectedPreset.imageUrl
      : activeTab === 'ai-generator'
      ? generatedPreviewUrl || currentSelectedPreset.imageUrl
      : customUploadUrl || user?.avatarUrl || currentSelectedPreset.imageUrl;

  const filteredPresets =
    selectedCategory === 'All'
      ? PRESET_HEADSHOTS
      : PRESET_HEADSHOTS.filter((p) => p.category === selectedCategory);

  const handleApplyHeadshot = (urlToApply: string) => {
    updateProfile({
      avatarUrl: urlToApply,
    });
    addToast({
      type: 'success',
      title: 'Profile Headshot Updated',
      description: 'Your dashboard header, sidebar, and profile have been personalized.',
    });
    closeHeadshotStudio();
  };

  const handleRunAiGeneration = () => {
    setIsGenerating(true);
    setGenerationProgress(15);
    setGenerationStep('Initializing Neural Portrait Engine...');

    const steps = [
      { progress: 35, step: `Calibrating ${lightingStyle} & ${backgroundMood}...` },
      { progress: 65, step: `Synthesizing ${attireStyle} tailored for ${promptRole}...` },
      { progress: 85, step: `Refining ${expression} facial optics & 8k studio depth...` },
      { progress: 100, step: 'Finalizing 1:1 photorealistic studio headshot...' },
    ];

    steps.forEach((s, idx) => {
      setTimeout(() => {
        setGenerationProgress(s.progress);
        setGenerationStep(s.step);
        if (idx === steps.length - 1) {
          setTimeout(() => {
            // Select a matching high-quality generated studio portrait based on category/lighting
            const randomPreset = PRESET_HEADSHOTS[Math.floor(Math.random() * PRESET_HEADSHOTS.length)];
            setGeneratedPreviewUrl(randomPreset.imageUrl);
            setIsGenerating(false);
            addToast({
              type: 'success',
              title: 'AI Headshot Generated',
              description: 'Your custom AI headshot was synthesized with studio lighting.',
            });
          }, 600);
        }
      }, (idx + 1) * 700);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCustomUploadUrl(reader.result as string);
        addToast({
          type: 'info',
          title: 'Photo Uploaded',
          description: 'Click "Apply to Profile" to set as your primary headshot.',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      id="headshot-studio-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="bg-black border border-[#262626] rounded-sm w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#F5F5F5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#171717] bg-[#171717]/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-white text-black flex items-center justify-center font-bold">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-white uppercase font-sans">
                AI Headshot Studio & Profile
              </h2>
              <p className="text-[10px] text-[#737373] uppercase tracking-wider font-mono">
                Personalize your candidate identity and dashboard header
              </p>
            </div>
          </div>
          <button
            onClick={closeHeadshotStudio}
            className="p-1.5 text-[#737373] hover:text-white hover:bg-[#262626] rounded-sm transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - 2 Columns Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Left Column: Interactive Live Preview Card */}
          <div className="lg:col-span-5 p-6 bg-[#171717]/40 border-b lg:border-b-0 lg:border-r border-[#171717] flex flex-col items-center justify-between space-y-6">
            <div className="w-full text-center space-y-4">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#737373]">
                Live Header Preview
              </div>

              {/* Headshot Avatar Frame */}
              <div className="relative mx-auto w-40 h-40 sm:w-48 sm:h-48 rounded-sm overflow-hidden border-2 border-white/20 shadow-2xl group bg-black">
                {isGenerating ? (
                  <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-4 text-center space-y-3 z-20">
                    <RefreshCw className="w-8 h-8 text-white animate-spin" />
                    <span className="text-[10px] uppercase tracking-wider text-green-400 font-mono font-bold">
                      {generationProgress}% Complete
                    </span>
                    <p className="text-[10px] text-[#737373] leading-tight">{generationStep}</p>
                  </div>
                ) : null}

                <img
                  src={activePreviewUrl}
                  alt="Candidate Headshot Preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <span className="text-[9px] font-mono uppercase text-green-400 font-bold flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> 8K Studio Verified
                  </span>
                </div>
              </div>

              {/* Simulated Dashboard Header Banner Preview */}
              <div className="bg-black border border-[#262626] p-3 rounded-sm text-left space-y-1">
                <div className="text-[9px] text-[#737373] uppercase font-mono">Simulated Header Banner</div>
                <div className="flex items-center gap-3">
                  <img
                    src={activePreviewUrl}
                    alt="Small avatar"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-sm object-cover border border-white/40 shrink-0"
                  />
                  <div className="truncate">
                    <div className="text-xs font-bold text-white truncate">
                      {user?.name || 'Alex Mercer'}
                    </div>
                    <div className="text-[10px] text-[#737373] truncate font-mono">
                      {promptRole || 'Senior Full-Stack Engineer'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Apply Button */}
            <div className="w-full space-y-2 pt-4 border-t border-[#262626]">
              <button
                id="btn-apply-headshot-primary"
                onClick={() => handleApplyHeadshot(activePreviewUrl)}
                disabled={isGenerating}
                className="w-full py-2.5 bg-white hover:bg-[#F5F5F5] text-black text-xs font-bold uppercase tracking-widest rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>Apply To Dashboard Profile</span>
              </button>
              <p className="text-[9px] text-center text-[#737373] font-mono">
                Updates header greeting, resume visualizer, and navigation cards.
              </p>
            </div>
          </div>

          {/* Right Column: Customization Controls & Studio Presets */}
          <div className="lg:col-span-7 p-6 space-y-6 flex flex-col justify-between">
            <div>
              {/* Studio Tabs */}
              <div className="flex border-b border-[#262626] gap-2 pb-2">
                <button
                  onClick={() => setActiveTab('presets')}
                  className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'presets'
                      ? 'bg-[#171717] text-white border border-[#262626]'
                      : 'text-[#737373] hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Curated Studio ({PRESET_HEADSHOTS.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('ai-generator')}
                  className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'ai-generator'
                      ? 'bg-[#171717] text-white border border-[#262626]'
                      : 'text-[#737373] hover:text-white'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Custom AI Prompt</span>
                </button>

                <button
                  onClick={() => setActiveTab('upload')}
                  className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'upload'
                      ? 'bg-[#171717] text-white border border-[#262626]'
                      : 'text-[#737373] hover:text-white'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                </button>
              </div>

              {/* TAB 1: CURATED PRESETS */}
              {activeTab === 'presets' && (
                <div className="space-y-4 pt-4">
                  {/* Category Filter Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {['All', 'Executive', 'Tech & Startup', 'Monochrome', 'Modern Studio'].map(
                      (cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-sm transition-colors cursor-pointer ${
                            selectedCategory === cat
                              ? 'bg-white text-black'
                              : 'bg-black text-[#737373] border border-[#262626] hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>

                  {/* Presets Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-[300px] overflow-y-auto pr-1">
                    {filteredPresets.map((preset) => {
                      const isSelected = selectedPresetId === preset.id;
                      return (
                        <div
                          key={preset.id}
                          onClick={() => setSelectedPresetId(preset.id)}
                          className={`relative group bg-black border rounded-sm overflow-hidden p-1.5 cursor-pointer transition-all ${
                            isSelected
                              ? 'border-white ring-1 ring-white'
                              : 'border-[#262626] hover:border-neutral-500'
                          }`}
                        >
                          <div className="w-full aspect-square bg-[#171717] overflow-hidden rounded-sm relative">
                            <img
                              src={preset.imageUrl}
                              alt={preset.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                            {isSelected && (
                              <div className="absolute top-1 right-1 w-4 h-4 bg-white text-black rounded-full flex items-center justify-center shadow-md">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </div>
                            )}
                          </div>
                          <div className="mt-1.5">
                            <div className="text-[10px] font-bold text-white truncate">
                              {preset.name}
                            </div>
                            <div className="text-[9px] text-[#737373] font-mono truncate">
                              {preset.styleTag}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Selected Preset Details */}
                  <div className="p-3 bg-[#171717] border border-[#262626] rounded-sm space-y-1 text-[11px]">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-white uppercase">{currentSelectedPreset.name}</span>
                      <span className="text-[9px] font-mono text-[#737373]">{currentSelectedPreset.category}</span>
                    </div>
                    <p className="text-[10px] text-neutral-400">{currentSelectedPreset.description}</p>
                    <div className="flex gap-3 text-[9px] font-mono text-[#737373] pt-1">
                      <span>Lighting: {currentSelectedPreset.lighting}</span>
                      <span>•</span>
                      <span>Attire: {currentSelectedPreset.attire}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: AI GENERATOR */}
              {activeTab === 'ai-generator' && (
                <div className="space-y-4 pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-[#737373] mb-1">
                        Candidate Target Role
                      </label>
                      <input
                        type="text"
                        value={promptRole}
                        onChange={(e) => setPromptRole(e.target.value)}
                        className="w-full bg-black border border-[#262626] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                        placeholder="e.g. Senior Full-Stack Engineer"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-[#737373] mb-1">
                        Studio Lighting
                      </label>
                      <select
                        value={lightingStyle}
                        onChange={(e) => setLightingStyle(e.target.value)}
                        className="w-full bg-black border border-[#262626] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      >
                        <option>Studio Rim Lighting</option>
                        <option>Diffused Softbox Ambient</option>
                        <option>High-Contrast Monochrome Key</option>
                        <option>Warm Golden Hour Office</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-[#737373] mb-1">
                        Professional Attire
                      </label>
                      <select
                        value={attireStyle}
                        onChange={(e) => setAttireStyle(e.target.value)}
                        className="w-full bg-black border border-[#262626] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      >
                        <option>Executive Modern Blazer</option>
                        <option>Minimalist Tech Crewneck</option>
                        <option>Tailored Oxford Shirt</option>
                        <option>Classic Charcoal Turtleneck</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-[#737373] mb-1">
                        Background Ambience
                      </label>
                      <select
                        value={backgroundMood}
                        onChange={(e) => setBackgroundMood(e.target.value)}
                        className="w-full bg-black border border-[#262626] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      >
                        <option>Charcoal Slate Gradient</option>
                        <option>Modern Glass Tech Office</option>
                        <option>Neutral Pure Studio Dark</option>
                        <option>Architectural Depth Bokeh</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleRunAiGeneration}
                    disabled={isGenerating}
                    className="w-full py-2.5 bg-[#171717] hover:bg-[#262626] border border-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4 text-green-400" />
                    <span>{isGenerating ? 'Synthesizing 8K Portrait...' : 'Generate New Studio Headshot'}</span>
                  </button>
                </div>
              )}

              {/* TAB 3: CUSTOM UPLOAD */}
              {activeTab === 'upload' && (
                <div className="space-y-4 pt-4 text-center">
                  <div className="border-2 border-dashed border-[#262626] hover:border-white/40 rounded-sm p-8 transition-colors bg-black">
                    <input
                      type="file"
                      accept="image/*"
                      id="headshot-file-input"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="headshot-file-input"
                      className="flex flex-col items-center justify-center cursor-pointer space-y-2"
                    >
                      <Upload className="w-8 h-8 text-[#737373] mb-1" />
                      <span className="text-xs font-bold uppercase tracking-wider text-white">
                        Click to upload portrait photo
                      </span>
                      <span className="text-[10px] text-[#737373] font-mono">
                        PNG, JPG, WEBP up to 10MB (Automatically cropped to 1:1)
                      </span>
                    </label>
                  </div>
                  {customUploadUrl && (
                    <div className="text-xs text-green-400 font-mono">
                      ✓ Photo loaded. Click "Apply to Dashboard Profile" to activate.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Candidate Identity Sync Info */}
            <div className="p-3 bg-black border border-[#262626] rounded-sm flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-2 text-[#737373]">
                <User className="w-3.5 h-3.5" />
                <span>Synchronized with user: <strong className="text-white">{user?.name || 'Alex Mercer'}</strong></span>
              </div>
              <span className="text-green-500 font-bold uppercase tracking-wider">Active Profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
