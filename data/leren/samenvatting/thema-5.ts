import type { Samenvatting } from './types';

export const samenvattingen: Record<string, Samenvatting> = {
  talenten: {
    blokken: [
      { type: 'versus', kop: 'Talent of vaardigheid?', items: [
        { icon: 'ster', titel: 'Talent', punten: ['Dit kun je van nature goed', 'Voorbeeld: je bent muzikaal'] },
        { icon: 'hamer', titel: 'Vaardigheid', punten: ['Dit heb je geleerd', 'Voorbeeld: koken of autorijden'] },
      ] },
      { type: 'wegwijzer', kop: 'Zo laat je zien wat je kunt', links: 'Je hebt', rechts: 'Ga naar of doe', items: [
        { icon: 'certificaat', als: 'Een diploma uit een ander land', dan: 'IDW: diploma waarderen' },
        { icon: 'werk', als: 'Wel een diploma, geen ervaring', dan: 'Stage lopen' },
        { icon: 'boek', als: 'Weinig kans op werk', dan: 'Een opleiding of cursus' },
        { icon: 'hand', als: 'Tijd, en geld is niet nodig', dan: 'Vrijwilligerswerk' },
      ] },
      { type: 'cijfers', items: [
        { cijfer: 'MAP', titel: 'Module Arbeidsmarkt en Participatie', tekst: 'Je leert over werken in Nederland. Dit is een verplicht deel van de inburgering.', icon: 'werk' },
      ] },
    ],
    letOp: 'Je buitenlandse diploma laat je waarderen bij IDW, niet bij de gemeente of het UWV.',
  },
  'werk-zoeken': {
    blokken: [
      { type: 'versus', kop: 'Drie manieren om werk te vinden', items: [
        { icon: 'mensen', titel: 'Je netwerk', punten: ['Familie, vrienden en buren', 'Vertel dat je werk zoekt'] },
        { icon: 'scherm', titel: 'Vacaturebank', punten: ['Op internet, zoals Indeed of Werk.nl', 'Zoek op beroep en plaats'] },
        { icon: 'winkel', titel: 'Uitzendbureau', punten: ['Helpt je met zoeken', 'Heeft veel tijdelijk werk'] },
      ] },
      { type: 'wegwijzer', kop: 'Wat past bij deze persoon?', links: 'Situatie', rechts: 'Antwoord', items: [
        { icon: 'klok', als: 'Joris wil tijdelijk werken', dan: 'Uitzendbureau' },
        { icon: 'hand', als: 'Loes hoeft geen geld voor haar werk', dan: 'Vrijwilligerswerk' },
        { icon: 'telefoon', als: 'Tess begrijpt een vacature niet', dan: 'Bel het bedrijf' },
        { icon: 'uit', als: 'Pedro is zijn baan kwijt', dan: 'Inschrijven bij het UWV' },
      ] },
    ],
    letOp: 'Betaal nooit geld om werk te krijgen. Werk ook nooit zonder contract.',
  },
  solliciteren: {
    blokken: [
      { type: 'stappen', kop: 'Van vacature tot baan', items: [
        { icon: 'krant', titel: 'Lees de vacature', tekst: 'Snap je iets niet? Bel het bedrijf.' },
        { icon: 'brief', titel: 'Stuur je brief en cv' },
        { icon: 'gesprek', titel: 'Het gesprek' },
        { icon: 'pen', titel: 'Teken het contract' },
      ] },
      { type: 'versus', kop: 'Twee papieren', items: [
        { icon: 'brief', titel: 'Sollicitatiebrief', punten: ['Waarom wil je deze baan?', 'Waarom pas jij bij het bedrijf?'] },
        { icon: 'lijst', titel: 'Cv', punten: ['Een lijst over jou', 'Je gegevens, opleidingen en werkervaring'] },
      ] },
      { type: 'mag', kop: 'Het sollicitatiegesprek', welKop: 'Goed', nietKop: 'Niet goed', wel: ['Lees van tevoren over het bedrijf', 'Bedenk zelf ook vragen', 'Vertel waarom je het werk leuk vindt'], niet: ['Te laat komen', 'Alleen zeggen dat je geld nodig hebt'] },
    ],
    letOp: 'Een goede motivatie gaat over het werk. Voorbeeld: ‘Ik vind het fijn om eten te maken.’',
  },
  contract: {
    blokken: [
      { type: 'versus', kop: 'Soorten contracten', items: [
        { icon: 'gelijk', titel: 'Vast contract', punten: ['Geen einddatum', 'Meer zekerheid'] },
        { icon: 'kalender', titel: 'Tijdelijk contract', punten: ['Wel een einddatum', 'Voorbeeld: één jaar'] },
        { icon: 'telefoon', titel: 'Oproepkracht', punten: ['Je werkt als de baas je belt', 'Je weet niet hoeveel je verdient'] },
      ] },
      { type: 'versus', kop: 'Voor wie zijn de afspraken?', items: [
        { icon: 'persoon', titel: 'Arbeidsovereenkomst', punten: ['Voor jou persoonlijk', 'Over je werk, salaris, uren en reiskosten'] },
        { icon: 'mensen', titel: 'Cao', punten: ['Voor alle mensen met hetzelfde soort werk', 'Over werktijden, salaris en vrije dagen'] },
      ] },
      { type: 'mag', wel: ['Werken in deeltijd: veel mensen doen dat', 'Vragen om meer salaris of minder uren', 'De baas mag je uren laten opschrijven', 'De baas mag Nederlands eisen als het nodig is voor het werk'], niet: ['De baas mag geen Nederlands eisen als het niet nodig is'] },
      { type: 'tegels', kop: 'Goed om te weten', items: [
        { icon: 'gesprek', titel: 'Beoordelingsgesprek', tekst: 'Je praat met je baas over hoe het werk gaat. Denk van tevoren na over je vragen.' },
        { icon: 'maan', titel: 'Werken in de nacht', tekst: 'Je krijgt vaak meer salaris.' },
      ] },
    ],
    letOp: 'Vast contract: geen einddatum. Tijdelijk contract: wel een einddatum.',
  },
  salaris: {
    blokken: [
      { type: 'som', kop: 'Van bruto naar netto', begin: { icon: 'contract', titel: 'Brutosalaris', tekst: 'Dit staat in je contract.' }, eraf: [
        { icon: 'belasting', titel: 'Loonbelasting', tekst: 'Voor bijvoorbeeld wegen en scholen.' },
        { icon: 'schild', titel: 'Verzekeringen', tekst: 'Voor als je ziek of werkloos wordt.' },
        { icon: 'klok', titel: 'AOW', tekst: 'Geld voor als je oud bent.' },
      ], eind: { icon: 'portemonnee', titel: 'Nettosalaris', tekst: 'Dit krijg je op je bankrekening.' } },
      { type: 'versus', kop: 'Twee papieren', items: [
        { icon: 'belasting', titel: 'Salarisstrook', punten: ['Je ziet wat je hebt verdiend', 'Meestal elke maand'] },
        { icon: 'rapport', titel: 'Jaaropgave', punten: ['Je ziet je salaris van het hele jaar', 'Nodig voor de belastingaangifte'] },
      ] },
      { type: 'cijfers', items: [
        { cijfer: '5 jaar', titel: 'Jaaropgave bewaren', tekst: 'De Belastingdienst kan de oude jaren nog controleren.', icon: 'map' },
      ] },
    ],
    letOp: 'Je krijgt altijd minder op je rekening dan je brutosalaris.',
  },
  'meer-dan-werken': {
    blokken: [
      { type: 'versus', kop: 'Drie organisaties', items: [
        { icon: 'feest', titel: 'Personeels­vereniging', punten: ['Organiseert leuke activiteiten', 'Je leert collega’s kennen'] },
        { icon: 'gesprek', titel: 'Ondernemingsraad (OR)', punten: ['Praat mee over het bedrijf', 'Praat met de baas'] },
        { icon: 'staken', titel: 'Vakbond', punten: ['Beschermt werknemers', 'Maakt afspraken in de cao'] },
      ] },
      { type: 'wegwijzer', kop: 'Waar ga je naartoe?', links: 'Je wilt', rechts: 'Ga naar', items: [
        { icon: 'mensen', als: 'Meepraten over beslissingen op je werk', dan: 'Ondernemingsraad' },
        { icon: 'schild', als: 'Hulp, want veel mensen worden ontslagen', dan: 'Vakbond' },
        { icon: 'feest', als: 'Een uitje met collega’s', dan: 'Personeelsvereniging' },
      ] },
      { type: 'tegels', items: [
        { icon: 'staken', titel: 'Staken', tekst: 'Je stopt een tijdje met werken om iets te bereiken. Dat mag, maar het helpt niet altijd.' },
        { icon: 'vakbond', titel: 'Geen lid?', tekst: 'Je kunt de vakbond toch om advies vragen.' },
      ] },
    ],
    letOp: 'De OR is van één bedrijf. De vakbond is er voor een hele groep beroepen.',
  },
  uitkeringen: {
    blokken: [
      { type: 'wegwijzer', kop: 'Welke uitkering, en waar?', links: 'Situatie', rechts: 'Uitkering en plek', items: [
        { icon: 'uit', als: 'Je had werk en bent werkloos', dan: 'WW bij het UWV' },
        { icon: 'hartslag', als: 'Je kunt lang niet werken door ziekte', dan: 'WIA bij het UWV' },
        { icon: 'portemonnee', als: 'Je hebt geen inkomen en geen recht op WW', dan: 'Bijstand bij de gemeente' },
      ] },
      { type: 'cijfers', items: [
        { cijfer: '1 week', titel: 'WW aanvragen', tekst: 'Vanaf één week vóór je laatste werkdag, tot één week erna.', icon: 'kalender' },
      ] },
      { type: 'versus', kop: 'Rechten en plichten', items: [
        { icon: 'boek', titel: 'Recht: dit mag je', punten: ['Een cursus of opleiding doen', 'Hulp vragen bij het zoeken van werk'] },
        { icon: 'lijst', titel: 'Plicht: dit moet je', punten: ['Solliciteren', 'Veranderingen doorgeven, zoals zwanger zijn of samenwonen'] },
      ] },
      { type: 'stappen', kop: 'Een eigen bedrijf beginnen', items: [
        { icon: 'pen', titel: 'Schrijf je in', tekst: 'Bij de Kamer van Koophandel (KvK). Dit is verplicht.' },
        { icon: 'rapport', titel: 'Maak een plan', tekst: 'Een ondernemingsplan: wat ga je verkopen?' },
        { icon: 'schild', titel: 'Regel een AOV', tekst: 'Dan heb je geld als je lang ziek bent.' },
        { icon: 'spaar', titel: 'Regel je pensioen', tekst: 'Dat moet je zelf doen.' },
      ] },
    ],
    letOp: 'Werk je bij een baas? Dan ben je via je werkgever verzekerd. Heb je een eigen bedrijf? Dan moet je alles zelf regelen.',
  },
};
