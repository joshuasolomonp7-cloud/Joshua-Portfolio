import React, { useEffect, useRef, useState } from 'react';

interface MaskedTextProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  /** When provided, controls reveal directly instead of using IntersectionObserver. */
  active?: boolean;
}

export const MaskedText: React.FC<MaskedTextProps> = ({
  children,
  className = '',
  delayMs = 0,
  active,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  const isControlled = active !== undefined;
  const revealed = isControlled ? active : inView;

  useEffect(() => {
    if (isControlled) return;
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setInView(true);
      return;
    }

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isControlled]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
          revealed ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
      >
        {children}
      </div>
    </div>
  );
};

