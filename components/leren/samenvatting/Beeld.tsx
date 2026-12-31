'use client';

import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';

/** Letters in deze tekeningen schalen mee: reken op een halve pixel per eenheid op een telefoon, minimaal 12px. */
const GEO_URL = '/data/nl-provinces.topojson';

type Plek = { naam: string; plaats: string; op: [number, number] };
const PROVINCIES: Record<string, Plek> = {
  Groningen: { naam: 'Groningen', plaats: 'Groningen', op: [6.76, 53.24] },
  Fryslân: { naam: 'Friesland', plaats: 'Leeuwarden', op: [5.8, 53.09] },
  Drenthe: { naam: 'Drenthe', plaats: 'Assen', op: [6.62, 52.86] },
  Overijssel: { naam: 'Overijssel', plaats: 'Zwolle', op: [6.46, 52.45] },
  Flevoland: { naam: 'Flevoland', plaats: 'Lelystad', op: [5.55, 52.5] },
  Gelderland: { naam: 'Gelderland', plaats: 'Arnhem', op: [5.98, 52.08] },
  Utrecht: { naam: 'Utrecht', plaats: 'Utrecht', op: [5.17, 52.09] },
  'Noord-Holland': { naam: 'Noord-Holland', plaats: 'Haarlem', op: [4.84, 52.69] },
  'Zuid-Holland': { naam: 'Zuid-Holland', plaats: 'Den Haag', op: [4.74, 51.92] },
  Zeeland: { naam: 'Zeeland', plaats: 'Middelburg', op: [3.86, 51.47] },
  'Noord-Brabant': { naam: 'Noord-Brabant', plaats: 'Den Bosch', op: [5.2, 51.56] },
  Limburg: { naam: 'Limburg', plaats: 'Maastricht', op: [5.95, 51.22] },
};

function Kaart({ water = false }: { water?: boolean }) {
  const licht = water ? ['Flevoland', 'Zeeland', 'Zuid-Holland'] : ['Noord-Holland', 'Zuid-Holland'];
  return (
    <div className={water ? 'xs-kaart' : 'xs-kaart met-lijst'}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ center: [5.25, 52.2], scale: 9000 }}
        viewBox="80 10 638 668"
        role="img"
        aria-label={water
          ? 'Kaart van Nederland. De Afsluitdijk ligt tussen Noord-Holland en Friesland en beschermt Flevoland. De Deltawerken beschermen Zeeland en Zuid-Holland.'
          : 'Kaart van Nederland met de twaalf provincies en hun hoofdsteden. Amsterdam ligt in Noord-Holland, Den Haag in Zuid-Holland.'}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) => geographies.map(geo => {
            const naam = (geo.properties as { statnaam: string }).statnaam;
            const stijl = {
              fill: licht.includes(naam) ? (water ? '#9db8ff' : '#c4d3f5') : '#e3e9f3',
              stroke: '#fff', strokeWidth: 2, outline: 'none',
            };
            return <Geography key={geo.rsmKey} geography={geo} tabIndex={-1} style={{ default: stijl, hover: stijl, pressed: stijl }} />;
          })}
        </Geographies>
        {Object.values(PROVINCIES).map(p => (
          <Marker key={p.naam} coordinates={p.op}>
            <text className="xs-prov" textAnchor="middle">{p.naam}</text>
          </Marker>
        ))}
        {water ? (
          <>
            <Marker coordinates={[5.2, 53.0]}>
              <line x1={-17} y1={9} x2={24} y2={-22} className="xs-dam" />
              <Pin x={-168} y={-62} naam="Afsluitdijk" />
            </Marker>
            <Marker coordinates={[3.75, 51.72]}>
              <line x1={-16} y1={20} x2={24} y2={-28} className="xs-dam" />
              <Pin x={-84} y={-80} naam="Deltawerken" />
            </Marker>
          </>
        ) : (
          <>
            <Marker coordinates={[4.9041, 52.3676]}><circle r={8} className="xs-stip oranje" /><Pin x={-194} y={-36} naam="Amsterdam" sub="hoofdstad" oranje /></Marker>
            <Marker coordinates={[4.3007, 52.0705]}><circle r={8} className="xs-stip" /><Pin x={-166} y={-44} naam="Den Haag" sub="regering" /></Marker>
          </>
        )}
      </ComposableMap>
      {!water && (
        <div className="xs-lijst">
          <p aria-hidden><span>Provincie</span><span>Hoofdstad</span></p>
          <dl>{Object.values(PROVINCIES).map(p => <div key={p.naam}><dt>{p.naam}</dt><dd>{p.plaats}</dd></div>)}</dl>
        </div>
      )}
    </div>
  );
}

function Pin({ x, y, naam, sub, oranje }: { x: number; y: number; naam: string; sub?: string; oranje?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} className={oranje ? 'xs-pin oranje' : 'xs-pin'}>
      <rect width={sub ? 150 : 152} height={sub ? 62 : 44} rx={sub ? 18 : 22} />
      <text x={sub ? 75 : 76} y={sub ? 27 : 30} textAnchor="middle">{naam}</text>
      {sub && <text x={75} y={50} textAnchor="middle" className="sub">{sub}</text>}
    </g>
  );
}

function Dijk() {
  return (
    <svg viewBox="0 0 720 270" role="img" aria-label="Doorsnede: links de hoge zee, in het midden de dijk, rechts de polder. De polder ligt lager dan de zee. Een molen pompt het water weg.">
      <rect width="720" height="270" rx="22" fill="#eaf0fb" />
      <circle cx="640" cy="34" r="18" fill="#ffcfb0" />
      <path d="M0 96 q22 -12 44 0 t44 0 t44 0 t44 0 t44 0 V270 H22 Q0 270 0 248Z" fill="#5d7fd6" />
      <path d="M0 122 q22 -10 44 0 t44 0 t44 0 t44 0 V270 H22 Q0 270 0 248Z" fill="#1d428a" />
      <path d="M150 270 L232 70 H292 L392 200 H720 V248 Q720 270 698 270Z" fill="#2b7a5c" />
      <path d="M226 84 L232 70 H292 L303 84Z" fill="#4fa184" />
      <path d="M392 200 H720 V212 H392 L382 200Z" fill="#4fa184" />
      <path d="M220 96 H700" stroke="#a24000" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
      <g transform="translate(470 124)">
        <path d="M-15 76 L-9 18 H9 L15 76Z" fill="#002b6d" /><path d="M-11 18 Q0 4 11 18Z" fill="#a24000" />
        <g transform="translate(0 20) rotate(24)" stroke="#fff" strokeWidth="5" strokeLinecap="round"><path d="M0 -46 V46 M-46 0 H46" /></g>
        <circle cy="20" r="5" fill="#fe762c" />
      </g>
      <g transform="translate(566 200)">
        <path d="M0 0 V-34 L27 -58 L54 -34 V0Z" fill="#fff" /><path d="M-6 -32 L27 -62 L60 -32Z" fill="#fe762c" />
        <rect x="21" y="-22" width="13" height="22" rx="2" fill="#002b6d" />
      </g>
      <g className="xs-svg-t">
        <text x="22" y="164" fill="#fff">Zee</text>
        <text x="262" y="164" fill="#fff" textAnchor="middle">Dijk</text>
        <text x="694" y="246" fill="#fff" textAnchor="end">Polder: nieuw land</text>
        <text x="694" y="88" fill="#a24000" textAnchor="end" className="k">zo hoog is de zee</text>
      </g>
    </svg>
  );
}

function Driehoek() {
  return (
    <svg viewBox="0 0 560 372" role="img" aria-label="De driehoekshandel: van Nederland naar Afrika met goederen, van Afrika naar Amerika met tot slaaf gemaakte mensen, van Amerika naar Nederland met suiker, koffie en tabak.">
      <defs><marker id="xs-pijl" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#a24000" /></marker></defs>
      <rect width="560" height="372" rx="22" fill="#eaf0fb" />
      <g fill="none" stroke="#a24000" strokeWidth="5" strokeLinecap="round" markerEnd="url(#xs-pijl)">
        <path d="M362 66 Q470 110 474 240" /><path d="M388 312 Q280 344 178 314" /><path d="M86 240 Q90 110 196 68" />
      </g>
      <g className="xs-svg-t">
        <g fill="#002b6d"><rect x="206" y="28" width="146" height="60" rx="20" /><rect x="400" y="256" width="136" height="60" rx="20" /><rect x="24" y="256" width="142" height="60" rx="20" /></g>
        <g fill="#fff" textAnchor="middle"><text x="279" y="66">Nederland</text><text x="468" y="294">Afrika</text><text x="95" y="294">Amerika</text></g>
        <g fill="#0b1a3a" textAnchor="middle" className="k"><text x="388" y="164">goederen</text><text x="282" y="272">tot slaaf</text><text x="282" y="298">gemaakte mensen</text><text x="186" y="152">suiker, koffie</text><text x="186" y="178">en tabak</text></g>
      </g>
    </svg>
  );
}

function Huis() {
  return (
    <svg viewBox="0 0 720 340" role="img" aria-label="Een huis. De opstalverzekering is voor het gebouw: dak, muren en ramen. De inboedelverzekering is voor je spullen: bank, televisie en lamp.">
      <rect width="720" height="340" rx="22" fill="#eaf0fb" />
      <path d="M0 296 H720 V318 Q720 340 698 340 H22 Q0 340 0 318Z" fill="#c4d3f5" />
      <rect x="432" y="60" width="26" height="60" fill="#a24000" />
      <path d="M196 150 L360 40 L524 150Z" fill="#fe762c" />
      <rect x="222" y="146" width="276" height="152" fill="#002b6d" /><rect x="236" y="156" width="248" height="142" fill="#fff" />
      <g><rect x="262" y="234" width="112" height="40" rx="12" fill="#5d7fd6" /><rect x="252" y="250" width="132" height="32" rx="10" fill="#1d428a" /><path d="M264 282 v12 M372 282 v12" stroke="#0b1a3a" strokeWidth="6" strokeLinecap="round" /></g>
      <rect x="404" y="224" width="62" height="42" rx="6" fill="#0b1a3a" /><path d="M404 280 h62" stroke="#a24000" strokeWidth="8" strokeLinecap="round" /><path d="M435 266 v12" stroke="#0b1a3a" strokeWidth="6" />
      <path d="M318 156 v18" stroke="#0b1a3a" strokeWidth="3" /><path d="M300 192 L308 174 H328 L336 192Z" fill="#fe762c" />
      <g stroke="#a24000" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" fill="none"><path d="M176 104 H246" /><path d="M550 246 H476" /></g>
      <g className="xs-svg-t"><text x="24" y="98" fill="#002b6d">Opstal</text><text x="24" y="122" className="k" fill="#0b1a3a">het gebouw</text><text x="560" y="240" fill="#002b6d">Inboedel</text><text x="560" y="264" className="k" fill="#0b1a3a">je spullen</text></g>
    </svg>
  );
}

function Zetels({ n, rijen, kleur }: { n: number; rijen: number; kleur: string }) {
  const stralen = Array.from({ length: rijen }, (_, r) => 62 + r * 14);
  const totaal = stralen.reduce((a, b) => a + b, 0);
  const aantallen = stralen.map(s => Math.floor((n * s) / totaal));
  let rest = n - aantallen.reduce((a, b) => a + b, 0);
  for (let r = rijen - 1; rest > 0; r = (r - 1 + rijen) % rijen, rest--) aantallen[r]++;
  return (
    <svg viewBox="0 0 300 160" aria-hidden>
      {stralen.flatMap((s, r) => Array.from({ length: aantallen[r] }, (_, i) => {
        const h = Math.PI * (1 - i / (aantallen[r] - 1));
        return <circle key={`${r}-${i}`} cx={(150 + s * Math.cos(h)).toFixed(1)} cy={(148 - s * Math.sin(h)).toFixed(1)} r={4.6} fill={kleur} />;
      }))}
      <text x="150" y="146" textAnchor="middle" className="xs-zetels">{n}</text>
    </svg>
  );
}

function Kamers() {
  return (
    <ul className="xs-kamers">
      <li><Zetels n={150} rijen={6} kleur="#002b6d" /><b>Tweede Kamer</b><p>150 leden. De inwoners kiezen de leden zelf.</p></li>
      <li><Zetels n={75} rijen={4} kleur="#a24000" /><b>Eerste Kamer</b><p>75 leden. De Provinciale Staten kiezen de leden.</p></li>
    </ul>
  );
}

export default function Beeld({ naam }: { naam: 'kaart' | 'waterkaart' | 'dijk' | 'driehoek' | 'huis' | 'kamers' }) {
  if (naam === 'kaart') return <Kaart />;
  if (naam === 'waterkaart') return <Kaart water />;
  if (naam === 'kamers') return <Kamers />;
  return <div className={`xs-tekening ${naam}`}>{naam === 'dijk' ? <Dijk /> : naam === 'driehoek' ? <Driehoek /> : <Huis />}</div>;
}
