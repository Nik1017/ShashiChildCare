'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface TimelineEntry {
  period: string;
  title: string;
  institution: string;
  detail: string;
}

interface JourneyTimelineProps {
  entries: TimelineEntry[];
}

export function JourneyTimeline({ entries }: JourneyTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-9">
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-2 top-2 w-px bg-border"
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute bottom-2 left-2 top-2 w-0.5 bg-purple"
      />

      <div className="space-y-8">
        {entries.map((entry, idx) => (
          <div key={`${entry.title}-${idx}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-purple bg-ivory sm:-left-[33px]"
            />
            <p className="text-xs font-semibold uppercase tracking-wider text-purple">
              {entry.period}
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-navy">
              {entry.title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-green">
              {entry.institution}
            </p>
            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink-muted">
              {entry.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
