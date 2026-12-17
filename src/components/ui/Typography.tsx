import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';

interface HeadingProps {
  as?: HeadingLevel;
  children: ReactNode;
  className?: string;
}

const headingStyles: Record<HeadingLevel, string> = {
  h1: 'font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight leading-[1.12] sm:text-5xl lg:text-[3.5rem]',
  h2: 'font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight leading-[1.2] sm:text-4xl',
  h3: 'font-[family-name:var(--font-display)] text-xl font-semibold leading-[1.3] sm:text-2xl',
  h4: 'font-[family-name:var(--font-sans)] text-lg font-semibold leading-[1.35]',
};

export function Heading({ as = 'h2', children, className }: HeadingProps) {
  const Tag = as;
  return <Tag className={cn(headingStyles[as], className)}>{children}</Tag>;
}

interface TextProps {
  as?: 'p' | 'span' | 'div';
  variant?: 'body' | 'lead' | 'muted' | 'small';
  children: ReactNode;
  className?: string;
}

const textStyles: Record<NonNullable<TextProps['variant']>, string> = {
  body: 'text-base leading-[1.65] text-ink',
  lead: 'text-lg leading-[1.65] text-ink-muted sm:text-xl',
  muted: 'text-sm leading-[1.6] text-ink-muted',
  small: 'text-xs leading-[1.5] text-ink-muted',
};

export function Text({
  as = 'p',
  variant = 'body',
  children,
  className,
}: TextProps) {
  const Tag = as;
  return <Tag className={cn(textStyles[variant], className)}>{children}</Tag>;
}

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        'inline-block text-xs font-semibold uppercase tracking-[0.08em] text-purple',
        className
      )}
    >
      {children}
    </span>
  );
}
