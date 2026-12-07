import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import './ScrambledText.css';

export interface ScrambledTextProps {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  radius?: number;
  duration?: number;
  speed?: number;
  scrambleChars?: string;
  scrambleColor?: string;
  effect?: 'scramble' | 'decode';
  intro?: boolean;
  trigger?: boolean;
  clickBurst?: boolean;
}

interface CharEntry {
  el: HTMLSpanElement;
  original: string;
  activeTween: gsap.core.Tween | null;
}

export const ScrambledText: React.FC<ScrambledTextProps> = ({
  children,
  className = '',
  style,
  radius = 90,
  duration = 1.1,
  speed = 0.5,
  scrambleChars = '01/.:',
  scrambleColor = '#CCFF00',
  effect = 'scramble',
  intro = false,
  trigger,
  clickBurst = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const charsRef = useRef<CharEntry[]>([]);
  const introPlayedRef = useRef(false);

  const tokens = useMemo(() => {
    const text = typeof children === 'string' ? children : String(children ?? '');
    return text.split(/(\s+)/);
  }, [children]);

  const scrambleChar = useCallback(
    (entry: CharEntry, charDuration: number, delay = 0) => {
      if (!entry.original.trim()) return;

      if (entry.activeTween) {
        entry.activeTween.kill();
      }

      const glyphPool = scrambleChars.length > 0 ? scrambleChars : '01/.:';
      const state = { progress: 0 };
      let lastSwap = 0;
      const stepInterval = Math.max(0.025, 0.065 * (1 - Math.min(0.8, speed * 0.5)));

      entry.activeTween = gsap.to(state, {
        progress: 1,
        duration: Math.max(0.18, charDuration),
        delay,
        ease: 'none',
        onStart: () => {
          entry.el.style.color = scrambleColor;
        },
        onUpdate: () => {
          if (state.progress >= 0.96) {
            entry.el.textContent = entry.original;
            entry.el.style.color = '';
            return;
          }
          const now = performance.now() / 1000;
          if (now - lastSwap >= stepInterval) {
            lastSwap = now;
            const idx = Math.floor(Math.random() * glyphPool.length);
            entry.el.textContent = glyphPool[idx];
            entry.el.style.color = scrambleColor;
          }
        },
        onComplete: () => {
          entry.el.textContent = entry.original;
          entry.el.style.color = '';
          entry.activeTween = null;
        },
      });
    },
    [scrambleChars, scrambleColor, speed]
  );

  const runFullDecode = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const entries = charsRef.current;
    const count = entries.length || 1;
    const maxStagger = Math.min(0.45, duration * 0.42);

    entries.forEach((entry, idx) => {
      const ratio = idx / count;
      const delay = effect === 'decode' ? ratio * maxStagger : ratio * maxStagger * 0.75;
      const charDuration = Math.max(0.28, duration - delay * 0.6);
      scrambleChar(entry, charDuration, delay);
    });
  }, [duration, effect, scrambleChar]);

  // Register char spans cleanly on mount / text change
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const spanNodes = Array.from(
      container.querySelectorAll<HTMLSpanElement>('[data-scramble-char]')
    );
    charsRef.current = spanNodes.map((el) => ({
      el,
      original: el.dataset.scrambleChar ?? el.textContent ?? '',
      activeTween: null,
    }));

    return () => {
      charsRef.current.forEach((entry) => {
        if (entry.activeTween) {
          entry.activeTween.kill();
        }
        entry.el.textContent = entry.original;
        entry.el.style.color = '';
      });
    };
  }, [tokens]);

  // Controlled trigger OR IntersectionObserver intro decode
  useEffect(() => {
    if (!intro) return;

    if (trigger !== undefined) {
      if (trigger && !introPlayedRef.current) {
        introPlayedRef.current = true;
        runFullDecode();
      }
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    if (!('IntersectionObserver' in window)) {
      if (!introPlayedRef.current) {
        introPlayedRef.current = true;
        runFullDecode();
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !introPlayedRef.current) {
            introPlayedRef.current = true;
            runFullDecode();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [intro, runFullDecode, trigger]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (radius <= 0) return;
    const pointerX = e.clientX;
    const pointerY = e.clientY;

    for (const entry of charsRef.current) {
      if (entry.activeTween) continue;
      const rect = entry.el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dist = Math.hypot(pointerX - cx, pointerY - cy);

      if (dist < radius) {
        const proximity = 1 - dist / radius;
        scrambleChar(entry, 0.25 + proximity * 0.35, 0);
      }
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!clickBurst) return;
    const clickX = e.clientX;
    const clickY = e.clientY;

    charsRef.current.forEach((entry) => {
      const rect = entry.el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dist = Math.hypot(clickX - cx, clickY - cy);
      const delay = Math.min(0.28, dist / 1400);
      scrambleChar(entry, 0.45, delay);
    });
  };

  return (
    <div
      ref={containerRef}
      style={style}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
      className={`scrambled-text ${className}`}
    >
      {tokens.map((token, tokenIdx) => {
        if (/^\s+$/.test(token)) {
          return (
            <span key={`sp-${tokenIdx}`} className="scrambled-text__space">
              {token}
            </span>
          );
        }

        return (
          <span key={`wd-${tokenIdx}`} className="scrambled-text__word">
            {Array.from(token).map((char, charIdx) => (
              <span
                key={`ch-${tokenIdx}-${charIdx}`}
                data-scramble-char={char}
                className="scrambled-text__char"
              >
                {char}
              </span>
            ))}
          </span>
        );
      })}
    </div>
  );
};
