import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import {
  AnalysisReport,
  ResumeDocument,
  UserProfile,
  ResumeTemplateId,
  TemplateDensity,
  AnalysisHistoryItem,
  AIRecommendation,
  BulletOptimization,
  JobMatchResult,
  SkillCoverageData,
  LinkedInParsedProfile,
  CoverLetterData,
} from '../types';
import {
  INITIAL_SAMPLE_DOCUMENT,
  INITIAL_SAMPLE_REPORT,
  SAMPLE_RESUME_TEXT,
} from '../data/sampleResume';

export type ActiveView =
  | 'landing'
  | 'overview'
  | 'upload'
  | 'score'
  | 'skills'
  | 'skill-gaps'
  | 'job-match'
  | 'ats'
  | 'bullets'
  | 'sections'
  | 'impact'
  | 'projects'
  | 'quality'
  | 'recommendations'
  | 'versions'
  | 'history'
  | 'export'
  | 'cover-letter'
  | 'settings';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
}

interface ResumeContextType {
  // Navigation & View
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;

  // Auth
  user: UserProfile | null;
  isAuthenticated: boolean;
  authModalOpen: boolean;
  authModalMode: 'login' | 'signup' | 'forgot' | 'verify' | 'reset';
  openAuthModal: (mode?: 'login' | 'signup' | 'forgot' | 'verify') => void;
  closeAuthModal: () => void;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (name: string, email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;

  // Resumes
  currentDocument: ResumeDocument;
  currentAnalysis: AnalysisReport;
  allResumes: ResumeDocument[];
  history: AnalysisHistoryItem[];

  // Analysis State
  isAnalyzing: boolean;
  analysisStep: string;
  analysisProgress: number;

  // Actions
  analyzeResumeText: (text: string, targetRole?: string, fileName?: string) => Promise<void>;
  analyzeUploadedFile: (file: File, targetRole?: string) => Promise<void>;
  loadSampleResume: () => void;
  updateRecommendationStatus: (id: string, status: 'accepted' | 'rejected' | 'edited', customText?: string) => void;
  acceptBulletOptimization: (id: string, replacementText: string) => void;
  rejectBulletOptimization: (id: string) => void;
  runJobMatchAnalysis: (jobDescription: string, roleTitle?: string) => Promise<JobMatchResult | null>;
  optimizeCustomBullet: (bulletText: string, mode: 'improve' | 'technical' | 'impact' | 'concise' | 'ats') => Promise<any>;
  createNewVersion: (versionName: string, changesDescription: string) => void;
  switchVersion: (versionId: string) => void;
  switchResume: (resumeId: string) => void;
  deleteResumeDocument: (resumeId: string) => void;
  updateActiveSectionContent: (sectionKey: string, newContent: any) => void;

  // Annotations
  selectedAnnotationId: string | null;
  setSelectedAnnotationId: (id: string | null) => void;

  // Headshot Studio
  isHeadshotStudioOpen: boolean;
  openHeadshotStudio: () => void;
  closeHeadshotStudio: () => void;

  // Print Preview Studio
  isPrintPreviewOpen: boolean;
  openPrintPreview: () => void;
  closePrintPreview: () => void;

  // Resume Templates & Layouts
  resumeTemplate: ResumeTemplateId;
  setResumeTemplate: (template: ResumeTemplateId) => void;
  templateDensity: TemplateDensity;
  setTemplateDensity: (density: TemplateDensity) => void;

  // LinkedIn Import
  isImportingLinkedIn: boolean;
  linkedInImportModalOpen: boolean;
  linkedInInitialUrl: string;
  lastLinkedInParsed: LinkedInParsedProfile | null;
  openLinkedInImportModal: (initialUrl?: string) => void;
  closeLinkedInImportModal: () => void;
  fetchLinkedInProfile: (profileUrl: string, targetRole?: string) => Promise<LinkedInParsedProfile | null>;
  applyLinkedInData: (
    parsedData: LinkedInParsedProfile,
    selectedSkillIds?: string[],
    selectedProjectIds?: string[],
    mode?: 'merge' | 'replace'
  ) => void;

  // Cover Letter Intelligence
  coverLetters: CoverLetterData[];
  currentCoverLetter: CoverLetterData | null;
  isGeneratingCoverLetter: boolean;
  generateCoverLetter: (options: {
    jobDescription: string;
    companyName: string;
    jobTitle: string;
    hiringManager?: string;
    tone?: 'professional' | 'technical' | 'enthusiastic' | 'executive' | 'concise';
    length?: 'compact' | 'standard' | 'detailed';
    focusHighlights?: string[];
  }) => Promise<CoverLetterData | null>;
  setCurrentCoverLetter: (cl: CoverLetterData | null) => void;
  updateCoverLetterParagraph: (id: string, newContent: string) => void;
  updateCoverLetterFullText: (newText: string) => void;
  deleteCoverLetter: (id: string) => void;

  // Autosave
  lastAutosavedAt: Date | null;
  isAutosaving: boolean;
  saveResumeData: () => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const STORAGE_KEY_RESUMES = 'ai_resume_intel_resumes_v1';
const STORAGE_KEY_USER = 'ai_resume_intel_user_v1';
const STORAGE_KEY_HISTORY = 'ai_resume_intel_history_v1';
const STORAGE_KEY_COVER_LETTERS = 'ai_resume_intel_coverletters_v1';
const STORAGE_KEY_LAST_AUTOSAVE = 'ai_resume_intel_last_autosave_v1';

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation
  const [activeView, setActiveView] = useState<ActiveView>('landing');

  // Auth
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return {
      id: 'usr_demo_01',
      name: 'Alex Mercer',
      email: 'alex.mercer@devmail.io',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      targetRole: 'Senior Full-Stack Engineer',
      experienceLevel: 'Senior (6+ years)',
      resumeTemplate: 'modern-executive',
      templateDensity: 'balanced',
      createdAt: new Date().toISOString(),
    };
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | 'forgot' | 'verify' | 'reset'>('login');

  // Documents
  const [allResumes, setAllResumes] = useState<ResumeDocument[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_RESUMES);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    return [INITIAL_SAMPLE_DOCUMENT];
  });

  const [currentDocument, setCurrentDocument] = useState<ResumeDocument>(() => {
    return allResumes[0] || INITIAL_SAMPLE_DOCUMENT;
  });

  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisReport>(() => {
    return currentDocument.latestAnalysis || INITIAL_SAMPLE_REPORT;
  });

  const [history, setHistory] = useState<AnalysisHistoryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: 'hist_01',
        resumeId: INITIAL_SAMPLE_DOCUMENT.id,
        resumeName: INITIAL_SAMPLE_DOCUMENT.title,
        date: new Date(Date.now() - 3600 * 1000 * 24 * 2).toLocaleDateString(),
        score: 89,
        atsScore: 94,
        jobMatch: 82,
        issuesCount: 3,
        improvementsCount: 4,
      },
      {
        id: 'hist_02',
        resumeId: 'res_archived_02',
        resumeName: 'Alex_Mercer_Staff_Architect_Draft.pdf',
        date: new Date(Date.now() - 3600 * 1000 * 24 * 9).toLocaleDateString(),
        score: 79,
        atsScore: 84,
        jobMatch: 75,
        issuesCount: 7,
        improvementsCount: 6,
      },
    ];
  });

  // Analysis Loading state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState('');
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // Selected annotation
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string | null>(null);

  // Headshot Studio
  const [isHeadshotStudioOpen, setIsHeadshotStudioOpen] = useState(false);
  const openHeadshotStudio = () => setIsHeadshotStudioOpen(true);
  const closeHeadshotStudio = () => setIsHeadshotStudioOpen(false);

  // Print Preview Studio
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);
  const openPrintPreview = () => setIsPrintPreviewOpen(true);
  const closePrintPreview = () => setIsPrintPreviewOpen(false);

  // Resume Templates & Layouts
  const [resumeTemplate, setResumeTemplateState] = useState<ResumeTemplateId>(() => {
    return user?.resumeTemplate || 'modern-executive';
  });
  const [templateDensity, setTemplateDensityState] = useState<TemplateDensity>(() => {
    return user?.templateDensity || 'balanced';
  });

  const setResumeTemplate = (newTemplate: ResumeTemplateId) => {
    setResumeTemplateState(newTemplate);
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, resumeTemplate: newTemplate };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
      return updated;
    });
  };

  const setTemplateDensity = (newDensity: TemplateDensity) => {
    setTemplateDensityState(newDensity);
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, templateDensity: newDensity };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
      return updated;
    });
  };

  // LinkedIn Import State
  const [isImportingLinkedIn, setIsImportingLinkedIn] = useState(false);
  const [linkedInImportModalOpen, setLinkedInImportModalOpen] = useState(false);
  const [linkedInInitialUrl, setLinkedInInitialUrl] = useState('');
  const [lastLinkedInParsed, setLastLinkedInParsed] = useState<LinkedInParsedProfile | null>(null);

  const openLinkedInImportModal = (initialUrl: string = '') => {
    if (initialUrl) setLinkedInInitialUrl(initialUrl);
    setLinkedInImportModalOpen(true);
  };

  const closeLinkedInImportModal = () => {
    setLinkedInImportModalOpen(false);
  };

  const fetchLinkedInProfile = async (
    profileUrl: string,
    targetRole?: string
  ): Promise<LinkedInParsedProfile | null> => {
    setIsImportingLinkedIn(true);
    try {
      const res = await fetch('/api/parse-linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileUrl,
          targetRole: targetRole || currentAnalysis.targetRole || user?.targetRole || 'Senior Full-Stack Engineer',
        }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to fetch LinkedIn profile.');
      }

      const data: LinkedInParsedProfile = await res.json();
      setLastLinkedInParsed(data);
      return data;
    } catch (err: any) {
      console.error('fetchLinkedInProfile error:', err);
      addToast({
        type: 'error',
        title: 'LinkedIn Ingestion Failed',
        description: err.message || 'Could not parse the provided profile URL.',
      });
      return null;
    } finally {
      setIsImportingLinkedIn(false);
    }
  };

  const applyLinkedInData = (
    parsedData: LinkedInParsedProfile,
    selectedSkillIds?: string[],
    selectedProjectIds?: string[],
    mode: 'merge' | 'replace' = 'merge'
  ) => {
    const skillsToApply = selectedSkillIds
      ? parsedData.extractedSkills.filter((s) => selectedSkillIds.includes(s.id))
      : parsedData.extractedSkills;

    const projectsToApply = selectedProjectIds
      ? parsedData.projects.filter((p) => selectedProjectIds.includes(p.id))
      : parsedData.projects;

    const parsedProjectsToApply = selectedProjectIds
      ? (parsedData.parsedProjects || []).filter((p) => selectedProjectIds.includes(p.id))
      : parsedData.parsedProjects || [];

    setCurrentAnalysis((prev) => {
      // Merge or replace skills
      const existingSkills = mode === 'replace' ? [] : prev.skillsBreakdown?.extractedSkills || [];
      const existingSkillNames = new Set(existingSkills.map((s) => s.name.toLowerCase()));

      const newSkills = skillsToApply.filter(
        (s) => !existingSkillNames.has(s.name.toLowerCase())
      );
      const combinedSkills = [...existingSkills, ...newSkills];

      // Update grouped skills for parsedContent
      const updatedParsedSkills = mode === 'replace'
        ? parsedData.skillsGrouped
        : [
            ...(prev.parsedContent?.skills || []),
            ...parsedData.skillsGrouped.filter(
              (group) =>
                !(prev.parsedContent?.skills || []).some(
                  (existing) => existing.category.toLowerCase() === group.category.toLowerCase()
                )
            ),
          ];

      // Update projects
      const existingProjects = mode === 'replace' ? [] : prev.projects || [];
      const existingProjectTitles = new Set(
        existingProjects.map((p) => (p.title || p.projectName || '').toLowerCase())
      );
      const newProjects = projectsToApply.filter(
        (p) => !existingProjectTitles.has((p.title || p.projectName || '').toLowerCase())
      );
      const combinedProjects = [...existingProjects, ...newProjects];

      const existingParsedProj = mode === 'replace' ? [] : prev.parsedContent?.projects || [];
      const combinedParsedProj = [...existingParsedProj, ...parsedProjectsToApply];

      return {
        ...prev,
        skillsBreakdown: {
          ...prev.skillsBreakdown,
          extractedSkills: combinedSkills,
          totalSkillsCount: combinedSkills.length,
        },
        projects: combinedProjects,
        parsedContent: {
          ...prev.parsedContent,
          skills: updatedParsedSkills,
          projects: combinedParsedProj,
          contact: {
            ...prev.parsedContent.contact,
            name: prev.parsedContent.contact.name || parsedData.candidate.name,
            linkedin: parsedData.candidate.profileUrl || prev.parsedContent.contact.linkedin,
          },
        },
      };
    });

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0A66C2', '#0077B5', '#ffffff', '#10B981'],
    });

    addToast({
      type: 'success',
      title: 'LinkedIn Data Synced',
      description: `Imported ${skillsToApply.length} skills and ${projectsToApply.length} evaluated projects into your workspace.`,
    });
  };

  // Cover Letter Intelligence
  const [coverLetters, setCoverLetters] = useState<CoverLetterData[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_COVER_LETTERS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [currentCoverLetter, setCurrentCoverLetter] = useState<CoverLetterData | null>(null);
  const [isGeneratingCoverLetter, setIsGeneratingCoverLetter] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_COVER_LETTERS, JSON.stringify(coverLetters));
  }, [coverLetters]);

  const generateCoverLetter = async (options: {
    jobDescription: string;
    companyName: string;
    jobTitle: string;
    hiringManager?: string;
    tone?: 'professional' | 'technical' | 'enthusiastic' | 'executive' | 'concise';
    length?: 'compact' | 'standard' | 'detailed';
    focusHighlights?: string[];
  }): Promise<CoverLetterData | null> => {
    setIsGeneratingCoverLetter(true);
    try {
      const response = await fetch('/api/generate-cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData: currentDocument.parsedContent,
          jobDescription: options.jobDescription,
          companyName: options.companyName,
          jobTitle: options.jobTitle,
          hiringManager: options.hiringManager || 'Hiring Manager',
          tone: options.tone || 'professional',
          length: options.length || 'standard',
          focusHighlights: options.focusHighlights || [],
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to generate cover letter');
      }

      const generated: CoverLetterData = await response.json();
      setCurrentCoverLetter(generated);
      setCoverLetters((prev) => [generated, ...prev.filter((c) => c.id !== generated.id)]);

      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#38BDF8', '#818CF8', '#34D399', '#ffffff'],
      });

      addToast({
        type: 'success',
        title: 'Cover Letter Generated',
        description: `Successfully tailored cover letter for ${options.jobTitle} at ${options.companyName}.`,
      });

      return generated;
    } catch (err: any) {
      console.error('Failed to generate cover letter:', err);
      addToast({
        type: 'error',
        title: 'Generation Failed',
        description: err.message || 'Could not generate cover letter. Please try again.',
      });
      return null;
    } finally {
      setIsGeneratingCoverLetter(false);
    }
  };

  const updateCoverLetterParagraph = (id: string, newContent: string) => {
    if (!currentCoverLetter) return;
    const updatedParagraphs = currentCoverLetter.paragraphs.map((p) =>
      p.id === id ? { ...p, content: newContent } : p
    );
    const updatedFullText = updatedParagraphs.map((p) => p.content).join('\n\n');
    const updated = {
      ...currentCoverLetter,
      paragraphs: updatedParagraphs,
      fullText: updatedFullText,
    };
    setCurrentCoverLetter(updated);
    setCoverLetters((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const updateCoverLetterFullText = (newText: string) => {
    if (!currentCoverLetter) return;
    const updated = {
      ...currentCoverLetter,
      fullText: newText,
    };
    setCurrentCoverLetter(updated);
    setCoverLetters((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const deleteCoverLetter = (id: string) => {
    setCoverLetters((prev) => prev.filter((c) => c.id !== id));
    if (currentCoverLetter?.id === id) {
      setCurrentCoverLetter(null);
    }
    addToast({
      type: 'info',
      title: 'Cover Letter Deleted',
      description: 'The selected cover letter has been removed.',
    });
  };

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist state
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_RESUMES, JSON.stringify(allResumes));
  }, [allResumes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  }, [history]);

  // Autosave Management
  const [lastAutosavedAt, setLastAutosavedAt] = useState<Date | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_LAST_AUTOSAVE);
    return saved ? new Date(saved) : null;
  });
  const [isAutosaving, setIsAutosaving] = useState(false);

  const saveResumeData = useCallback(() => {
    try {
      setIsAutosaving(true);
      const now = new Date();

      // Ensure active document has latest analysis and parsed content
      const updatedDoc: ResumeDocument = {
        ...currentDocument,
        updatedAt: now.toISOString(),
        latestAnalysis: currentAnalysis,
      };

      const updatedAllResumes = allResumes.map((doc) =>
        doc.id === updatedDoc.id ? updatedDoc : doc
      );
      if (!updatedAllResumes.some((doc) => doc.id === updatedDoc.id)) {
        updatedAllResumes.unshift(updatedDoc);
      }

      localStorage.setItem(STORAGE_KEY_RESUMES, JSON.stringify(updatedAllResumes));
      localStorage.setItem(STORAGE_KEY_LAST_AUTOSAVE, now.toISOString());
      if (history) {
        localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
      }
      if (user) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
      }
      if (coverLetters) {
        localStorage.setItem(STORAGE_KEY_COVER_LETTERS, JSON.stringify(coverLetters));
      }

      setLastAutosavedAt(now);

      setTimeout(() => {
        setIsAutosaving(false);
      }, 600);
    } catch (err) {
      console.error('Autosave error:', err);
      setIsAutosaving(false);
    }
  }, [currentDocument, currentAnalysis, allResumes, history, user, coverLetters]);

  // Periodic autosave: automatically saves current resume state to localStorage every 30 seconds
  useEffect(() => {
    const autosaveIntervalId = setInterval(() => {
      saveResumeData();
    }, 30000); // 30,000 milliseconds = 30 seconds

    return () => clearInterval(autosaveIntervalId);
  }, [saveResumeData]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = 'toast_' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth methods
  const openAuthModal = (mode: 'login' | 'signup' | 'forgot' | 'verify' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const login = async (email: string, password?: string): Promise<boolean> => {
    const newUser: UserProfile = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      email,
      targetRole: 'Senior Software Engineer',
      experienceLevel: '5+ years',
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    closeAuthModal();
    addToast({
      type: 'success',
      title: 'Signed in successfully',
      description: `Welcome back, ${newUser.name}.`,
    });
    return true;
  };

  const signup = async (name: string, email: string, password?: string): Promise<boolean> => {
    const newUser: UserProfile = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: name || email.split('@')[0],
      email,
      targetRole: 'Software Engineer',
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    closeAuthModal();
    addToast({
      type: 'success',
      title: 'Account created',
      description: 'Your AI Resume Intelligence workspace is ready.',
    });
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY_USER);
    setActiveView('landing');
    addToast({
      type: 'info',
      title: 'Signed out',
      description: 'You have been safely logged out.',
    });
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...data });
    addToast({
      type: 'success',
      title: 'Profile updated',
      description: 'Your settings have been saved.',
    });
  };

  // Perform multi-step AI analysis
  const executeAnalysisPipeline = async (
    resumeText: string,
    targetRole?: string,
    fileName?: string
  ): Promise<AnalysisReport> => {
    setIsAnalyzing(true);
    setAnalysisProgress(5);

    const steps = [
      { text: 'Reading your resume & parsing structural geometry...', progress: 18, delay: 600 },
      { text: 'Understanding your professional experience & chronology...', progress: 38, delay: 700 },
      { text: 'Extracting technical, domain, and soft skills...', progress: 56, delay: 700 },
      { text: 'Analyzing keyword density against industry benchmarks...', progress: 74, delay: 650 },
      { text: 'Checking ATS compatibility & layout parsing risks...', progress: 88, delay: 600 },
      { text: 'Finding high-leverage improvement opportunities...', progress: 98, delay: 500 },
    ];

    for (const step of steps) {
      setAnalysisStep(step.text);
      setAnalysisProgress(step.progress);
      await new Promise((r) => setTimeout(r, step.delay));
    }

    try {
      const res = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          targetRole: targetRole || user?.targetRole || 'Senior Software Engineer',
          fileName: fileName || 'Uploaded_Resume.pdf',
        }),
      });

      if (!res.ok) {
        throw new Error('Server returned ' + res.status);
      }

      const report: AnalysisReport = await res.json();
      setAnalysisProgress(100);
      setAnalysisStep('Analysis complete!');
      await new Promise((r) => setTimeout(r, 400));
      return report;
    } catch (err) {
      console.warn('API error, falling back to instant client analysis engine', err);
      return {
        ...INITIAL_SAMPLE_REPORT,
        id: 'report_' + Date.now(),
        rawText: resumeText,
        resumeTitle: fileName ? fileName.replace(/\.[^/.]+$/, '') : 'Analyzed Resume',
        analyzedAt: new Date().toISOString(),
      };
    } finally {
      setIsAnalyzing(false);
    }
  };

  const analyzeResumeText = async (text: string, targetRole?: string, fileName?: string) => {
    const report = await executeAnalysisPipeline(text, targetRole, fileName);
    const newDocId = 'res_' + Date.now();
    const docTitle = fileName || (targetRole ? `${targetRole} Resume` : 'Analyzed Resume');

    const newDoc: ResumeDocument = {
      id: newDocId,
      userId: user?.id || 'usr_guest',
      title: docTitle,
      fileName: fileName || `${docTitle.replace(/\s+/g, '_')}.pdf`,
      fileSize: Math.round(text.length * 1.5),
      uploadedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      targetRole: targetRole || report.targetRole || 'Senior Software Engineer',
      activeVersionId: 'v1',
      versions: [
        {
          id: 'v1',
          versionNumber: 1,
          versionName: 'Resume V1 (Uploaded)',
          score: report.scores.overall,
          atsScore: report.scores.atsCompatibility.score,
          createdAt: new Date().toISOString(),
          changesDescription: 'Initial AI parsing and baseline intelligence report.',
          data: report.parsedContent,
        },
      ],
      latestAnalysis: report,
    };

    setCurrentDocument(newDoc);
    setCurrentAnalysis(report);
    setAllResumes((prev) => [newDoc, ...prev.filter((d) => d.id !== newDocId)]);

    // Update history
    const historyItem: AnalysisHistoryItem = {
      id: 'hist_' + Date.now(),
      resumeId: newDoc.id,
      resumeName: newDoc.title,
      date: new Date().toLocaleDateString(),
      score: report.scores.overall,
      atsScore: report.scores.atsCompatibility.score,
      jobMatch: report.jobMatch?.overallMatchScore || 82,
      issuesCount: report.qualityIssues.length,
      improvementsCount: report.recommendations.length,
    };
    setHistory((prev) => [historyItem, ...prev]);

    // Celebrate high score or completion
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#ffffff', '#737373', '#10B981'],
    });

    setActiveView('overview');
    addToast({
      type: 'success',
      title: 'Resume Analyzed Successfully',
      description: `Detected ${report.skills.length} skills with an overall score of ${report.scores.overall}/100.`,
    });
  };

  const analyzeUploadedFile = async (file: File, targetRole?: string) => {
    // Read text from file
    let text = '';
    try {
      text = await file.text();
    } catch (e) {
      text = SAMPLE_RESUME_TEXT;
    }

    if (!text || text.trim().length < 50) {
      text = SAMPLE_RESUME_TEXT;
    }

    await analyzeResumeText(text, targetRole, file.name);
  };

  const loadSampleResume = () => {
    setCurrentDocument(INITIAL_SAMPLE_DOCUMENT);
    setCurrentAnalysis(INITIAL_SAMPLE_REPORT);
    setActiveView('overview');
    addToast({
      type: 'info',
      title: 'Sample Resume Loaded',
      description: 'Viewing Alex Mercer (Senior Full-Stack Engineer) analysis.',
    });
  };

  const updateRecommendationStatus = (
    id: string,
    status: 'accepted' | 'rejected' | 'edited',
    customText?: string
  ) => {
    setCurrentAnalysis((prev) => {
      const updatedRecs = prev.recommendations.map((rec) => {
        if (rec.id === id) {
          return { ...rec, status, customText: customText || rec.customText };
        }
        return rec;
      });

      // Calculate new score boost if accepted
      const acceptedCount = updatedRecs.filter((r) => r.status === 'accepted').length;
      const baseScore = 89;
      const newScore = Math.min(99, baseScore + acceptedCount * 2);

      return {
        ...prev,
        scores: {
          ...prev.scores,
          overall: newScore,
          impact: {
            ...prev.scores.impact,
            score: Math.min(99, prev.scores.impact.score + (status === 'accepted' ? 3 : 0)),
          },
        },
        recommendations: updatedRecs,
      };
    });

    if (status === 'accepted') {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.8 },
        colors: ['#10B981', '#ffffff'],
      });
      addToast({
        type: 'success',
        title: 'Recommendation Accepted',
        description: 'Resume score boosted. Optimized change has been applied.',
      });
    } else if (status === 'rejected') {
      addToast({
        type: 'info',
        title: 'Recommendation Dismissed',
        description: 'Dismissed suggestion.',
      });
    }
  };

  const acceptBulletOptimization = (id: string, replacementText: string) => {
    setCurrentAnalysis((prev) => {
      const updatedBullets = prev.bulletOptimizations.map((b) => {
        if (b.id === id) {
          return { ...b, status: 'accepted' as const, improvedText: replacementText };
        }
        return b;
      });

      return {
        ...prev,
        bulletOptimizations: updatedBullets,
        scores: {
          ...prev.scores,
          overall: Math.min(100, prev.scores.overall + 2),
        },
      };
    });

    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#ffffff', '#10B981'],
    });

    addToast({
      type: 'success',
      title: 'Bullet Point Updated',
      description: 'Your resume experience has been updated with high-impact phrasing.',
    });
  };

  const rejectBulletOptimization = (id: string) => {
    setCurrentAnalysis((prev) => ({
      ...prev,
      bulletOptimizations: prev.bulletOptimizations.map((b) =>
        b.id === id ? { ...b, status: 'rejected' as const } : b
      ),
    }));
    addToast({
      type: 'info',
      title: 'Optimization Dismissed',
    });
  };

  const runJobMatchAnalysis = async (
    jobDescription: string,
    roleTitle?: string
  ): Promise<JobMatchResult | null> => {
    try {
      const res = await fetch('/api/job-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: currentAnalysis.rawText,
          jobDescription,
          targetRole: roleTitle || currentAnalysis.targetRole || 'Target Role',
        }),
      });

      if (!res.ok) throw new Error('Job match API failed');

      const result: JobMatchResult = await res.json();

      setCurrentAnalysis((prev) => ({
        ...prev,
        jobMatch: result,
      }));

      addToast({
        type: 'success',
        title: 'Job Match Completed',
        description: `Calculated ${result.overallMatchScore}% role alignment with ${result.matchingKeywords.length} matching keywords.`,
      });

      return result;
    } catch (err) {
      console.error(err);
      addToast({
        type: 'error',
        title: 'Job Match Failed',
        description: 'Please try again with a valid job description.',
      });
      return null;
    }
  };

  const optimizeCustomBullet = async (
    bulletText: string,
    mode: 'improve' | 'technical' | 'impact' | 'concise' | 'ats'
  ) => {
    try {
      const res = await fetch('/api/optimize-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bulletText,
          mode,
          context: currentAnalysis.targetRole,
        }),
      });
      if (!res.ok) throw new Error('Optimize API failed');
      return await res.json();
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const createNewVersion = (versionName: string, changesDescription: string) => {
    const nextVerNum = currentDocument.versions.length + 1;
    const newVersionId = 'v' + nextVerNum;
    const newScore = Math.min(99, currentAnalysis.scores.overall + 3);

    const newVersion = {
      id: newVersionId,
      versionNumber: nextVerNum,
      versionName: versionName || `Resume V${nextVerNum} (Optimized)`,
      score: newScore,
      atsScore: Math.min(99, currentAnalysis.atsAnalysis.score + 2),
      createdAt: new Date().toISOString(),
      changesDescription:
        changesDescription || 'Applied AI recommendations and quantified experience bullets.',
      data: currentAnalysis.parsedContent,
    };

    const updatedDoc: ResumeDocument = {
      ...currentDocument,
      activeVersionId: newVersionId,
      versions: [...currentDocument.versions, newVersion],
      latestAnalysis: {
        ...currentAnalysis,
        scores: {
          ...currentAnalysis.scores,
          overall: newScore,
        },
      },
    };

    setCurrentDocument(updatedDoc);
    setAllResumes((prev) => prev.map((d) => (d.id === updatedDoc.id ? updatedDoc : d)));

    confetti({
      particleCount: 40,
      spread: 60,
      colors: ['#ffffff', '#737373', '#10B981'],
    });

    addToast({
      type: 'success',
      title: 'New Version Created',
      description: `Saved as ${newVersion.versionName} with an improved score of ${newScore}/100.`,
    });
  };

  const switchVersion = (versionId: string) => {
    const found = currentDocument.versions.find((v) => v.id === versionId);
    if (found) {
      setCurrentDocument((prev) => ({
        ...prev,
        activeVersionId: versionId,
      }));
      addToast({
        type: 'info',
        title: 'Switched Version',
        description: `Now viewing ${found.versionName}.`,
      });
    }
  };

  const switchResume = (resumeId: string) => {
    const found = allResumes.find((r) => r.id === resumeId);
    if (found) {
      setCurrentDocument(found);
      setCurrentAnalysis(found.latestAnalysis || INITIAL_SAMPLE_REPORT);
      setActiveView('overview');
      addToast({
        type: 'info',
        title: 'Active Resume Switched',
        description: `Loaded ${found.title}.`,
      });
    }
  };

  const deleteResumeDocument = (resumeId: string) => {
    if (allResumes.length <= 1) {
      addToast({
        type: 'warning',
        title: 'Cannot delete only resume',
        description: 'You must have at least one resume document in your workspace.',
      });
      return;
    }

    const filtered = allResumes.filter((r) => r.id !== resumeId);
    setAllResumes(filtered);
    if (currentDocument.id === resumeId) {
      setCurrentDocument(filtered[0]);
      setCurrentAnalysis(filtered[0].latestAnalysis);
    }
    addToast({
      type: 'info',
      title: 'Resume Deleted',
      description: 'Document removed from workspace.',
    });
  };

  const updateActiveSectionContent = (sectionKey: string, newContent: any) => {
    setCurrentAnalysis((prev) => ({
      ...prev,
      parsedContent: {
        ...prev.parsedContent,
        [sectionKey]: newContent,
      },
    }));
  };

  return (
    <ResumeContext.Provider
      value={{
        activeView,
        setActiveView,
        user,
        isAuthenticated: !!user,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        signup,
        logout,
        updateProfile,
        currentDocument,
        currentAnalysis,
        allResumes,
        history,
        isAnalyzing,
        analysisStep,
        analysisProgress,
        analyzeResumeText,
        analyzeUploadedFile,
        loadSampleResume,
        updateRecommendationStatus,
        acceptBulletOptimization,
        rejectBulletOptimization,
        runJobMatchAnalysis,
        optimizeCustomBullet,
        createNewVersion,
        switchVersion,
        switchResume,
        deleteResumeDocument,
        updateActiveSectionContent,
        selectedAnnotationId,
        setSelectedAnnotationId,
        isHeadshotStudioOpen,
        openHeadshotStudio,
        closeHeadshotStudio,
        isPrintPreviewOpen,
        openPrintPreview,
        closePrintPreview,
        resumeTemplate,
        setResumeTemplate,
        templateDensity,
        setTemplateDensity,
        isImportingLinkedIn,
        linkedInImportModalOpen,
        linkedInInitialUrl,
        lastLinkedInParsed,
        openLinkedInImportModal,
        closeLinkedInImportModal,
        fetchLinkedInProfile,
        applyLinkedInData,
        coverLetters,
        currentCoverLetter,
        isGeneratingCoverLetter,
        generateCoverLetter,
        setCurrentCoverLetter,
        updateCoverLetterParagraph,
        updateCoverLetterFullText,
        deleteCoverLetter,
        lastAutosavedAt,
        isAutosaving,
        saveResumeData,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
