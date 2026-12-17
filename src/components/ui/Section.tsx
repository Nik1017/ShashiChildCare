import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type InitiativeTheme =
  | 'childcare'
  | 'akshya-patra'
  | 'mission-2040'
  | 'donate';

export type SectionSurface = 'ivory' | 'paper' | 'sage' | 'purple' | 'teal' | 'navy';

const surfaceStyles: Record<SectionSurface, string> = {
  ivory: 'bg-ivory text-ink',
  paper: 'bg-paper text-ink',
  sage: 'bg-sage text-navy',
  purple: 'bg-purple text-ivory',
  teal: 'bg-green text-ivory',
  navy: 'bg-navy text-ivory',
};

interface ContainerProps {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}

export function Container({ children, className, narrow = false }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        narrow ? 'max-w-3xl' : 'max-w-7xl',
        className
      )}
    >
      {children}
    </div>
  );
}

interface SectionProps {
  id?: string;
  theme?: InitiativeTheme;
  surface?: SectionSurface;
  bordered?: boolean;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  theme,
  surface = 'ivory',
  bordered = false,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={cn(
        'py-14 md:py-20 lg:py-24',
        surfaceStyles[surface],
        bordered && 'border-t border-border',
        className
      )}
    >
      {children}
    </section>
  );
}
