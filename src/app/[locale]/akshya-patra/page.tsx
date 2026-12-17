import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Calendar, HeartHandshake, MapPin, ShieldCheck, Wheat } from 'lucide-react';
import { Container, Section } from '@/components/ui/Section';
import { Eyebrow, Heading, Text } from '@/components/ui/Typography';
import { Reveal } from '@/components/motion/Reveal';
import { CowFeedingScene } from '@/components/akshya-patra/CowFeedingScene';
import { VolunteerForm } from '@/components/forms/VolunteerForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AkshyaPatra' });
  return {
    title: t('metaTitle'),
    description: t('metaDesc'),
  };
}

export default async function AkshyaPatraPage() {
  const t = await getTranslations('AkshyaPatra');

  const activities = t.raw('activitiesList') as {
    title: string;
    detail: string;
  }[];

  const activityIcons = [Wheat, ShieldCheck, HeartHandshake, Calendar] as const;

  return (
    <>
      {/* Hero & NGO Introduction */}
      <Section theme="akshya-patra" surface="ivory" className="pb-12 pt-12 md:pb-16 md:pt-20">
        <Container>
          <div className="max-w-3xl space-y-5">
            <Eyebrow className="text-green">{t('heroEyebrow')}</Eyebrow>
            <Heading as="h1" className="text-navy">
              {t('heroTitle')}
            </Heading>
            <Text variant="lead">{t('heroSubtitle')}</Text>
          </div>
        </Container>
      </Section>

      {/* NGO Introduction & Vision */}
      <Section id="vision" theme="akshya-patra" surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <Eyebrow className="text-green">{t('visionEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('visionTitle')}
                </Heading>
                <Text variant="lead">{t('visionBody')}</Text>
              </div>
              <div className="rounded-sm border border-border bg-ivory p-6 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-green">
                  {t('ngoRegLabel')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {t('ngoRegValue')}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 24x7 Food Initiative & Signature Animation */}
      <Section id="care-24x7" theme="akshya-patra" surface="sage" bordered>
        <Container>
          <Reveal>
            <div className="mb-8 max-w-2xl space-y-2">
              <Eyebrow className="text-green">{t('care24x7Eyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('care24x7Title')}
              </Heading>
              <Text variant="muted">{t('care24x7Body')}</Text>
            </div>

            <CowFeedingScene
              dayLabel={t('sceneDayLabel')}
              nightLabel={t('sceneNightLabel')}
              fallbackCaption={t('sceneFallbackCaption')}
            />
          </Reveal>
        </Container>
      </Section>

      {/* Cow Care & Welfare Activities */}
      <Section id="activities" theme="akshya-patra" surface="ivory" bordered>
        <Container>
          <Reveal>
            <div className="mb-10 max-w-2xl space-y-2">
              <Eyebrow className="text-green">{t('activitiesEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('activitiesTitle')}
              </Heading>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {activities.map((item, idx) => {
                const Icon = activityIcons[idx % activityIcons.length];
                return (
                  <div
                    key={item.title}
                    className="grid items-start gap-4 py-6 md:grid-cols-12"
                  >
                    <div className="flex items-center gap-3 md:col-span-5">
                      <Icon className="h-5 w-5 shrink-0 text-gold" />
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-navy">
                        {item.title}
                      </h3>
                    </div>
                    <div className="md:col-span-7">
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Verified Impact Information */}
      <Section id="impact" theme="akshya-patra" surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="mb-8 max-w-2xl space-y-2">
              <Eyebrow className="text-green">{t('impactEyebrow')}</Eyebrow>
              <Heading as="h2" className="text-navy">
                {t('impactTitle')}
              </Heading>
              <Text variant="muted">{t('impactNote')}</Text>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[t('impactPending1'), t('impactPending2'), t('impactPending3')].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-sm border border-border bg-ivory p-6 text-sm text-ink-muted"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Recent Activities & Upcoming Events + Gallery */}
      <Section id="events" theme="akshya-patra" surface="ivory" bordered>
        <Container>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <Eyebrow className="text-green">{t('eventsEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('eventsTitle')}
                </Heading>
                <div className="rounded-sm border border-border bg-paper p-6 text-sm text-ink-muted">
                  {t('eventsPending')}
                </div>
              </div>

              <div id="gallery" className="space-y-4 lg:col-span-6">
                <Eyebrow className="text-green">{t('galleryEyebrow')}</Eyebrow>
                <Heading as="h2" className="text-navy">
                  {t('galleryTitle')}
                </Heading>
                <div className="flex aspect-[16/9] items-center justify-center rounded-sm border border-border bg-sage/40 p-6 text-center">
                  <p className="text-sm text-ink-muted">{t('galleryPending')}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Volunteer Participation & Contact */}
      <Section id="volunteer" theme="akshya-patra" surface="paper" bordered>
        <Container>
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="space-y-2">
                  <Eyebrow className="text-green">{t('volunteerEyebrow')}</Eyebrow>
                  <Heading as="h2" className="text-navy">
                    {t('volunteerTitle')}
                  </Heading>
                  <Text variant="muted">{t('volunteerBody')}</Text>
                </div>

                <div
                  id="contact"
                  className="space-y-3 rounded-sm border border-border bg-ivory p-6"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-green">
                    <MapPin className="h-4 w-4" />
                    <span>{t('contactEyebrow')}</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-navy">
                      {t('contactAddressLabel')}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {t('contactAddressValue')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-navy">
                      {t('contactCoordinatorLabel')}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {t('contactCoordinatorValue')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <VolunteerForm initiative="akshya_patra" />
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
