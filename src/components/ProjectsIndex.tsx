import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ADDITIONAL_PROJECTS,
  CYHUB_PROJECT_SPEC,
  type ProjectSpec,
} from '../data/portfolioData';
import { ProjectDrawer } from './ProjectDrawer';
import { ScrollStack, ScrollStackItem } from './ScrollStack';
import { ScrambledText } from './ScrambledText';

interface StackCardData {
  tag: string;
  subtitle: string;
  spec: ProjectSpec;
}

const STACK_CARDS: StackCardData[] = [
  {
    tag: '01 // CYHUB',
    subtitle: 'Interactive Cyber Labs & Escrow Security Marketplace',
    spec: CYHUB_PROJECT_SPEC,
  },
  {
    tag: '02 // NETSHIELD-IOT',
    subtitle:
      'ESP32 Promiscuous-Mode RF Radar, IEEE 802.11r Roaming & Port 53 DNS Sinkhole',
    spec: ADDITIONAL_PROJECTS[0],
  },
  {
    tag: '03 // LOCAL AI STUDY ASSISTANT',
    subtitle: 'Windows Automation & Study Tracker via Local Quantized Ollama LLMs',
    spec: ADDITIONAL_PROJECTS[1],
  },
  {
    tag: '04 // MULTI-SENSOR FIRE ALERT & SMART HOME',
    subtitle: 'ESP32 Hardware Prototypes (MQ-2 Smoke, Flame, DHT11, PIR, LDR)',
    spec: ADDITIONAL_PROJECTS[2],
  },
];

export const ProjectsIndex: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectSpec | null>(null);

  return (
    <section id="projects" className="scroll-mt-20 py-20 md:py-28 border-b border-[#1F1F1F]">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-12">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A] block">
            <ScrambledText intro effect="scramble" scrambleColor="#CCFF00" duration={0.9}>
              02 // SELECTED SYSTEMS
            </ScrambledText>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F0]">
            Engineering Stack
          </h2>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#8A8A8A]">
          CLICK ANY CARD FOR TECHNICAL SPEC
        </span>
      </div>

      <ScrollStack
        useWindowScroll
        smoothScroll={false}
        itemDistance={85}
        itemStackDistance={20}
        stackPosition="16%"
        itemScale={0.04}
        baseScale={0.86}
        dimAmount={0.28}
        holdDistance={160}
      >
        {STACK_CARDS.map((card) => (
          <ScrollStackItem
            key={card.tag}
            onClick={() => setSelectedProject(card.spec)}
            className="group p-6 sm:p-10 transition-colors duration-200 hover:border-[#CCFF00]"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="space-y-4 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#CCFF00]">
                    {card.tag}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8A8A8A]">
                    {card.spec.status}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#F4F4F0] group-hover:text-[#CCFF00] transition-colors duration-200">
                  {card.spec.liveUrl ? (
                    <a
                      href={card.spec.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="hover:underline underline-offset-4 decoration-[#CCFF00]"
                    >
                      {card.subtitle}
                    </a>
                  ) : (
                    card.subtitle
                  )}
                </h3>

                <p className="text-sm sm:text-base text-[#A3A3A3] leading-[1.7]">
                  {card.spec.architectureOverview}
                </p>

                <div className="pt-2 flex flex-wrap gap-2">
                  {card.spec.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-[#0A0A0A] border border-[#262626] font-mono text-[11px] uppercase text-[#F4F4F0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                {card.spec.liveUrl && (
                  <a
                    href={card.spec.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 bg-[#CCFF00] text-[#0A0A0A] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#F4F4F0] transition-colors"
                  >
                    <span>LIVE DEMO</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                  </a>
                )}

                {card.spec.repoUrl && (
                  <a
                    href={card.spec.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 border border-[#262626] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F4F4F0] hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
                  >
                    <span>GITHUB</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                  </a>
                )}

                <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#8A8A8A] group-hover:text-[#CCFF00] transition-all duration-200 group-hover:translate-x-1">
                  <span>OPEN SPEC</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </div>
              </div>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
