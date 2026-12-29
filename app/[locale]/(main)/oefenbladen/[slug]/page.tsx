import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Download, FileClock } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { skillParam } from '@/i18n/skill-slugs';
import { OEFENBLADEN, getOefenblad, type Oefenblad } from '@/data/oefenbladen';
import PageField from '@/components/glas/PageField';
import SectionHeading from '@/components/glas/SectionHeading';
import { glasButton } from '@/components/glas/Button';
import CategoryMark from '@/components/horizon/CategoryMark';
import Crumbs from '../../_components/glas/Crumbs';
import { playerSrc, toVideoEmbed } from '@/lib/lessons/video-embed';
import { absUrl, alternatesFor, breadcrumbs, ogImageFor, PROVIDER_REF } from '@/lib/schema';
import DownloadLink from './DownloadLink';

type Locale = 'nl' | 'en' | 'ar';
type Props = { params: Promise<{ locale: string; slug: string }> };

/** "Lezen B1", of alleen "KNM": dat onderdeel heeft geen niveau. */
const naamVan = (blad: Oefenblad, onderdeel: string) => (blad.level ? `${onderdeel} ${blad.level.toUpperCase()}` : onderdeel);

/* Een onbekende slug is een echte 404 en geen lege pagina met een 200. */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap(locale => OEFENBLADEN.map(b => ({ locale, slug: b.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const blad = getOefenblad(slug);
  if (!blad) return {};
  const l = locale as Locale;
  const t = await getTranslations({ locale, namespace: 'oefenbladen' });
  const tSkills = await getTranslations({ locale, namespace: 'skills' });
  const title = t(blad.kind === 'overzicht' ? 'overzicht_meta_title' : 'meta_title', {
    title: blad.title[l],
    onderdeel: naamVan(blad, tSkills(`${blad.skill}.name`)),
  });
  return {
    title,
    description: blad.description[l],
    robots: { index: blad.status === 'reviewed', follow: true },
    alternates: alternatesFor(locale, `oefenbladen/${slug}`),
    openGraph: {
      title,
      description: blad.description[l],
      url: absUrl(locale, `oefenbladen/${slug}`),
      siteName: 'Inburgering Oefenen',
      images: ogImageFor(locale),
    },
  };
}

/**
 * Het oefenblad bij een YouTube-video. Wie hier komt, klikte in de videobeschrijving op "download":
 * de knop staat dus boven de vouw, direct en zonder poort, met het echte eerste blad ernaast. Pas
 * daarna de video en de stap naar het oefenexamen.
 */
export default async function OefenbladPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const blad = getOefenblad(slug);
  if (!blad) notFound();

  const l = locale as Locale;
  const t = await getTranslations({ locale, namespace: 'oefenbladen' });
  const tSkills = await getTranslations({ locale, namespace: 'skills' });

  const onderdeel = naamVan(blad, tSkills(`${blad.skill}.name`));
  const title = blad.title[l];
  const filename = `inburgering-oefenen-${blad.slug}.pdf`;
  const embed = toVideoEmbed(blad.videoUrl);
  /* De vier bladen ná dit blad, rondlopend: zo wordt elk blad ergens gelinkt. */
  const hier = OEFENBLADEN.indexOf(blad);
  const others = [...OEFENBLADEN.slice(hier + 1), ...OEFENBLADEN.slice(0, hier)].slice(0, 4);
  const steps = [1, 2, 3].map(n => t(`${blad.kind}_step${n}` as Parameters<typeof t>[0]));
  const datum = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' })
    .format(new Date(`${blad.videoDate}T00:00:00Z`));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        '@id': `${absUrl(locale, `oefenbladen/${slug}`)}#oefenblad`,
        name: `${onderdeel}: ${title}`,
        description: blad.description[l],
        url: absUrl(locale, `oefenbladen/${slug}`),
        learningResourceType: 'worksheet',
        ...(blad.level && { educationalLevel: blad.level.toUpperCase() }),
        inLanguage: 'nl-NL',
        isAccessibleForFree: true,
        encoding: {
          '@type': 'MediaObject',
          contentUrl: `https://inburgeringoefenen.nl/oefenbladen/${slug}.pdf`,
          encodingFormat: 'application/pdf',
        },
        publisher: PROVIDER_REF,
      },
      breadcrumbs(locale, t('home'), [{ name: title, path: `oefenbladen/${slug}` }]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageField variant="gracht" className="-mt-[var(--nav-h)] !pt-[calc(var(--nav-h)+28px)] sm:!pt-[calc(var(--nav-h)+48px)]">
        <Crumbs items={[{ label: t('home'), href: '/' }, { label: onderdeel }]} className="mb-6" />
        <div className="g-blad-kop">
          <div className="min-w-0">
            <SectionHeading as="h1" size="section" title={title} muted={t(`${blad.kind}_for`, { onderdeel })} onField />
            <p className="g-lead mt-5 max-w-[46ch]">{blad.lead[l]}</p>
            <DownloadLink slug={slug} filename={filename} place="button" className={glasButton({ variant: 'oranje', size: 'lg', className: 'mt-7' })}>
              <Download aria-hidden="true" />
              {t('download')}
            </DownloadLink>
            <p className="m-0 mt-4 text-sm text-ink-2">{t('free_note', { pages: blad.pages })}</p>
            {blad.status !== 'reviewed' && (
              <p className="g-notice g-notice-glas m-0 mt-6 max-w-[520px]" role="note">
                <FileClock aria-hidden="true" />
                <span>{t.rich('draft_notice', { a: chunks => <Link href="/contact" className="g-ilink">{chunks}</Link> })}</span>
              </p>
            )}
          </div>
          <DownloadLink slug={slug} filename={filename} place="cover" className="g-blad" label={t('download')}>
            <Image src={`/oefenbladen/${slug}.webp`} alt={t('cover_alt', { title })} width={744} height={1053} priority sizes="(max-width: 859px) 260px, 380px" />
          </DownloadLink>
        </div>
      </PageField>

      <main>
        <section className="g-sec" aria-labelledby="blad-video">
          <div className="g-wrap g-blad-video">
            <div>
              <h2 id="blad-video" className="g-head g-head-2">{t('video_title')}</h2>
              <ol className="g-blad-stappen">
                {steps.map(step => <li key={step}>{step}</li>)}
              </ol>
            </div>
            {embed?.kind === 'iframe' ? (
              <div className="g-blad-speler">
                <iframe
                  src={playerSrc(embed)}
                  title={title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            ) : (
              <p className="g-blad-straks">{t('video_soon', { datum })}</p>
            )}
          </div>
        </section>

        <section className="g-sec !pt-0" aria-labelledby="blad-verder">
          <div className="g-wrap">
            <div className="g-blad-verder">
              <CategoryMark category={blad.skill} size={56} />
              <div className="min-w-0 grow basis-[200px]">
                <h2 id="blad-verder" className="g-head g-head-3">{t('next_title', { onderdeel })}</h2>
                <p className="m-0 mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{t('next_text')}</p>
              </div>
              <Link
                href={blad.level && blad.skill !== 'knm'
                  ? { pathname: '/oefenexamen/[level]/[skill]', params: { level: blad.level, skill: skillParam(blad.skill, locale) } }
                  : '/oefenexamen/knm'}
                className={glasButton({ variant: 'navy' })}
              >
                {t('next_button')}
                <ArrowRight className="rtl-flip" aria-hidden="true" />
              </Link>
            </div>

            {others.length > 0 && (
              <nav className="mt-14" aria-labelledby="blad-meer">
                <h2 id="blad-meer" className="g-head g-head-3 mb-5">{t('more_title')}</h2>
                <div className="g-blad-meer">
                  {others.map(b => (
                    <Link key={b.slug} href={{ pathname: '/oefenbladen/[slug]', params: { slug: b.slug } }} className="g-subject g-subject-row">
                      <CategoryMark category={b.skill} size={44} />
                      <span className="min-w-0 flex-1">
                        <b className="block">{b.title[l]}</b>
                        <small className="!mt-1 block">{naamVan(b, tSkills(`${b.skill}.name`))}</small>
                      </span>
                      <ArrowRight className="rtl-flip size-4 shrink-0 text-ink-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </nav>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
