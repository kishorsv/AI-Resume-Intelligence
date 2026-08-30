export type PriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'critical' | 'high' | 'medium' | 'low';

export type SkillCategory =
  | 'Programming Languages'
  | 'Frameworks & Libraries'
  | 'Cloud Technologies'
  | 'Databases'
  | 'Developer Tools'
  | 'AI/ML Technologies'
  | 'Technical Skills'
  | 'Soft Skills'
  | 'Domain Skills'
  | 'All';

export type ResumeTemplateId =
  | 'classic-ats'
  | 'modern-executive'
  | 'technical-mono'
  | 'minimal-nordic'
  | 'compact-grid'
  | 'editorial-serif';

export type TemplateDensity = 'compact' | 'balanced' | 'spacious';

export interface ResumeTemplateConfig {
  id: ResumeTemplateId;
  name: string;
  tagline: string;
  description: string;
  category: 'Pure ATS' | 'Executive' | 'Engineering' | 'Minimalist' | 'Classic';
  atsScoreTier: '100% Guaranteed' | '99% Parser Safe' | '100% Standard' | '100% Parser Safe';
  fontFamily: string;
  layoutType: 'single-column' | 'header-accent' | 'two-column' | 'code-dense' | 'serif-clean';
  accentColor: string;
  keyFeatures: string[];
  bestFor: string;
  badgeText?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  targetRole?: string;
  experienceLevel?: string;
  resumeTemplate?: ResumeTemplateId;
  templateDensity?: TemplateDensity;
  createdAt: string;
}

export interface ExtractedSkill {
  id: string;
  name: string;
  category: SkillCategory | string;
  proficiency: 'Expert' | 'Proficient' | 'Familiar';
  detectedIn: string[];
  contextSnippet?: string;
}
export type DetectedSkill = ExtractedSkill;

export interface SkillGapItem {
  id: string;
  skill: string;
  category: string;
  status: 'matched' | 'partial' | 'missing';
  priority: 'high' | 'medium' | 'low';
  learningPath: string;
  resumeRecommendation: string;
}

export interface SkillCoverageData {
  totalRequired: number;
  matchedCount: number;
  partialCount: number;
  missingCount: number;
  coveragePercent: number;
  items: SkillGapItem[];
}

export interface CategoryScore {
  name: string;
  score: number;
  weight: number;
  explanation: string;
  issues: string[];
  recommendations: string[];
  priority: PriorityLevel;
}
export type ScoreCategory = CategoryScore;

export interface ResumeScoreBreakdown {
  overall: number;
  atsCompatibility: CategoryScore;
  contentQuality: CategoryScore;
  skills: CategoryScore;
  experience: CategoryScore;
  projects: CategoryScore;
  keywords: CategoryScore;
  readability: CategoryScore;
  formatting: CategoryScore;
  impact: CategoryScore;
}

export interface ATSIssue {
  id?: string;
  issue?: string;
  type?: 'formatting' | 'keyword' | 'structure' | 'readability' | 'dates' | 'sections';
  severity: 'critical' | 'warning' | 'info' | 'high' | 'medium' | 'low';
  title?: string;
  explanation?: string;
  fix: string;
}

export interface ATSCheck {
  category?: string;
  name?: string;
  passed?: boolean;
  status?: 'pass' | 'warning' | 'fail';
  detail?: string;
  details?: string;
  weight?: string;
}

export interface ATSAnalysis {
  score: number;
  parsingRisk: 'Low' | 'Moderate' | 'High';
  keywordRecognitionRate?: number;
  keywordMatchRate?: number;
  structureScore?: number;
  readabilityScore?: number;
  passingChecks?: number;
  totalChecks?: number;
  issues: ATSIssue[];
  checks: ATSCheck[];
}

export interface BulletOptimization {
  id: string;
  section?: string;
  originalText: string;
  improvedText: string;
  mode: 'improve' | 'technical' | 'impact' | 'concise' | 'ats' | string;
  why?: string;
  reasoning?: string;
  metricsAdded?: string[];
  powerVerbs?: string[];
  status: 'pending' | 'accepted' | 'rejected' | 'custom';
}

export interface SectionAnalysis {
  sectionKey?: string;
  sectionName: string;
  score: number;
  strengths: string[];
  problems: string[];
  recommendations: string[];
}
export type ResumeSectionAnalysis = SectionAnalysis;

export interface ImpactIssue {
  id: string;
  originalSentence: string;
  issueType: 'missing_metrics' | 'weak_verb' | 'generic' | 'duty_vs_achievement';
  suggestion: string;
  exampleRewrite: string;
}

export interface ImpactXYZ {
  original: string;
  suggestedXYZ: string;
}

export interface WeakActionVerb {
  verb: string;
  replacements: string[];
}

export interface ImpactAnalysis {
  score?: number;
  overallImpactScore?: number;
  weakStatementsCount?: number;
  strongAchievementsCount?: number;
  quantifiedBulletsCount?: number;
  totalBulletsAnalyzed?: number;
  actionVerbRatio?: number;
  metricDensity?: number;
  detectedIssues?: ImpactIssue[];
  weakStatements?: string[];
  xyzFormulations?: ImpactXYZ[];
  weakActionVerbs?: WeakActionVerb[];
}

export interface ProjectAnalysisItem {
  id: string;
  title?: string;
  projectName?: string;
  score?: number;
  complexityScore?: number;
  realWorldRelevanceScore?: number;
  technicalDepth?: string;
  problemSolved?: string;
  technologies: string[];
  personalContribution?: string;
  complexity?: string;
  results?: string;
  resultsAndMetrics?: string;
  realWorldRelevance?: string;
  suggestions?: any;
}
export type ProjectEvaluation = ProjectAnalysisItem;

export interface QualityIssue {
  id: string;
  category?: string;
  lineNumber?: number;
  snippet?: string;
  issue?: string;
  suggestedFix?: string;
  type?:
    | 'grammar'
    | 'spelling'
    | 'repetition'
    | 'weak_verbs'
    | 'long_sentence'
    | 'generic_phrase'
    | 'missing_metrics'
    | 'date_inconsistency'
    | 'formatting'
    | 'ats_risk';
  text?: string;
  message?: string;
  suggestion?: string;
  severity: 'critical' | 'warning' | 'info' | 'high' | 'medium' | 'low';
}

export interface AIRecommendation {
  id: string;
  priority: PriorityLevel;
  title: string;
  category?: string;
  section?: string;
  scoreImpact?: number;
  description?: string;
  whatIsWrong?: string;
  whyItMatters: string;
  howToImprove: string;
  suggestedVersion?: string;
  suggestedText?: string;
  originalText?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'edited';
  customText?: string;
}

export interface ResumeAnnotation {
  id: string;
  targetText: string;
  section: string;
  type: 'weak_bullet' | 'missing_metric' | 'missing_keyword' | 'strong_achievement' | 'ats_issue';
  title: string;
  note: string;
  suggestedFix: string;
  position?: { top: number; left: number };
}

export interface JobMatchResult {
  targetJobTitle: string;
  targetCompany?: string;
  overallMatchScore: number;
  keywordMatchScore: number;
  skillMatchScore: number;
  skillsMatchScore?: number;
  experienceMatchScore: number;
  projectMatchScore: number;
  roleAlignmentScore: number;
  matchingKeywords: string[];
  missingKeywords: string[];
  missingSkills: string[];
  missingExperience?: string[];
  relevantResumeSections: string[];
  recommendedChanges: string[];
}

export interface ParsedResumeContent {
  contact: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
  summary: string;
  skills: {
    category: string;
    items: string[];
  }[];
  experience: {
    id: string;
    company: string;
    role?: string;
    title?: string;
    location: string;
    startDate: string;
    endDate: string;
    current?: boolean;
    bullets: string[];
  }[];
  education: {
    id: string;
    institution: string;
    degree: string;
    field?: string;
    location?: string;
    graduationDate?: string;
    year?: string;
    gpa?: string;
    highlights?: string[];
  }[];
  projects: {
    id: string;
    name?: string;
    title?: string;
    role?: string;
    technologies: string[];
    description: string;
    bullets?: string[];
    link?: string;
  }[];
  certifications?: {
    name: string;
    issuer: string;
    date: string;
  }[];
  achievements?: string[];
}

export interface ResumeVersion {
  id: string;
  versionNumber: number;
  versionName: string;
  score: number;
  atsScore: number;
  createdAt: string;
  changesDescription: string;
  data: ParsedResumeContent;
}

export interface AnalysisReport {
  id: string;
  resumeId: string;
  resumeTitle: string;
  analyzedAt: string;
  rawText: string;
  parsedContent: ParsedResumeContent;
  scores: ResumeScoreBreakdown;
  skills: ExtractedSkill[];
  skillGap?: SkillCoverageData;
  atsAnalysis: ATSAnalysis;
  bulletOptimizations: BulletOptimization[];
  sectionAnalyses: SectionAnalysis[];
  impactAnalysis: ImpactAnalysis;
  projectAnalyses: ProjectAnalysisItem[];
  projectEvaluations?: ProjectAnalysisItem[];
  qualityIssues: QualityIssue[];
  recommendations: AIRecommendation[];
  annotations: ResumeAnnotation[];
  jobMatch?: JobMatchResult;
  targetRole?: string;
}

export interface ResumeDocument {
  id: string;
  userId: string;
  title: string;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  updatedAt: string;
  targetRole: string;
  activeVersionId: string;
  versions: ResumeVersion[];
  latestAnalysis: AnalysisReport;
}

export interface AnalysisHistoryItem {
  id: string;
  resumeId: string;
  resumeName: string;
  date: string;
  score: number;
  atsScore: number;
  jobMatch: number;
  issuesCount: number;
  improvementsCount: number;
}

export interface LinkedInCandidateInfo {
  name: string;
  headline: string;
  location: string;
  summary: string;
  avatarUrl?: string;
  profileUrl: string;
  currentCompany?: string;
  connections?: string;
}

export interface LinkedInParsedProfile {
  candidate: LinkedInCandidateInfo;
  extractedSkills: ExtractedSkill[];
  skillsGrouped: {
    category: string;
    items: string[];
  }[];
  projects: ProjectAnalysisItem[];
  parsedProjects: {
    id: string;
    name: string;
    title?: string;
    role?: string;
    technologies: string[];
    description: string;
    bullets?: string[];
    link?: string;
  }[];
  experiences?: {
    id: string;
    company: string;
    role: string;
    location: string;
    startDate: string;
    endDate: string;
    current?: boolean;
    bullets: string[];
  }[];
  education?: {
    id: string;
    institution: string;
    degree: string;
    field?: string;
    graduationDate?: string;
  }[];
  certifications?: {
    name: string;
    issuer: string;
    date: string;
  }[];
  importStats: {
    totalSkills: number;
    totalProjects: number;
    topCategories: string[];
    sourceUrl: string;
    fetchedAt: string;
  };
}

export interface CoverLetterParagraph {
  id: string;
  type: 'opening' | 'experience' | 'project' | 'alignment' | 'closing';
  title: string;
  content: string;
  keyPoints?: string[];
}

export interface CoverLetterData {
  id: string;
  title: string;
  createdAt: string;
  companyName: string;
  jobTitle: string;
  hiringManager?: string;
  jobDescription: string;
  tone: 'professional' | 'technical' | 'enthusiastic' | 'executive' | 'concise';
  length: 'compact' | 'standard' | 'detailed';
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  applicantLocation: string;
  applicantTitle: string;
  date: string;
  paragraphs: CoverLetterParagraph[];
  fullText: string;
  matchedKeywords: string[];
  relevanceScore: number;
  highlightedAchievements: string[];
}

export type PrintLayoutArchetype =
  | 'modern-executive'
  | 'classic-ats'
  | 'technical-mono'
  | 'minimal-nordic'
  | 'two-column-rail'
  | 'compact-one-page';

export type PrintPaperSize = 'letter' | 'a4';
export type PrintFontFamily = 'sans' | 'serif' | 'mono' | 'traditional';
export type PrintFontSize = 'compact' | 'standard' | 'balanced' | 'large';
export type PrintSpacing = 'tight' | 'standard' | 'relaxed';

export interface DocumentMargins {
  top: number; // inches, e.g. 0.20 to 1.50
  bottom: number;
  left: number;
  right: number;
}

export interface PrintSectionVisibility {
  summary: boolean;
  skills: boolean;
  experience: boolean;
  projects: boolean;
  education: boolean;
  contactLinks: boolean;
  headshot: boolean;
  metricsHighlights: boolean;
}

export interface PrintLayoutConfig {
  archetype: PrintLayoutArchetype;
  paperSize: PrintPaperSize;
  fontFamily: PrintFontFamily;
  fontSize: PrintFontSize;
  spacing: PrintSpacing;
  margins?: DocumentMargins;
  accentColor: string;
  visibility: PrintSectionVisibility;
  zoomLevel: number;
  includeWatermark: boolean;
}


