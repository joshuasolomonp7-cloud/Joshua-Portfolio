import React, { useEffect, useRef, useState } from 'react';

interface PreloaderProps {
  targetRef: React.RefObject<HTMLElement | null>;
  onComplete: () => void;
}

interface MorphTransform {
  dx: number;
  dy: number;
  sx: number;
  sy: number;
}

const BOOT_STAGES = [
  { id: '01', label: '01. LOADING CORE MODULES', threshold: 0 },
  { id: '02', label: '02. VERIFYING CYHUB ENGINE', threshold: 38 },
  { id: '03', label: '03. READY', threshold: 82 },
] as const;

export const Preloader: React.FC<PreloaderProps> = ({ targetRef, onComplete }) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [morphTransform, setMorphTransform] = useState<MorphTransform | null>(null);
  const [fadingFrame, setFadingFrame] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const finishOnce = () => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(100);
      finishOnce();
      setDismissed(true);
      return;
    }

    const durationMs = 1350;
    const startTime = performance.now();
    let rafId = 0;
    let morphStartTimer = 0;
    let revealTimer = 0;
    let unmountTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      // Cubic ease-out: fast initial acceleration, smooth deceleration into 100%
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);

        morphStartTimer = window.setTimeout(() => {
          const frameEl = frameRef.current;
          const targetEl = targetRef.current;

          if (frameEl && targetEl) {
            const source = frameEl.getBoundingClientRect();
            const target = targetEl.getBoundingClientRect();

            if (source.width > 0 && source.height > 0 && target.width > 0 && target.height > 0) {
              setMorphTransform({
                dx: target.left - source.left,
                dy: target.top - source.top,
                sx: target.width / source.width,
                sy: target.height / source.height,
              });
            } else {
              setMorphTransform({ dx: 0, dy: -24, sx: 1, sy: 1 });
            }
          } else {
            setMorphTransform({ dx: 0, dy: -24, sx: 1, sy: 1 });
          }

          // Trigger Hero staggered reveals right as the 750ms morph lands
          revealTimer = window.setTimeout(() => {
            finishOnce();
            setFadingFrame(true);
          }, 700);

          unmountTimer = window.setTimeout(() => {
            setDismissed(true);
          }, 920);
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(morphStartTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [onComplete, targetRef]);

  if (dismissed) return null;

  const isMorphing = morphTransform !== null;
  const formattedCounter = String(progress).padStart(3, '0');
  const activeStageIndex = progress >= 82 ? 2 : progress >= 38 ? 1 : 0;

  return (
    <div
      aria-hidden={isMorphing}
      className={`fixed inset-0 z-[100] flex items-center justify-center px-6 ${
        isMorphing ? 'pointer-events-none' : ''
      }`}
    >
      {/* Dissolving Carbon Black Backdrop */}
      <div
        className={`absolute inset-0 bg-[#0A0A0A] transition-opacity duration-700 ease-out ${
          isMorphing ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Top-Left & Bottom-Right Registration Crosshairs */}
      <span
        aria-hidden="true"
        className={`fixed top-6 left-6 font-mono text-xl leading-none text-[#262626] select-none transition-opacity duration-300 ${
          isMorphing ? 'opacity-0' : 'opacity-100'
        }`}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className={`fixed bottom-6 right-6 font-mono text-xl leading-none text-[#262626] select-none transition-opacity duration-300 ${
          isMorphing ? 'opacity-0' : 'opacity-100'
        }`}
      >
        +
      </span>

      {/* Centerpiece Electric Lime-Yellow Geometric Frame (FLIP Morph Target) */}
      <div
        ref={frameRef}
        style={{
          transformOrigin: 'top left',
          transform: morphTransform
            ? `translate3d(${morphTransform.dx}px, ${morphTransform.dy}px, 0) scale(${morphTransform.sx}, ${morphTransform.sy})`
            : 'translate3d(0px, 0px, 0) scale(1, 1)',
          clipPath: isMorphing ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 0% 0%)',
          transition:
            'transform 750ms cubic-bezier(0.76, 0, 0.24, 1), clip-path 750ms cubic-bezier(0.76, 0, 0.24, 1), opacity 220ms ease-out',
        }}
        className={`relative z-10 w-full max-w-[360px] bg-[#0A0A0A] border border-[#CCFF00] p-6 sm:p-7 will-change-[transform,clip-path,opacity] ${
          fadingFrame ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Top-left double accent corner */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#CCFF00]"
        />

        {/* Inner telemetry fades cleanly as frame morphs into the Hero portrait */}
        <div
          className={`space-y-6 transition-opacity duration-200 ${
            isMorphing ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {/* Monogram Header */}
          <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 bg-[#CCFF00] animate-swiss-pulse"
              />
              <span className="font-mono text-sm font-bold tracking-[0.14em] text-[#CCFF00]">
                JS // 26
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8A8A8A]">
              TELEMETRY
            </span>
          </div>

          {/* 3-Stage Live Boot Log */}
          <div className="space-y-2 font-mono text-[11px] uppercase tracking-[0.06em]">
            {BOOT_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIndex;
              const isCompleted = idx < activeStageIndex || (progress === 100 && idx === 2);
              return (
                <div
                  key={stage.id}
                  className={`flex items-center justify-between transition-colors duration-200 ${
                    isActive
                      ? 'text-[#CCFF00]'
                      : isCompleted
                      ? 'text-[#F4F4F0]'
                      : 'text-[#525252]'
                  }`}
                >
                  <span>{stage.label}</span>
                  <span className="text-[10px]">
                    {isCompleted && idx < 2 ? 'OK' : isActive ? '>>' : '--'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Counter & 2px Progress Bar */}
          <div className="space-y-3 pt-2">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8A8A8A]">
                SYSTEM SEQUENCE
              </span>
              <span className="font-mono text-3xl font-bold tracking-[-0.03em] text-[#F4F4F0] tabular-nums">
                {formattedCounter}%
              </span>
            </div>
            <div className="w-full h-[2px] bg-[#1F1F1F]">
              <div
                className="h-full bg-[#CCFF00] origin-left"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
