import type { Samenvatting } from './types';

export const samenvattingen: Record<string, Samenvatting> = {
  woonwens: {
    blokken: [
      { type: 'versus', kop: 'Twee soorten huurwoningen', items: [
        { icon: 'mensen', titel: 'Sociale huur', punten: ['Voor mensen met een laag inkomen', 'De huur heeft een maximum', 'Je huurt vaak van een woningcorporatie', 'Je moet vaak lang wachten'] },
        { icon: 'sleutel', titel: 'Vrije huur', punten: ['Vaak duurder', 'Meestal geen lange wachttijd', 'De verhuurder mag eisen stellen aan je inkomen'] },
      ] },
      { type: 'versus', kop: 'Samen wonen: drie manieren', items: [
        { icon: 'huis', titel: 'Samenwonen', punten: ['Jullie wonen samen', 'Jullie zijn niet getrouwd', 'Dit mag gewoon'] },
        { icon: 'pen', titel: 'Geregistreerd partnerschap', punten: ['Officieel bij de gemeente', 'Goed geregeld, ook voor kinderen', 'Een feest hoeft niet'] },
        { icon: 'ring', titel: 'Huwelijk', punten: ['Officieel bij de gemeente', 'Vaak met een groot feest'] },
      ] },
      { type: 'mag', wel: ['Samenwonen zonder te trouwen', 'Trouwen met iemand van hetzelfde geslacht'], niet: ['Iemand dwingen om te trouwen'] },
    ],
    letOp: 'Ga je samenwonen? Dan moet je dat altijd doorgeven aan de gemeente.',
  },
  'huis-vinden': {
    blokken: [
      { type: 'stappen', kop: 'Een sociale huurwoning vinden', items: [
        { icon: 'lijst', titel: 'Schrijf je in', tekst: 'Bij een woningcorporatie. Doe dit zo vroeg mogelijk.' },
        { icon: 'zoek', titel: 'Zoek', tekst: 'Kijk op internet en reageer op woningen.' },
        { icon: 'pen', titel: 'Teken het huurcontract' },
        { icon: 'bank', titel: 'Geef je adres door', tekst: 'Aan de gemeente.' },
      ] },
      { type: 'stappen', kop: 'Een huis kopen', items: [
        { icon: 'zoek', titel: 'Zoek een huis', tekst: 'Een makelaar kan je helpen.' },
        { icon: 'hamer', titel: 'Laat het huis controleren', tekst: 'Door een bouwkundige.' },
        { icon: 'gesprek', titel: 'Doe een bod', tekst: 'De verkoper zegt ja of nee.' },
        { icon: 'munten', titel: 'Vraag een hypotheek', tekst: 'Je leent geld van de bank.' },
      ] },
      { type: 'wegwijzer', kop: 'Wie doet wat?', links: 'Je wilt', rechts: 'Ga naar', items: [
        { icon: 'huis', als: 'Een sociale huurwoning', dan: 'Woningcorporatie' },
        { icon: 'zoek', als: 'Hulp bij kopen of verkopen', dan: 'Makelaar' },
        { icon: 'munten', als: 'Geld lenen voor een huis', dan: 'Bank' },
      ] },
    ],
    letOp: 'Een makelaar zoekt een huis. De bank geeft de hypotheek. De bank wil weten of je werk en inkomen hebt.',
  },
  huurcontract: {
    blokken: [
      { type: 'versus', kop: 'Wie moet wat doen?', items: [
        { icon: 'persoon', titel: 'Jij: de huurder', punten: ['Elke maand op tijd de huur betalen', 'Geen overlast geven', 'Kleine dingen zelf repareren'] },
        { icon: 'sleutel', titel: 'De verhuurder', punten: ['Grote dingen repareren, zoals de verwarming', 'Zich houden aan het contract'] },
      ] },
      { type: 'cijfers', items: [
        { cijfer: '1 maand', titel: 'Opzeggen', tekst: 'Wil je weg? Zeg dit minimaal een maand van tevoren.', icon: 'kalender' },
        { cijfer: '1 × per jaar', titel: 'Huur omhoog', tekst: 'Vaker mag de huur niet omhoog.', icon: 'groei' },
      ] },
      { type: 'stappen', kop: 'Overlast van de buren?', items: [
        { icon: 'gesprek', titel: 'Praat met de buren', tekst: 'Dit doe je altijd eerst.' },
        { icon: 'brief', titel: 'Vertel het de verhuurder', tekst: 'Als praten niet helpt.' },
        { icon: 'politie', titel: 'Bel 0900-8844', tekst: 'Als het niet stopt.' },
      ] },
      { type: 'wegwijzer', kop: 'Een probleem met de verhuurder', links: 'Probleem', rechts: 'Doe dit', items: [
        { icon: 'huis', als: 'Er is iets kapot of vies', dan: 'Praat eerst met de verhuurder' },
        { icon: 'groei', als: 'Je vindt de nieuwe huur te hoog', dan: 'Ga naar de Huurcommissie' },
        { icon: 'ballast', als: 'Je hebt een vraag over je rechten', dan: 'Ga naar het Juridisch Loket' },
        { icon: 'rechter', als: 'De huurder betaalt niet', dan: 'De verhuurder gaat naar de rechter' },
      ] },
    ],
    letOp: 'Blijf altijd de oude huur betalen, ook als je een klacht hebt. Stoppen met betalen is contractbreuk.',
  },
  belastingen: {
    blokken: [
      { type: 'beeld', beeld: 'huis', kop: 'Welke verzekering is waarvoor?' },
      { type: 'wegwijzer', links: 'Dit gebeurt', rechts: 'Deze verzekering betaalt', items: [
        { icon: 'dak', als: 'Een boom valt op je dak', dan: 'Opstalverzekering' },
        { icon: 'scherm', als: 'Een dief steelt je televisie', dan: 'Inboedelverzekering' },
        { icon: 'glas', als: 'Je maakt iets kapot bij de buren', dan: 'Aansprakelijkheids­verzekering' },
        { icon: 'auto', als: 'Je maakt schade met je auto', dan: 'WA-verzekering' },
      ] },
      { type: 'tegels', kop: 'Belasting voor de gemeente', items: [
        { icon: 'huis', titel: 'OZB', tekst: 'Alleen voor eigenaren van een huis.' },
        { icon: 'druppel', titel: 'Rioolheffing', tekst: 'Voor het vuile water.' },
        { icon: 'afval', titel: 'Afvalstoffenheffing', tekst: 'Voor het ophalen van afval.' },
      ] },
      { type: 'stappen', kop: 'Huurtoeslag: hulp bij de huur', items: [
        { icon: 'scherm', titel: 'Vraag het zelf aan', tekst: 'Bij Dienst Toeslagen.' },
        { icon: 'wijzig', titel: 'Geef veranderingen door', tekst: 'Meer inkomen of samenwonen? Meld het snel.' },
        { icon: 'daling', titel: 'Je toeslag verandert', tekst: 'Meer inkomen betekent vaak minder toeslag.' },
      ] },
    ],
    letOp: 'Heb je een eigen huis? Dan moet je een opstalverzekering hebben. Heb je een auto, motor of scooter? Dan is een WA-verzekering verplicht.',
  },
  energie: {
    blokken: [
      { type: 'wegwijzer', kop: 'Je gaat verhuizen. Wat regel je?', links: 'Dit heb je nodig', rechts: 'Mag je kiezen?', items: [
        { icon: 'bliksem', als: 'Gas en elektriciteit', dan: 'Ja, kies een energiebedrijf' },
        { icon: 'wifi', als: 'Internet, telefoon en televisie', dan: 'Ja, kies een provider' },
        { icon: 'druppel', als: 'Water', dan: 'Nee, één bedrijf per regio' },
      ] },
      { type: 'versus', kop: 'Twee soorten energiecontracten', items: [
        { icon: 'gelijk', titel: 'Vast tarief', punten: ['De prijs blijft hetzelfde', 'Je weet altijd wat je betaalt'] },
        { icon: 'groei', titel: 'Variabel tarief', punten: ['De prijs gaat omhoog of omlaag', 'Je weet niet precies wat je gaat betalen'] },
      ] },
      { type: 'stappen', kop: 'De jaarrekening', items: [
        { icon: 'kalender', titel: 'Je betaalt elke maand', tekst: 'Een vast bedrag.' },
        { icon: 'rapport', titel: 'Na een jaar: de jaarrekening', tekst: 'Je ziet hoeveel je echt hebt gebruikt.' },
        { icon: 'euro', titel: 'Geld terug of bijbetalen', tekst: 'Minder gebruikt? Geld terug. Meer gebruikt? Bijbetalen.' },
      ] },
      { type: 'wegwijzer', kop: 'Er is iets kapot', links: 'Probleem', rechts: 'Bel', items: [
        { icon: 'druppel', als: 'De kraan lekt', dan: 'Een loodgieter' },
        { icon: 'bliksem', als: 'De elektriciteit werkt niet', dan: 'Een elektricien' },
      ] },
    ],
    letOp: 'Je kunt je waterbedrijf niet kiezen, maar je moet je wel zelf aanmelden.',
  },
  afval: {
    blokken: [
      { type: 'bakken', kop: 'Afval scheiden', items: [
        { icon: 'krant', titel: 'Papier', tekst: 'Kranten en dozen', kleur: 'blauw' },
        { icon: 'blad', titel: 'Gft', tekst: 'Groente, fruit en tuin', kleur: 'groen' },
        { icon: 'recycle', titel: 'Plastic', tekst: 'Plastic verpakkingen', kleur: 'oranje' },
        { icon: 'glas', titel: 'Glas', tekst: 'Potten en flessen', kleur: 'geel' },
        { icon: 'afval', titel: 'Restafval', tekst: 'Wat overblijft', kleur: 'grijs' },
        { icon: 'batterij', titel: 'Chemisch', tekst: 'Batterijen en verf', kleur: 'rood' },
      ] },
      { type: 'wegwijzer', kop: 'Waar breng je het naartoe?', links: 'Dit heb je', rechts: 'Breng het naar', items: [
        { icon: 'fles', als: 'Een blikje of fles met statiegeld', dan: 'De supermarkt: je krijgt geld terug' },
        { icon: 'batterij', als: 'Chemisch afval, zoals verf', dan: 'De milieustraat of chemokar' },
      ] },
      { type: 'tegels', kop: 'Goed om te weten', items: [
        { icon: 'recycle', titel: 'Waarom scheiden?', tekst: 'Dan kan het afval opnieuw gebruikt worden. Dat heet recyclen.' },
        { icon: 'kalender', titel: 'Wanneer ophalen?', tekst: 'Elke gemeente heeft eigen dagen en eigen regels.' },
      ] },
    ],
    letOp: 'Chemisch afval mag nooit in de gewone vuilnisbak. De kleuren van de bakken zijn per gemeente anders.',
  },
};
