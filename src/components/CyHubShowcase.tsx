import React, { useState } from 'react';
import { ArrowUpRight, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { MaskedText } from './MaskedText';

const CYHUB_HIGHLIGHTS = [
  {
    title: 'Interactive Cyber Labs',
    description:
      'Browser-based simulations covering Phish Catcher header forensics, SQLi query parsing, and firewall rule hardening.',
  },
  {
    title: 'Specialist Escrow Marketplace',
    description:
      'Connects vetted cybersecurity analysts and vCISOs with milestone-gated escrow engagements.',
  },
  {
    title: 'Small-Business Intake',
    description:
      'Guided security posture assessment helping Indian MSMEs establish baseline hygiene and compliance.',
  },
];

export const CyHubShowcase: React.FC = () => {
  const [rdpBlocked, setRdpBlocked] = useState(true);

  return (
    <section id="cyhub" className="scroll-mt-16 py-20 md:py-28 border-b border-[#1F1F1F]">
      <Reveal>
        {/* Sticky Section Index Header */}
        <div className="md:sticky md:top-20 z-10 bg-[#0A0A0A] py-2 flex flex-wrap items-center justify-between gap-4 mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A]">
            01 — FEATURED PROJECT
          </span>
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm text-[#8A8A8A] hover:text-[#CCFF00] transition-colors"
          >
            <span>Source Repository</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Spacious 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Title, 2-sentence Overview, 3 Clean Bullet Points */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <MaskedText>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F0]">
                  CyHub
                </h2>
              </MaskedText>
              <p className="text-base text-[#A3A3A3] leading-[1.75]">
                A two-sided cybersecurity learning platform, specialist marketplace, and
                small-business consulting application built with React 19, TypeScript, and Vite.
                Designed to train students in hands-on browser sandboxes while connecting MSMEs with
                verified security guidance.
              </p>
            </div>

            <ul className="space-y-5">
              {CYHUB_HIGHLIGHTS.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 bg-[#CCFF00] mt-2.5 shrink-0"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-[#F4F4F0]">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#A3A3A3] leading-[1.65]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-1 text-xs text-[#8A8A8A] flex flex-wrap gap-x-5 gap-y-2">
              <span>React 19</span>
              <span>TypeScript</span>
              <span>Vite</span>
              <span>Tailwind CSS</span>
            </div>
          </div>

          {/* Right: Single Clean UI Preview Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#111111] border border-[#262626] p-6 sm:p-8 space-y-7">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#1F1F1F]">
                <div>
                  <div className="text-sm font-semibold text-[#F4F4F0]">
                    CyHub Security Console
                  </div>
                  <div className="text-xs text-[#8A8A8A] mt-0.5">
                    Interactive Cyber Arcade Modules
                  </div>
                </div>
                <span className="text-xs font-medium text-[#CCFF00]">Active</span>
              </div>

              {/* Phish Catcher Module Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#F4F4F0]">
                    <ShieldAlert className="w-4 h-4 text-[#CCFF00] shrink-0" />
                    <span>Phish Catcher</span>
                  </div>
                  <span className="text-xs text-[#CCFF00]">Quarantined</span>
                </div>
                <div className="bg-[#0A0A0A] border border-[#1F1F1F] p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#8A8A8A]">Sender</span>
                    <span className="text-[#F4F4F0] font-mono break-all">billing@paypa1-support.com</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#8A8A8A]">Detection</span>
                    <span className="text-[#A3A3A3]">Typosquat Domain · SPF Fail</span>
                  </div>
                </div>
              </div>

              {/* Firewall Module Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#F4F4F0]">
                    <ShieldCheck className="w-4 h-4 text-[#CCFF00] shrink-0" />
                    <span>Firewall Builder</span>
                  </div>
                  <span className="text-xs text-[#8A8A8A]">
                    {rdpBlocked ? 'Perimeter Hardened' : 'Port 3389 Exposed'}
                  </span>
                </div>

                <div className="bg-[#0A0A0A] border border-[#1F1F1F] divide-y divide-[#1F1F1F]">
                  <button
                    type="button"
                    onClick={() => setRdpBlocked((prev) => !prev)}
                    className="w-full px-4 py-3 flex items-center justify-between text-xs cursor-pointer hover:bg-[#161616] transition-colors"
                  >
                    <span className="text-[#F4F4F0]">TCP / 3389 — Remote Desktop (RDP)</span>
                    <span className={rdpBlocked ? 'text-[#CCFF00] font-medium' : 'text-[#F4F4F0]'}>
                      {rdpBlocked ? 'Blocked' : 'Allowed'}
                    </span>
                  </button>
                  <div className="px-4 py-3 flex items-center justify-between text-xs">
                    <span className="text-[#F4F4F0]">TCP / 443 — HTTPS Traffic</span>
                    <span className="text-[#A3A3A3]">Allowed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
