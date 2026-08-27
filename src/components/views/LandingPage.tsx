import React, { useState } from 'react';
import { motion } from 'motion/react';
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
  Flame,
  Clock,
  Briefcase,
  Play,
  Maximize2,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export const LandingPage: React.FC = () => {
  const { setActiveView, openAuthModal, loadSampleResume } = useResume();
  const [activeAnnotationTab, setActiveAnnotationTab] = useState<string>('all');
  const [selectedDemoCard, setSelectedDemoCard] = useState<number>(0);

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
      explanation: 'Passive "Responsible for" phrasing hides ownership. Rewrite to "Spearheaded cloud migration of 12 microservices...".',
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
    },
    {
      icon: Layers,
      title: 'Skill Intelligence',
      desc: 'Automatically groups 40+ skills into technical, cloud, database, language, and domain taxonomies with proficiency tags.',
    },
    {
      icon: GitCompare,
      title: 'Skill Gap Detection',
      desc: 'Compares your actual resume skills against market requirements for your target role to identify exact missing proficiencies.',
    },
    {
      icon: ShieldCheck,
      title: 'ATS Simulator',
      desc: 'Emulates corporate ATS parsing pipelines to pinpoint machine readability flaws, table traps, and formatting risks.',
    },
    {
      icon: Target,
      title: 'Job Description Matching',
      desc: 'Paste any target job description to compute multidimensional keyword alignment, experience fit, and project relevance.',
    },
    {
      icon: Sparkles,
      title: 'AI Bullet Optimization',
      desc: 'Instantly rewrite passive bullets into high-impact Google X-Y-Z formulations with quantified metrics and power verbs.',
    },
    {
      icon: Search,
      title: 'Resume Quality Scanner',
      desc: 'Lints for weak verbs, repetitive phrasing, orphan sentences, date inconsistencies, and grammar flaws.',
    },
    {
      icon: Briefcase,
      title: 'Project Analyzer',
      desc: 'Evaluates personal open-source and commercial projects for technical complexity, architectural depth, and real-world scale.',
    },
    {
      icon: Zap,
      title: 'Impact Analyzer',
      desc: 'Flags duty-based descriptions that lack numerical evidence and suggests concrete percentages and throughput figures.',
    },
    {
      icon: TrendingUp,
      title: 'Resume Version Comparison',
      desc: 'Save and benchmark version progressions (V1: 72 → V2: 81 → V3: 89) to track incremental optimization before applying.',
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

  return (
    <div className="bg-black text-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900 overflow-hidden">
        {/* Subtle grid background accent */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="text-center max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-neutral-300 font-mono mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AI Resume Intelligence SaaS v2.6</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-white leading-[1.08] mb-6"
          >
            Your Resume.{' '}
            <span className="text-neutral-400 font-light block sm:inline">
              Understood by AI.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed mb-10 font-normal"
          >
            Analyze your resume, uncover hidden skill gaps, improve ATS compatibility,
            match your experience against real job requirements, and turn your resume
            into a stronger professional profile.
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
              className="w-full sm:w-auto py-3.5 px-8 bg-white hover:bg-neutral-200 text-black font-semibold rounded-lg text-sm transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-white/10"
            >
              <Sparkles className="w-4 h-4" />
              <span>Analyze My Resume</span>
            </button>

            <button
              id="hero-btn-demo"
              onClick={loadSampleResume}
              className="w-full sm:w-auto py-3.5 px-8 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-medium rounded-lg text-sm transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-neutral-400" />
              <span>Explore Interactive Demo</span>
            </button>
          </motion.div>
        </div>

        {/* HERO VISUALIZATION: Animated Resume transforming into AI Analysis Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 max-w-5xl mx-auto bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative"
        >
          <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-neutral-800" />
              <div className="w-3 h-3 rounded-full bg-neutral-800" />
              <div className="w-3 h-3 rounded-full bg-neutral-800" />
              <span className="text-xs text-neutral-500 font-mono ml-2">
                intelligence_pipeline_live_stream.ts
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Real-time Semantic Graph Active</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Resume Score', val: '89', sub: 'Top 8% Candidate', color: 'text-white' },
              { label: 'ATS Score', val: '94%', sub: 'Zero Layout Risks', color: 'text-emerald-400' },
              { label: 'Skills Detected', val: '42', sub: '10 Frameworks', color: 'text-white' },
              { label: 'Skill Gaps', val: '3', sub: 'High-Priority Gaps', color: 'text-amber-400' },
              { label: 'Job Match', val: '82%', sub: 'Staff Alignment', color: 'text-emerald-400' },
              { label: 'AI Fixes', val: '4', sub: 'Ready to Accept', color: 'text-white' },
            ].map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedDemoCard(idx)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedDemoCard === idx
                    ? 'bg-neutral-900 border-white/40 shadow-lg'
                    : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="text-[11px] font-mono uppercase text-neutral-500 truncate mb-1">
                  {card.label}
                </div>
                <div className={`text-2xl sm:text-3xl font-heading font-bold ${card.color}`}>
                  {card.val}
                </div>
                <div className="text-[10px] text-neutral-400 mt-1 truncate">{card.sub}</div>
              </motion.div>
            ))}
          </div>

          {/* Interactive transformation snippet preview */}
          <div className="mt-6 p-4 bg-neutral-900/90 border border-neutral-800 rounded-xl text-left font-mono text-xs">
            <div className="flex items-center justify-between text-neutral-400 mb-2 pb-2 border-b border-neutral-800">
              <span className="font-semibold text-white">AI Transform Snippet: Bullet Optimization</span>
              <span className="text-emerald-400 text-[11px]">+7 Points Impact Boost</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg">
                <div className="text-[10px] uppercase text-neutral-500 mb-1">Before (Passive)</div>
                <p className="text-neutral-400 text-xs line-through leading-relaxed">
                  "Responsible for leading backend migrations and improving system speed for users."
                </p>
              </div>
              <div className="p-3 bg-neutral-950 border border-emerald-900/60 rounded-lg">
                <div className="text-[10px] uppercase text-emerald-400 mb-1">After (AI Optimized)</div>
                <p className="text-white text-xs leading-relaxed font-medium">
                  "Spearheaded cloud migration of 12 microservices to AWS ECS, slashing p99 latency by 42% and sustaining 99.99% uptime."
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. INTELLIGENCE METRICS BANNER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-white mb-2">89</div>
            <div className="text-sm font-semibold text-neutral-200">Resume Score</div>
            <div className="text-xs text-neutral-500 mt-1">Multi-vector analysis across 9 dimensions</div>
          </div>

          <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-emerald-400 mb-2">94%</div>
            <div className="text-sm font-semibold text-neutral-200">ATS Compatibility</div>
            <div className="text-xs text-neutral-500 mt-1">Simulated against Workday, Greenhouse & Lever</div>
          </div>

          <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-white mb-2">42</div>
            <div className="text-sm font-semibold text-neutral-200">Skills Detected</div>
            <div className="text-xs text-neutral-500 mt-1">Categorized across languages, cloud & tools</div>
          </div>

          <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-emerald-400 mb-2">82%</div>
            <div className="text-sm font-semibold text-neutral-200">Job Match Score</div>
            <div className="text-xs text-neutral-500 mt-1">Direct job description semantic comparison</div>
          </div>
        </div>
      </section>

      {/* 3. AI WORKFLOW */}
      <section id="workflow" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
            Engine Pipeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            The 7-Stage Intelligence Workflow
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            From raw document parsing to prioritized recommendations, our structured AI pipeline ensures deterministic, precision feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {workflowSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-5 bg-neutral-950 border border-neutral-800 rounded-xl flex flex-col justify-between hover:border-neutral-600 transition-colors group"
            >
              <div>
                <div className="text-xs font-mono font-bold text-neutral-500 group-hover:text-white transition-colors mb-3">
                  {step.num}
                </div>
                <h3 className="font-heading font-bold text-sm text-white tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
              {idx < workflowSteps.length - 1 && (
                <div className="hidden lg:flex justify-end pt-4 text-neutral-600">
                  <ChevronRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. RESUME ANNOTATIONS SECTION */}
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
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  activeAnnotationTab === tab.id
                    ? 'bg-white text-black font-semibold'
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
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-800 rounded-xl p-6 sm:p-8 font-sans text-xs text-neutral-300 leading-relaxed shadow-xl space-y-6">
            <div className="border-b border-neutral-800 pb-4">
              <div className="text-lg font-bold font-heading text-white">ALEX MERCER</div>
              <div className="text-neutral-400 text-[11px] font-mono mt-0.5">
                San Francisco, CA • (555) 439-8201 • alex.mercer@devmail.io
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
                    <li className="p-1 rounded bg-emerald-950/20 border border-emerald-800/40 text-neutral-100">
                      Redesigned core data ingestion pipeline using Node.js & Redis streams,{' '}
                      <span className="underline decoration-emerald-400 font-medium">
                        slashing p99 latency from 820ms to 110ms (86% reduction)
                      </span>
                      .
                    </li>
                    <li className="p-1 rounded bg-amber-950/20 border border-amber-800/40 text-neutral-300">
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
                    <li className="p-1 rounded bg-amber-950/20 border border-amber-800/40 text-neutral-300">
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
              <p className="text-neutral-400">
                TypeScript, React, Node.js, AWS ECS, Docker, PostgreSQL, Redis, GraphQL
              </p>
              <div className="mt-2 p-2 bg-rose-950/20 border border-rose-900/40 rounded text-rose-300 text-[11px]">
                <span className="font-mono font-bold">MISSING HIGH PRIORITY KEYWORDS:</span> OpenTelemetry, Kafka, Terraform
              </div>
            </div>
          </div>

          {/* Interactive Annotation Breakdown on Right */}
          <div className="lg:col-span-5 space-y-4">
            {filteredAnnotations.map((ann) => (
              <div
                key={ann.id}
                className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-colors"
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

      {/* 5. 10 CORE FEATURES */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
            Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Built Exclusively for Resume Precision
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            Every feature is engineered to deconstruct, quantify, and elevate your professional experience without generic SaaS bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-neutral-600 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-4 group-hover:border-white transition-colors">
                    <Icon className="w-5 h-5 text-white" />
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
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. PRICING TIERS */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-neutral-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Invest in Your Next Career Move
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            Free instant analysis. Upgrade for unlimited AI job matches, bullet rewrites, and executive templates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <div className="p-8 bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-neutral-400 uppercase">Starter</div>
              <div className="text-3xl font-heading font-bold text-white mt-2">$0</div>
              <div className="text-xs text-neutral-500 mt-1">Free forever, no credit card</div>
              <div className="border-t border-neutral-900 my-6" />
              <ul className="space-y-3 text-xs text-neutral-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Full 9-Vector Resume Score
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  ATS Simulator & Parsing Diagnostics
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Skill Extraction & Taxonomy
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  3 AI Bullet Rewrites
                </li>
              </ul>
            </div>
            <button
              onClick={() => setActiveView('upload')}
              className="mt-8 w-full py-2.5 px-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              Analyze Free
            </button>
          </div>

          {/* Pro Tier (Featured) */}
          <div className="p-8 bg-neutral-900 border-2 border-white rounded-2xl flex flex-col justify-between relative shadow-2xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
              Most Popular
            </div>
            <div>
              <div className="text-xs font-mono text-neutral-300 uppercase">Intelligence Pro</div>
              <div className="text-3xl font-heading font-bold text-white mt-2">
                $19 <span className="text-xs font-normal text-neutral-400">/ month</span>
              </div>
              <div className="text-xs text-neutral-400 mt-1">For active job seekers</div>
              <div className="border-t border-neutral-800 my-6" />
              <ul className="space-y-3 text-xs text-neutral-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Unlimited Resume Analyses & Versions
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Unlimited Job Description Matching
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Deep Skill Gap Matrix & Learning Paths
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  1-Click AI Bullet Optimizer (All 5 Modes)
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Export to 4 ATS-Compliant PDF/DOCX Formats
                </li>
              </ul>
            </div>
            <button
              onClick={() => setActiveView('upload')}
              className="mt-8 w-full py-2.5 px-4 bg-white hover:bg-neutral-200 text-black rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              Get Started with Pro
            </button>
          </div>

          {/* Executive Tier */}
          <div className="p-8 bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-neutral-400 uppercase">Executive Suite</div>
              <div className="text-3xl font-heading font-bold text-white mt-2">
                $49 <span className="text-xs font-normal text-neutral-400">/ month</span>
              </div>
              <div className="text-xs text-neutral-500 mt-1">Staff, Principal & VP candidates</div>
              <div className="border-t border-neutral-900 my-6" />
              <ul className="space-y-3 text-xs text-neutral-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Everything in Intelligence Pro
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Deep Architecture & Project Breakdown
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Executive Summary Generator
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  Priority 1:1 Recruiter Parsing Simulation
                </li>
              </ul>
            </div>
            <button
              onClick={() => setActiveView('upload')}
              className="mt-8 w-full py-2.5 px-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              Start Executive Plan
            </button>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight mb-6">
          Know what your resume is really saying.
        </h2>
        <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Upload your resume. Understand your strengths. Find your gaps. Fix what matters.
          Become more job-ready.
        </p>
        <button
          id="final-cta-analyze"
          onClick={() => setActiveView('upload')}
          className="py-4 px-10 bg-white hover:bg-neutral-200 text-black font-bold rounded-lg text-base transition-all duration-150 inline-flex items-center gap-2 cursor-pointer shadow-2xl hover:scale-105"
        >
          <Sparkles className="w-5 h-5" />
          <span>Analyze My Resume</span>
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
        <div>Precision AI Resume Analysis & Optimization SaaS</div>
      </footer>
    </div>
  );
};
