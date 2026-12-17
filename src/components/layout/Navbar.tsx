'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';

const navLinks = [
  { href: '/childcare', key: 'childcare' },
  { href: '/akshya-patra', key: 'akshyaPatra' },
  { href: '/mission-2040', key: 'mission2040' },
  { href: '/health-articles', key: 'articles' },
  { href: '/gallery', key: 'gallery' },
  { href: '/contact', key: 'contact' },
] as const;

export function Navbar() {
  const t = useTranslations('Nav');
  const common = useTranslations('Common');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-ivory">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-purple sm:text-xl"
        >
          {/* Official Hospital Logo Slot: place supplied logo at public/images/logo.png to render automatically */}
          <span>{common('siteName')}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'border-b-2 py-1 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-purple text-purple'
                    : 'border-transparent text-navy hover:text-purple'
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
          <Link
            href="/donate"
            className={cn(
              'rounded-sm border px-3.5 py-1.5 text-sm font-medium transition-colors',
              pathname === '/donate'
                ? 'border-navy bg-navy text-ivory'
                : 'border-gold text-navy hover:bg-gold/15'
            )}
          >
            {t('donate')}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('menuClose') : t('menuOpen')}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border border-border bg-paper text-navy lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-border bg-paper lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-sm px-3 py-2.5 text-base font-medium',
                      isActive ? 'bg-sage/60 text-teal' : 'text-navy hover:bg-ivory'
                    )}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
              <Link
                href="/donate"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-sm border border-gold px-3 py-2.5 text-center text-base font-medium text-navy"
              >
                {t('donate')}
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
