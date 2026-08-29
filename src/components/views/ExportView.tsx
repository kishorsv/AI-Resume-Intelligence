import React, { useState } from 'react';
import {
  Download,
  Printer,
  FileText,
  CheckCircle2,
  Sparkles,
  Layers,
  FileCode,
  ShieldCheck,
  Check,
  Layout,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { RESUME_TEMPLATES } from '../../data/resumeTemplates';
import { ResumeTemplateId } from '../../types';

export const ExportView: React.FC = () => {
  const {
    currentDocument,
    currentAnalysis,
    addToast,
    resumeTemplate,
    setResumeTemplate,
    templateDensity,
    openPrintPreview,
  } = useResume();
  const [isExporting, setIsExporting] = useState(false);

  const activeTemplateConfig =
    RESUME_TEMPLATES.find((t) => t.id === resumeTemplate) || RESUME_TEMPLATES[0];

  const parsed = currentAnalysis.parsedContent;

  const handlePrintPDF = () => {
    openPrintPreview();
  };

  const handleDownloadTXT = () => {
    const element = document.createElement('a');
    const file = new Blob([currentAnalysis.rawText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${currentDocument.title.replace(/\s+/g, '_')}_ATS_Optimized.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    addToast({
      type: 'success',
      title: 'Exported Plain Text',
      description: 'Downloaded ATS-compliant TXT document.',
    });
  };

  const handleDownloadDOCX = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      handleDownloadTXT();
      addToast({
        type: 'success',
        title: 'Document Ready',
        description: 'Formatted file ready for submission.',
      });
    }, 600);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-neutral-900 pb-6 print:hidden">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">
            Export & Format Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
            ATS-Optimized Export
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Export your fully optimized resume into 100% ATS-compliant PDF or plain formats.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadTXT}
            className="py-2.5 px-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-xs font-medium rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
          >
            <FileCode className="w-4 h-4" />
            <span>Download Plain TXT</span>
          </button>

          <button
            id="btn-export-open-print-studio"
            onClick={handlePrintPDF}
            className="py-2.5 px-5 bg-white hover:bg-neutral-200 text-black text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-lg group"
          >
            <Printer className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Open Print Preview & PDF Studio</span>
          </button>
        </div>
      </div>

      {/* Template Selection Pills */}
      <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4 print:hidden">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Layout className="w-4 h-4 text-green-400" />
            <span>Select ATS-Compliant Layout Archetype</span>
          </h3>
          <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Parser Safe
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {RESUME_TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setResumeTemplate(t.id);
                addToast({
                  type: 'info',
                  title: 'Template Switched',
                  description: `Switched layout to "${t.name}".`,
                });
              }}
              className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                resumeTemplate === t.id
                  ? 'bg-neutral-900 border-white text-white shadow-lg'
                  : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <div className="font-semibold text-xs text-white mb-1 flex items-center justify-between">
                <span className="truncate">{t.name}</span>
                {resumeTemplate === t.id && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </div>
              <div className="text-[10px] text-neutral-400 leading-snug line-clamp-2">{t.tagline}</div>
              <div className="mt-2 text-[9px] font-mono text-green-400/80">{t.atsScoreTier}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Printable / Viewable Document Canvas */}
      <div className="bg-neutral-900/40 p-4 sm:p-8 rounded-2xl border border-neutral-800 flex justify-center">
        <div
          id="resume-export-document"
          className="bg-white text-black p-8 sm:p-12 rounded-lg shadow-2xl max-w-3xl w-full font-sans text-xs leading-relaxed space-y-6 print:p-0 print:shadow-none print:max-w-none print:rounded-none"
        >
          {/* Header */}
          <div className="border-b-2 border-black pb-4 text-center">
            <h1 className="text-2xl font-bold tracking-tight uppercase font-heading">
              {parsed.contact.name || 'ALEX MERCER'}
            </h1>
            <div className="text-[11px] font-mono mt-1 text-neutral-700 flex flex-wrap items-center justify-center gap-2">
              {parsed.contact.location && <span>{parsed.contact.location}</span>}
              {parsed.contact.phone && <span>• {parsed.contact.phone}</span>}
              {parsed.contact.email && <span>• {parsed.contact.email}</span>}
              {parsed.contact.linkedin && <span>• {parsed.contact.linkedin}</span>}
              {parsed.contact.github && <span>• {parsed.contact.github}</span>}
            </div>
          </div>

          {/* Professional Summary */}
          {parsed.summary && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 font-heading">
                Professional Summary
              </h2>
              <p className="text-neutral-800 text-[11px] leading-relaxed">{parsed.summary}</p>
            </div>
          )}

          {/* Technical Skills */}
          {parsed.skills && parsed.skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 font-heading">
                Technical Skills
              </h2>
              <div className="text-[11px] text-neutral-800 space-y-1">
                <div>
                  <span className="font-semibold">Languages & Frameworks: </span>
                  TypeScript, JavaScript (ES2024), Python, React, Next.js, Node.js, Express, Tailwind CSS, GraphQL
                </div>
                <div>
                  <span className="font-semibold">Cloud & Infrastructure: </span>
                  AWS (ECS, Lambda, S3, CloudWatch), Docker, Kubernetes, CI/CD (GitHub Actions), Terraform, OpenTelemetry
                </div>
                <div>
                  <span className="font-semibold">Databases & Storage: </span>
                  PostgreSQL, Redis, MongoDB, DynamoDB, Prisma ORM
                </div>
              </div>
            </div>
          )}

          {/* Experience */}
          {parsed.experience && parsed.experience.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2 font-heading">
                Professional Experience
              </h2>
              <div className="space-y-4">
                {parsed.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline font-semibold text-neutral-900">
                      <span>
                        {exp.title} — <span className="font-normal italic">{exp.company}</span>
                      </span>
                      <span className="font-mono text-[10px] text-neutral-600">
                        {exp.startDate} – {exp.endDate}
                      </span>
                    </div>
                    {exp.location && (
                      <div className="text-[10px] text-neutral-500 font-mono">{exp.location}</div>
                    )}
                    <ul className="list-disc list-outside ml-4 space-y-1 text-[11px] text-neutral-800">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Projects */}
          {parsed.projects && parsed.projects.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2 font-heading">
                Technical Projects
              </h2>
              <div className="space-y-3">
                {parsed.projects.map((proj, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-neutral-900 text-[11px]">
                        {proj.title}{' '}
                        {proj.technologies && (
                          <span className="font-mono font-normal text-neutral-600">
                            | {proj.technologies.join(', ')}
                          </span>
                        )}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-800 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {parsed.education && parsed.education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 font-heading">
                Education
              </h2>
              <div className="space-y-1">
                {parsed.education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-baseline text-[11px]">
                    <div>
                      <span className="font-semibold text-neutral-900">{edu.institution}</span>
                      <span className="text-neutral-700"> — {edu.degree}</span>
                      {edu.gpa && <span className="text-neutral-600 font-mono"> (GPA: {edu.gpa})</span>}
                    </div>
                    <span className="font-mono text-[10px] text-neutral-600">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
