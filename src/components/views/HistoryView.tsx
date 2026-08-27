import React from 'react';
import {
  FileText,
  Clock,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export const HistoryView: React.FC = () => {
  const { history, allResumes, switchResume, setActiveView } = useResume();

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Audit Trail & Document Archive
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            Analysis History ({history.length})
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Historical log of all parsed documents, ATS simulations, and job match evaluations.
          </p>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-neutral-300">
            <thead className="bg-neutral-900 text-neutral-400 font-mono uppercase text-[10px] border-b border-neutral-800">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Resume Title</th>
                <th className="py-3.5 px-4 font-semibold">Date Analyzed</th>
                <th className="py-3.5 px-4 font-semibold">Overall Score</th>
                <th className="py-3.5 px-4 font-semibold">ATS Compatibility</th>
                <th className="py-3.5 px-4 font-semibold">Job Match</th>
                <th className="py-3.5 px-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900 font-mono">
              {history.map((item) => (
                <tr key={item.id} className="hover:bg-neutral-900/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-semibold text-white flex items-center gap-2">
                      <FileText className="w-4 h-4 text-neutral-400" />
                      <span>{item.resumeName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-neutral-400">{item.date}</td>
                  <td className="py-4 px-4 font-bold text-white text-sm">{item.score}/100</td>
                  <td className="py-4 px-4 text-emerald-400 font-semibold">{item.atsScore}%</td>
                  <td className="py-4 px-4 text-neutral-300">{item.jobMatch}%</td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => {
                        switchResume(item.resumeId);
                        setActiveView('overview');
                      }}
                      className="py-1 px-3 bg-neutral-900 hover:bg-white hover:text-black border border-neutral-800 rounded text-xs transition-colors flex items-center gap-1.5"
                    >
                      <span>Reopen</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
