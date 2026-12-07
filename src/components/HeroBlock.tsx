import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import profileImg from '../../profile.jpeg';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { MaskedText } from './MaskedText';
import { ClipWipe } from './ClipWipe';
import { ScrambledText } from './ScrambledText';
import { scrollToSection } from '../utils/smoothScroll';

interface HeroBlockProps {
  portraitRef: React.RefObject<HTMLElement | null>;
  revealed: boolean;
}

export const HeroBlock: React.FC<HeroBlockProps> = ({ portraitRef, revealed }) => {
  return (
    <section id="top" className="py-20 md:py-28 border-b border-[#1F1F1F]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column: Staggered Masked & Scrambled Reveals */}
        <div className="lg:col-span-7 space-y-6">
          {/* Small #CCFF00 Status Badge */}
          <MaskedText active={revealed} delayMs={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#CCFF00]/10 border border-[#CCFF00]/40">
              <span
                aria-hidden="true"
                className="inline-block w-1.5 h-1.5 bg-[#CCFF00] animate-swiss-pulse shrink-0"
              />
              <span className="text-xs font-medium tracking-wide text-[#CCFF00]">
                B.Tech Cybersecurity // Year 1
              </span>
            </div>
          </MaskedText>

          {/* Left-Aligned Display Headline with Kinetic ScrambledText */}
          <MaskedText active={revealed} delayMs={80}>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F4F4F0]">
              <ScrambledText
                intro
                trigger={revealed}
                clickBurst
                effect="scramble"
                scrambleColor="#CCFF00"
                scrambleChars="01/.:"
                duration={1.1}
                radius={90}
              >
                Joshua S — Cybersecurity Engineering & Systems Builder.
              </ScrambledText>
            </h1>
          </MaskedText>

          {/* Concise Bio with Kinetic ScrambledText */}
          <MaskedText active={revealed} delayMs={160}>
            <div className="max-w-xl text-base sm:text-lg text-[#A3A3A3] leading-[1.7]">
              <ScrambledText
                intro
                trigger={revealed}
                clickBurst
                effect="scramble"
                scrambleColor="#CCFF00"
                scrambleChars="01/.:"
                duration={1.1}
                radius={90}
              >
                First-year B.Tech Cybersecurity undergraduate building foundational depth in C, Python, and computer networking theory, alongside interactive web security platforms and ESP32 embedded hardware prototypes.
              </ScrambledText>
            </div>
          </MaskedText>

          {/* Primary #CCFF00 CTA + Clean Text Links */}
          <MaskedText active={revealed} delayMs={250}>
            <div className="pt-4 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#cyhub"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('cyhub');
                }}
                className="group relative inline-flex items-center gap-2.5 bg-[#CCFF00] text-[#0A0A0A] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] hover:bg-[#F4F4F0] transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[#0A0A0A] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-200"
                />
                <span className="inline-flex items-center gap-2.5 transition-transform duration-200 group-hover:translate-x-1">
                  <span>Explore CyHub</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                </span>
              </a>

              <a
                href="#academics"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('academics');
                }}
                className="group relative inline-flex items-center pl-2.5 text-sm font-medium text-[#F4F4F0] hover:text-[#CCFF00] transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0.5 bottom-0.5 w-[2px] bg-[#CCFF00] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                />
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  View Academic Index
                </span>
              </a>

              <div className="flex flex-wrap items-center gap-5">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label === 'Email' ? undefined : '_blank'}
                    rel={link.label === 'Email' ? undefined : 'noopener noreferrer'}
                    className="group inline-flex items-center gap-1 text-sm text-[#8A8A8A] hover:text-[#CCFF00] transition-colors duration-200"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {link.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                  </a>
                ))}
              </div>
            </div>
          </MaskedText>
        </div>

        {/* Right Column: Swiss Editorial Framed Portrait (Morph Target) */}
        <div className="lg:col-span-5 flex lg:justify-end">
          <figure
            ref={portraitRef}
            className={`group relative w-full max-w-[340px] bg-[#111111] border border-[#262626] transition-opacity duration-300 ${
              revealed ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Subtle Electric Lime-Yellow Top-Left Corner Accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-10 w-5 h-5 border-t-2 border-l-2 border-[#CCFF00]"
            />

            <ClipWipe active={revealed} delayMs={60}>
              <img
                src={profileImg}
                alt="Joshua S — B.Tech Cybersecurity undergraduate portrait"
                className="w-full aspect-[4/5] object-cover object-top grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500 ease-out block"
              />
            </ClipWipe>

            <figcaption className="border-t border-[#262626] px-4 py-3 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F4F4F0]">
                JOSHUA S // 2026
              </span>
              <span className="inline-block w-2 h-2 bg-[#CCFF00]" aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
