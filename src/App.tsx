import React from 'react';
import { ResumeProvider, useResume } from './context/ResumeContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { AuthModal } from './components/AuthModal';
import { HeadshotStudioModal } from './components/HeadshotStudioModal';
import { LinkedInImportModal } from './components/LinkedInImportModal';
import { PrintPreviewModal } from './components/PrintPreviewModal';

// Views
import { LandingPage } from './components/views/LandingPage';
import { OverviewView } from './components/views/OverviewView';
import { UploadView } from './components/views/UploadView';
import { ResumeScoreView } from './components/views/ResumeScoreView';
import { SkillsView } from './components/views/SkillsView';
import { SkillGapView } from './components/views/SkillGapView';
import { JobMatchView } from './components/views/JobMatchView';
import { ATSSimulatorView } from './components/views/ATSSimulatorView';
import { BulletOptimizerView } from './components/views/BulletOptimizerView';
import { SectionAnalyzerView } from './components/views/SectionAnalyzerView';
import { ImpactAnalyzerView } from './components/views/ImpactAnalyzerView';
import { ProjectAnalyzerView } from './components/views/ProjectAnalyzerView';
import { QualityScannerView } from './components/views/QualityScannerView';
import { RecommendationsView } from './components/views/RecommendationsView';
import { VersionComparisonView } from './components/views/VersionComparisonView';
import { HistoryView } from './components/views/HistoryView';
import { ExportView } from './components/views/ExportView';
import { CoverLetterView } from './components/views/CoverLetterView';
import { SettingsView } from './components/views/SettingsView';

const MainContent: React.FC = () => {
  const { activeView } = useResume();

  if (activeView === 'landing') {
    return <LandingPage />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return <OverviewView />;
      case 'upload':
        return <UploadView />;
      case 'score':
        return <ResumeScoreView />;
      case 'skills':
        return <SkillsView />;
      case 'skill-gaps':
        return <SkillGapView />;
      case 'job-match':
        return <JobMatchView />;
      case 'cover-letter':
        return <CoverLetterView />;
      case 'ats':
        return <ATSSimulatorView />;
      case 'bullets':
        return <BulletOptimizerView />;
      case 'sections':
        return <SectionAnalyzerView />;
      case 'impact':
        return <ImpactAnalyzerView />;
      case 'projects':
        return <ProjectAnalyzerView />;
      case 'quality':
        return <QualityScannerView />;
      case 'recommendations':
        return <RecommendationsView />;
      case 'versions':
        return <VersionComparisonView />;
      case 'history':
        return <HistoryView />;
      case 'export':
        return <ExportView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-black text-white">
      <Sidebar />
      <main className="flex-1 px-4 sm:px-8 lg:px-12 py-8 max-w-7xl mx-auto overflow-y-auto w-full">
        {renderView()}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <ResumeProvider>
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans antialiased">
        <Navbar />
        <MainContent />
        <HeadshotStudioModal />
        <LinkedInImportModal />
        <PrintPreviewModal />
        <AuthModal />
        <ToastContainer />
      </div>
    </ResumeProvider>
  );
}
