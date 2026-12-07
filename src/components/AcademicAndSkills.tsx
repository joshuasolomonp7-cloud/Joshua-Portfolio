import React from 'react';
import karunyaLogo from '../../karunya-logo.jpg';
import jainLogo from '../../jain-logo.jpg';
import vallabaLogo from '../../vallaba-logo.jpg';
import {
  ACADEMIC_TIMELINE,
  CERTIFICATIONS,
  SKILL_COLUMNS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { MaskedText } from './MaskedText';
import { ClipWipe } from './ClipWipe';
import { ScrambledText } from './ScrambledText';

const INSTITUTION_LOGOS: Record<string, string> = {
  '01': karunyaLogo,
  '02': jainLogo,
  '03': vallabaLogo,
};

export const AcademicAndSkills: React.FC = () => {
  return (
    <>
      {/* 03 — ACADEMIC TIMELINE */}
      <section id="academics" className="scroll-mt-20 py-20 md:py-28 border-b border-[#1F1F1F]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Sticky Section Index Header */}
          <div className="md:col-span-4 md:sticky md:top-24 md:self-start">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A] block">
              <ScrambledText intro effect="scramble" scrambleColor="#CCFF00" duration={0.9}>
                03 // ACADEMIC TIMELINE
              </ScrambledText>
            </span>
            <MaskedText className="mt-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#F4F4F0]">
                Education
              </h2>
            </MaskedText>
          </div>

          <div className="md:col-span-8 space-y-10">
            {ACADEMIC_TIMELINE.map((item, idx) => (
              <Reveal key={item.index} durationMs={450} delayMs={idx * 90}>
                <article className="group relative flex items-center gap-4 sm:gap-6 pl-3 transition-transform duration-200">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#CCFF00] scale-y-0 opacity-0 group-hover:scale-y-100 group-hover:opacity-100 transition-all duration-200"
                  />

                  {/* 56px -> 64px Light-Surface Institution Logo Badge with Horizontal Clip-Path Wipe */}
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F4F4F0] border border-[#262626] group-hover:border-[#CCFF00] p-1.5 shrink-0 transition-colors duration-200">
                    <ClipWipe delayMs={idx * 90} className="w-full h-full">
                      <img
                        src={INSTITUTION_LOGOS[item.index]}
                        alt={item.logoAlt}
                        className="w-full h-full object-contain"
                      />
                    </ClipWipe>
                  </div>

                  <div className="flex-1 space-y-1.5 transition-transform duration-200 group-hover:translate-x-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-[#8A8A8A]">
                        {item.period}
                      </span>
                      <span className="text-xs text-[#8A8A8A]">{item.location}</span>
                    </div>
                    <h3 className="text-lg font-bold tracking-[-0.01em] text-[#F4F4F0] group-hover:text-[#CCFF00] transition-colors duration-200">
                      {item.institution} — {item.degree}
                    </h3>
                    <p className="text-sm text-[#A3A3A3] leading-[1.7]">{item.focus}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — CERTIFICATIONS */}
      <section
        id="certifications"
        className="scroll-mt-20 py-20 md:py-28 border-b border-[#1F1F1F]"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Sticky Section Index Header */}
          <div className="md:col-span-4 md:sticky md:top-24 md:self-start">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A] block">
              <ScrambledText intro effect="scramble" scrambleColor="#CCFF00" duration={0.9}>
                04 // CERTIFICATIONS
              </ScrambledText>
            </span>
            <MaskedText className="mt-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#F4F4F0]">
                Completed Credentials
              </h2>
            </MaskedText>
          </div>

          <div className="md:col-span-8 space-y-8">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} durationMs={450} delayMs={idx * 100}>
                <article className="group relative pl-4 py-1">
                  {/* Tactile Left #CCFF00 Indicator Bar */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1 bottom-1 w-[3px] bg-[#CCFF00] scale-y-0 opacity-0 group-hover:scale-y-100 group-hover:opacity-100 origin-center transition-all duration-200"
                  />

                  <div className="space-y-2 transition-transform duration-200 group-hover:translate-x-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-lg font-bold tracking-[-0.01em] text-[#F4F4F0] group-hover:text-[#CCFF00] transition-colors duration-200">
                        {cert.title}
                      </h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 bg-[#CCFF00]/10 border border-[#CCFF00]/40 text-[11px] font-medium uppercase tracking-wide text-[#CCFF00] shrink-0">
                        {cert.status}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-[#8A8A8A]">{cert.issuer}</div>
                    <p className="text-sm text-[#A3A3A3] leading-[1.7]">
                      Focus: {cert.focus}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — TECHNICAL SKILLS */}
      <section id="skills" className="scroll-mt-20 py-20 md:py-28 border-b border-[#1F1F1F]">
        <Reveal durationMs={450}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
            {/* Sticky Section Index Header */}
            <div className="md:col-span-4 md:sticky md:top-24 md:self-start">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A] block">
                <ScrambledText intro effect="scramble" scrambleColor="#CCFF00" duration={0.9}>
                  05 // TECHNICAL FOUNDATIONS
                </ScrambledText>
              </span>
              <MaskedText className="mt-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#F4F4F0]">
                  Skills &amp; Active Study
                </h2>
              </MaskedText>
            </div>

            <div className="md:col-span-8 space-y-12">
              {SKILL_COLUMNS.map((group) => (
                <div key={group.index} className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#F4F4F0]">
                      {group.index === '01' && 'Programming (C & Python)'}
                      {group.index === '02' && 'Computer Networking Theory'}
                      {group.index === '03' && 'Systems & Embedded'}
                    </h3>
                    <span className="text-xs text-[#8A8A8A]">
                      {group.columnScope === 'PROFICIENT' ? 'Proficient' : 'Actively Studying'}
                    </span>
                  </div>

                  <ul className="space-y-4">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="leading-[1.7]">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-base font-medium text-[#F4F4F0]">
                            {skill.name}
                          </span>
                          <span className="text-xs text-[#8A8A8A]">
                            {skill.scope === 'PROFICIENT' ? 'Proficient' : 'Actively Studying'}
                          </span>
                        </div>
                        <p className="text-sm text-[#A3A3A3] leading-[1.7] mt-0.5">
                          {skill.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
};
