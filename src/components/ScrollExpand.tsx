import React, { useEffect, useRef, useState } from 'react';
import './ScrollExpand.css';

export interface ScrollExpandProps {
  useWindowScroll?: boolean;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  overlayScrim?: number;
  title?: string;
  scrollHint?: string;
  mediaContent?: React.ReactNode;
  children?: React.ReactNode;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export const ScrollExpand: React.FC<ScrollExpandProps> = ({
  useWindowScroll = true,
  startWidth = 48,
  startHeight = 54,
  startRadius = 0,
  endRadius = 0,
  mediaZoom = 1.25,
  scrollDistance = 1.0,
  holdDistance = 0.25,
  overlayScrim = 0.8,
  title = 'CYHUB // 01',
  scrollHint = 'SCROLL TO EXPAND',
  mediaContent,
  children,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth < 640);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    if (!useWindowScroll) return;

    let rafId = 0;

    const update = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const totalScrollPx = Math.max(1, scrollDistance * window.innerHeight);
      const scrolledIn = -rect.top;
      const ratio = clamp01(scrolledIn / totalScrollPx);
      setProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [scrollDistance, useWindowScroll]);

  const effectiveStartWidth = isMobile ? Math.max(startWidth, 86) : startWidth;
  const currentWidth = effectiveStartWidth + (100 - effectiveStartWidth) * progress;
  const currentHeight = startHeight + (100 - startHeight) * progress;
  const currentRadius = startRadius + (endRadius - startRadius) * progress;
  const currentZoom = mediaZoom - (mediaZoom - 1) * progress;
  const currentScrim = 0.22 + (overlayScrim - 0.22) * progress;

  const introOpacity = clamp01(1 - progress * 2.4);
  const revealProgress = clamp01((progress - 0.48) / 0.42);

  const trackHeightVh = (1 + scrollDistance + holdDistance) * 100;

  return (
    <div
      ref={trackRef}
      style={{ height: `${trackHeightVh}vh` }}
      className="scroll-expand"
    >
      <div className="scroll-expand__sticky">
        <div
          className="scroll-expand__frame"
          style={{
            width: `${currentWidth}vw`,
            height: `${currentHeight}vh`,
            borderRadius: `${currentRadius}px`,
          }}
        >
          {/* Zooming Media / Technical Backdrop */}
          <div
            className="scroll-expand__media"
            style={{ transform: `scale(${currentZoom})` }}
          >
            {mediaContent}
          </div>

          {/* Progressive Overlay Scrim */}
          <div
            className="scroll-expand__scrim"
            style={{ opacity: currentScrim }}
          />

          {/* Unexpanded Center Title & Hint */}
          <div
            className="scroll-expand__intro"
            style={{
              opacity: introOpacity,
              transform: `translate3d(0, ${-progress * 28}px, 0)`,
            }}
          >
            <h2 className="scroll-expand__title text-4xl sm:text-6xl md:text-7xl">
              {title}
            </h2>
            <p className="scroll-expand__hint">{scrollHint}</p>
          </div>

          {/* Expanded Reveal Overlay */}
          <div
            className="scroll-expand__overlay"
            style={{
              opacity: revealProgress,
              transform: `translate3d(0, ${(1 - revealProgress) * 24}px, 0)`,
              pointerEvents: revealProgress > 0.35 ? 'auto' : 'none',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
