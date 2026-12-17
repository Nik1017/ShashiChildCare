import { getTranslations } from 'next-intl/server';
import { ArrowRight, Calendar, HeartHandshake, MapPin, Stethoscope, Trees } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { Container, Section } from '@/components/ui/Section';
import { Eyebrow, Heading, Text } from '@/components/ui/Typography';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { HeroSection } from '@/components/home/HeroSection';
import { CoinReveal } from '@/components/home/CoinReveal';
import { MissionPreview } from '@/components/home/MissionPreview';

export default async function HomePage() {
  const t = await getTranslations('Home');
  const common = await getTranslations('Common');

  const initiatives = [
    {
      href: '/childcare',
      tag: t('childcareTag'),
      title: t('childcareTitle'),
      desc: t('childcareDesc'),
      action: t('childcareAction'),
      accentClass: 'border-l-purple',
      icon: Stethoscope,
    },
    {
      href: '/akshya-patra',
      tag: t('akshyaTag'),
      title: t('akshyaTitle'),
      desc: t('akshyaDesc'),
      action: t('akshyaAction'),
      accentClass: 'border-l-gold',
      icon: HeartHandshake,
    },
    {
      href: '/mission-2040',
      tag: t('missionTag'),
      title: t('missionTitle'),
      desc: t('missionDesc'),
      action: t('missionAction'),
      accentClass: 'border-l-green',
      icon: Trees,
    },
  ] as const;

  const missionStages = [
    {
      id: 'clean' as const,
      label: t('missionStageClean'),
      description: t('missionStageCleanDesc'),
    },
    {
      id: 'green' as const,
      label: t('missionStageGreen'),
      description: t('missionStageGreenDesc'),
    },
    {
      id: 'pure' as const,
      label: t('missionStagePure'),
      description: t('missionStagePureDesc'),
    },
  ];

  return (
    <>
      {/* 1 & 2: Header/Language Switcher are in LocaleLayout; 3: Emotional Hero */}
      <HeroSection
        eyebrow={t('heroEyebrow')}
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
        primaryCta={t('heroCtaPrimary')}
        secondaryCta={t('heroCtaSecondary')}
        imagePlaceholder={t('heroImagePlaceholder')}
      />

      {/* 4: Prominent Daily ₹1 Checkup Initiative */}
      <Section theme="childcare" surface="purple" className="py-14 md:py-20">
        <Container>
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="flex items-center gap-6 lg:col-span-7">
                <CoinReveal />
                <div className="space-y-2.5">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.08em] text-gold">
                    {t('checkupEyebrow')}
                  </span>
                  <Heading as="h2" className="text-ivory">
                    {t('checkupTitle')}
                  </Heading>
                  <p className="max-w-[54ch] text-sm leading-relaxed text-ivory/85 sm:text-base">
                    {t('checkupBody')}
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-t border-ivory/20 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {t('checkupTimingLabel')}
                  </p>
                  <p className="mt-1 text-sm text-ivory/90">
                    {t('checkupTimingValue')}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {t('checkupScopeLabel')}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/80">
                    {t('checkupScopeValue')}
                  </p>
                </div>
                <div className="pt-1">
                  <LinkButton href="/childcare#one-rupee-checkup" variant="gold" size="sm">
                    {t('checkupCta')}
                  </LinkButton>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 5: Three Initiative Feature Sections (Asymmetric Editorial Rows) */}
      <Section surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="mb-12 max-w-2xl space-y-2">
              <Eyebrow>{t('initiativesEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('initiativesTitle')}
              </Heading>
            </div>
          </Reveal>

          <div className="divide-y divide-border border-y border-border">
            {initiatives.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.href} delay={idx * 0.06}>
                  <Link
                    href={item.href}
                    className={`group grid items-center gap-6 border-l-4 py-8 pl-5 pr-2 transition-colors hover:bg-ivory/70 md:grid-cols-12 ${item.accentClass}`}
                  >
                    <div className="flex items-center gap-3 md:col-span-4">
                      <Icon className="h-5 w-5 shrink-0 text-teal" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {item.tag}
                        </span>
                        <Heading as="h3" className="text-navy group-hover:text-teal">
                          {item.title}
                        </Heading>
                      </div>
                    </div>

                    <div className="md:col-span-6">
                      <Text variant="muted" className="max-w-[56ch]">
                        {item.desc}
                      </Text>
                    </div>

                    <div className="flex items-center justify-start md:col-span-2 md:justify-end">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal">
                        {item.action}
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 6: Doctor's Introduction */}
      <Section theme="childcare" surface="ivory" bordered>
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <div className="flex aspect-[4/5] items-center justify-center rounded-md border border-border bg-paper p-8 text-center">
                  <p className="text-sm text-ink-muted">
                    {t('doctorPhotoPlaceholder')}
                  </p>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <Eyebrow>{t('doctorEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('doctorHeading')}
                </Heading>
                <div className="space-y-1 border-l-2 border-red pl-4">
                  <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-navy">
                    {t('doctorName')}
                  </p>
                  <p className="text-sm font-medium text-purple">
                    {t('doctorCredentials')}
                  </p>
                </div>
                <Text variant="lead" className="max-w-[58ch]">
                  {t('doctorBio')}
                </Text>

                <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-purple">
                      {t('doctorResearchTitle')}
                    </p>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {t('doctorResearchBody')}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-green">
                      {t('doctorTeachingTitle')}
                    </p>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {t('doctorTeachingBody')}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <LinkButton href="/childcare#about-doctor" variant="secondary">
                    {t('doctorCta')}
                  </LinkButton>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 7: Mission 2040 Interactive Visual Preview */}
      <Section theme="mission-2040" surface="sage" bordered>
        <Container>
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-2">
                <Eyebrow>{t('missionPreviewEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('missionPreviewTitle')}
                </Heading>
                <Text variant="muted" className="max-w-[56ch]">
                  {t('missionPreviewDesc')}
                </Text>
              </div>
              <LinkButton href="/mission-2040" variant="primary" size="sm">
                {t('missionAction')}
              </LinkButton>
            </div>
          </Reveal>

          <MissionPreview stages={missionStages} />
        </Container>
      </Section>

      {/* 8: Verified Community Impact (Zero-Fabrication) */}
      <Section surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="mb-10 max-w-2xl space-y-2">
              <Eyebrow>{t('impactEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('impactTitle')}
              </Heading>
              <Text variant="muted">{t('impactNote')}</Text>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                { label: t('impactItem1Label'), status: t('impactItem1Status') },
                { label: t('impactItem2Label'), status: t('impactItem2Status') },
                { label: t('impactItem3Label'), status: t('impactItem3Status') },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-sm border border-border bg-ivory p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                    {metric.label}
                  </p>
                  <p className="mt-3 text-sm text-ink-muted">{metric.status}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 9: Latest News, Activities & Health Awareness */}
      <Section surface="ivory" bordered>
        <Container>
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <Eyebrow>{t('newsEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('newsTitle')}
                </Heading>
                <Text variant="muted">{t('newsEmptyNote')}</Text>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                {[
                  { href: '/health-articles', label: t('newsLinkArticles') },
                  { href: '/announcements', label: t('newsLinkAnnouncements') },
                  { href: '/gallery', label: t('newsLinkGallery') },
                ].map((linkItem) => (
                  <Link
                    key={linkItem.href}
                    href={linkItem.href}
                    className="group flex flex-col justify-between rounded-sm border border-border bg-paper p-5 transition-colors hover:border-teal"
                  >
                    <Calendar className="h-5 w-5 text-gold" />
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-medium text-navy group-hover:text-teal">
                        {linkItem.label}
                      </span>
                      <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 10: Contact Details & Donation Coming Soon Strip */}
      <Section surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <Eyebrow>{t('contactEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('contactTitle')}
                </Heading>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      {t('contactAddressLabel')}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {t('contactAddressValue')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      {t('contactPhoneLabel')}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {t('contactPhoneValue')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      {t('contactHoursLabel')}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {t('contactHoursValue')}
                    </p>
                  </div>
                </div>
                <div className="pt-1">
                  <LinkButton href="/contact" variant="primary" size="sm">
                    <MapPin className="h-4 w-4" />
                    <span>{t('contactCta')}</span>
                  </LinkButton>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-sm border border-navy/15 bg-navy p-7 text-ivory lg:col-span-5">
                <div className="space-y-2">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-gold">
                    {common('location')}
                  </span>
                  <Heading as="h3" className="text-ivory">
                    {t('donateBannerTitle')}
                  </Heading>
                  <p className="text-sm text-ivory/80">{t('donateBannerBody')}</p>
                </div>
                <div className="pt-6">
                  <LinkButton href="/donate" variant="gold" size="sm">
                    {t('donateBannerCta')}
                  </LinkButton>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
