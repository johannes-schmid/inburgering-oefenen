import type { Samenvatting } from './types';

export const samenvattingen: Record<string, Samenvatting> = {
  gemeente: {
    blokken: [
      { type: 'tegels', kop: 'Dit moet je doorgeven aan de gemeente', items: [
        { icon: 'huis', titel: 'Verhuizen', tekst: 'Je hebt een nieuw adres.' },
        { icon: 'ring', titel: 'Samenwonen of trouwen', tekst: 'Ook als je gaat scheiden.' },
        { icon: 'baby', titel: 'Geboorte', tekst: 'Binnen drie dagen.' },
        { icon: 'kaars', titel: 'Overlijden', tekst: 'Als iemand in je familie doodgaat.' },
      ] },
      { type: 'wegwijzer', kop: 'Gemeente of IND?', links: 'Je wilt aanvragen', rechts: 'Ga naar', items: [
        { icon: 'paspoort', als: 'Paspoort, ID-kaart of rijbewijs', dan: 'Gemeente' },
        { icon: 'vlag', als: 'De Nederlandse nationaliteit (naturalisatie)', dan: 'IND, via de gemeente' },
        { icon: 'wereld', als: 'Een verblijfsvergunning', dan: 'IND' },
      ] },
      { type: 'cijfers', items: [
        { cijfer: '14 jaar', titel: 'Identiteitsbewijs', tekst: 'Vanaf 14 jaar moet je het laten zien als de politie erom vraagt.', icon: 'paspoort' },
        { cijfer: '5 jaar', titel: 'Naturalisatie', tekst: 'Je woont minimaal vijf jaar in Nederland, met een verblijfsvergunning. Je spreekt goed Nederlands.', icon: 'vlag' },
      ] },
      { type: 'mag', kop: 'Wie mag je BSN vragen?', welKop: 'Wel geven', nietKop: 'Niet geven', wel: ['De overheid', 'Je zorgverzekeraar', 'Je werkgever'], niet: ['De sportschool', 'Een winkel'] },
    ],
    letOp: 'Een nieuwe baan hoef je niet door te geven aan de gemeente.',
  },
  hulpdiensten: {
    blokken: [
      { type: 'cijfers', kop: 'Twee nummers', items: [
        { cijfer: '112', titel: 'Spoed', tekst: 'Politie, brandweer of ambulance moet nu komen.', icon: 'ambulance' },
        { cijfer: '0900-8844', titel: 'Geen spoed', tekst: 'Je wilt de politie spreken, maar er is geen gevaar.', icon: 'telefoon' },
      ] },
      { type: 'wegwijzer', kop: 'Welk nummer bel je?', links: 'Situatie', rechts: 'Bel', items: [
        { icon: 'hartslag', als: 'Een ongeluk met een gewonde', dan: '112: ambulance' },
        { icon: 'hand', als: 'Je ziet dat iemand iets steelt', dan: '112: politie' },
        { icon: 'oor', als: 'De buren maken vaak lawaai', dan: '0900-8844' },
      ] },
      { type: 'versus', kop: 'Wat doet de politie?', items: [
        { icon: 'politie', titel: 'Wel', punten: ['Mensen beschermen', 'Verkeer en snelheid controleren', 'Helpen bij diefstal en discriminatie'] },
        { icon: 'afval', titel: 'Niet', punten: ['Afval opruimen: dat doet de gemeente', 'Je straf bepalen: dat doet de rechter'] },
      ] },
      { type: 'tegels', kop: 'De politie vraagt iets', items: [
        { icon: 'stop', titel: '‘Stop!’', tekst: 'Je moet altijd stoppen.' },
        { icon: 'paspoort', titel: '‘Mag ik je ID zien?’', tekst: 'Vanaf 14 jaar moet je het laten zien.' },
      ] },
    ],
    letOp: 'Overlast van de buren is geen spoed. Bel dan niet 112.',
  },
  belastingdienst: {
    blokken: [
      { type: 'stappen', kop: 'Belastingaangifte', items: [
        { icon: 'slot', titel: 'Log in met DigiD', tekst: 'Op de site van de Belastingdienst.' },
        { icon: 'rapport', titel: 'Controleer je gegevens', tekst: 'Gebruik je jaaropgave.' },
        { icon: 'euro', titel: 'Geld terug of betalen', tekst: 'Je krijgt bericht van de Belastingdienst.' },
      ] },
      { type: 'tegels', kop: 'Waarvoor is belasting?', items: [
        { icon: 'weg', titel: 'Wegen' },
        { icon: 'school', titel: 'Scholen' },
        { icon: 'hand', titel: 'Uitkeringen' },
      ] },
      { type: 'mag', kop: 'DigiD: je sleutel voor de overheid', welKop: 'Zo gebruik je DigiD', nietKop: 'Doe dit nooit', wel: ['Inloggen bij de Belastingdienst, het UWV en DUO', 'Toeslagen aanvragen'], niet: ['Je DigiD aan iemand anders geven', 'Je DigiD sturen als een e-mail erom vraagt: dat is oplichting'] },
      { type: 'wegwijzer', links: 'Situatie', rechts: 'Doe dit', items: [
        { icon: 'boek', als: 'Je begrijpt de aangifte niet', dan: 'Belastingdienst of bibliotheek' },
        { icon: 'brief', als: 'De brief van de Belastingdienst klopt niet', dan: 'Maak bezwaar' },
        { icon: 'wijzig', als: 'Je krijgt toeslag en je inkomen verandert', dan: 'Meld het aan Dienst Toeslagen' },
      ] },
    ],
    letOp: 'Krijg je een brief dat je aangifte moet doen? Dan is dat verplicht.',
  },
  'hulp-bij-problemen': {
    blokken: [
      { type: 'wegwijzer', kop: 'Welk probleem, welke hulp?', links: 'Probleem', rechts: 'Ga naar', items: [
        { icon: 'hart', als: 'Je bent eenzaam of hebt problemen thuis', dan: 'Maatschappelijk werk' },
        { icon: 'ballast', als: 'Een vraag over je rechten en plichten', dan: 'Juridisch Loket (gratis)' },
        { icon: 'rechter', als: 'Je gaat scheiden', dan: 'Juridisch Loket of een advocaat' },
        { icon: 'eten', als: 'Je hebt te weinig geld voor eten', dan: 'Voedselbank' },
        { icon: 'mensen', als: 'Je wordt gediscrimineerd', dan: 'Meldpunt Discriminatie' },
      ] },
      { type: 'stappen', kop: 'Een probleem met de overheid', items: [
        { icon: 'brief', titel: 'Maak eerst bezwaar', tekst: 'Bij de organisatie zelf.' },
        { icon: 'klok', titel: 'Helpt dat niet?', tekst: 'Je wacht bijvoorbeeld al maanden.' },
        { icon: 'oor', titel: 'Ga naar de ombudsman', tekst: 'Die luistert naar klachten over de overheid.' },
      ] },
      { type: 'tegels', items: [
        { icon: 'bank', titel: 'Gemeentelijke ombudsman', tekst: 'Voor problemen met je gemeente.' },
        { icon: 'munten', titel: 'Advocaat en weinig geld?', tekst: 'Je betaalt een bijdrage die past bij je inkomen.' },
      ] },
    ],
    letOp: 'De ombudsman helpt alleen bij problemen met de overheid. Niet bij problemen met een winkel of je buren.',
  },
  svb: {
    blokken: [
      { type: 'versus', kop: 'Wat betaalt de SVB?', items: [
        { icon: 'baby', titel: 'Kinderbijslag', punten: ['Voor ouders met kinderen', 'Tot het kind 18 jaar is'] },
        { icon: 'ladder', titel: 'AOW', punten: ['Pensioen van de overheid', 'Voor als je oud genoeg bent'] },
      ] },
      { type: 'wegwijzer', kop: 'Wie regelt wat?', links: 'Je wilt', rechts: 'Ga naar', items: [
        { icon: 'baby', als: 'Kinderbijslag of AOW', dan: 'SVB' },
        { icon: 'werk', als: 'WW of WIA', dan: 'UWV' },
        { icon: 'portemonnee', als: 'Bijstand', dan: 'Gemeente' },
        { icon: 'huis', als: 'Huurtoeslag, zorgtoeslag of kinderopvangtoeslag', dan: 'Dienst Toeslagen' },
        { icon: 'diploma', als: 'Studiefinanciering', dan: 'DUO' },
        { icon: 'wereld', als: 'Een verblijfsvergunning', dan: 'IND' },
        { icon: 'winkel', als: 'Een bedrijf inschrijven', dan: 'KvK' },
      ] },
    ],
    letOp: 'Leer deze lijst goed. Veel examenvragen gaan over de vraag: waar vraag je dit aan?',
  },
};
