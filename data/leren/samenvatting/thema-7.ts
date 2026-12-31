import type { Samenvatting } from './types';

export const samenvattingen: Record<string, Samenvatting> = {
  democratie: {
    blokken: [
      { type: 'versus', kop: 'Twee soorten kiesrecht', items: [
        { icon: 'stem', titel: 'Actief kiesrecht', punten: ['Jij mag stemmen'] },
        { icon: 'persoon', titel: 'Passief kiesrecht', punten: ['Andere mensen mogen op jou stemmen', 'Je bent bijvoorbeeld lid van een politieke partij'] },
      ] },
      { type: 'mag', kop: 'Mag je stemmen?', welKop: 'Ja', nietKop: 'Nee', wel: ['Je bent 18 jaar of ouder én je bent Nederlander', 'Voor de gemeenteraad: ook zonder Nederlandse nationaliteit, als je vijf jaar legaal in Nederland woont'], niet: ['Je bent 17 jaar of jonger', 'Je bent geen Nederlander en het gaat om de Tweede Kamer, de provincie of het waterschap'] },
      { type: 'cijfers', kop: 'Hoe vaak zijn er verkiezingen?', items: [
        { cijfer: '4 jaar', titel: 'In Nederland', tekst: 'Tweede Kamer, provincie, gemeente en waterschap.', icon: 'stem' },
        { cijfer: '5 jaar', titel: 'In Europa', tekst: 'Het Europees Parlement.', icon: 'ster' },
      ] },
      { type: 'tegels', items: [
        { icon: 'slot', titel: 'Je stem is geheim', tekst: 'Niemand hoeft te weten wat je kiest.' },
        { icon: 'mensen', titel: 'Je kiest een persoon', tekst: 'Van een politieke partij. Je kunt niet op de koning stemmen.' },
      ] },
    ],
    letOp: 'Stemmen is een recht, geen plicht. Je mag ook niet stemmen.',
  },
  bestuur: {
    blokken: [
      { type: 'beeld', beeld: 'kamers', kop: 'Het parlement: twee Kamers' },
      { type: 'versus', kop: 'Parlement of regering?', items: [
        { icon: 'mensen', titel: 'Parlement', punten: ['Eerste Kamer en Tweede Kamer', 'Neemt nieuwe wetten aan', 'Controleert de regering'] },
        { icon: 'bank', titel: 'Regering', punten: ['De koning en de ministers', 'Maakt wetten en voert ze uit', 'De minister-president leidt de ministers'] },
      ] },
      { type: 'dagen', kop: 'De koning', items: [
        { dag: '27', maand: 'april', titel: 'Koningsdag', tekst: 'De verjaardag van koning Willem-Alexander. Mensen dragen oranje kleding.' },
      ] },
      { type: 'tegels', items: [
        { icon: 'muziek', titel: 'Het Wilhelmus', tekst: 'Het volkslied. Mensen zingen het bijvoorbeeld bij grote sportwedstrijden.' },
        { icon: 'kroon', titel: 'Prinsjesdag', tekst: 'De derde dinsdag van september. De koning leest de plannen van de regering voor.' },
        { icon: 'kaart', titel: 'Drie lagen', tekst: 'Het land, de provincies en de gemeenten.' },
      ] },
    ],
    letOp: 'Een minister werkt in de regering, niet in de Tweede Kamer.',
  },
  machtenscheiding: {
    blokken: [
      { type: 'versus', kop: 'Drie machten', items: [
        { icon: 'pen', titel: 'Wetgevende macht', punten: ['Maakt de wetten', 'Het parlement en de regering'] },
        { icon: 'werk', titel: 'Uitvoerende macht', punten: ['Voert de wetten uit', 'De regering'] },
        { icon: 'rechter', titel: 'Rechterlijke macht', punten: ['Kijkt of iemand de wet breekt', 'De rechters'] },
      ] },
      { type: 'stappen', kop: 'Voorbeeld: door rood rijden', items: [
        { icon: 'wet', titel: 'De wet zegt: dit mag niet', tekst: 'Parlement en regering maken de wet.' },
        { icon: 'politie', titel: 'De politie controleert', tekst: 'Je krijgt een boete.' },
        { icon: 'rechter', titel: 'De rechter beslist', tekst: 'Als er een rechtszaak komt.' },
        { icon: 'groei', titel: 'Hoger beroep', tekst: 'Niet eens met de rechter? Ga naar een hogere rechter.' },
      ] },
      { type: 'tegels', kop: 'De rechtsstaat', items: [
        { icon: 'ballast', titel: 'De wet is voor iedereen', tekst: 'Ook de overheid moet zich aan de wet houden.' },
        { icon: 'stop', titel: 'Minder kans op corruptie', tekst: 'Niemand heeft alle macht. Corruptie is strafbaar.' },
      ] },
    ],
    letOp: 'De politie geeft een boete, maar de politie maakt de wet niet. De rechter bepaalt de straf.',
  },
  wetten: {
    blokken: [
      { type: 'cijfers', items: [
        { cijfer: 'Artikel 1', titel: 'Iedereen is gelijk', tekst: 'Dit staat in de Grondwet. In de Grondwet staan de belangrijkste wetten van Nederland.', icon: 'gelijk' },
      ] },
      { type: 'tegels', kop: 'Jouw vrijheden', items: [
        { icon: 'mond', titel: 'Je mening geven', tekst: 'Ook over de politie of de overheid.' },
        { icon: 'kerk', titel: 'Geloven wat je wilt', tekst: 'Of niet geloven.' },
        { icon: 'persoon', titel: 'Zelf kiezen hoe je leeft', tekst: 'Dit heet zelfbeschikkingsrecht.' },
        { icon: 'slot', titel: 'Privacy', tekst: 'Je mag zien welke gegevens de overheid van je heeft.' },
      ] },
      { type: 'mag', wel: ['Vrouwen en mannen doen hetzelfde werk', 'Werken als je kinderen hebt', 'Een hoofddoek dragen', 'Trouwen met iemand van hetzelfde geslacht', 'Abortus tot de 24e week van de zwangerschap'], niet: ['Discrimineren', 'Oproepen tot geweld, ook op internet', 'Eerwraak', 'Je kind slaan', 'Iemand aanraken die dat niet wil'] },
    ],
    letOp: 'Je mag je mening geven, maar je mag niet oproepen tot geweld. Een religie of cultuur is nooit een reden om de wet te breken.',
  },
};
