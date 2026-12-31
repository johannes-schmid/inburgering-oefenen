import type { Samenvatting } from './types';

export const samenvattingen: Record<string, Samenvatting> = {
  leerplicht: {
    blokken: [
      { type: 'leeftijd', kop: 'Van klein tot groot', van: 0, tot: 18, stappen: [0, 4, 12, 16, 18], items: [
        { van: 0, tot: 4, titel: 'Kinderopvang' },
        { van: 4, tot: 12, titel: 'Basisschool' },
        { van: 12, tot: 18, titel: 'Middelbare school' },
        { van: 5, tot: 16, titel: 'Leerplicht: naar school is verplicht', accent: true },
        { van: 16, tot: 18, titel: 'Kwalificatieplicht', accent: true },
      ] },
      { type: 'versus', kop: 'Na groep 8: drie soorten middelbare school', items: [
        { icon: 'hamer', titel: 'Vmbo', punten: ['4 jaar', 'Theorie en praktijk', 'Daarna: mbo'] },
        { icon: 'boek', titel: 'Havo', punten: ['5 jaar', 'Meer theorie', 'Daarna: hbo'] },
        { icon: 'diploma', titel: 'Vwo', punten: ['6 jaar', 'Veel theorie', 'Daarna: universiteit'] },
      ] },
      { type: 'wegwijzer', kop: 'Waar gaat dit kind naartoe?', links: 'Het kind', rechts: 'Gaat naar', items: [
        { icon: 'taal', als: '3 jaar, spreekt thuis geen Nederlands', dan: 'Voorschoolse educatie' },
        { icon: 'klok', als: '7 jaar, ouders werken na schooltijd', dan: 'Buitenschoolse opvang (BSO)' },
        { icon: 'oog', als: '8 jaar, is blind of doof', dan: 'Speciaal onderwijs' },
        { icon: 'mensen', als: '10 jaar, school voor elk geloof', dan: 'Openbare basisschool' },
      ] },
    ],
    letOp: 'Een kind mag naar school als het 4 is. Het moet naar school vanaf 5 jaar.',
  },
  vervolg: {
    blokken: [
      { type: 'wegwijzer', kop: 'Welk diploma, welke opleiding?', links: 'Je hebt', rechts: 'Je mag naar', items: [
        { icon: 'hamer', als: 'Een vmbo-diploma', dan: 'Mbo (ROC)' },
        { icon: 'boek', als: 'Een havo-diploma', dan: 'Hbo (hogeschool)' },
        { icon: 'diploma', als: 'Een vwo-diploma', dan: 'Universiteit of hbo' },
      ] },
      { type: 'stappen', kop: 'Een opleiding kiezen', items: [
        { icon: 'loep', titel: 'Controleer de eisen', tekst: 'Dit heet: toelatingseisen.' },
        { icon: 'puzzel', titel: 'Heb je de goede vakken?', tekst: 'Mis je een vak? Dan mag je de opleiding soms niet doen.' },
        { icon: 'euro', titel: 'Vraag geld aan', tekst: 'Studiefinanciering krijg je via DUO.' },
      ] },
      { type: 'cijfers', items: [
        { cijfer: '16 en 17', titel: 'Kwalificatieplicht', tekst: 'Je moet een opleiding volgen tot je een diploma van havo, vwo of mbo niveau 2 hebt. Of tot je 18 bent.', icon: 'school' },
      ] },
    ],
    letOp: 'Met een vmbo-diploma of een havo-diploma kun je niet meteen naar de universiteit.',
  },
  ouders: {
    blokken: [
      { type: 'tegels', kop: 'Ouders doen mee op school', items: [
        { icon: 'bus', titel: 'Schoolreisje', tekst: 'Je gaat mee met de klas.' },
        { icon: 'schilderij', titel: 'In de klas', tekst: 'Je helpt bij een activiteit.' },
        { icon: 'feest', titel: 'Feesten', tekst: 'Je helpt bij Sinterklaas of een sportdag.' },
      ] },
      { type: 'cijfers', items: [
        { cijfer: '10 minuten', titel: 'Het oudergesprek', tekst: 'Je praat met de juf of meester over je kind: hoe gaat het leren, en hoe gaat het met de andere kinderen?', icon: 'gesprek' },
      ] },
      { type: 'versus', items: [
        { icon: 'mond', titel: 'Juffen en meesters zijn direct', punten: ['Dat is niet onbeleefd', 'Je weet wat zij echt denken', 'Zo kun je samen een probleem oplossen'] },
        { icon: 'taart', titel: 'Een kind is jarig', punten: ['De klas zingt', 'Het jarige kind trakteert', 'Vraag de school naar de regels'] },
      ] },
    ],
    letOp: 'Meehelpen is ook goed voor jou: je ziet wat je kind op school doet.',
  },
  vakanties: {
    blokken: [
      { type: 'mag', kop: 'Mag je kind vrij krijgen?', wel: ['Naar de dokter of tandarts onder schooltijd', 'Vrij met toestemming van de school, bijvoorbeeld voor een bruiloft'], niet: ['Op reis buiten de vakantie zonder toestemming. Je kunt een boete krijgen'] },
      { type: 'versus', kop: 'Is de school dicht?', items: [
        { icon: 'kalender', titel: 'Overal dicht', punten: ['Kerst', 'Nieuwjaarsdag', 'Koningsdag', 'Pasen, Hemelvaart en Pinksteren'] },
        { icon: 'school', titel: 'De school kiest zelf', punten: ['Carnaval', 'Eid al-Fitr (Suikerfeest)'] },
      ] },
      { type: 'dagen', kop: 'Feesten die je moet kennen', items: [
        { dag: '5', maand: 'december', titel: 'Sinterklaas', tekst: 'Kinderen krijgen cadeaus.' },
        { dag: '25', maand: 'december', titel: 'Eerste Kerstdag', tekst: '26 december is Tweede Kerstdag.' },
        { dag: '31', maand: 'december', titel: 'Oud en Nieuw', tekst: 'Mensen eten oliebollen.' },
        { dag: '27', maand: 'april', titel: 'Koningsdag', tekst: 'De verjaardag van de koning.' },
      ] },
      { type: 'tegels', items: [
        { icon: 'vlag', titel: 'Geslaagd', tekst: 'Je hangt de vlag buiten: rood, wit en blauw. Vaak hangt de schooltas erbij.' },
        { icon: 'brief', titel: 'Extra vrij', tekst: 'Vraag het altijd eerst aan de directeur.' },
      ] },
    ],
    letOp: 'Ouders kunnen niet zelf beslissen dat een kind vrij heeft. De school moet toestemming geven.',
  },
  opvoeden: {
    blokken: [
      { type: 'versus', kop: 'Een kind maakt iets kapot. Wie betaalt?', items: [
        { icon: 'mensen', titel: 'Jonger dan 16 jaar', punten: ['De ouders zijn aansprakelijk', 'Voorbeeld: een kind van 11 schopt een bal door een raam'] },
        { icon: 'persoon', titel: '16 jaar of ouder', punten: ['Het kind is zelf aansprakelijk', 'Voorbeeld: een zoon van 21 rijdt tegen een fietser'] },
      ] },
      { type: 'wegwijzer', kop: 'Wie helpt?', links: 'Probleem', rechts: 'Hulp van', items: [
        { icon: 'gesprek', als: 'Een vraag over opvoeden', dan: 'Centrum voor Jeugd en Gezin' },
        { icon: 'boek', als: 'Leren is moeilijk', dan: 'De school' },
        { icon: 'hartslag', als: 'Je kind is vaak moe of ziek', dan: 'De huisarts' },
        { icon: 'kind', als: 'Veel kinderen hebben een kinderziekte', dan: 'De GGD' },
        { icon: 'waarschuwing', als: 'Een kind is thuis niet veilig', dan: 'Raad voor de Kinderbescherming' },
      ] },
      { type: 'mag', wel: ['Praten met je kind en regels uitleggen', 'Hulp vragen: dat is normaal'], niet: ['Je kind slaan. Dat is kindermishandeling'] },
    ],
    letOp: 'Slaan is altijd verboden, ook als je boos bent en ook binnen je eigen gezin.',
  },
  kosten: {
    blokken: [
      { type: 'wegwijzer', kop: 'Waar vraag je geld aan?', links: 'Geld voor', rechts: 'Vraag het aan bij', items: [
        { icon: 'baby', als: 'Kinderbijslag: voor alle ouders', dan: 'SVB' },
        { icon: 'puzzel', als: 'Kinderopvangtoeslag: als je werkt', dan: 'Dienst Toeslagen' },
        { icon: 'munten', als: 'Kindgebonden budget: bij een lager inkomen', dan: 'Dienst Toeslagen' },
        { icon: 'diploma', als: 'Studiefinanciering: voor studenten', dan: 'DUO' },
      ] },
      { type: 'versus', kop: 'Wat kost school?', items: [
        { icon: 'school', titel: 'Basisschool en middelbare school', punten: ['De lessen zijn gratis', 'De ouderbijdrage is vrijwillig', 'Kun je niet betalen? Vertel het de school'] },
        { icon: 'puzzel', titel: 'Kinderopvang', punten: ['Je betaalt zelf een deel', 'De toeslag betaalt een ander deel', 'Meer inkomen betekent minder toeslag'] },
      ] },
    ],
    letOp: 'Kinderbijslag komt van de SVB. Kinderopvangtoeslag komt van Dienst Toeslagen.',
  },
};
