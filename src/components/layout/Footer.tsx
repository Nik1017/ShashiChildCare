import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Container } from '@/components/ui/Section';

export function Footer() {
  const nav = useTranslations('Nav');
  const common = useTranslations('Common');
  const t = useTranslations('Footer');

  return (
    <footer className="border-t border-border bg-navy text-ivory">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-ivory">
              {common('siteName')}
            </p>
            <p className="text-sm text-ivory/80">{common('location')}</p>
            <p className="text-xs text-ivory/60">
              [PENDING CLIENT INPUT: Verified Hospital Address & Contact]
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">
              {t('initiativesTitle')}
            </h2>
            <ul className="space-y-2 text-sm text-ivory/85">
              <li>
                <Link href="/childcare" className="hover:text-gold">
                  {nav('childcare')}
                </Link>
              </li>
              <li>
                <Link href="/akshya-patra" className="hover:text-gold">
                  {nav('akshyaPatra')}
                </Link>
              </li>
              <li>
                <Link href="/mission-2040" className="hover:text-gold">
                  {nav('mission2040')}
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-gold">
                  {nav('donate')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">
              {t('resourcesTitle')}
            </h2>
            <ul className="space-y-2 text-sm text-ivory/85">
              <li>
                <Link href="/health-articles" className="hover:text-gold">
                  {nav('articles')}
                </Link>
              </li>
              <li>
                <Link href="/announcements" className="hover:text-gold">
                  {nav('announcements')}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold">
                  {nav('gallery')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold">
                  {nav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gold">
              {t('disclaimerTitle')}
            </h2>
            <p className="text-xs leading-relaxed text-ivory/80">
              {common('informationalNotice')}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/15 pt-6 text-xs text-ivory/65">
          © {new Date().getFullYear()} {t('copyright')}
        </div>
      </Container>
    </footer>
  );
}
