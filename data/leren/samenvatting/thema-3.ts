import type { Samenvatting } from './types';

export const samenvattingen: Record<string, Samenvatting> = {
  huisarts: {
    blokken: [
      { type: 'tegels', kop: 'De huisarts is je eerste stap', items: [
        { icon: 'hartslag', titel: 'Je bent ziek', tekst: 'Je hebt pijn, koorts of je hoest veel.' },
        { icon: 'brein', titel: 'Je voelt je slecht', tekst: 'Ook bij stress of een depressie bel je de huisarts.' },
        { icon: 'pil', titel: 'Je wilt medicijnen', tekst: 'De huisarts schrijft een recept.' },
        { icon: 'brief', titel: 'Je wilt naar het ziekenhuis', tekst: 'De huisarts geeft een verwijsbrief.' },
      ] },
      { type: 'stappen', kop: 'Je bent verhuisd', items: [
        { icon: 'zoek', titel: 'Zoek zelf een huisarts', tekst: 'In de buurt van je huis.' },
        { icon: 'lijst', titel: 'Schrijf je in', tekst: 'Je mag later ook wisselen.' },
        { icon: 'map', titel: 'Geef toestemming', tekst: 'Dan stuurt de oude huisarts jouw informatie door.' },
      ] },
      { type: 'versus', kop: 'Jouw rechten', items: [
        { icon: 'slot', titel: 'Beroepsgeheim', punten: ['De arts vertelt niets over jou aan anderen', 'Delen mag alleen als jij ja zegt'] },
        { icon: 'taal', titel: 'Een tolk', punten: ['Spreek je nog weinig Nederlands? Vraag om een tolk', 'Een kind mag niet vertalen bij de dokter'] },
      ] },
    ],
    letOp: 'De huisarts valt niet onder het eigen risico. De zorgverzekering betaalt de rekening.',
  },
  spoedgeval: {
    blokken: [
      { type: 'cijfers', kop: 'Wie bel je?', items: [
        { cijfer: '112', titel: 'Het leven is in gevaar', tekst: 'Een groot ongeluk, een brand of iemand die niet meer beweegt. Dag en nacht.', icon: 'ambulance' },
        { cijfer: 'Huisarts', titel: 'Overdag, geen gevaar', tekst: 'Van maandag tot en met vrijdag.', icon: 'zon' },
        { cijfer: 'Huisartsenpost', titel: 'Avond, nacht en weekend', tekst: 'Je kunt niet wachten tot morgen.', icon: 'maan' },
      ] },
      { type: 'wegwijzer', kop: 'Oefen met deze situaties', links: 'Situatie', rechts: 'Bel', items: [
        { icon: 'persoon', als: 'Iemand ligt op de grond en beweegt niet', dan: '112' },
        { icon: 'brand', als: 'Je ziet een grote brand', dan: '112' },
        { icon: 'baby', als: 'Donderdagavond: je baby heeft hoge koorts', dan: 'De huisartsenpost' },
        { icon: 'dokter', als: 'Donderdagochtend: je hebt buikpijn', dan: 'De huisarts' },
      ] },
    ],
    letOp: 'Kijk in de vraag altijd naar de tijd en de dag. Overdag bel je de huisarts, ’s avonds de huisartsenpost.',
  },
  doorverwijzen: {
    blokken: [
      { type: 'stappen', kop: 'Naar het ziekenhuis', items: [
        { icon: 'dokter', titel: 'Ga naar de huisarts', tekst: 'Vertel wat je klacht is.' },
        { icon: 'brief', titel: 'Je krijgt een verwijsbrief', tekst: 'Alleen als het nodig is.' },
        { icon: 'ziekenhuis', titel: 'Ga naar de specialist', tekst: 'Maak een afspraak in het ziekenhuis.' },
      ] },
      { type: 'versus', kop: 'Heb je een verwijsbrief nodig?', items: [
        { icon: 'dokter', titel: 'Zonder verwijsbrief', punten: ['Huisarts', 'Tandarts', 'Fysiotherapeut', 'Hulp van de gemeente, zoals een traplift'] },
        { icon: 'brief', titel: 'Met verwijsbrief', punten: ['Specialist in het ziekenhuis, zoals een oogarts', 'Psycholoog'] },
      ] },
    ],
    letOp: 'Je kunt niet zelf een afspraak maken bij een specialist. Je gaat altijd eerst naar de huisarts.',
  },
  apotheek: {
    blokken: [
      { type: 'stappen', kop: 'Medicijnen halen', items: [
        { icon: 'dokter', titel: 'De arts schrijft een recept' },
        { icon: 'zorgkruis', titel: 'Ga naar de apotheek', tekst: 'Zonder recept krijg je de meeste medicijnen niet.' },
        { icon: 'pil', titel: 'Haal je medicijnen op', tekst: 'Soms betaal je zelf een deel. Dat heet de eigen bijdrage.' },
      ] },
      { type: 'versus', kop: 'Recept nodig?', items: [
        { icon: 'brief', titel: 'Met recept', punten: ['De meeste medicijnen', 'Bij de apotheek'] },
        { icon: 'winkel', titel: 'Zonder recept', punten: ['Eenvoudige pijnstillers, zoals paracetamol', 'Ook bij de drogist of supermarkt'] },
      ] },
      { type: 'versus', kop: 'Zorg voor je tanden', items: [
        { icon: 'tand', titel: 'Tandarts', punten: ['Controleert je gebit', 'Eén of twee keer per jaar', 'Je zoekt zelf een tandarts'] },
        { icon: 'zorgkruis', titel: 'Mondhygiënist', punten: ['Maakt je gebit goed schoon', 'Eén of twee keer per jaar'] },
      ] },
    ],
    letOp: 'Geeft de huisarts geen medicijnen, maar het advies om meer te bewegen? Volg dan dat advies.',
  },
  kind: {
    blokken: [
      { type: 'stappen', kop: 'Van zwanger tot baby', items: [
        { icon: 'hart', titel: 'Verloskundige', tekst: 'Controleert jou en de baby tijdens de zwangerschap.' },
        { icon: 'telefoon', titel: 'Regel kraamzorg', tekst: 'Vóór de geboorte aanvragen.' },
        { icon: 'baby', titel: 'De geboorte', tekst: 'Thuis of in het ziekenhuis.' },
        { icon: 'groei', titel: 'Consultatiebureau', tekst: 'Controleert de groei en geeft vaccinaties.' },
      ] },
      { type: 'cijfers', items: [
        { cijfer: '3 dagen', titel: 'Aangifte bij de gemeente', tekst: 'Geef de geboorte binnen drie dagen door. Dat is verplicht.', icon: 'bank' },
      ] },
      { type: 'tegels', kop: 'Ook belangrijk', items: [
        { icon: 'pen', titel: 'Het kind erkennen', tekst: 'Niet getrouwd? De vader erkent het kind bij de gemeente.' },
        { icon: 'taart', titel: 'Beschuit met muisjes', tekst: 'Dat eet je op bezoek bij een nieuwe baby.' },
      ] },
    ],
    letOp: 'Kraamzorg regel je vóór de geboorte. Aangifte doe je na de geboorte.',
  },
  zorgverzekering: {
    blokken: [
      { type: 'versus', kop: 'Twee soorten verzekeringen', items: [
        { icon: 'schild', titel: 'Basisverzekering', punten: ['Verplicht voor iedereen vanaf 18 jaar', 'Voor de huisarts en het ziekenhuis', 'Kinderen zijn gratis verzekerd'] },
        { icon: 'groei', titel: 'Aanvullende verzekering', punten: ['Niet verplicht', 'Voor extra zorg, zoals de fysiotherapeut'] },
      ] },
      { type: 'tegels', kop: 'Drie woorden over geld', items: [
        { icon: 'kalender', titel: 'Premie', tekst: 'Dit betaal je elke maand.' },
        { icon: 'portemonnee', titel: 'Eigen risico', tekst: 'Dit deel betaal je eerst zelf, bijvoorbeeld in het ziekenhuis.' },
        { icon: 'munten', titel: 'Eigen bijdrage', tekst: 'Een deel dat je zelf betaalt, bijvoorbeeld voor medicijnen.' },
      ] },
      { type: 'wegwijzer', kop: 'Wat kun je doen?', links: 'Situatie', rechts: 'Doe dit', items: [
        { icon: 'wissel', als: 'Je wilt een andere verzekeraar', dan: 'Wissel één keer per jaar' },
        { icon: 'spaar', als: 'Je kunt het eigen risico niet in één keer betalen', dan: 'Vraag om gespreid betalen' },
        { icon: 'rapport', als: 'Je hebt zelf betaald en wilt geld terug', dan: 'Declareer bij je verzekeraar' },
        { icon: 'groei', als: 'Je krijgt zorgtoeslag en gaat meer verdienen', dan: 'Meld het aan Dienst Toeslagen' },
      ] },
    ],
    letOp: 'Voor de huisarts betaal je geen eigen risico. Voor bloedonderzoek en het ziekenhuis wel.',
  },
  orgaandonatie: {
    blokken: [
      { type: 'tegels', kop: 'Vier keuzes in het Donorregister', items: [
        { icon: 'hart', titel: 'Ja', tekst: 'Ik word donor na mijn dood.' },
        { icon: 'stop', titel: 'Nee', tekst: 'Ik word geen donor.' },
        { icon: 'mensen', titel: 'Mijn familie kiest', tekst: 'Mijn partner of familie beslist.' },
        { icon: 'persoon', titel: 'Eén persoon kiest', tekst: 'Ik wijs iemand aan.' },
      ] },
      { type: 'stappen', kop: 'Wat gebeurt er als je niets kiest?', items: [
        { icon: 'brief', titel: 'Je krijgt een brief', tekst: 'Met de vraag om te kiezen.' },
        { icon: 'klok', titel: 'Je vult niets in' },
        { icon: 'hart', titel: '‘Geen bezwaar’', tekst: 'Dit staat bij je naam. Je bent dan donor.' },
      ] },
      { type: 'tegels', kop: 'Goed om te weten', items: [
        { icon: 'wijzig', titel: 'Veranderen mag altijd', tekst: 'Log in met DigiD bij het Donorregister.' },
        { icon: 'hand', titel: 'Afscheid nemen', tekst: 'De familie kan gewoon afscheid nemen.' },
      ] },
    ],
    letOp: 'Kies je niets? Dan ben je wél donor.',
  },
  thuiszorg: {
    blokken: [
      { type: 'versus', kop: 'Wie regelt de hulp thuis?', items: [
        { icon: 'bank', titel: 'De gemeente (Wmo)', punten: ['Hulp in het huishouden', 'Een traplift of rolstoel', 'Hulp om mee te doen, zoals dagbesteding'] },
        { icon: 'zorgkruis', titel: 'De zorgverzekering', punten: ['Een verpleegkundige thuis', 'Medische zorg, zoals wondverzorging'] },
      ] },
      { type: 'stappen', kop: 'Hulp vragen aan de gemeente', items: [
        { icon: 'telefoon', titel: 'Meld je bij de gemeente', tekst: 'Een verwijsbrief is niet nodig.' },
        { icon: 'gesprek', titel: 'Een gesprek thuis', tekst: 'Wat kun je zelf? Wat niet?' },
        { icon: 'rapport', titel: 'De gemeente beslist' },
      ] },
      { type: 'tegels', items: [
        { icon: 'ladder', titel: 'Voorbeeld uit het examen', tekst: 'Een man van 84 kan de trap niet meer op. De gemeente kan helpen.' },
        { icon: 'hand', titel: 'Mantelzorger', tekst: 'Iemand die zorgt voor familie, een vriend of een buur.' },
      ] },
    ],
    letOp: 'Voor een traplift ga je naar de gemeente, niet naar de huisarts.',
  },
};
