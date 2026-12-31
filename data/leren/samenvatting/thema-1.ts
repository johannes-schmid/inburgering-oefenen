import type { Samenvatting } from './types';

export const samenvattingen: Record<string, Samenvatting> = {
  kaart: {
    blokken: [
      { type: 'beeld', beeld: 'kaart', kop: '12 provincies, elk met een eigen hoofdstad' },
      { type: 'versus', kop: 'Twee belangrijke steden', items: [
        { icon: 'kroon', titel: 'Amsterdam', punten: ['De hoofdstad van Nederland', 'Ligt in de provincie Noord-Holland'] },
        { icon: 'bank', titel: 'Den Haag', punten: ['Hier werkt de regering', 'Hier zijn de Tweede Kamer en de ministeries', 'Ligt in de provincie Zuid-Holland'] },
      ] },
      { type: 'tegels', kop: 'Goed om te weten', items: [
        { icon: 'ster', titel: 'Een hoofdstad', tekst: 'De belangrijkste stad van een land of een provincie.' },
        { icon: 'huis', titel: 'Goedkopere huizen', tekst: 'Vaak in Groningen, Drenthe en Limburg.' },
      ] },
    ],
    letOp: 'Amsterdam is de hoofdstad, maar de regering werkt in Den Haag.',
  },
  ov: {
    blokken: [
      { type: 'stappen', kop: 'Zo reis je', items: [
        { icon: 'pas', titel: 'Neem je kaart mee', tekst: 'Een OV-chipkaart of je pinpas.' },
        { icon: 'in', titel: 'Check in', tekst: 'Aan het begin van je reis.' },
        { icon: 'trein', titel: 'Reis', tekst: 'Met de trein, bus, tram of metro.' },
        { icon: 'uit', titel: 'Check uit', tekst: 'Aan het einde van je reis.' },
      ] },
      { type: 'wegwijzer', kop: 'Wat betekent het?', links: 'Dit gebeurt', rechts: 'Dit betekent het', items: [
        { icon: 'portemonnee', als: 'Je ziet ‘Te weinig saldo’', dan: 'Te weinig geld op je kaart' },
        { icon: 'uit', als: 'Je vergeet uit te checken', dan: 'Je betaalt te veel' },
        { icon: 'waarschuwing', als: 'Je reist zonder geldig kaartje', dan: 'Je krijgt een boete' },
      ] },
    ],
    letOp: 'Je moet inchecken én uitchecken. Ook als je met je pinpas reist.',
  },
  water: {
    blokken: [
      { type: 'beeld', beeld: 'dijk', kop: 'Een groot deel van Nederland ligt lager dan de zee' },
      { type: 'tegels', kop: 'Vier woorden die je moet kennen', items: [
        { icon: 'steen', titel: 'Dijk', tekst: 'Een muur van aarde en steen. Mensen hebben hem gemaakt.' },
        { icon: 'zon', titel: 'Duinen', tekst: 'Heuvels van zand langs de zee. Ze houden ook water tegen.' },
        { icon: 'blad', titel: 'Polder', tekst: 'Nieuw land. Daar was vroeger water. Je kunt er wonen en werken.' },
        { icon: 'water', titel: 'Watersnoodramp', tekst: 'De grote overstroming van 1953. Meer dan 1.800 mensen gingen dood.' },
      ] },
      { type: 'beeld', beeld: 'waterkaart', kop: 'Wat beschermt welk gebied?' },
      { type: 'wegwijzer', links: 'Bescherming', rechts: 'Beschermt vooral', items: [
        { icon: 'dijk', als: 'De Deltawerken, gebouwd na de ramp van 1953', dan: 'Zeeland en Zuid-Holland' },
        { icon: 'steen', als: 'De Afsluitdijk, tussen Noord-Holland en Friesland', dan: 'Flevoland' },
      ] },
    ],
    letOp: 'De Deltawerken liggen in het zuidwesten. De Afsluitdijk ligt in het noorden.',
  },
  'gouden-eeuw': {
    blokken: [
      { type: 'cijfers', items: [
        { cijfer: '1600–1700', titel: 'De 17e eeuw', tekst: 'Deze tijd heet ook de Gouden Eeuw.', icon: 'klok' },
        { cijfer: 'VOC', titel: 'Een groot handelsbedrijf', tekst: 'De schepen haalden producten uit Azië.', icon: 'boot' },
      ] },
      { type: 'stappen', kop: 'Hoe werd Nederland rijk?', items: [
        { icon: 'boot', titel: 'Kopen', tekst: 'Schepen halen peper, koffie, thee en suiker uit andere landen.' },
        { icon: 'wissel', titel: 'Verkopen', tekst: 'Nederland verkoopt de producten voor meer geld.' },
        { icon: 'munten', titel: 'Rijk worden', tekst: 'Veel handelaren worden heel rijk.' },
      ] },
      { type: 'tegels', kop: 'Dit zie je nu nog', items: [
        { icon: 'gracht', titel: 'Grachtenpanden', tekst: 'Grote huizen aan het water. Boten brachten de producten tot de deur.' },
        { icon: 'schilderij', titel: 'Schilderijen', tekst: 'Rijke mensen lieten zo hun geld zien. Rembrandt schilderde De Nachtwacht.' },
      ] },
      { type: 'wegwijzer', kop: 'Waarom waren deze steden belangrijk?', links: 'Stad', rechts: 'Reden', items: [
        { icon: 'boot', als: 'Amsterdam', dan: 'Veel water, dus veel handel' },
        { icon: 'bank', als: 'Den Haag', dan: 'Hier praatte de regering' },
      ] },
    ],
    letOp: 'Nederland is nu niet alleen trots op deze tijd. Nederlanders gebruikten veel geweld, en er was slavernij.',
  },
  kolonien: {
    blokken: [
      { type: 'tegels', kop: 'Drie koloniën van Nederland', items: [
        { icon: 'wereld', titel: 'Nederlands-Indië', tekst: 'Nu heet dit land Indonesië.' },
        { icon: 'plantage', titel: 'Suriname', tekst: 'In Zuid-Amerika.' },
        { icon: 'water', titel: 'Nederlandse Antillen', tekst: 'Eilanden, zoals Curaçao en Aruba.' },
      ] },
      { type: 'beeld', beeld: 'driehoek', kop: 'De driehoekshandel' },
      { type: 'stappen', kop: 'Waarom verdiende Nederland veel geld?', items: [
        { icon: 'ketting', titel: 'Slavernij', tekst: 'Mensen werkten op plantages. Ze waren niet vrij en kregen geen geld.' },
        { icon: 'plantage', titel: 'Producten', tekst: 'Zij maakten suiker, koffie en tabak.' },
        { icon: 'munten', titel: 'Winst', tekst: 'Nederland verkocht de producten en werd rijker.' },
      ] },
      { type: 'tijdlijn', kop: 'Jaren om te onthouden', items: [
        { jaar: '1863', icon: 'ketting', titel: 'Slavernij is verboden', tekst: 'Maar mensen moesten nog tien jaar op de plantages werken.' },
        { jaar: '1945', icon: 'vlag', titel: 'Indonesië zegt: wij zijn onafhankelijk' },
        { jaar: '1975', icon: 'vlag', titel: 'Suriname wordt onafhankelijk', tekst: 'Veel mensen uit Suriname kwamen naar Nederland.' },
      ] },
      { type: 'dagen', items: [
        { dag: '1', maand: 'juli', titel: 'Keti Koti', tekst: 'Het einde van de slavernij. Mensen herdenken en vieren feest. De naam en het feest komen uit Suriname.' },
      ] },
    ],
    letOp: 'Slavernij stopte op papier in 1863. De mensen op de plantages waren pas in 1873 echt vrij.',
  },
  woii: {
    blokken: [
      { type: 'tijdlijn', items: [
        { jaar: '1940', icon: 'waarschuwing', titel: 'Duitsland bezet Nederland', tekst: 'Hitler was de baas. Hij wilde één groot land maken van Europa.' },
        { jaar: '1940–1945', icon: 'ster', titel: 'De Holocaust', tekst: 'Bijna 6 miljoen Joden in Europa werden vermoord. Hitler gaf de Joden de schuld van alle problemen.' },
        { jaar: '1945', icon: 'vrede', titel: 'Nederland is weer vrij', tekst: 'De geallieerden bevrijdden Nederland. Dat waren soldaten uit bijvoorbeeld Canada, Amerika en Engeland.' },
      ] },
      { type: 'dagen', kop: 'Twee dagen in mei', items: [
        { dag: '4', maand: 'mei', titel: 'Dodenherdenking', tekst: 'Nederland denkt aan de mensen die in oorlogen zijn doodgegaan.' },
        { dag: '5', maand: 'mei', titel: 'Bevrijdingsdag', tekst: 'Nederland viert de vrijheid.' },
      ] },
      { type: 'tegels', kop: 'Ook belangrijk', items: [
        { icon: 'boek', titel: 'Anne Frank', tekst: 'Een Joods meisje. Zij moest onderduiken in Amsterdam en stierf in een kamp.' },
        { icon: 'wet', titel: 'Antisemitisme is strafbaar', tekst: 'Joden haten of discrimineren is verboden.' },
      ] },
    ],
    letOp: '4 mei is een verdrietige dag. 5 mei is een blije dag.',
  },
  'na-de-oorlog': {
    blokken: [
      { type: 'stappen', kop: 'Waarom kwamen mensen naar Nederland?', items: [
        { icon: 'hamer', titel: 'Veel was kapot', tekst: 'Huizen, wegen en bruggen moesten opnieuw gebouwd worden.' },
        { icon: 'fabriek', titel: 'Er was veel werk', tekst: 'Er waren te weinig mensen voor het werk.' },
        { icon: 'koffer', titel: 'Arbeidsmigranten', tekst: 'Mensen uit andere landen kwamen hier werken.' },
      ] },
      { type: 'wegwijzer', kop: 'Wie kwamen er?', links: 'Uit welk land?', rechts: 'Waarom?', items: [
        { icon: 'wereld', als: 'Indonesië', dan: 'Was een kolonie' },
        { icon: 'fabriek', als: 'Turkije en Marokko', dan: 'Voor werk' },
        { icon: 'vliegtuig', als: 'Suriname', dan: 'Was een kolonie' },
      ] },
      { type: 'versus', kop: 'Nederland werkt samen', items: [
        { icon: 'ster', titel: 'EU', punten: ['Landen in Europa', 'Maken samen wetten', 'Goed voor de handel', 'Je mag werken en studeren in andere EU-landen'] },
        { icon: 'schild', titel: 'NAVO', punten: ['Vrede en veiligheid', 'Landen beschermen elkaar'] },
        { icon: 'vrede', titel: 'VN', punten: ['Bijna alle landen van de wereld', 'Vrede en veiligheid'] },
      ] },
    ],
    letOp: 'Marokko en Turkije horen niet bij de EU. België, Duitsland en Griekenland wel.',
  },
};
