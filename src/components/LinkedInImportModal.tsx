import React, { useState, useEffect } from 'react';
import {
  X,
  Linkedin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Code2,
  FolderGit2,
  Check,
  RefreshCw,
  ExternalLink,
  Layers,
  ChevronRight,
  Filter,
  User,
  Sliders,
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { LinkedInParsedProfile } from '../types';

export const LinkedInImportModal: React.FC = () => {
  const {
    linkedInImportModalOpen,
    closeLinkedInImportModal,
    linkedInInitialUrl,
    fetchLinkedInProfile,
    applyLinkedInData,
    isImportingLinkedIn,
    currentAnalysis,
    user,
    setActiveView,
  } = useResume();

  const [urlInput, setUrlInput] = useState('');
  const [targetRoleInput, setTargetRoleInput] = useState('');
  const [parsedResult, setParsedResult] = useState<LinkedInParsedProfile | null>(null);
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([]);
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [activeTab, setActiveTab] = useState<'skills' | 'projects'>('skills');
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<string>('all');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (linkedInImportModalOpen) {
      setUrlInput(linkedInInitialUrl || (user?.linkedin ? `https://linkedin.com/in/${user.linkedin}` : ''));
      setTargetRoleInput(currentAnalysis?.targetRole || user?.targetRole || 'Senior Full-Stack Engineer');
      setErrorMsg(null);
    }
  }, [linkedInImportModalOpen, linkedInInitialUrl, currentAnalysis, user]);

  if (!linkedInImportModalOpen) return null;

  const sampleProfiles = [
    { handle: 'alex-mercer-tech', name: 'Alex Mercer', role: 'Staff Distributed Systems Engineer' },
    { handle: 'sarah-chen-ai', name: 'Sarah Chen', role: 'Senior AI/ML Platform Engineer' },
    { handle: 'marcus-vance-cloud', name: 'Marcus Vance', role: 'Principal Cloud & DevOps Architect' },
  ];

  const handleFetch = async (urlToUse?: string) => {
    const finalUrl = (urlToUse || urlInput).trim();
    if (!finalUrl) {
      setErrorMsg('Please enter a LinkedIn profile URL or public username handle.');
      return;
    }
    setErrorMsg(null);
    const data = await fetchLinkedInProfile(finalUrl, targetRoleInput);
    if (data) {
      setParsedResult(data);
      setSelectedSkillIds(data.extractedSkills.map((s) => s.id));
      setSelectedProjectIds(data.projects.map((p) => p.id));
    }
  };

  const handleToggleSkill = (id: string) => {
    setSelectedSkillIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleProject = (id: string) => {
    setSelectedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllSkills = () => {
    if (!parsedResult) return;
    if (selectedSkillIds.length === parsedResult.extractedSkills.length) {
      setSelectedSkillIds([]);
    } else {
      setSelectedSkillIds(parsedResult.extractedSkills.map((s) => s.id));
    }
  };

  const handleSelectAllProjects = () => {
    if (!parsedResult) return;
    if (selectedProjectIds.length === parsedResult.projects.length) {
      setSelectedProjectIds([]);
    } else {
      setSelectedProjectIds(parsedResult.projects.map((p) => p.id));
    }
  };

  const handleApplyAndClose = (destinationView: 'skills' | 'projects' | 'overview' = 'skills') => {
    if (!parsedResult) return;
    applyLinkedInData(parsedResult, selectedSkillIds, selectedProjectIds, importMode);
    closeLinkedInImportModal();
    setActiveView(destinationView);
  };

  const categories = parsedResult
    ? ['all', ...Array.from(new Set(parsedResult.extractedSkills.map((s) => s.category)))]
    : [];

  const filteredSkills = parsedResult
    ? skillCategoryFilter === 'all'
      ? parsedResult.extractedSkills
      : parsedResult.extractedSkills.filter((s) => s.category === skillCategoryFilter)
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-900/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0A66C2]/20 border border-[#0A66C2]/40 flex items-center justify-center text-[#0A66C2]">
              <Linkedin className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white tracking-tight">
                  LinkedIn Professional Profile Ingestion
                </h2>
                <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  AI Grounded
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Directly parse public profile data to automatically populate Skills & Projects
              </p>
            </div>
          </div>
          <button
            onClick={closeLinkedInImportModal}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!parsedResult ? (
            /* Input & Fetch Screen */
            <div className="space-y-6 max-w-2xl mx-auto py-4">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A66C2]/20 to-neutral-900 border border-[#0A66C2]/30 text-[#0A66C2] mb-1">
                  <Linkedin className="w-7 h-7 fill-current" />
                </div>
                <h3 className="text-lg font-bold text-white">Import from Public LinkedIn Profile</h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto">
                  Provide your public profile URL or handle. Our intelligent parser will extract endorsed technical skills,
                  categorize competencies, and evaluate key engineering projects.
                </p>
              </div>

              {/* URL & Target Role Inputs */}
              <div className="space-y-4 bg-neutral-900/50 p-5 rounded-xl border border-neutral-800">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300 mb-1.5">
                    LinkedIn Profile URL or Handle
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={urlInput}
                      onChange={(e) => {
                        setUrlInput(e.target.value);
                        setErrorMsg(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleFetch();
                      }}
                      placeholder="https://www.linkedin.com/in/alex-mercer or alex-mercer"
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2] transition-colors font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300 mb-1.5">
                    Target Role Context (Optional)
                  </label>
                  <input
                    type="text"
                    value={targetRoleInput}
                    onChange={(e) => setTargetRoleInput(e.target.value)}
                    placeholder="e.g. Senior Full-Stack Engineer, Staff Cloud Architect"
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-950/40 border border-red-800/60 rounded-lg flex items-center gap-2 text-red-300 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  onClick={() => handleFetch()}
                  disabled={isImportingLinkedIn}
                  className="w-full py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-[#0A66C2]/20"
                >
                  {isImportingLinkedIn ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Ingesting & Parsing Profile Data...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Fetch & Extract Professional Data</span>
                    </>
                  )}
                </button>
              </div>

              {/* Sample Profiles for Instant Testing */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                  Or test with sample verified profiles:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {sampleProfiles.map((sample) => (
                    <button
                      key={sample.handle}
                      onClick={() => {
                        setUrlInput(`https://linkedin.com/in/${sample.handle}`);
                        setTargetRoleInput(sample.role);
                        handleFetch(`https://linkedin.com/in/${sample.handle}`);
                      }}
                      className="p-3 bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 hover:border-[#0A66C2]/50 rounded-xl text-left transition-all group cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-white group-hover:text-[#0A66C2] transition-colors">
                          {sample.name}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
                      </div>
                      <div className="text-[10px] text-neutral-400 line-clamp-1">{sample.role}</div>
                      <div className="text-[9px] font-mono text-neutral-600 mt-1">in/{sample.handle}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-neutral-900 text-xs text-neutral-400">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-neutral-200">Skills Section:</strong> Extracts granular categorized skills,
                    proficiency levels, and endorsement detection tags.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-neutral-200">Projects Section:</strong> Reconstructs technical architecture,
                    key contributions, complexity metrics, and impact.
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Data Review & Selection Screen */
            <div className="space-y-6">
              {/* Candidate Info Banner */}
              <div className="p-4 bg-gradient-to-r from-neutral-900 via-neutral-900 to-[#0A66C2]/10 border border-neutral-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center text-white font-bold text-base shrink-0">
                    <User className="w-6 h-6 text-neutral-300" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-white">{parsedResult.candidate.name}</h3>
                      <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
                        Profile Verified
                      </span>
                    </div>
                    <p className="text-xs text-neutral-300 font-medium">{parsedResult.candidate.headline}</p>
                    <div className="text-[10px] text-neutral-500 font-mono mt-0.5">
                      {parsedResult.candidate.location} • {parsedResult.candidate.connections || '500+ connections'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setParsedResult(null);
                    }}
                    className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs text-neutral-300 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Change Profile</span>
                  </button>
                </div>
              </div>

              {/* Ingestion Summary Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-neutral-400">Total Skills Found</div>
                  <div className="text-xl font-bold text-white mt-0.5">{parsedResult.extractedSkills.length}</div>
                  <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                    {selectedSkillIds.length} Selected
                  </div>
                </div>
                <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-neutral-400">Evaluated Projects</div>
                  <div className="text-xl font-bold text-white mt-0.5">{parsedResult.projects.length}</div>
                  <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                    {selectedProjectIds.length} Selected
                  </div>
                </div>
                <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-neutral-400">Skill Categories</div>
                  <div className="text-xl font-bold text-white mt-0.5">{parsedResult.skillsGrouped.length}</div>
                  <div className="text-[10px] text-neutral-500 font-mono mt-0.5">Auto-Organized</div>
                </div>
                <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-neutral-400">Import Mode</div>
                  <div className="flex items-center gap-1 mt-1">
                    <button
                      onClick={() => setImportMode('merge')}
                      className={`px-2 py-0.5 text-[10px] rounded cursor-pointer transition-colors ${
                        importMode === 'merge'
                          ? 'bg-blue-600 text-white font-bold'
                          : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Merge
                    </button>
                    <button
                      onClick={() => setImportMode('replace')}
                      className={`px-2 py-0.5 text-[10px] rounded cursor-pointer transition-colors ${
                        importMode === 'replace'
                          ? 'bg-amber-600 text-white font-bold'
                          : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Replace
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabs: Skills vs Projects */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveTab('skills')}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
                        activeTab === 'skills'
                          ? 'bg-white text-black shadow'
                          : 'bg-neutral-900 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Code2 className="w-4 h-4" />
                      <span>Skills Breakdown ({parsedResult.extractedSkills.length})</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('projects')}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
                        activeTab === 'projects'
                          ? 'bg-white text-black shadow'
                          : 'bg-neutral-900 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <FolderGit2 className="w-4 h-4" />
                      <span>Evaluated Projects ({parsedResult.projects.length})</span>
                    </button>
                  </div>

                  {activeTab === 'skills' ? (
                    <button
                      onClick={handleSelectAllSkills}
                      className="text-xs font-mono text-blue-400 hover:underline cursor-pointer"
                    >
                      {selectedSkillIds.length === parsedResult.extractedSkills.length
                        ? 'Deselect All'
                        : 'Select All Skills'}
                    </button>
                  ) : (
                    <button
                      onClick={handleSelectAllProjects}
                      className="text-xs font-mono text-blue-400 hover:underline cursor-pointer"
                    >
                      {selectedProjectIds.length === parsedResult.projects.length
                        ? 'Deselect All'
                        : 'Select All Projects'}
                    </button>
                  )}
                </div>

                {/* Tab: Skills Breakdown */}
                {activeTab === 'skills' && (
                  <div className="space-y-4">
                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase mr-1 flex items-center gap-1">
                        <Filter className="w-3 h-3" /> Filter:
                      </span>
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSkillCategoryFilter(cat)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                            skillCategoryFilter === cat
                              ? 'bg-blue-600 text-white font-bold'
                              : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white border border-neutral-800'
                          }`}
                        >
                          {cat === 'all' ? 'All Categories' : cat}
                        </button>
                      ))}
                    </div>

                    {/* Skill Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-80 overflow-y-auto pr-1">
                      {filteredSkills.map((skill) => {
                        const isSelected = selectedSkillIds.includes(skill.id);
                        return (
                          <div
                            key={skill.id}
                            onClick={() => handleToggleSkill(skill.id)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer select-none flex items-start justify-between gap-2 ${
                              isSelected
                                ? 'bg-neutral-900/90 border-blue-500/60 shadow-sm'
                                : 'bg-neutral-950 border-neutral-800/80 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-white">{skill.name}</span>
                                <span
                                  className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                                    skill.proficiency === 'Expert'
                                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/30'
                                      : 'bg-blue-950 text-blue-400 border border-blue-800/30'
                                  }`}
                                >
                                  {skill.proficiency}
                                </span>
                              </div>
                              <div className="text-[10px] text-neutral-400">{skill.category}</div>
                              {skill.detectedIn && (
                                <div className="text-[9px] font-mono text-neutral-500 line-clamp-1">
                                  {skill.detectedIn.join(' • ')}
                                </div>
                              )}
                            </div>

                            <div
                              className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 transition-colors ${
                                isSelected
                                  ? 'bg-blue-600 border-blue-500 text-white'
                                  : 'bg-neutral-900 border-neutral-700 text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Tab: Evaluated Projects */}
                {activeTab === 'projects' && (
                  <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                    {parsedResult.projects.map((proj) => {
                      const isSelected = selectedProjectIds.includes(proj.id);
                      return (
                        <div
                          key={proj.id}
                          onClick={() => handleToggleProject(proj.id)}
                          className={`p-4 rounded-xl border transition-all cursor-pointer select-none space-y-2.5 ${
                            isSelected
                              ? 'bg-neutral-900/90 border-blue-500/60 shadow-md'
                              : 'bg-neutral-950 border-neutral-800/80 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-white">{proj.title || proj.projectName}</h4>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800/40">
                                  Score: {proj.score}/100
                                </span>
                              </div>
                              <p className="text-xs text-neutral-300 mt-1 font-medium">{proj.technicalDepth}</p>
                            </div>

                            <div
                              className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 transition-colors ${
                                isSelected
                                  ? 'bg-blue-600 border-blue-500 text-white'
                                  : 'bg-neutral-900 border-neutral-700 text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          </div>

                          <div className="text-xs text-neutral-400 leading-relaxed bg-neutral-950 p-2.5 rounded-lg border border-neutral-800/60">
                            <strong className="text-neutral-300">Problem Solved:</strong> {proj.problemSolved}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <div className="flex flex-wrap gap-1.5">
                              {proj.technologies?.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-0.5 bg-neutral-800 text-neutral-300 font-mono text-[10px] rounded"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            {proj.resultsAndMetrics && (
                              <span className="text-[10px] font-mono text-emerald-400 font-bold">
                                {proj.resultsAndMetrics}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {parsedResult && (
          <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-900/60 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-neutral-400">
              Selected: <strong className="text-white">{selectedSkillIds.length}</strong> Skills and{' '}
              <strong className="text-white">{selectedProjectIds.length}</strong> Projects ({importMode} mode)
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => handleApplyAndClose('skills')}
                disabled={selectedSkillIds.length === 0 && selectedProjectIds.length === 0}
                className="flex-1 sm:flex-initial px-4 py-2.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>Populate & Open Skills</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleApplyAndClose('projects')}
                disabled={selectedSkillIds.length === 0 && selectedProjectIds.length === 0}
                className="flex-1 sm:flex-initial px-4 py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>Populate & Open Projects</span>
                <FolderGit2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
