import React, { useState } from 'react';
import {
  User,
  Shield,
  Briefcase,
  Key,
  Trash2,
  Check,
  Save,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export const SettingsView: React.FC = () => {
  const { user, updateProfile, loadSampleResume, addToast } = useResume();
  const [name, setName] = useState(user?.name || 'Alex Mercer');
  const [email, setEmail] = useState(user?.email || 'alex.mercer@devmail.io');
  const [targetRole, setTargetRole] = useState(user?.targetRole || 'Senior Full-Stack Engineer');
  const [experienceLevel, setExperienceLevel] = useState(user?.experienceLevel || 'Senior (6+ years)');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      targetRole,
      experienceLevel,
    });
  };

  const handleResetData = () => {
    localStorage.clear();
    loadSampleResume();
    addToast({
      type: 'info',
      title: 'Workspace Reset',
      description: 'Restored default sample workspace state.',
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-neutral-900 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
          Account & Configuration
        </div>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
          Settings & Profile
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 mt-1">
          Manage your candidate identity, benchmark targeting, and privacy preferences.
        </p>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
        <h2 className="text-sm font-heading font-bold uppercase tracking-wider text-white">
          Candidate Identity & Target Benchmark
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Default Target Role Title
            </label>
            <input
              type="text"
              required
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Experience Bracket
            </label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
            >
              <option value="Entry (0-2 years)">Entry Level (0–2 years)</option>
              <option value="Mid-Level (3-5 years)">Mid-Level (3–5 years)</option>
              <option value="Senior (6+ years)">Senior (6+ years)</option>
              <option value="Staff / Principal (10+ years)">Staff / Principal (10+ years)</option>
              <option value="Executive / VP / Director">Engineering Executive / Director</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="py-2.5 px-6 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>

      {/* Security & Data Section */}
      <div className="p-6 sm:p-8 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-6">
        <h2 className="text-sm font-heading font-bold uppercase tracking-wider text-white">
          Security & Privacy
        </h2>

        <div className="space-y-4 text-xs text-neutral-400">
          <div className="flex items-start justify-between gap-4 p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
            <div>
              <div className="font-semibold text-white">Zero Third-Party Model Training</div>
              <div className="mt-0.5 leading-relaxed">
                Your resume text and contact credentials are processed via private server-side inference and never utilized for public AI fine-tuning.
              </div>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold shrink-0">
              Enforced
            </span>
          </div>

          <div className="flex items-start justify-between gap-4 p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
            <div>
              <div className="font-semibold text-white">Reset Local Workspace State</div>
              <div className="mt-0.5 leading-relaxed">
                Clear all stored analyses, custom version branches, and cached resumes from your browser.
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetData}
              className="py-1.5 px-3 bg-neutral-950 hover:bg-rose-950/40 text-rose-400 border border-rose-900/60 rounded-lg text-xs font-mono shrink-0 transition-colors"
            >
              Reset Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
