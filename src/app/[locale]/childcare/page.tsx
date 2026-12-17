import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import {
  ArrowRight,
  Award,
  Baby,
  BookOpen,
  FileText,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Stethoscope,
  Trees,
} from 'lucide-react';
import { Link } from '@/i18n/routing';
import { Container, Section } from '@/components/ui/Section';
import { Eyebrow, Heading, Text } from '@/components/ui/Typography';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { CoinReveal } from '@/components/home/CoinReveal';
import { ChildcareHero } from '@/components/childcare/ChildcareHero';
import {
  JourneyTimeline,
  type TimelineEntry,
} from '@/components/childcare/JourneyTimeline';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Childcare' });
  return {
    title: t('metaTitle'),
    description: t('metaDesc'),
  };
}

export default async function ChildcarePage() {
  const t = await getTranslations('Childcare');
  const home = await getTranslations('Home');

  const qualItems = t.raw('qualItems') as TimelineEntry[];
  const servicesList = t.raw('servicesList') as {
    title: string;
    detail: string;
  }[];
  const eduItems = t.raw('eduItems') as {
    title: string;
    detail: string;
  }[];

  const serviceIcons = [Stethoscope, Baby, HeartPulse, ShieldCheck] as const;

  const anchors = [
    { href: '#about-doctor', label: t('navAbout') },
    { href: '#qualifications', label: t('navQualifications') },
    { href: '#clinical-practice', label: t('navClinical') },
    { href: '#research', label: t('navResearch') },
    { href: '#medical-education', label: t('navEducation') },
    { href: '#achievements', label: t('navAchievements') },
    { href: '#one-rupee-checkup', label: t('navCheckup') },
  ];

  return (
    <>
      <ChildcareHero
        eyebrow={t('heroEyebrow')}
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
        anchors={anchors}
      />

      {/* 1. About Dr. Roushan Shukla */}
      <Section id="about-doctor" theme="childcare" surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <div className="flex aspect-[4/5] items-center justify-center rounded-md border border-border bg-ivory p-8 text-center">
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {t('doctorPhotoCaption')}
                  </p>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <Eyebrow>{t('aboutEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('aboutTitle')}
                </Heading>
                <p className="border-l-2 border-red pl-4 text-sm font-semibold text-purple sm:text-base">
                  {t('aboutRole')}
                </p>
                <Text variant="lead">{t('aboutBio1')}</Text>
                <Text>{t('aboutBio2')}</Text>
                <Text variant="muted" className="rounded-sm border border-border bg-ivory p-4">
                  {t('aboutBio3')}
                </Text>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 2. Professional Qualifications & Experience */}
      <Section id="qualifications" theme="childcare" surface="ivory" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <Eyebrow>{t('qualEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('qualTitle')}
              </Heading>
              <Text variant="muted">{t('qualNote')}</Text>
            </div>
            <div className="lg:col-span-8">
              <JourneyTimeline entries={qualItems} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Hospital Introduction, Clinical Practice, Medical Services & Facilities */}
      <Section id="clinical-practice" theme="childcare" surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <Eyebrow>{t('clinicalEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('clinicalTitle')}
                </Heading>
                <Text variant="muted">{t('clinicalIntro')}</Text>
                <div className="mt-4 flex aspect-[16/10] items-center justify-center rounded-md border border-border bg-sage/35 p-6 text-center">
                  <p className="text-xs text-ink-muted sm:text-sm">
                    {t('clinicalPhotoPlaceholder')}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border border-y border-border lg:col-span-7">
                {servicesList.map((service, idx) => {
                  const Icon = serviceIcons[idx % serviceIcons.length];
                  return (
                    <div
                      key={service.title}
                      className="group flex items-start gap-4 py-5 transition-colors hover:bg-ivory/60"
                    >
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border bg-ivory text-purple transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-navy">
                          {service.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {service.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 4. Research & International Publications */}
      <Section id="research" theme="childcare" surface="ivory" bordered>
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <Eyebrow>{t('researchEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('researchTitle')}
              </Heading>
              <Text variant="lead">{t('researchIntro')}</Text>
            </div>

            <div className="mt-8 rounded-md border border-border bg-paper p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-purple" />
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-purple">
                    {t('researchFieldsLabel')}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {t('researchPendingEntry')}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 5. Medical Education & Mentorship */}
      <Section id="medical-education" theme="childcare" surface="sage" bordered>
        <Container>
          <Reveal>
            <div className="mb-10 max-w-2xl space-y-2">
              <Eyebrow className="text-green">{t('eduEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('eduTitle')}
              </Heading>
              <Text variant="muted">{t('eduIntro')}</Text>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {eduItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-sm border border-green/20 bg-paper p-6"
                >
                  <GraduationCap className="mb-3 h-5 w-5 text-green" />
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 6. Achievements & Recognitions */}
      <Section id="achievements" theme="childcare" surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-5">
                <Eyebrow>{t('achEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('achTitle')}
                </Heading>
                <Text variant="muted">{t('achIntro')}</Text>
              </div>
              <div className="lg:col-span-7">
                <div className="flex items-start gap-3 rounded-sm border border-border bg-ivory p-6">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {t('achPending')}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 7. Daily ₹1 Checkup Initiative */}
      <Section id="one-rupee-checkup" theme="childcare" surface="purple" className="py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="flex items-center gap-6 lg:col-span-7">
                <CoinReveal />
                <div className="space-y-2">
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
                    {t('checkupEligibilityLabel')}
                  </p>
                  <p className="mt-1 text-sm text-ivory/85">
                    {t('checkupEligibilityValue')}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 8. Social Welfare Contributions */}
      <Section id="social-welfare" surface="ivory" bordered>
        <Container>
          <Reveal>
            <div className="mb-8 max-w-2xl space-y-2">
              <Eyebrow>{t('welfareEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('welfareTitle')}
              </Heading>
              <Text variant="muted">{t('welfareIntro')}</Text>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Link
                href="/akshya-patra"
                className="group flex flex-col justify-between rounded-sm border border-border border-l-4 border-l-gold bg-paper p-6 transition-colors hover:border-purple"
              >
                <div className="space-y-2">
                  <HeartHandshake className="h-5 w-5 text-gold" />
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-navy">
                    {t('welfareAkshyaTitle')}
                  </h3>
                  <p className="text-sm text-ink-muted">{t('welfareAkshyaDesc')}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-purple">
                  {home('akshyaAction')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/mission-2040"
                className="group flex flex-col justify-between rounded-sm border border-border border-l-4 border-l-green bg-paper p-6 transition-colors hover:border-purple"
              >
                <div className="space-y-2">
                  <Trees className="h-5 w-5 text-green" />
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-navy">
                    {t('welfareMissionTitle')}
                  </h3>
                  <p className="text-sm text-ink-muted">{t('welfareMissionDesc')}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-purple">
                  {home('missionAction')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Healthcare Awareness, Announcements & Gallery */}
      <Section id="awareness-gallery" surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="mb-8 max-w-2xl space-y-2">
              <Eyebrow>{t('awarenessEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('awarenessTitle')}
              </Heading>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Link
                href="/health-articles"
                className="group flex flex-col justify-between rounded-sm border border-border bg-ivory p-6 transition-colors hover:border-purple"
              >
                <div className="space-y-2">
                  <FileText className="h-5 w-5 text-purple" />
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-navy">
                    {t('awarenessArticlesTitle')}
                  </h3>
                  <p className="text-sm text-ink-muted">{t('awarenessArticlesDesc')}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-purple">
                  {home('newsLinkArticles')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/announcements"
                className="group flex flex-col justify-between rounded-sm border border-border bg-ivory p-6 transition-colors hover:border-purple"
              >
                <div className="space-y-2">
                  <HeartPulse className="h-5 w-5 text-red" />
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-navy">
                    {t('awarenessAnnouncementsTitle')}
                  </h3>
                  <p className="text-sm text-ink-muted">{t('awarenessAnnouncementsDesc')}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-purple">
                  {home('newsLinkAnnouncements')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/gallery"
                className="group flex flex-col justify-between rounded-sm border border-border bg-ivory p-6 transition-colors hover:border-purple"
              >
                <div className="space-y-2">
                  <Baby className="h-5 w-5 text-green" />
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-navy">
                    {t('awarenessGalleryTitle')}
                  </h3>
                  <p className="text-sm text-ink-muted">{t('awarenessGalleryDesc')}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-purple">
                  {home('newsLinkGallery')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Contact Information & Informational Disclaimer */}
      <Section id="contact-info" surface="ivory" bordered>
        <Container>
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <Eyebrow>{t('contactEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('contactTitle')}
                </Heading>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-purple">
                      {home('contactAddressLabel')}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {home('contactAddressValue')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-purple">
                      {home('contactPhoneLabel')}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {home('contactPhoneValue')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-purple">
                      {home('contactHoursLabel')}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {home('contactHoursValue')}
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <LinkButton href="/contact" variant="primary" size="sm">
                    <MapPin className="h-4 w-4" />
                    <span>{home('contactCta')}</span>
                  </LinkButton>
                </div>
              </div>

              <div className="rounded-sm border border-purple/20 bg-paper p-6 lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-red">
                  {home('checkupScopeLabel')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {t('contactDisclaimer')}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
