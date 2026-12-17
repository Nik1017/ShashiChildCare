'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function HeartbeatToLeaf() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pulsePathRef = useRef<SVGPathElement | null>(null);
  const leafPathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const pulse = pulsePathRef.current;
    const leaf = leafPathRef.current;
    if (!svg || !pulse || !leaf) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const pulseLen = pulse.getTotalLength();
      const leafLen = leaf.getTotalLength();

      gsap.set(pulse, {
        strokeDasharray: pulseLen,
        strokeDashoffset: pulseLen,
      });
      gsap.set(leaf, {
        strokeDasharray: leafLen,
        strokeDashoffset: leafLen,
      });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to(pulse, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: 'power2.out',
      }).to(
        leaf,
        {
          strokeDashoffset: 0,
          duration: 0.75,
          ease: 'power2.out',
        },
        '-=0.25'
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 300 56"
      fill="none"
      aria-hidden="true"
      className="h-11 w-64 sm:w-72"
    >
      <path
        ref={pulsePathRef}
        d="M4 34 H58 L70 34 L78 14 L88 48 L98 22 L106 34 H178"
        stroke="#B33939"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        ref={leafPathRef}
        d="M178 34 C205 34, 224 14, 256 14 C252 38, 232 48, 206 42 C196 39, 186 35, 178 34 Z M202 36 C218 32, 234 25, 248 18"
        stroke="#2D6A4F"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
