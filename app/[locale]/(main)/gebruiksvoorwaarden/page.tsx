import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import PageField from '@/components/glas/PageField';
import SectionHeading from '@/components/glas/SectionHeading';

import { alternatesFor } from '@/lib/schema';

type Props = { params: Promise<{ locale: string }> };

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'terms' });
  return {
    title: t('meta_title'),
    description: t('meta_description'),
    robots: { index: false, follow: true },
    /* De canonical wees in alle drie de talen naar `/nl/...` — dezelfde fout die `/docent` en
     * `/premium` eerder rechtzetten: dat vertelt Google dat de Engelse en Arabische pagina geen
     * eigen pagina zijn. `alternatesFor` leidt hem nu af uit `routing.ts`. */
    alternates: alternatesFor(locale, 'gebruiksvoorwaarden'),
  };
}

export default async function GebruiksvoorwaardenPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'terms' });

  return (
    <main>
      <PageField variant="gracht" className="g-pagehead">
        <div className="g-narrow">
          <SectionHeading as="h1" size="h1" title={t('heading')} onField />
          <p className="g-pagehead-meta">{t('last_updated')}</p>
        </div>
      </PageField>
      <section className="g-sec !pt-10">
        <div className="g-wrap">
          <article className="g-prose g-prose-solo g-legal-card">

      <div className="g-prose-body g-legal">
        <p>Door gebruik te maken van de website <strong>inburgeringoefenen.nl</strong> ga je akkoord met de onderstaande gebruiksvoorwaarden. Lees deze zorgvuldig door voordat je het platform gebruikt.</p>

        <h2>1. Over Inburgering Oefenen</h2>
        <p>Inburgering Oefenen is een online platform voor de <strong>inburgering in Nederland</strong>. Het biedt oefenexamens voor de vier taalonderdelen — Lezen, Luisteren, Schrijven en Spreken — en kennisgidsen en hulpmiddelen over het hele traject, waaronder KNM en ONA. De oefenexamens zijn beschikbaar op niveau A2 en op niveau B1, en voor KNM (dat geen taalniveau kent). Luisteren op B1 is nog niet beschikbaar. Het platform biedt een gratis gedeelte — een korte oefenset per onderdeel en het eerste oefenexamen van elk onderdeel met een account — en <strong>betaalde maandabonnementen per onderdeel</strong> voor de overige oefenexamens. De inhoud wordt samengesteld en gecontroleerd door een gecertificeerde NT2-docent.</p>

        <h2>2. Gebruik van het platform</h2>
        <p>Het platform is bestemd voor persoonlijk en niet-commercieel gebruik. Je mag het platform gebruiken om te oefenen voor het inburgeringsexamen. Het is niet toegestaan om:</p>
        <ul>
          <li>De inhoud van het platform commercieel te exploiteren of te reproduceren zonder schriftelijke toestemming</li>
          <li>Geautomatiseerde systemen (bots, scrapers) te gebruiken om inhoud te kopiëren</li>
          <li>De werking van het platform te verstoren of te misbruiken</li>
          <li>Valse of misleidende informatie in te voeren via het e-mailformulier</li>
        </ul>

        <h2>3. Abonnement, betaling en opzeggen</h2>
        <p>Een betaald onderdeel is een <strong>maandabonnement</strong>, geen eenmalige aankoop. Door te betalen start je het abonnement en ga je akkoord met deze gebruiksvoorwaarden.</p>
        <ul>
          <li><strong>Prijs.</strong> Je betaalt het bedrag per maand dat je ziet voordat je betaalt.</li>
          <li><strong>Automatisch verlengen.</strong> Je abonnement wordt elke maand automatisch verlengd, totdat je opzegt. Er is geen minimale looptijd.</li>
          <li><strong>Automatisch afschrijven.</strong> Met je eerste betaling geef je toestemming om het maandbedrag automatisch af te schrijven. Betaal je met iDEAL, dan gaat dat via SEPA-incasso. De datum van de volgende afschrijving staat bij <strong>Mijn account</strong>.</li>
          <li><strong>Opzeggen.</strong> Je kunt op elk moment zelf opzeggen bij <strong>Mijn account</strong>, of door te mailen naar <a href="mailto:support@inburgeringoefenen.nl">support@inburgeringoefenen.nl</a>. Opzeggen kost niets. Je krijgt een bevestiging per e-mail.</li>
          <li><strong>Toegang na opzeggen.</strong> Je houdt toegang tot het einde van de maand die je hebt betaald.</li>
          <li><strong>Er loopt al een afschrijving.</strong> Een afschrijving duurt een paar werkdagen. Zeg je op terwijl de afschrijving voor de volgende maand al loopt? Dan gaat die nog door. Je betaalt die maand en houdt er toegang voor. Daarna schrijven we niets meer af. Voordat je opzegt, zie je of er al een afschrijving loopt en tot wanneer je toegang hebt.</li>
        </ul>
        <p>Meer over terugbetalen staat in ons <Link href="/terugbetalingsbeleid">terugbetalingsbeleid</Link>.</p>

        <h2>4. Inhoud en nauwkeurigheid</h2>
        <p>Alle oefenvragen en oefenopdrachten op dit platform zijn <strong>zelf geschreven</strong> en worden gecontroleerd door een gecertificeerde NT2-docent. Ze volgen de <em>vorm</em> van het officiële examen — het aantal vragen, de tijdsduur en het soort opgaven — maar zijn geen weergave van examenmateriaal van DUO: dat materiaal is auteursrechtelijk beschermd en mag niet worden overgenomen. Wij streven naar nauwkeurigheid, maar kunnen <strong>geen garantie geven</strong> dat de inhoud altijd volledig up-to-date of foutloos is. Het officiële inburgeringsexamen wordt beheerd door <a href="https://www.duo.nl" target="_blank" rel="noopener noreferrer">DUO (Dienst Uitvoering Onderwijs)</a>. Raadpleeg altijd de officiële DUO-richtlijnen voor de meest actuele informatie.</p>

        <h2>5. Intellectueel eigendom</h2>
        <p>Alle inhoud op dit platform — inclusief teksten, vragen, ontwerp en code — is eigendom van Inburgering Oefenen of wordt gebruikt met toestemming. Niets van dit platform mag worden gekopieerd, verspreid of gepubliceerd zonder uitdrukkelijke schriftelijke toestemming, tenzij anders bepaald door de wet.</p>

        <h2>6. Aansprakelijkheid</h2>
        <p>Inburgering Oefenen is niet aansprakelijk voor:</p>
        <ul>
          <li>Onjuiste of onvolledige informatie op het platform</li>
          <li>Het niet slagen voor het officiële inburgeringsexamen na gebruik van dit platform</li>
          <li>Technische storingen of onderbreking van de dienstverlening</li>
          <li>Schade die voortvloeit uit het gebruik of het niet kunnen gebruiken van het platform</li>
        </ul>
        <p>Het platform wordt aangeboden &quot;zoals het is&quot; (<em>as is</em>), zonder enige garantie van ononderbroken beschikbaarheid.</p>

        <h2>7. E-mail en communicatie</h2>
        <p>Door je e-mailadres in te voeren ga je akkoord met het ontvangen van jouw persoonlijke toetsresultaten en optionele gratis oefenmaterialen van Inburgering Oefenen. Je kunt je op elk moment afmelden via de afmeldlink in onze e-mails of door te mailen naar <a href="mailto:contact@inburgeringoefenen.nl">contact@inburgeringoefenen.nl</a>.</p>

        <h2>8. Privacy</h2>
        <p>Het verzamelen en verwerken van persoonsgegevens is beschreven in ons <Link href="/privacybeleid">Privacybeleid</Link>, dat onderdeel uitmaakt van deze gebruiksvoorwaarden.</p>

        <h2>9. Toepasselijk recht</h2>
        <p>Op deze gebruiksvoorwaarden is <strong>Nederlands recht</strong> van toepassing. Eventuele geschillen worden voorgelegd aan de bevoegde Nederlandse rechter.</p>

        <h2>10. Wijzigingen</h2>
        <p>Wij behouden ons het recht voor deze gebruiksvoorwaarden op elk moment te wijzigen. Gewijzigde voorwaarden worden gepubliceerd op deze pagina met een nieuwe &quot;Laatste update&quot; datum. Voortgezet gebruik van het platform na publicatie van gewijzigde voorwaarden geldt als aanvaarding.</p>

        <h2>11. Contact</h2>
        <p>Voor vragen over deze gebruiksvoorwaarden: <a href="mailto:contact@inburgeringoefenen.nl">contact@inburgeringoefenen.nl</a>.</p>
      </div>
          </article>
        </div>
      </section>
    </main>);
}
