import React, { useState } from 'react';
import {
  FileText,
  Upload,
  ChevronDown,
  Sparkles,
  User,
  LogOut,
  Settings as SettingsIcon,
  Layers,
  ArrowRight,
  Check,
  Camera,
  Cloud,
  RefreshCw,
  Printer,
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    user,
    isAuthenticated,
    openAuthModal,
    logout,
    openHeadshotStudio,
    openPrintPreview,
    currentDocument,
    allResumes,
    switchResume,
    currentAnalysis,
    lastAutosavedAt,
    isAutosaving,
    saveResumeData,
  } = useResume();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isLanding = activeView === 'landing';

  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-40 w-full bg-black border-b border-[#171717] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <button
            id="nav-logo-btn"
            onClick={() => setActiveView('landing')}
            className="flex items-center gap-3 group cursor-pointer focus:outline-none text-left"
          >
            <div className="flex flex-col">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white leading-none font-sans">
                AI RESUME<span className="text-[#737373] ml-1.5 font-normal">INTELLIGENCE</span>
              </h1>
              <span className="text-[9px] text-[#737373] uppercase tracking-[0.2em] font-semibold mt-1">
                Precision Engine
              </span>
            </div>
          </button>

          {/* If in dashboard, show active resume switcher */}
          {!isLanding && (
            <div className="relative hidden md:block">
              <button
                id="btn-resume-switcher"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#171717] hover:bg-[#262626] border border-[#262626] rounded-sm text-xs text-neutral-300 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#737373]" />
                <span className="max-w-[180px] truncate font-medium text-[#F5F5F5]">
                  {currentDocument.title}
                </span>
                <ChevronDown className="w-3 h-3 text-[#737373]" />
              </button>

              {dropdownOpen && (
                <div
                  id="resume-switcher-dropdown"
                  className="absolute left-0 mt-2 w-72 bg-[#171717] border border-[#262626] rounded-sm p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#737373] px-3 py-1.5 font-semibold">
                    Your Resumes
                  </div>
                  <div className="space-y-1 max-h-60 overflow-y-auto">
                    {allResumes.map((res) => (
                      <button
                        key={res.id}
                        onClick={() => {
                          switchResume(res.id);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-sm text-xs flex items-center justify-between transition-colors ${
                          res.id === currentDocument.id
                            ? 'bg-black text-white border border-[#262626] font-medium'
                            : 'text-[#737373] hover:text-white hover:bg-black/50'
                        }`}
                      >
                        <div className="truncate pr-2">
                          <div className="truncate text-[#F5F5F5]">{res.title}</div>
                          <div className="text-[10px] text-[#737373] font-mono">
                            Score: {res.latestAnalysis.scores.overall}/100 •{' '}
                            {res.versions.length} versions
                          </div>
                        </div>
                        {res.id === currentDocument.id && (
                          <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="border-t border-[#262626] mt-2 pt-2">
                    <button
                      onClick={() => {
                        setActiveView('upload');
                        setDropdownOpen(false);
                      }}
                      className="w-full py-1.5 px-3 bg-white text-black hover:bg-[#F5F5F5] text-xs font-bold uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Upload New Resume
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Center / Right Navigation */}
        <div className="flex items-center gap-4">
          {isLanding ? (
            <>
              <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-wider text-[#737373] font-semibold">
                <a
                  href="#how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How It Works
                </a>
                <a
                  href="#features"
                  className="hover:text-white transition-colors"
                >
                  Features
                </a>
                <a
                  href="#workflow"
                  className="hover:text-white transition-colors"
                >
                  AI Workflow
                </a>
                <a
                  href="#annotations"
                  className="hover:text-white transition-colors"
                >
                  Annotations
                </a>
                <a
                  href="#pricing"
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </a>
              </nav>

              <div className="flex items-center gap-3">
                {isAuthenticated ? (
                  <button
                    id="btn-go-to-dashboard"
                    onClick={() => setActiveView('overview')}
                    className="py-2 px-5 bg-white hover:bg-[#F5F5F5] text-black text-xs font-bold uppercase tracking-widest rounded-sm transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Open Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <>
                    <button
                      id="btn-nav-signin"
                      onClick={() => openAuthModal('login')}
                      className="text-xs uppercase tracking-wider font-semibold text-[#737373] hover:text-white px-3 py-2 transition-colors cursor-pointer"
                    >
                      Sign In
                    </button>
                    <button
                      id="btn-nav-analyze"
                      onClick={() => {
                        setActiveView('upload');
                      }}
                      className="py-2 px-5 bg-white hover:bg-[#F5F5F5] text-black text-xs font-bold uppercase tracking-widest rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Analyze Resume</span>
                    </button>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Metric Pills in Dashboard Topbar */}
              <div className="hidden lg:flex items-center gap-2">
                <button
                  onClick={() => setActiveView('score')}
                  className="flex items-center gap-2 px-3 py-1 bg-[#171717] border border-[#262626] rounded-sm text-xs hover:border-neutral-500 transition-colors"
                >
                  <span className="text-[#737373] text-[10px] uppercase font-bold tracking-wider">Score:</span>
                  <span className="font-bold text-white">
                    {currentAnalysis.scores.overall}/100
                  </span>
                </button>
                <button
                  onClick={() => setActiveView('ats')}
                  className="flex items-center gap-2 px-3 py-1 bg-[#171717] border border-[#262626] rounded-sm text-xs hover:border-neutral-500 transition-colors"
                >
                  <span className="text-[#737373] text-[10px] uppercase font-bold tracking-wider">ATS:</span>
                  <span className="font-bold text-green-500">
                    {currentAnalysis.atsAnalysis.score}%
                  </span>
                </button>
                <button
                  onClick={() => setActiveView('skills')}
                  className="flex items-center gap-2 px-3 py-1 bg-[#171717] border border-[#262626] rounded-sm text-xs hover:border-neutral-500 transition-colors"
                >
                  <span className="text-[#737373] text-[10px] uppercase font-bold tracking-wider">Skills:</span>
                  <span className="font-bold text-white">
                    {currentAnalysis.skills.length} Detected
                  </span>
                </button>

                {/* Periodic Autosave Status Indicator */}
                <button
                  id="btn-nav-autosave"
                  onClick={() => saveResumeData()}
                  title="Autosaves every 30 seconds to localStorage. Click to save now."
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-[#171717]/80 hover:bg-[#262626] border border-[#262626] rounded-sm text-[11px] text-neutral-400 hover:text-neutral-200 transition-all cursor-pointer group"
                >
                  {isAutosaving ? (
                    <>
                      <RefreshCw className="w-3 h-3 text-sky-400 animate-spin" />
                      <span className="text-sky-400 font-medium">Autosaving...</span>
                    </>
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-neutral-400 group-hover:text-neutral-200 font-mono text-[10px]">
                        {lastAutosavedAt
                          ? `Saved ${lastAutosavedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`
                          : 'Autosave active'}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  id="btn-nav-print-preview"
                  onClick={openPrintPreview}
                  title="Open Print & PDF Studio"
                  className="py-2 px-3 bg-[#171717] hover:bg-[#262626] border border-white/20 text-white text-xs font-semibold rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-sm group"
                >
                  <Printer className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
                  <span className="hidden md:inline">Print Preview</span>
                </button>

                <button
                  id="btn-nav-upload-new"
                  onClick={() => setActiveView('upload')}
                  className="py-2 px-4 bg-white hover:bg-[#F5F5F5] text-black text-xs font-bold uppercase tracking-widest rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Analyze New</span>
                </button>

                {/* User Profile dropdown */}
                <div className="relative">
                  <button
                    id="btn-user-profile-menu"
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="w-8 h-8 rounded-full overflow-hidden border border-[#262626] bg-[#737373] text-black text-[10px] font-bold flex items-center justify-center hover:border-white transition-all cursor-pointer shrink-0"
                  >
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
                  </button>

                  {userMenuOpen && (
                    <div
                      id="user-profile-dropdown"
                      className="absolute right-0 mt-2 w-56 bg-[#171717] border border-[#262626] rounded-sm p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
                      onMouseLeave={() => setUserMenuOpen(false)}
                    >
                      <div className="px-3 py-2 border-b border-[#262626] flex items-center gap-2.5">
                        {user?.avatarUrl && (
                          <img
                            src={user.avatarUrl}
                            alt={user?.name}
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-sm object-cover border border-[#262626]"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="font-semibold text-xs text-[#F5F5F5] truncate">
                            {user?.name || 'Alex Mercer'}
                          </div>
                          <div className="text-[10px] text-[#737373] truncate">
                            {user?.email || 'alex.mercer@devmail.io'}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1 py-1 text-xs">
                        <button
                          onClick={() => {
                            openHeadshotStudio();
                            setUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-sm text-green-400 hover:text-green-300 hover:bg-black flex items-center gap-2 font-medium"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          AI Headshot Studio
                        </button>
                        <button
                          onClick={() => {
                            setActiveView('settings');
                            setUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-sm text-[#737373] hover:text-white hover:bg-black flex items-center gap-2"
                        >
                          <SettingsIcon className="w-3.5 h-3.5 text-[#737373]" />
                          Account Settings
                        </button>
                        <button
                          onClick={() => {
                            setActiveView('landing');
                            setUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-sm text-[#737373] hover:text-white hover:bg-black flex items-center gap-2"
                        >
                          <Layers className="w-3.5 h-3.5 text-[#737373]" />
                          Landing Page
                        </button>
                      </div>

                      <div className="border-t border-[#262626] pt-1">
                        <button
                          onClick={() => {
                            logout();
                            setUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-sm text-red-500 hover:bg-black flex items-center gap-2 text-xs"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

