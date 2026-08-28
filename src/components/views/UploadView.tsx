import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Play,
  ArrowRight,
  ShieldCheck,
  FileCode,
  Layers,
  Linkedin,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { SAMPLE_RESUME_TEXT } from '../../data/sampleResume';

export const UploadView: React.FC = () => {
  const {
    analyzeResumeText,
    analyzeUploadedFile,
    isAnalyzing,
    analysisStep,
    analysisProgress,
    loadSampleResume,
    openLinkedInImportModal,
    user,
  } = useResume();

  const [mode, setMode] = useState<'upload' | 'paste'>('upload');
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState('');
  const [targetRole, setTargetRole] = useState(user?.targetRole || 'Senior Full-Stack Engineer');
  const [error, setError] = useState('');
  const [quickLinkedInUrl, setQuickLinkedInUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const rolePresets = [
    'Senior Full-Stack Engineer',
    'Staff Backend Architect',
    'AI / Machine Learning Engineer',
    'Engineering Manager / Lead',
    'Frontend Platform Architect',
  ];

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    setError('');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      validateAndSetFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    const validExtensions = ['.pdf', '.docx', '.txt'];
    const fileName = file.name.toLowerCase();
    const isValid = validExtensions.some((ext) => fileName.endsWith(ext));

    if (!isValid) {
      setError('Please upload a valid PDF, DOCX, or TXT file.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File exceeds 10MB limit. Please upload a smaller document.');
      return;
    }

    setSelectedFile(file);
  };

  const handleStartAnalysis = async () => {
    setError('');
    if (mode === 'upload') {
      if (!selectedFile) {
        setError('Please drop or select a resume file first.');
        return;
      }
      await analyzeUploadedFile(selectedFile, targetRole);
    } else {
      if (!pastedText.trim() || pastedText.length < 50) {
        setError('Please paste at least 50 characters of resume text.');
        return;
      }
      await analyzeResumeText(pastedText, targetRole, 'Pasted_Resume.txt');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-neutral-400 font-mono mb-3">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>Multi-Vector AI Parsing Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
          Analyze Your Resume
        </h1>
        <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
          Upload your document to generate an in-depth score, detect ATS vulnerabilities, identify skill gaps, and receive precision bullet improvements.
        </p>
      </div>

      {/* Target Role Selector */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-3">
        <label className="block text-xs font-semibold text-white uppercase tracking-wider font-mono">
          Target Role or Title
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g. Senior Full-Stack Engineer"
            className="flex-1 bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white transition-colors"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] text-neutral-500 font-mono">Presets:</span>
          {rolePresets.map((preset) => (
            <button
              key={preset}
              onClick={() => setTargetRole(preset)}
              className={`px-2.5 py-1 rounded text-xs transition-colors font-mono ${
                targetRole === preset
                  ? 'bg-white text-black font-semibold'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Upload Box / Tabs */}
      <div className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-xl space-y-6">
        {/* Toggle Mode */}
        <div className="flex border-b border-neutral-900 pb-4">
          <button
            onClick={() => setMode('upload')}
            className={`flex items-center gap-2 pb-2 px-4 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 -mb-[17px] ${
              mode === 'upload'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            Upload Document (PDF, DOCX, TXT)
          </button>
          <button
            onClick={() => setMode('paste')}
            className={`flex items-center gap-2 pb-2 px-4 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 -mb-[17px] ${
              mode === 'paste'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <FileCode className="w-4 h-4" />
            Paste Plain Text
          </button>
        </div>

        {/* Upload Mode UI */}
        {mode === 'upload' ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-10 sm:p-14 text-center cursor-pointer transition-all duration-200 ${
              dragOver
                ? 'border-white bg-neutral-900/60 scale-[0.99]'
                : 'border-neutral-800 bg-neutral-900/30 hover:border-neutral-600 hover:bg-neutral-900/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-neutral-800 mx-auto flex items-center justify-center mb-4">
              <UploadCloud className="w-7 h-7 text-white" />
            </div>

            {selectedFile ? (
              <div className="space-y-1">
                <div className="text-base font-semibold text-white flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  {selectedFile.name}
                </div>
                <div className="text-xs text-neutral-400 font-mono">
                  {(selectedFile.size / 1024).toFixed(1)} KB • Ready to analyze
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="text-sm font-semibold text-white">
                  Drag and drop your resume file here, or browse
                </div>
                <div className="text-xs text-neutral-500 font-mono">
                  Supports PDF, DOCX, TXT • Max 10MB
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <textarea
              rows={12}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste your full resume text here (experience, skills, education, summary)..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-xs font-mono text-white focus:outline-none focus:border-white transition-colors"
            />
            <div className="flex justify-between text-[11px] text-neutral-500 font-mono">
              <span>{pastedText.length} characters</span>
              <button
                onClick={() => setPastedText(SAMPLE_RESUME_TEXT)}
                className="text-neutral-400 hover:text-white underline"
              >
                Insert Sample Resume Text
              </button>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="p-3 bg-rose-950/40 border border-rose-900 text-rose-400 text-xs rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Progress indicator during analysis */}
        {isAnalyzing ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-neutral-900 border border-neutral-800 rounded-xl space-y-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-neutral-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                {analysisStep}
              </span>
              <span className="font-mono font-bold text-white">{analysisProgress}%</span>
            </div>

            <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden">
              <motion.div
                className="bg-white h-full rounded-full"
                animate={{ width: `${analysisProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-neutral-400" />
              <span>Private & confidential document parsing</span>
            </div>

            <button
              id="btn-run-analysis"
              onClick={handleStartAnalysis}
              className="w-full sm:w-auto py-3 px-8 bg-white hover:bg-neutral-200 text-black font-bold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              <span>Run Deep AI Analysis</span>
            </button>
          </div>
        )}
      </div>

      {/* LinkedIn Profile Ingestion Card */}
      <div className="p-6 bg-gradient-to-r from-neutral-950 via-neutral-950 to-[#0A66C2]/10 border border-neutral-800 rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0A66C2]/20 border border-[#0A66C2]/40 flex items-center justify-center text-[#0A66C2] shrink-0">
            <Linkedin className="w-5 h-5 fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">Import Data from Public LinkedIn Profile</span>
              <span className="px-2 py-0.2 text-[9px] font-mono rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Skills & Projects
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Input your public profile URL or handle to automatically extract and populate technical skills and projects.
            </p>
          </div>
        </div>

        <button
          onClick={() => openLinkedInImportModal()}
          className="py-2.5 px-4 bg-[#0A66C2] hover:bg-[#004182] text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md shadow-[#0A66C2]/20 cursor-pointer shrink-0"
        >
          <Linkedin className="w-4 h-4 fill-current" />
          <span>Launch LinkedIn Ingestion</span>
        </button>
      </div>

      {/* Quick Demo Preload */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-white">Want to explore instantly without uploading?</div>
          <div className="text-xs text-neutral-400 mt-0.5">
            Load our curated Senior Full-Stack Engineer sample resume (Alex Mercer).
          </div>
        </div>
        <button
          onClick={loadSampleResume}
          className="py-2 px-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <Play className="w-3.5 h-3.5 text-emerald-400" />
          <span>Load Sample Resume</span>
        </button>
      </div>
    </div>
  );
};
