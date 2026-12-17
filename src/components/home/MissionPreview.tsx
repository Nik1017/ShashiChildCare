'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Droplets, Leaf, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MissionStage {
  id: 'clean' | 'green' | 'pure';
  label: string;
  description: string;
}

interface MissionPreviewProps {
  stages: MissionStage[];
}

export function MissionPreview({ stages }: MissionPreviewProps) {
  const [activeId, setActiveId] = useState<MissionStage['id']>('clean');
  const activeStage = stages.find((s) => s.id === activeId) ?? stages[0];

  const icons = {
    clean: Sparkles,
    green: Leaf,
    pure: Droplets,
  };

  return (
    <div className="rounded-md border border-teal/20 bg-paper p-6 sm:p-8">
      <div
        role="tablist"
        aria-label="Mission 2040 Pillars"
        className="mb-6 flex flex-wrap gap-2 border-b border-border pb-4"
      >
        {stages.map((stage) => {
          const isSelected = stage.id === activeId;
          const Icon = icons[stage.id];
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(stage.id)}
              className={cn(
                'relative inline-flex cursor-pointer items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium transition-colors',
                isSelected ? 'text-ivory' : 'text-navy hover:bg-sage/50'
              )}
            >
              {isSelected ? (
                <motion.span
                  layoutId="mission-stage-pill"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-sm bg-green"
                />
              ) : null}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{stage.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-green">
                {activeStage.label}
              </p>
              <p className="text-base leading-relaxed text-ink-muted">
                {activeStage.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="md:col-span-6">
          <div className="rounded-sm border border-border bg-ivory p-4">
            <svg
              viewBox="0 0 360 150"
              fill="none"
              aria-hidden="true"
              className="h-auto w-full"
            >
              {/* Sky & Horizon */}
              <rect width="360" height="150" rx="4" fill="#F7F6EF" />
              <path
                d="M0 112 Q90 98 180 112 T360 108 V150 H0 Z"
                fill={activeId === 'pure' ? '#DDE8D8' : '#E9EFE4'}
              />

              {/* Cleanest: Civic pathways & organized skyline */}
              <g opacity={activeId === 'clean' ? 1 : 0.45}>
                <rect x="34" y="68" width="28" height="44" fill="#243746" />
                <rect x="68" y="54" width="32" height="58" fill="#174C49" />
                <rect x="106" y="74" width="24" height="38" fill="#243746" />
                <line
                  x1="24"
                  y1="112"
                  x2="146"
                  y2="112"
                  stroke="#D6A55D"
                  strokeWidth="2"
                />
              </g>

              {/* Greenest: Native tree canopy */}
              <g opacity={activeId === 'green' ? 1 : 0.45}>
                <line x1="196" y1="88" x2="196" y2="112" stroke="#243746" strokeWidth="3" />
                <circle cx="196" cy="74" r="18" fill="#174C49" />
                <line x1="238" y1="82" x2="238" y2="114" stroke="#243746" strokeWidth="3" />
                <circle cx="238" cy="64" r="22" fill="#174C49" opacity="0.85" />
                <line x1="280" y1="90" x2="280" y2="112" stroke="#243746" strokeWidth="2.5" />
                <circle cx="280" cy="78" r="15" fill="#D6A55D" opacity="0.8" />
              </g>

              {/* Purest: Flowing water & sun */}
              <g opacity={activeId === 'pure' ? 1 : 0.5}>
                <circle cx="314" cy="36" r="14" fill="#D6A55D" />
                <path
                  d="M20 128 Q100 120 180 128 T340 126"
                  stroke="#174C49"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M44 138 Q120 132 200 138 T324 136"
                  stroke="#174C49"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.6"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
