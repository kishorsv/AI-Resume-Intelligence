import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Cpu,
  Target,
  Zap,
  CheckCircle2,
  FileText,
  GitCompare,
  TrendingUp,
  Layers,
  Search,
  Check,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  Flame,
  Clock,
  Briefcase,
  Play,
  Maximize2,
  Award,
  BarChart3,
  Star,
  Users,
  Compass,
  CheckCircle,
  Eye,
  SlidersHorizontal,
  FileCheck,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { SpotlightCard } from '../SpotlightCard';

export const LandingPage: React.FC = () => {
  const { setActiveView, openAuthModal, loadSampleResume } = useResume();
  const [activeAnnotationTab, setActiveAnnotationTab] = useState<string>('all');
  const [selectedDemoCard, setSelectedDemoCard] = useState<number>(0);
  const [activeRolePreset, setActiveRolePreset] = useState<'fullstack' | 'aiml' | 'product' | 'devops'>('fullstack');
  const [activeBulletTab, setActiveBulletTab] = useState<'xyz' | 'metrics' | 'executive' | 'technical'>('xyz');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const rolePresets = {
    fullstack: {
      role: 'Staff Full-Stack Engineer',
      score: 94,
      ats: 98,
      skillsCount: 44,
      topSkills: ['TypeScript', 'React 19', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'AWS ECS', 'Redis'],
      gaps: ['Distributed Tracing', 'OpenTelemetry'],
      bulletBefore: 'Responsible for leading backend migrations and improving system speed for users.',
      bulletAfter: 'Spearheaded cloud migration of 14 microservices to AWS ECS, slashing p99 latency from 820ms to 110ms (86% reduction) and sustaining 99.99% uptime for 2.4M MAU.',
      matchRate: '96%',
    },
    aiml: {
      role: 'Senior Machine Learning / AI Engineer',
      score: 91,
      ats: 96,
      skillsCount: 38,
      topSkills: ['Python', 'PyTorch', 'Gemini 2.5', 'LangChain', 'vLLM', 'CUDA', 'Vector DBs', 'Kubernetes'],
      gaps: ['Triton Inference Server', 'Model Quantization (AWQ)'],
      bulletBefore: 'Built LLM pipelines and helped team train models on internal data.',
      bulletAfter: 'Architected high-throughput RAG pipeline with hybrid vector search, lowering query retrieval latency by 64% and boosting semantic retrieval precision to 94.2%.',
      matchRate: '94%',
    },
    product: {
      role: 'Principal Product Manager (Technical)',
      score: 89,
      ats: 95,
      skillsCount: 32,
      topSkills: ['Product Strategy', 'SQL Analytics', 'Roadmap Prioritization', 'A/B Testing', 'Growth Funnels', 'System Design'],
      gaps: ['North Star Metric Frameworks', 'Cohort LTV Modeling'],
      bulletBefore: 'Managed release of new search feature and gathered feedback from customer calls.',
      bulletAfter: 'Drove zero-to-one launch of AI Semantic Search, capturing $4.2M net-new ARR across enterprise tier and improving organic search-to-trial conversion by 28%.',
      matchRate: '92%',
    },
    devops: {
      role: 'Lead Cloud Infrastructure / DevOps Engineer',
      score: 93,
      ats: 99,
      skillsCount: 41,
      topSkills: ['Terraform', 'Kubernetes (EKS)', 'CI/CD Pipelines', 'ArgoCD', 'Prometheus', 'AWS IAM', 'Linux Kernel'],
      gaps: ['eBPF Observability', 'Zero-Trust Istio Mesh'],
      bulletBefore: 'Worked on automated deployment pipelines and fixed infrastructure issues.',
      bulletAfter: 'Engineered GitOps CI/CD delivery pipeline via ArgoCD & Terraform across 8 global clusters, reducing deployment cycle times from 45 min to 3.8 min with 0 rollback incidents.',
      matchRate: '97%',
    },
  };

  const bulletOptimizations = {
    xyz: {
      label: 'Google X-Y-Z Formula',
      desc: 'Accomplished [X] as measured by [Y], by doing [Z]',
      badge: 'Gold Standard',
      before: 'Helped reduce application crash rates on production servers.',
      after: 'Reduced application crash rate by 74% across 1.2M daily sessions by architecting automated circuit-breaker middleware and synthetic health checks.',
    },
    metrics: {
      label: 'Quantified Impact Boost',
      desc: 'Injects concrete percentages, dollar values, and throughput metrics',
      badge: 'Data-Heavy',
      before: 'Improved checkout page loading performance for e-commerce website.',
      after: 'Cut mobile checkout load time by 1.8s (45% improvement), yielding an estimated $840K annualized lift in gross transaction volume.',
    },
    executive: {
      label: 'Executive Leadership Tone',
      desc: 'Focuses on strategic direction, cross-functional leverage, and scale',
      badge: 'Staff / Director',
      before: 'Coordinated with designers and engineers to ship quarterly project deliverables.',
      after: 'Directed cross-functional agile pod of 14 engineers and product designers, delivering core enterprise billing revamp 2 weeks ahead of target schedule.',
    },
    technical: {
      label: 'Technical Depth & Architecture',
      desc: 'Highlights protocols, concurrency, design patterns, and stack precision',
      badge: 'High Rigor',
      before: 'Used Redis to make database queries run faster.',
      after: 'Designed multi-tier Redis caching layer with write-through cache-aside invalidation, decreasing Postgres read IOPS by 62% under 45K peak RPS.',
    },
  };

  const annotations = [
    {
      id: 'ann-1',
      type: 'strong_achievement',
      tag: 'Strong Achievement',
      color: 'border-emerald-500 text-emerald-400 bg-emerald-950/40',
      title: 'High Quantified Impact',
      quote: 'slashing p99 latency from 820ms to 110ms (86% reduction)',
      explanation: 'Exceptional metric formulation. Proves high-throughput systems competence to senior hiring managers.',
    },
    {
      id: 'ann-2',
      type: 'weak_bullet',
      tag: 'Weak Bullet Point',
      color: 'border-amber-500 text-amber-400 bg-amber-950/40',
      title: 'Passive Task Phrasing',
      quote: 'Responsible for leading backend migrations and improving system speed for users.',
      explanation: 'Passive "Responsible for" phrasing hides ownership. Rewrite to "Spearheaded cloud migration of 14 microservices...".',
    },
    {
      id: 'ann-3',
      type: 'missing_metric',
      tag: 'Missing Metric',
      color: 'border-amber-500 text-amber-400 bg-amber-950/40',
      title: 'No Numerical Evidence',
      quote: 'Created new UI components according to Figma design files.',
      explanation: 'Misses business value. Add metrics such as "Developed 40+ reusable React design tokens, accelerating sprint velocity by 35%".',
    },
    {
      id: 'ann-4',
      type: 'missing_keyword',
      tag: 'Missing Keyword',
      color: 'border-rose-500 text-rose-400 bg-rose-950/40',
      title: 'High-Demand ATS Term',
      quote: 'Missing: OpenTelemetry, Distributed Tracing',
      explanation: 'Ranked in top 5% of filter criteria by tier-1 Staff/Senior software job parsers in 2026.',
    },
    {
      id: 'ann-5',
      type: 'ats_issue',
      tag: 'ATS Parsing Issue',
      color: 'border-rose-500 text-rose-400 bg-rose-950/40',
      title: 'Non-Standard Header Tag',
      quote: 'Heading: "My Tech Toolkit & Stack"',
      explanation: 'Non-standard headings fail machine parsing. Standardize to "Technical Skills" for 100% recognition.',
    },
  ];

  const filteredAnnotations =
    activeAnnotationTab === 'all'
      ? annotations
      : annotations.filter((a) => a.type === activeAnnotationTab);

  const features = [
    {
      icon: Cpu,
      title: 'AI Resume Analysis',
      desc: 'Parses structural geometry, extracts career trajectory, and validates experience depth using deep language reasoning.',
      tag: 'Core Intelligence',
    },
    {
      icon: Layers,
      title: 'Skill Intelligence',
      desc: 'Automatically groups 40+ skills into technical, cloud, database, language, and domain taxonomies with proficiency tags.',
      tag: 'Taxonomy Engine',
    },
    {
      icon: GitCompare,
      title: 'Skill Gap Detection',
      desc: 'Compares your actual resume skills against market requirements for your target role to identify exact missing proficiencies.',
      tag: 'Gap Matrix',
    },
    {
      icon: ShieldCheck,
      title: 'ATS Simulator',
      desc: 'Emulates corporate ATS parsing pipelines to pinpoint machine readability flaws, table traps, and formatting risks.',
      tag: '99% Compliance',
    },
    {
      icon: Target,
      title: 'Job Description Matching',
      desc: 'Paste any target job description to compute multidimensional keyword alignment, experience fit, and project relevance.',
      tag: 'Semantic Match',
    },
    {
      icon: Sparkles,
      title: 'AI Bullet Optimization',
      desc: 'Instantly rewrite passive bullets into high-impact Google X-Y-Z formulations with quantified metrics and power verbs.',
      tag: '5 Rewrite Modes',
    },
    {
      icon: Search,
      title: 'Resume Quality Scanner',
      desc: 'Lints for weak verbs, repetitive phrasing, orphan sentences, date inconsistencies, and grammar flaws.',
      tag: 'Deterministic Lint',
    },
    {
      icon: Briefcase,
      title: 'Project Analyzer',
      desc: 'Evaluates personal open-source and commercial projects for technical complexity, architectural depth, and real-world scale.',
      tag: 'Architectural Audit',
    },
    {
      icon: Zap,
      title: 'Impact Analyzer',
      desc: 'Flags duty-based descriptions that lack numerical evidence and suggests concrete percentages and throughput figures.',
      tag: 'Impact Maximizer',
    },
    {
      icon: TrendingUp,
      title: 'Resume Version Comparison',
      desc: 'Save and benchmark version progressions (V1: 72 → V2: 81 → V3: 89) to track incremental optimization before applying.',
      tag: 'Score History',
    },
    {
      icon: FileCheck,
      title: 'Cover Letter Studio',
      desc: 'Generate role-aligned, hyper-tailored executive cover letters tuned to your unique achievements and JD keywords.',
      tag: 'Gemini Powered',
    },
    {
      icon: SlidersHorizontal,
      title: 'Granular Spacing & Margins',
      desc: 'Custom sub-inch margin sliders (0.20"-1.50") and box-model simulator to ensure guaranteed 1-page PDF exports.',
      tag: 'Pixel Perfect PDF',
    },
  ];

  const workflowSteps = [
    { num: '01', title: 'UPLOAD', desc: 'Drop your PDF, DOCX, or TXT file into our secure parser' },
    { num: '02', title: 'PARSE', desc: 'Deconstruct structural geometry, dates, and contact metadata' },
    { num: '03', title: 'UNDERSTAND', desc: 'Extract semantic career context, leadership, and technical depth' },
    { num: '04', title: 'ANALYZE', desc: 'Compute comprehensive ATS, impact, and content quality scores' },
    { num: '05', title: 'IDENTIFY GAPS', desc: 'Map your skills against target job description requirements' },
    { num: '06', title: 'OPTIMIZE', desc: 'Accept precision AI rewrites for bullets, keywords, and headers' },
    { num: '07', title: 'IMPROVE', desc: 'Track version score gains and export clean ATS-ready templates' },
  ];

  const faqs = [
    {
      q: 'How does AI Resume Intelligence calculate my ATS compatibility score?',
      a: 'We emulate parsing algorithms used by modern ATS engines including Workday, Greenhouse, Lever, and Taleo. Our engine checks section headers, date syntax, typography hierarchies, table safety, column order, and keyword density to ensure machine readability.',
    },
    {
      q: 'Will AI rewrite my entire resume or allow me to choose specific bullets?',
      a: 'You have complete control. You can review side-by-side comparisons of every recommended change, select from 5 rewrite styles (Google X-Y-Z, Quantified Impact, Executive Leadership, Technical Rigor, Metric-Driven), and accept edits with 1 click.',
    },
    {
      q: 'Can I match my resume against specific Job Descriptions (JDs)?',
      a: 'Yes! Simply paste any job description from LinkedIn, Indeed, or company career portals. The AI compares your skills, experience tenure, and achievements against the job criteria to deliver an instant Match Score and prioritized missing keyword checklist.',
    },
    {
      q: 'How do the granular document margin and PDF export tools work?',
      a: 'Our built-in Export Studio includes independent Top, Bottom, Left, and Right margin controls (0.20" to 1.50"), interactive paper box-model previews, font pairings, and direct PDF download with configured margins baked directly into the print stream.',
    },
    {
      q: 'Is my resume data kept private and secure?',
      a: 'Yes. Your uploaded resumes, parsed tokens, and analyses are stored locally in your private browser sandbox. We never sell, distribute, or train public models on your personal resume documents.',
    },
  ];

  const activeData = rolePresets[activeRolePreset];
  const activeBulletData = bulletOptimizations[activeBulletTab];

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">
      {/* AMBIENT AURORA BACKGROUND GLOWS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-emerald-500/10 via-sky-500/5 to-transparent blur-[120px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-[800px] right-[-100px] w-[500px] h-[500px] bg-gradient-to-b from-purple-500/5 via-emerald-500/5 to-transparent blur-[140px] pointer-events-none -z-10 rounded-full" />

      {/* 1. HERO SECTION */}
      <section className="relative pt-16 sm:pt-24 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900 overflow-hidden">
        {/* Subtle grid background accent */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="text-center max-w-4xl mx-auto relative z-10">
          {/* Top Pill with live pulsing light */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-neutral-900/90 border border-neutral-800 rounded-full text-xs text-neutral-300 font-mono mb-6 backdrop-blur-md shadow-inner"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="text-white font-medium">AI Resume Intelligence v2.8</span>
            <span className="text-neutral-500">•</span>
            <span className="text-emerald-400">99.4% ATS Compatibility</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-white leading-[1.08] mb-6"
          >
            Your Resume.{' '}
            <span className="bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent block sm:inline">
              Engineered for Top 1% Jobs.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed mb-10 font-normal"
          >
            Deep multi-vector analysis, instant ATS parsing simulations, job description keyword matching, and Google X-Y-Z bullet rewrites tailored for modern tech roles.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              id="hero-btn-analyze"
              onClick={() => setActiveView('upload')}
              className="w-full sm:w-auto py-4 px-8 bg-white hover:bg-neutral-200 text-black font-bold rounded-xl text-sm transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Analyze My Resume Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-btn-demo"
              onClick={loadSampleResume}
              className="w-full sm:w-auto py-4 px-8 bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-white font-medium rounded-xl text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md hover:shadow-lg active:scale-95"
            >
              <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              <span>Explore Interactive Demo</span>
            </button>
          </motion.div>

          {/* Social Proof Badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-400 font-mono">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero Account Required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Local Sandbox Privacy</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Instant 2-Sec Analysis</span>
            </div>
          </div>
        </div>

        {/* HERO INTERACTIVE SHOWCASE: Dynamic Role Scanner Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 max-w-5xl mx-auto glass-card rounded-2xl p-6 sm:p-8 shadow-2xl relative border border-neutral-800/80"
        >
          {/* Top Bar Header with Role Selector */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs text-neutral-400 font-mono ml-2 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-neutral-500" />
                <span>live_resume_vector_scanner.tsx</span>
              </span>
            </div>

            {/* Interactive Role Switcher Pills */}
            <div className="flex items-center gap-1.5 bg-neutral-950 p-1 rounded-xl border border-neutral-850">
              {(
                [
                  { id: 'fullstack', label: 'Full-Stack' },
                  { id: 'aiml', label: 'AI / ML' },
                  { id: 'product', label: 'Product' },
                  { id: 'devops', label: 'DevOps' },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setActiveRolePreset(preset.id)}
                  className={`px-3 py-1 text-xs rounded-lg font-medium transition-all cursor-pointer ${
                    activeRolePreset === preset.id
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Preset Metadata Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
            <div className="p-3.5 bg-neutral-950/80 border border-neutral-800 rounded-xl">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Target Archetype</div>
              <div className="text-xs font-bold text-white truncate mt-0.5">{activeData.role}</div>
              <div className="text-[9px] text-emerald-400 mt-1 font-mono">Matched to 2026 Standard</div>
            </div>

            <div className="p-3.5 bg-neutral-950/80 border border-neutral-800 rounded-xl">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Resume Score</div>
              <div className="text-2xl font-heading font-extrabold text-white">{activeData.score}<span className="text-xs text-neutral-500 font-normal">/100</span></div>
              <div className="text-[9px] text-neutral-400 mt-0.5 font-mono">Top 5% Candidate</div>
            </div>

            <div className="p-3.5 bg-neutral-950/80 border border-neutral-800 rounded-xl">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">ATS Compatibility</div>
              <div className="text-2xl font-heading font-extrabold text-emerald-400">{activeData.ats}%</div>
              <div className="text-[9px] text-emerald-500 mt-0.5 font-mono">Zero Layout Traps</div>
            </div>

            <div className="p-3.5 bg-neutral-950/80 border border-neutral-800 rounded-xl">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Skills Extracted</div>
              <div className="text-2xl font-heading font-extrabold text-white">{activeData.skillsCount}</div>
              <div className="text-[9px] text-neutral-400 mt-0.5 font-mono">Taxonomy verified</div>
            </div>

            <div className="p-3.5 bg-neutral-950/80 border border-neutral-800 rounded-xl">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Job Match Fit</div>
              <div className="text-2xl font-heading font-extrabold text-sky-400">{activeData.matchRate}</div>
              <div className="text-[9px] text-sky-400 mt-0.5 font-mono">High Alignment</div>
            </div>

            <div className="p-3.5 bg-neutral-950/80 border border-neutral-800 rounded-xl">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Skill Gaps</div>
              <div className="text-2xl font-heading font-extrabold text-amber-400">{activeData.gaps.length}</div>
              <div className="text-[9px] text-amber-400 mt-0.5 font-mono">Actionable Fixes</div>
            </div>
          </div>

          {/* Interactive transformation snippet preview */}
          <div className="p-4 sm:p-5 bg-neutral-950/90 border border-neutral-800 rounded-xl text-left font-mono text-xs shadow-inner">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-neutral-400 mb-3 pb-3 border-b border-neutral-850 gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="font-semibold text-white">AI Transform Snippet: Google X-Y-Z Formulation</span>
              </div>
              <span className="text-emerald-400 text-[11px] font-bold bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800">
                +14 Impact Points Boost
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3.5 bg-neutral-900/70 border border-neutral-800 rounded-xl">
                <div className="flex items-center justify-between text-[10px] uppercase text-neutral-500 mb-1.5">
                  <span>Before (Passive Duty Description)</span>
                  <span className="text-rose-400">Score: 42/100</span>
                </div>
                <p className="text-neutral-400 text-xs line-through leading-relaxed">
                  "{activeData.bulletBefore}"
                </p>
              </div>

              <div className="p-3.5 bg-emerald-950/20 border border-emerald-600/40 rounded-xl relative shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                <div className="flex items-center justify-between text-[10px] uppercase text-emerald-400 mb-1.5 font-bold">
                  <span>After (AI Quantified & Optimized)</span>
                  <span className="text-emerald-300">Score: 98/100</span>
                </div>
                <p className="text-white text-xs leading-relaxed font-medium">
                  "{activeData.bulletAfter}"
                </p>
              </div>
            </div>

            {/* Top Skills & Gap Pills */}
            <div className="mt-4 pt-3 border-t border-neutral-850 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-neutral-500">Detected Stack:</span>
                {activeData.topSkills.map((sk, i) => (
                  <span key={i} className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 text-neutral-300 rounded font-sans">
                    {sk}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-amber-400 font-bold">Priority Gap:</span>
                {activeData.gaps.map((gap, i) => (
                  <span key={i} className="px-2 py-0.5 bg-amber-950/40 border border-amber-800 text-amber-300 rounded font-sans font-medium">
                    + {gap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. INTERACTIVE BULLET OPTIMIZATION MODES */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
            5 AI Optimization Modes
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Bullet Optimization in Real-Time
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            Hiring managers spend 6 seconds per resume. Every bullet must demonstrate measurable business outcome and technical competence.
          </p>

          {/* Mode Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {(
              [
                { id: 'xyz', label: 'Google X-Y-Z', icon: Star },
                { id: 'metrics', label: 'Quantified Impact', icon: BarChart3 },
                { id: 'executive', label: 'Executive Leadership', icon: Award },
                { id: 'technical', label: 'Technical Depth', icon: Cpu },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveBulletTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
                    activeBulletTab === tab.id
                      ? 'bg-white text-black font-bold shadow-lg'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Mode Showcase Card */}
        <SpotlightCard
          spotlightColor="rgba(16, 185, 129, 0.12)"
          spotlightSize={500}
          className="max-w-4xl mx-auto p-6 sm:p-8 shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-neutral-850 gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white font-heading">{activeBulletData.label}</h3>
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full">
                  {activeBulletData.badge}
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-1">{activeBulletData.desc}</p>
            </div>
            <button
              onClick={() => setActiveView('bullets')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-mono flex items-center gap-1 cursor-pointer"
            >
              <span>Try Live in Bullet Studio →</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl">
              <div className="text-[10px] font-mono uppercase text-neutral-500 mb-1">Standard Weak Bullet</div>
              <p className="text-neutral-300 text-sm italic">"{activeBulletData.before}"</p>
            </div>

            <div className="p-4 bg-emerald-950/30 border border-emerald-500/50 rounded-xl relative shadow-md">
              <div className="text-[10px] font-mono uppercase text-emerald-400 mb-1 font-bold">AI Optimized Result</div>
              <p className="text-white text-sm font-medium leading-relaxed">"{activeBulletData.after}"</p>
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* 3. RESUME ANNOTATIONS SECTION */}
      <section id="annotations" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
            Visual Feedback
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Realistic Resume Annotations
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            Inspect exactly where weaknesses, missing metrics, and ATS parsing traps live inside your actual resume structure.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: 'All Annotations' },
              { id: 'weak_bullet', label: 'Weak Bullets' },
              { id: 'missing_metric', label: 'Missing Metrics' },
              { id: 'missing_keyword', label: 'Missing Keywords' },
              { id: 'strong_achievement', label: 'Strong Achievements' },
              { id: 'ats_issue', label: 'ATS Issues' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveAnnotationTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeAnnotationTab === tab.id
                    ? 'bg-white text-black font-semibold shadow-md'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Realistic Annotation Document Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Simulated Resume Document on Left */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 font-sans text-xs text-neutral-300 leading-relaxed shadow-xl space-y-6">
            <div className="border-b border-neutral-800 pb-4">
              <div className="text-xl font-bold font-heading text-white">ALEX MERCER</div>
              <div className="text-neutral-400 text-[11px] font-mono mt-0.5">
                San Francisco, CA • (555) 439-8201 • alex.mercer@devmail.io • github.com/alexmercer
              </div>
            </div>

            <div>
              <div className="font-heading font-bold text-xs uppercase tracking-wider text-white border-b border-neutral-800 pb-1 mb-2">
                Work Experience
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between font-semibold text-white">
                    <span>Apex Cloud Systems — Senior Full-Stack Engineer</span>
                    <span className="font-mono text-neutral-400">2022 – Present</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 mt-2 text-neutral-300">
                    <li className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-800/60 text-neutral-100">
                      Redesigned core data ingestion pipeline using Node.js & Redis streams,{' '}
                      <span className="underline decoration-emerald-400 font-medium text-white">
                        slashing p99 latency from 820ms to 110ms (86% reduction)
                      </span>
                      .
                    </li>
                    <li className="p-2 rounded-lg bg-amber-950/30 border border-amber-800/60 text-neutral-300">
                      <span className="line-through text-neutral-500">
                        Responsible for leading backend migrations and improving system speed for users.
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-white">
                    <span>Nexus Scale Labs — Full-Stack Software Engineer</span>
                    <span className="font-mono text-neutral-400">2019 – 2022</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 mt-2 text-neutral-300">
                    <li className="p-2 rounded-lg bg-amber-950/30 border border-amber-800/60 text-neutral-300">
                      <span className="italic text-neutral-400">
                        Created new UI components according to Figma design files.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <div className="font-heading font-bold text-xs uppercase tracking-wider text-white border-b border-neutral-800 pb-1 mb-2">
                Technical Skills & Tools
              </div>
              <p className="text-neutral-300">
                TypeScript, React, Node.js, AWS ECS, Docker, PostgreSQL, Redis, GraphQL
              </p>
              <div className="mt-2.5 p-2.5 bg-rose-950/30 border border-rose-900/60 rounded-lg text-rose-300 text-[11px]">
                <span className="font-mono font-bold text-rose-200">MISSING HIGH PRIORITY KEYWORDS:</span> OpenTelemetry, Kafka, Terraform, Distributed Tracing
              </div>
            </div>
          </div>

          {/* Interactive Annotation Breakdown on Right */}
          <div className="lg:col-span-5 space-y-3.5">
            {filteredAnnotations.map((ann) => (
              <div
                key={ann.id}
                className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all hover:translate-x-1"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${ann.color}`}>
                    {ann.tag}
                  </span>
                  <span className="text-xs font-heading font-semibold text-white">{ann.title}</span>
                </div>
                <div className="text-xs text-neutral-300 bg-neutral-900 p-2.5 rounded-lg border border-neutral-800 font-mono mb-2 italic">
                  "{ann.quote}"
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">{ann.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 12 CORE FEATURES BENTO GRID */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
            Complete Suite
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Engineered for Comprehensive Career Mastery
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            Every module is designed to deconstruct, quantify, and elevate your professional experience with mathematical rigor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <SpotlightCard
                key={idx}
                spotlightColor="rgba(255, 255, 255, 0.08)"
                spotlightSize={380}
                className="p-6 flex flex-col justify-between group glass-card-hover cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:border-white transition-colors">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800 group-hover:text-emerald-400 transition-colors">
                      {feat.tag}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                    {feat.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-neutral-900 text-xs font-mono text-neutral-500 group-hover:text-white transition-colors flex items-center gap-1">
                  <span>Explore module</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* 5. FAQS ACCORDION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-b border-neutral-900">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-neutral-950 border border-neutral-850 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-900/50 transition-colors"
                >
                  <span className="font-semibold text-sm text-white">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs text-neutral-400 leading-relaxed border-t border-neutral-900 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/60 border border-emerald-800/80 rounded-full text-xs text-emerald-300 font-mono mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ready to Transform Your Career?</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight mb-6">
          Know what your resume is really saying.
        </h2>
        <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Upload your resume. Understand your strengths. Find your gaps. Fix what matters. Export pixel-perfect ATS templates.
        </p>
        <button
          id="final-cta-analyze"
          onClick={() => setActiveView('upload')}
          className="py-4 px-10 bg-white hover:bg-neutral-200 text-black font-bold rounded-xl text-base transition-all duration-200 inline-flex items-center gap-2.5 cursor-pointer shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95"
        >
          <Sparkles className="w-5 h-5 text-black" />
          <span>Analyze My Resume Now</span>
          <ArrowRight className="w-5 h-5 text-black" />
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-900 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-xs text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-white text-black font-bold flex items-center justify-center text-[10px]">
            AI
          </div>
          <span className="text-white font-heading font-semibold">AI Resume Intelligence</span>
          <span>© 2026</span>
        </div>
        <div>Precision AI Resume Analysis & Optimization Platform</div>
      </footer>
    </div>
  );
};
