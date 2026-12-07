import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectSpec } from '../data/portfolioData';

interface ProjectDrawerProps {
  project: ProjectSpec | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/85"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-2xl h-full bg-[#0A0A0A] border-l border-[#1F1F1F] overflow-y-auto flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-10 py-8 space-y-10">
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#1F1F1F]">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A]">
              PROJECT {project.index} — TECHNICAL SPECIFICATION
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close technical specification drawer"
              className="inline-flex items-center gap-1.5 text-xs text-[#8A8A8A] hover:text-[#CCFF00] transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            <h3
              id="drawer-project-title"
              className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F0]"
            >
              {project.title}
            </h3>
            <p className="text-base text-[#F4F4F0] leading-[1.7]">{project.summary}</p>
          </div>

          <div className="pt-8 border-t border-[#1F1F1F] space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A]">
              01 — SYSTEM ARCHITECTURE
            </div>
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-[1.75]">
              {project.architectureOverview}
            </p>
          </div>

          <div className="pt-8 border-t border-[#1F1F1F] space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A]">
              02 — MODULE PIPELINE
            </div>
            <div className="space-y-6">
              {project.pipelineSteps.map((step) => (
                <div key={step.step} className="space-y-1.5">
                  <div className="text-sm font-semibold text-[#F4F4F0]">
                    {step.step}. {step.label}
                  </div>
                  <p className="text-sm text-[#A3A3A3] leading-[1.7]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#1F1F1F] space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A]">
              03 — STACK &amp; OUTCOMES
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#F4F4F0]">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <ul className="pt-3 space-y-2.5">
              {project.outcomes.map((outcome, i) => (
                <li key={i} className="text-sm text-[#A3A3A3] leading-[1.7]">
                  — {outcome}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 sm:px-10 py-6 border-t border-[#1F1F1F] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#CCFF00] text-[#0A0A0A] font-mono text-xs font-bold uppercase hover:bg-[#F4F4F0] transition-colors"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="text-xs text-[#8A8A8A]">Joshua S — Engineering Dossier</span>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#262626] text-[#F4F4F0] font-mono text-xs uppercase hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
              >
                <span>GITHUB REPO</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-[#262626] text-[#F4F4F0] text-xs font-semibold cursor-pointer hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
};
