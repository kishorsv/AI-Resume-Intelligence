import React, { useState } from 'react';
import {
  LayoutDashboard,
  UploadCloud,
  FileText,
  Target,
  Cpu,
  GitCompare,
  ShieldAlert,
  Sparkles,
  Edit3,
  ListTree,
  Zap,
  FolderGit2,
  CheckCheck,
  History,
  Download,
  Settings,
  Menu,
  X,
  LogOut,
  Camera,
  Linkedin,
  Printer,
} from 'lucide-react';
import { useResume, ActiveView } from '../context/ResumeContext';

interface NavItem {
  id: ActiveView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    currentAnalysis,
    logout,
    user,
    openHeadshotStudio,
    openLinkedInImportModal,
    openPrintPreview,
  } = useResume();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const navItems: { section: string; items: NavItem[] }[] = [
    {
      section: 'Core Engine',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'upload', label: 'Analyze Resume', icon: UploadCloud },
        { id: 'score', label: 'Resume Score', icon: Cpu, badge: `${currentAnalysis.scores.overall}` },
        { id: 'ats', label: 'ATS Analysis', icon: ShieldAlert, badge: `${currentAnalysis.atsAnalysis.score}%` },
      ],
    },
    {
      section: 'Intelligence & Alignment',
      items: [
        { id: 'job-match', label: 'Job Match', icon: Target },
        { id: 'cover-letter', label: 'Cover Letter Studio', icon: FileText, badge: 'Gemini' },
        { id: 'skills', label: 'Skill Intelligence', icon: Cpu, badge: `${currentAnalysis.skills.length}` },
        { id: 'skill-gaps', label: 'Skill Gaps', icon: GitCompare },
      ],
    },
    {
      section: 'Deep Optimizers',
      items: [
        { id: 'recommendations', label: 'AI Recommendations', icon: Sparkles, badge: `${currentAnalysis.recommendations.length}` },
        { id: 'bullets', label: 'Bullet Optimizer', icon: Edit3 },
        { id: 'impact', label: 'Impact Analyzer', icon: Zap },
        { id: 'sections', label: 'Section Analyzer', icon: ListTree },
        { id: 'projects', label: 'Project Analyzer', icon: FolderGit2 },
        { id: 'quality', label: 'Quality Scanner', icon: CheckCheck, badge: `${currentAnalysis.qualityIssues.length}` },
      ],
    },
    {
      section: 'Management & Output',
      items: [
        { id: 'versions', label: 'Resume Versions', icon: History },
        { id: 'history', label: 'Analysis History', icon: FileText },
        { id: 'export', label: 'Export & Templates', icon: Download },
        { id: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  const handleNavClick = (viewId: ActiveView) => {
    setActiveView(viewId);
    setMobileDrawerOpen(false);
  };

  return (
    <>
      {/* Mobile Sticky Header Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-black border-b border-[#171717] sticky top-16 z-30">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-[#737373] uppercase">View:</span>
          <span className="text-xs font-semibold text-[#F5F5F5] uppercase tracking-wider">{activeView.replace('-', ' ')}</span>
        </div>
        <button
          onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
          className="p-1.5 bg-[#171717] border border-[#262626] rounded-sm text-white"
          aria-label="Toggle navigation"
        >
          {mobileDrawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Desktop Sidebar Container */}
      <aside
        id="desktop-sidebar"
        className={`fixed md:sticky top-16 h-[calc(100vh-4rem)] w-64 shrink-0 bg-black border-r border-[#171717] flex flex-col justify-between overflow-y-auto z-40 transition-transform duration-200 ${
          mobileDrawerOpen ? 'translate-x-0 bg-black/95 backdrop-blur-xl' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6">
          {navItems.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <div className="px-3 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#737373] mb-2">
                {group.section}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-all group cursor-pointer ${
                      isActive
                        ? 'bg-[#171717] text-white font-semibold'
                        : 'text-[#737373] hover:text-white hover:bg-[#171717]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      {isActive ? (
                        <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                      ) : (
                        <Icon
                          className="w-3.5 h-3.5 shrink-0 text-[#737373] group-hover:text-neutral-300 transition-colors"
                        />
                      )}
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-white text-black'
                            : 'bg-black text-[#737373] border border-[#262626] group-hover:text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Quick Print Studio Launcher */}
        <div className="px-4 py-2 border-t border-[#171717]">
          <button
            id="btn-sidebar-print-preview"
            onClick={openPrintPreview}
            className="w-full py-2 px-3 bg-[#171717] hover:bg-[#262626] border border-[#262626] hover:border-neutral-500 rounded-sm text-xs font-semibold text-neutral-200 flex items-center justify-between transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <Printer className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
              <span>Print Preview</span>
            </div>
            <span className="text-[9px] font-mono bg-black px-1.5 py-0.5 rounded text-neutral-400 border border-[#262626]">
              PDF
            </span>
          </button>
        </div>

        {/* Sidebar Footer User Card */}
        <div className="p-4 border-t border-[#171717] bg-black mt-auto">
          <div className="flex items-center justify-between">
            <div
              onClick={openHeadshotStudio}
              title="Click to customize AI Headshot & Profile"
              className="flex items-center gap-3 truncate cursor-pointer group"
            >
              <div className="relative w-8 h-8 rounded-sm overflow-hidden border border-[#262626] group-hover:border-white transition-all bg-[#171717] text-black text-[10px] font-bold flex items-center justify-center shrink-0">
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user?.name || 'User'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{user?.name ? user.name.slice(0, 2).toUpperCase() : 'AM'}</span>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Camera className="w-3 h-3" />
                </div>
              </div>
              <div className="truncate text-left">
                <div className="text-xs font-semibold text-[#F5F5F5] group-hover:text-white transition-colors truncate">
                  {user?.name || 'Alex Mercer'}
                </div>
                <div className="text-[10px] text-green-400 font-mono flex items-center gap-1">
                  <span>AI Headshot</span>
                  <span className="text-[8px] text-[#737373]">• Edit</span>
                </div>
              </div>
            </div>
            <button
              onClick={logout}
              title="Sign Out"
              className="p-1.5 text-[#737373] hover:text-red-500 transition-colors rounded-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Backdrop for Mobile Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setMobileDrawerOpen(false)}
        />
      )}
    </>
  );
};

