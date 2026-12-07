import React from 'react';
import { CONTACT_INFO } from '../data/portfolioData';
import { scrollToSection } from '../utils/smoothScroll';

const NAV_ITEMS = [
  { id: 'cyhub', label: 'CyHub' },
  { id: 'projects', label: 'Work' },
  { id: 'academics', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const TopIndexBar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0A] border-b border-[#1F1F1F]">
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm font-semibold tracking-[-0.01em] text-[#F4F4F0] hover:text-[#CCFF00] transition-colors"
          >
            Joshua S
          </a>
          <span className="hidden sm:inline text-xs text-[#8A8A8A]">
            {CONTACT_INFO.location}
          </span>
        </div>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-5 sm:gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              className="text-sm text-[#8A8A8A] hover:text-[#CCFF00] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
