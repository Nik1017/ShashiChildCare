'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { Container, Section } from '@/components/ui/Section';
import { Eyebrow, Heading, Text } from '@/components/ui/Typography';

interface AnchorLink {
  href: string;
  label: string;
}

interface ChildcareHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  anchors: AnchorLink[];
}

export function ChildcareHero({
  eyebrow,
  title,
  subtitle,
  anchors,
}: ChildcareHeroProps) {
  const pulseRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pulseRef.current;
    if (!path) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.0,
        delay: 0.15,
        ease: 'power2.out',
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <Section theme="childcare" surface="ivory" className="pb-12 pt-10 md:pb-16 md:pt-16">
      <Container>
        <div className="max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <svg
              viewBox="0 0 180 32"
              fill="none"
              aria-hidden="true"
              className="h-6 w-36"
            >
              <path
                ref={pulseRef}
                d="M2 18 H42 L50 18 L57 6 L65 27 L73 12 L79 18 H178"
                stroke="#B33939"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Heading as="h1" className="text-navy">
              {title}
            </Heading>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Text variant="lead" className="max-w-[62ch]">
              {subtitle}
            </Text>
          </motion.div>

          <nav
            aria-label="Page sections"
            className="flex flex-wrap gap-2 border-t border-border pt-5"
          >
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="rounded-sm border border-border bg-paper px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-purple hover:text-purple"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </Section>
  );
}
