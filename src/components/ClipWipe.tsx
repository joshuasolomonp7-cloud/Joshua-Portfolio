import React, { useEffect, useRef, useState } from 'react';

interface ClipWipeProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  /** When provided, controls wipe directly instead of using IntersectionObserver. */
  active?: boolean;
}

export const ClipWipe: React.FC<ClipWipeProps> = ({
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
        threshold: 0.15,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isControlled]);

  return (
    <div
      ref={ref}
      style={{
        clipPath: revealed ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
        transitionDelay: `${delayMs}ms`,
      }}
      className={`overflow-hidden transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-[clip-path] ${className}`}
    >
      <div
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          revealed ? 'scale-100' : 'scale-105'
        }`}
      >
        {children}
      </div>
    </div>
  );
};

