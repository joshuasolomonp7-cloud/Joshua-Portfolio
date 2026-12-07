import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ADDITIONAL_PROJECTS, type ProjectSpec } from '../data/portfolioData';
import { ProjectDrawer } from './ProjectDrawer';
import { Reveal } from './Reveal';
import { MaskedText } from './MaskedText';

export const ProjectsIndex: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectSpec | null>(null);

  return (
    <section id="projects" className="scroll-mt-20 py-20 md:py-28 border-b border-[#1F1F1F]">
      <Reveal>
        <div className="md:sticky md:top-20 z-10 bg-[#0A0A0A] py-2 flex flex-wrap items-center justify-between gap-4 mb-8">
          <MaskedText>
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A] inline-block">
              02 — SELECTED WORK
            </span>
          </MaskedText>
          <span className="text-xs text-[#8A8A8A]">
            Select an entry to view technical specs
          </span>
        </div>
      </Reveal>

      <div className="divide-y divide-[#1F1F1F]">
        {ADDITIONAL_PROJECTS.map((project, idx) => (
          <Reveal key={project.id} delayMs={idx * 80}>
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group relative w-full text-left py-8 pl-4 pr-1 flex flex-col md:flex-row md:items-baseline justify-between gap-4 cursor-pointer"
            >
              {/* Tactile Left #CCFF00 Indicator Bar */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-6 bottom-6 w-[3px] bg-[#CCFF00] scale-y-0 opacity-0 group-hover:scale-y-100 group-hover:opacity-100 origin-center transition-all duration-200"
              />

              <div className="flex items-baseline gap-5 transition-transform duration-200 group-hover:translate-x-1">
                <span className="font-mono text-xs text-[#8A8A8A] group-hover:text-[#CCFF00] transition-colors duration-200 shrink-0">
                  {project.index}
                </span>
                <div className="space-y-2 max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F4F4F0] group-hover:text-[#CCFF00] transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A3A3A3] leading-[1.7]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-sm text-[#8A8A8A] group-hover:text-[#CCFF00] transition-all duration-200 group-hover:translate-x-1 shrink-0 pl-9 md:pl-0">
                <span>View Spec</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
