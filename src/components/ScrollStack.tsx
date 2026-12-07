import React, { Children, useEffect, useRef } from 'react';
import './ScrollStack.css';

export interface ScrollStackItemProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  className = '',
  onClick,
}) => {
  return (
    <div
      data-stack-card
      onClick={onClick}
      className={`scroll-stack-card ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div data-stack-dim className="scroll-stack-card__dim" style={{ opacity: 0 }} />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export interface ScrollStackProps {
  children: React.ReactNode;
  useWindowScroll?: boolean;
  smoothScroll?: boolean;
  itemDistance?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  itemScale?: number;
  baseScale?: number;
  dimAmount?: number;
  holdDistance?: number;
  className?: string;
}

function parseStackPosition(stackPosition: string, viewportHeight: number): number {
  if (stackPosition.endsWith('%')) {
    const pct = parseFloat(stackPosition) / 100;
    return Number.isFinite(pct) ? pct * viewportHeight : viewportHeight * 0.16;
  }
  const px = parseFloat(stackPosition);
  return Number.isFinite(px) ? px : 120;
}

export const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  useWindowScroll = true,
  smoothScroll = false,
  itemDistance = 85,
  itemStackDistance = 20,
  stackPosition = '16%',
  itemScale = 0.04,
  baseScale = 0.86,
  dimAmount = 0.28,
  holdDistance = 160,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const childArray = Children.toArray(children);

  useEffect(() => {
    if (!useWindowScroll) return;
    // Keep smoothScroll disabled for native window scroll responsiveness
    void smoothScroll;

    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('[data-stack-card]')
    );
    const dims = cards.map((card) =>
      card.querySelector<HTMLElement>('[data-stack-dim]')
    );

    if (cards.length === 0) return;

    let baseTops: number[] = [];
    let rafId = 0;

    const measure = () => {
      cards.forEach((card) => {
        card.style.transform = 'none';
      });
      const scrollY = window.scrollY;
      baseTops = cards.map((card) => card.getBoundingClientRect().top + scrollY);
    };

    const update = () => {
      rafId = 0;
      if (baseTops.length !== cards.length) {
        measure();
      }

      const scrollY = window.scrollY;
      const stackPosPx = parseStackPosition(stackPosition, window.innerHeight);
      const lastIdx = cards.length - 1;
      const pinEnd =
        baseTops[lastIdx] -
        stackPosPx -
        lastIdx * itemStackDistance +
        holdDistance;

      for (let i = 0; i < cards.length; i += 1) {
        const card = cards[i];
        const cardTop = baseTops[i];
        const pinStart = cardTop - stackPosPx - i * itemStackDistance;

        let translateY = 0;
        if (scrollY >= pinStart && scrollY <= pinEnd) {
          translateY = scrollY - cardTop + stackPosPx + i * itemStackDistance;
        } else if (scrollY > pinEnd) {
          translateY = pinEnd - cardTop + stackPosPx + i * itemStackDistance;
        }

        // Compute stack burial depth from subsequent cards
        let depth = 0;
        for (let j = i + 1; j < cards.length; j += 1) {
          const jPinStart = baseTops[j] - stackPosPx - j * itemStackDistance;
          const jApproach = jPinStart - 240;
          const prog = Math.min(1, Math.max(0, (scrollY - jApproach) / 240));
          depth += prog;
        }

        const scale = Math.max(baseScale, 1 - depth * itemScale);
        const dimOpacity = Math.min(0.7, depth * dimAmount);

        card.style.zIndex = String(i + 1);
        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

        const dimEl = dims[i];
        if (dimEl) {
          dimEl.style.opacity = dimOpacity.toFixed(3);
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        measure();
        update();
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [
    baseScale,
    childArray.length,
    dimAmount,
    holdDistance,
    itemDistance,
    itemScale,
    itemStackDistance,
    smoothScroll,
    stackPosition,
    useWindowScroll,
  ]);

  return (
    <div
      ref={containerRef}
      style={{ paddingBottom: `${holdDistance}px` }}
      className={`scroll-stack ${className}`}
    >
      {childArray.map((child, idx) => (
        <div
          key={idx}
          style={{
            marginBottom: idx < childArray.length - 1 ? `${itemDistance}px` : '0px',
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};
