import React from 'react';
import { ArrowDownRight, ArrowUpRight, ShieldAlert, ShieldCheck, Terminal } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { ScrollExpand } from './ScrollExpand';
import { ScrambledText } from './ScrambledText';
import { scrollToSection } from '../utils/smoothScroll';

const CYHUB_MODULES = [
  {
    code: '01',
    title: 'Phish Catcher',
    detail:
      'RFC 822 header forensics inspecting SPF/DKIM failures, lookalike domains, and concealed payloads.',
    icon: ShieldAlert,
  },
  {
    code: '02',
    title: 'SQLi Breach Sandbox',
    detail:
      'Interactive query execution visualizer contrasting authentication bypasses against prepared statements.',
    icon: Terminal,
  },
  {
    code: '03',
    title: 'Firewall Rule Builder',
    detail:
      'Real-time perimeter port inspection locking down exposed RDP/FTP while permitting legitimate TLS.',
    icon: ShieldCheck,
  },
];

const CyHubSwissBackdrop: React.FC = () => (
  <div className="w-full h-full bg-[#0A0A0A] relative overflow-hidden">
    {/* Technical Swiss Hairline Grid Backdrop */}
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block opacity-75"
      aria-hidden="true"
    >
      <defs>
        <pattern id="swiss-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#1F1F1F" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1440" height="900" fill="url(#swiss-grid)" />
      {/* Architectural Crosshair Lines */}
      <line x1="0" y1="450" x2="1440" y2="450" stroke="#262626" strokeWidth="1" />
      <line x1="720" y1="0" x2="720" y2="900" stroke="#262626" strokeWidth="1" />
      {/* Geometric Node Wireframe */}
      <rect x="240" y="210" width="960" height="480" fill="none" stroke="#262626" strokeWidth="1" />
      <rect x="440" y="290" width="560" height="320" fill="none" stroke="#CCFF00" strokeOpacity="0.28" strokeWidth="1" />
      <line x1="240" y1="210" x2="440" y2="290" stroke="#262626" strokeWidth="1" />
      <line x1="1200" y1="210" x2="1000" y2="290" stroke="#262626" strokeWidth="1" />
      <line x1="240" y1="690" x2="440" y2="610" stroke="#262626" strokeWidth="1" />
      <line x1="1200" y1="690" x2="1000" y2="610" stroke="#262626" strokeWidth="1" />
      <rect x="714" y="444" width="12" height="12" fill="#CCFF00" fillOpacity="0.5" />
    </svg>
  </div>
);

export const CyHubShowcase: React.FC = () => {
  return (
    <section id="cyhub" className="scroll-mt-16 w-full bg-[#0A0A0A] border-b border-[#1F1F1F]">
      {/* Section Index Intro Header inside max-w-5xl */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-20 pb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[#8A8A8A]">
          <ScrambledText intro effect="scramble" scrambleColor="#CCFF00" duration={0.9}>
            01 // FLAGSHIP EXPANSION
          </ScrambledText>
        </h2>
        <a
          href={CONTACT_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.08em] text-[#8A8A8A] hover:text-[#CCFF00] transition-colors"
        >
          <span>GITHUB REPO</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Full-Bleed ScrollExpand Showcase */}
      <ScrollExpand
        useWindowScroll
        startWidth={48}
        startHeight={54}
        startRadius={0}
        endRadius={0}
        mediaZoom={1.25}
        scrollDistance={1.0}
        holdDistance={0.25}
        overlayScrim={0.8}
        title="CYHUB // 01"
        scrollHint="SCROLL TO EXPAND"
        mediaContent={<CyHubSwissBackdrop />}
      >
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 space-y-10">
          {/* Expanded Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#CCFF00]/10 border border-[#CCFF00]/40">
              <span className="w-1.5 h-1.5 bg-[#CCFF00]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#CCFF00]">
                REACT 19 · TYPESCRIPT · VITE
              </span>
            </div>

            <h3 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F0]">
              CyHub
            </h3>

            <p className="text-sm sm:text-lg text-[#A3A3A3] leading-[1.7]">
              Two-Sided Cybersecurity Learning Platform, Freelance Specialist Marketplace &amp;
              Small-Business Security Consulting built with React 19, TypeScript &amp; Vite.
            </p>
          </div>

          {/* Three Core Modules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CYHUB_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.code}
                  className="bg-[#0F0F0F]/95 border border-[#262626] p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#CCFF00]">
                      {mod.code}
                    </span>
                    <Icon className="w-4 h-4 text-[#CCFF00]" strokeWidth={1.8} />
                  </div>
                  <h4 className="text-base font-bold text-[#F4F4F0]">{mod.title}</h4>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] leading-[1.65]">
                    {mod.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Sharp #CCFF00 CTA Row */}
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group relative inline-flex items-center gap-2.5 bg-[#CCFF00] text-[#0A0A0A] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] hover:bg-[#F4F4F0] transition-colors duration-200 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1 bg-[#0A0A0A] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-200"
              />
              <span className="inline-flex items-center gap-2.5 transition-transform duration-200 group-hover:translate-x-1">
                <span>Inspect System Stack</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              </span>
            </button>

            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F4F4F0] hover:text-[#CCFF00] transition-colors"
            >
              <span>View Source</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
};
