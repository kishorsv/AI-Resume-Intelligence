import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Target,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Layers,
  ArrowRight,
  TrendingUp,
  Briefcase,
  Play,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { JobMatchResult } from '../../types';

const SAMPLE_JOB_PRESETS = [
  {
    title: 'Senior Full-Stack Engineer (Apex / Stripe Scale)',
    description: `We are looking for a Senior Full-Stack Engineer to lead the design and implementation of high-throughput web applications and microservices.
Requirements:
- 5+ years of production experience with TypeScript, React, Node.js, and Redis.
- Deep expertise in distributed systems, event-driven architectures, Kafka, and PostgreSQL.
- Experience with AWS ECS/Kubernetes and distributed tracing with OpenTelemetry.
- Track record of driving latency reductions (p99 < 150ms) and scaling systems to millions of events/day.
- Strong testing methodologies and mentorship experience.`,
  },
  {
    title: 'Staff Distributed Systems Architect',
    description: `Staff Architect needed to oversee multi-region cloud infrastructure and high-availability streaming data pipelines.
Requirements:
- 8+ years architecting fault-tolerant distributed systems in Golang, Rust, or Node.js.
- Production mastery over Kafka, gRPC, DynamoDB, Kubernetes, and Terraform.
- Deep understanding of consensus protocols, Raft, database sharding, and ACID isolation levels.
- Demonstrated technical leadership across cross-functional organizations.`,
  },
  {
    title: 'AI Full-Stack Platform Engineer',
    description: `Join our AI applications team deploying generative models and multi-agent workflows into enterprise web apps.
Requirements:
- Strong proficiency in Python, TypeScript, Next.js, and Vector Databases (Pinecone/pgvector).
- Experience integrating Gemini API, Claude, and OpenAI SDKs with structured JSON schemas.
- Understanding of embeddings, semantic search, evaluation harnesses, and low-latency token streaming.`,
  },
];

export const JobMatchView: React.FC = () => {
  const { currentAnalysis, runJobMatchAnalysis, setActiveView } = useResume();
  const [jobDescription, setJobDescription] = useState(SAMPLE_JOB_PRESETS[0].description);
  const [roleTitle, setRoleTitle] = useState(SAMPLE_JOB_PRESETS[0].title);
  const [isMatching, setIsMatching] = useState(false);

  const matchResult: JobMatchResult | undefined = currentAnalysis.jobMatch;

  const handleRunMatch = async () => {
    if (!jobDescription.trim()) return;
    setIsMatching(true);
    await runJobMatchAnalysis(jobDescription, roleTitle);
    setIsMatching(false);
  };

  const handleSelectPreset = (preset: typeof SAMPLE_JOB_PRESETS[0]) => {
    setRoleTitle(preset.title);
    setJobDescription(preset.description);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Semantic Job Alignment
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Job Description Matching
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Compare your resume directly against specific job requirements to reveal keyword fit and tailor your applications.
          </p>
        </div>

        {matchResult && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs self-start">
            <span className="text-neutral-500 font-mono">Current Fit:</span>
            <span className="font-heading font-bold text-emerald-400 font-mono">
              {matchResult.overallMatchScore}% Match
            </span>
          </div>
        )}
      </div>

      {/* Input Box with Presets */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-xs font-mono font-semibold text-white uppercase tracking-wider">
            Target Job Description
          </label>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-neutral-500 font-mono">Sample Specs:</span>
            {SAMPLE_JOB_PRESETS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectPreset(p)}
                className={`text-[11px] font-mono px-2 py-0.5 rounded border transition-colors ${
                  roleTitle === p.title
                    ? 'bg-white text-black font-semibold border-white'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border-neutral-800'
                }`}
              >
                Preset {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={6}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste full job description from LinkedIn, Indeed, Greenhouse, Lever..."
          className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-xs font-mono text-white focus:outline-none focus:border-white transition-colors leading-relaxed"
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
          <span className="text-[11px] text-neutral-500 font-mono">
            {jobDescription.length} characters parsed
          </span>
          <button
            id="btn-run-job-match"
            onClick={handleRunMatch}
            disabled={isMatching}
            className="w-full sm:w-auto py-2.5 px-6 bg-white hover:bg-neutral-200 text-black text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            {isMatching ? (
              <span className="inline-block animate-spin w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>Calculate Job Alignment</span>
          </button>
        </div>
      </div>

      {/* Match Results Display */}
      {matchResult && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Multi-Dimensional Fit Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Overall Match', score: matchResult.overallMatchScore, color: 'text-emerald-400' },
              { label: 'Keyword Density', score: matchResult.keywordMatchScore, color: 'text-white' },
              { label: 'Experience Depth', score: matchResult.experienceMatchScore, color: 'text-white' },
              { label: 'Skill Alignment', score: matchResult.skillsMatchScore, color: 'text-emerald-400' },
              { label: 'Project Proof', score: matchResult.projectMatchScore, color: 'text-white' },
              { label: 'Role Trajectory', score: matchResult.roleAlignmentScore, color: 'text-white' },
            ].map((metric, idx) => (
              <div key={idx} className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl text-center">
                <div className="text-[10px] font-mono uppercase text-neutral-500 mb-1 truncate">
                  {metric.label}
                </div>
                <div className={`text-2xl font-heading font-bold font-mono ${metric.color}`}>
                  {metric.score}%
                </div>
              </div>
            ))}
          </div>

          {/* Keywords Match vs Missing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Matching Keywords */}
            <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                    Matching Keywords ({matchResult.matchingKeywords.length})
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 font-semibold">ATS Passed</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {matchResult.matchingKeywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-emerald-950/30 border border-emerald-800/60 rounded text-xs text-emerald-300 font-mono"
                  >
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Keywords */}
            <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-400">
                  <XCircle className="w-4 h-4" />
                  <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
                    Missing Keywords ({matchResult.missingKeywords.length})
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-rose-400 font-semibold">Priority Fixes</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {matchResult.missingKeywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-rose-950/30 border border-rose-900/60 rounded text-xs text-rose-300 font-mono"
                  >
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Missing Experience & Recommended Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-3">
              <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                Missing Experience Signals
              </h3>
              <ul className="space-y-2 text-xs text-neutral-300">
                {matchResult.missingExperience.map((exp, idx) => (
                  <li key={idx} className="p-2.5 bg-neutral-900/80 rounded-lg border border-neutral-800 leading-relaxed">
                    • {exp}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-3">
              <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Recommended Adjustments (+14% potential gain)
              </h3>
              <ul className="space-y-2 text-xs text-neutral-300">
                {matchResult.recommendedChanges.map((rec, idx) => (
                  <li key={idx} className="p-2.5 bg-neutral-900/80 rounded-lg border border-neutral-800 leading-relaxed text-emerald-300 font-mono text-[11px]">
                    → {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Bridge to Cover Letter Studio */}
          <div className="p-6 bg-gradient-to-r from-neutral-950 via-sky-950/20 to-neutral-950 border border-sky-800/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-400" />
                <h4 className="text-sm font-heading font-bold text-white">Generate Tailored Cover Letter for this Job</h4>
              </div>
              <p className="text-xs text-neutral-400">
                Use Gemini 3.7 to weave your highest-scoring match points and metrics into a targeted letter for {roleTitle}.
              </p>
            </div>

            <button
              onClick={() => setActiveView('cover-letter')}
              className="px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md"
            >
              <span>Launch Cover Letter Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
