import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { MaskedText } from './MaskedText';
import { ScrambledText } from './ScrambledText';

function formatIstClock(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export const FooterContact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>(() => formatIstClock(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(formatIstClock(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_INFO.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact" className="scroll-mt-20 py-20 md:py-28">
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8A8A8A] block">
              <ScrambledText intro effect="scramble" scrambleColor="#CCFF00" duration={0.9}>
                06 // CONTACT
              </ScrambledText>
            </span>
            <MaskedText>
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-[#F4F4F0]">
                Get in Touch.
              </h2>
            </MaskedText>
            <p className="max-w-md text-base text-[#A3A3A3] leading-[1.7]">
              Open to cybersecurity internships, network engineering projects, and collaborative
              systems work.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-3">
              <div className="text-sm text-[#A3A3A3] break-all">{CONTACT_INFO.email}</div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group relative inline-flex items-center gap-2.5 bg-[#CCFF00] text-[#0A0A0A] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] hover:bg-[#F4F4F0] transition-colors duration-200 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[#0A0A0A] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-200"
                />
                <span className="inline-flex items-center gap-2.5 transition-transform duration-200 group-hover:translate-x-1">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                      <span>Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" strokeWidth={2} />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6">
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
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            <div className="text-xs text-[#8A8A8A]">
              Local Time: <span className="text-[#F4F4F0]">{istTime} IST</span> (UTC+05:30)
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#1F1F1F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#8A8A8A]">
          <span>© 2026 Joshua S — Coimbatore / Madurai, IN</span>
          <span>React 19 · TypeScript · Tailwind CSS</span>
        </div>
      </Reveal>
    </footer>
  );
};
