'use client';

import { useState, useEffect } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import LessonCard from './LessonCard';

const GEO_URL = '/data/nl-provinces.topojson';

const PROVINCE_DATA: Record<string, { capital: string; displayName: string; short: string; centroid: [number, number] }> = {
  'Groningen':    { capital: 'Groningen',          displayName: 'Groningen',    short: 'GR', centroid: [6.75, 53.18] },
  'Fryslân':      { capital: 'Leeuwarden',         displayName: 'Friesland',    short: 'FR', centroid: [5.65, 53.08] },
  'Drenthe':      { capital: 'Assen',              displayName: 'Drenthe',      short: 'DR', centroid: [6.62, 52.83] },
  'Overijssel':   { capital: 'Zwolle',             displayName: 'Overijssel',   short: 'OV', centroid: [6.50, 52.44] },
  'Flevoland':    { capital: 'Lelystad',           displayName: 'Flevoland',    short: 'FL', centroid: [5.42, 52.52] },
  'Gelderland':   { capital: 'Arnhem',             displayName: 'Gelderland',   short: 'GE', centroid: [5.98, 52.05] },
  'Utrecht':      { capital: 'Utrecht',            displayName: 'Utrecht',      short: 'UT', centroid: [5.12, 52.09] },
  'Noord-Holland':{ capital: 'Haarlem',            displayName: 'Noord-Holland',short: 'NH', centroid: [4.87, 52.62] },
  'Zuid-Holland': { capital: 'Den Haag',           displayName: 'Zuid-Holland', short: 'ZH', centroid: [4.52, 51.98] },
  'Zeeland':      { capital: 'Middelburg',         displayName: 'Zeeland',      short: 'ZE', centroid: [3.90, 51.50] },
  'Noord-Brabant':{ capital: '\'s-Hertogenbosch',  displayName: 'Noord-Brabant',short: 'NB', centroid: [5.22, 51.50] },
  'Limburg':      { capital: 'Maastricht',         displayName: 'Limburg',      short: 'LI', centroid: [5.90, 51.40] },
};

const CITY_PINS = [
  {
    id: 'amsterdam',
    label: 'Amsterdam',
    sublabel: 'Officiële hoofdstad',
    icon: 'castle',
    coordinates: [4.9041, 52.3676] as [number, number],
    color: '#fe762c',
    ringColor: 'rgba(254,118,44,0.25)',
  },
  {
    id: 'den-haag',
    label: 'Den Haag',
    sublabel: 'Zetel van de regering',
    icon: 'account_balance',
    coordinates: [4.3007, 52.0705] as [number, number],
    color: '#002b6d',
    ringColor: 'rgba(0,43,109,0.2)',
  },
];

export default function NetherlandsMap() {
  const [active, setActive] = useState<string | null>(null);
  const [hintIdx, setHintIdx] = useState(0);
  const [hasClicked, setHasClicked] = useState(false);

  useEffect(() => {
    if (hasClicked) return;
    const provinces = ['Noord-Holland', 'Gelderland', 'Fryslân', 'Groningen', 'Noord-Brabant'];
    const timer = setInterval(() => setHintIdx((i) => (i + 1) % provinces.length), 1400);
    return () => clearInterval(timer);
  }, [hasClicked]);

  const hintProvince = hasClicked
    ? null
    : ['Noord-Holland', 'Gelderland', 'Fryslân', 'Groningen', 'Noord-Brabant'][hintIdx];

  function handleProvinceClick(name: string) {
    setHasClicked(true);
    setActive(active === name ? null : name);
  }

  const activeData = active ? PROVINCE_DATA[active] : null;

  return (
    <>
      <style>{`
        @keyframes mapPinPulse {
          0%   { r: 9;  opacity: 0.7; }
          100% { r: 22; opacity: 0; }
        }
        .map-pin-pulse { animation: mapPinPulse 1.6s ease-out infinite; }
        @keyframes nudge {
          0%, 100% { transform: translateX(0); }
          40%       { transform: translateX(4px); }
          70%       { transform: translateX(-2px); }
        }
      `}</style>

      <LessonCard
        kicker="Interactieve kaart"
        title="De 12 provincies van Nederland"
      >

        <div className="flex flex-col sm:flex-row">
          {/* Map */}
          <div className="sm:w-[55%] px-1 py-2 flex items-center justify-center">
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{ center: [5.25, 52.2], scale: 9000 }}
              viewBox="60 10 680 780"
              style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block' }}
            >
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const name = (geo.properties as { statnaam: string }).statnaam;
                    const isActive = active === name;
                    const isHint = name === hintProvince;
                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        onClick={() => handleProvinceClick(name)}
                        style={{
                          default: {
                            fill: isActive ? '#002b6d' : isHint ? '#d3dbe8' : '#e3e9f3',
                            stroke: '#ffffff',
                            strokeWidth: 1.2,
                            outline: 'none',
                            cursor: 'pointer',
                            transition: 'fill 0.25s ease',
                          },
                          hover: {
                            fill: isActive ? '#1d428a' : '#b0b3c0',
                            stroke: '#ffffff',
                            strokeWidth: 1.2,
                            outline: 'none',
                            cursor: 'pointer',
                          },
                          pressed: {
                            fill: '#002b6d',
                            stroke: '#ffffff',
                            strokeWidth: 1.2,
                            outline: 'none',
                          },
                        }}
                      />
                    );
                  })
                }
              </Geographies>

              {/* Province abbreviation labels */}
              {Object.entries(PROVINCE_DATA).map(([key, prov]) => (
                <Marker key={key + '-label'} coordinates={prov.centroid}>
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={{
                      fontSize: 7,
                      fontWeight: 700,
                      fill: active === key ? '#ffffff' : '#5f6d8f',
                      pointerEvents: 'none',
                      userSelect: 'none',
                      transition: 'fill 0.2s ease',
                      fontFamily: 'var(--font-body, sans-serif)',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {prov.short}
                  </text>
                </Marker>
              ))}

              {/* City pins */}
              {CITY_PINS.map((pin) => {
                return (
                  <Marker key={pin.id} coordinates={pin.coordinates}>
                    {/* Pre-click idle pulse on Amsterdam */}
                    {pin.id === 'amsterdam' && !hasClicked && (
                      <circle r={9} fill={pin.ringColor} className="map-pin-pulse" style={{ pointerEvents: 'none' }} />
                    )}
                    <circle
                      r={6}
                      fill={pin.color}
                      stroke={'white'}
                      strokeWidth={2}
                      style={{
                        filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.3))',
                        pointerEvents: 'none',
                        transition: 'stroke-width 0.2s, filter 0.2s',
                      }}
                    />
                  </Marker>
                );
              })}
            </ComposableMap>
          </div>

          {/* Info panel */}
          <div className="sm:w-[45%] p-4 flex flex-col gap-3 justify-center">
            {/* Province detail or click-hint */}
            <div
              className="rounded-2xl p-4 flex flex-col justify-center"
              style={{
                background: activeData ? '#002b6d' : 'var(--color-surface-container-low)',
                transition: 'background 0.2s ease',
                minHeight: 76,
              }}
            >
              {activeData ? (
                <>
                  <p className="text-xs font-bold mb-1" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    Provincie
                  </p>
                  <p className="font-extrabold text-base text-white leading-tight">
                    {activeData.displayName}
                  </p>
                  <p className="text-sm mt-0.5" style={{ color: 'rgba(255,255,255,0.8)' }}>
                    Hoofdstad: <span className="font-semibold text-white">{activeData.capital}</span>
                  </p>
                </>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span className="text-lg" style={{ display: 'inline-block', animation: 'nudge 1s ease-in-out infinite' }}>
                    👆
                  </span>
                  <p className="text-sm leading-snug" style={{ color: 'var(--color-on-surface-variant)' }}>
                    Tik op een provincie
                  </p>
                </div>
              )}
            </div>

            {/* City legend cards */}
            <div className="space-y-2">
              {CITY_PINS.map((pin) => {
                return (
                  <div
                    key={pin.id}
                    className="flex items-center gap-3 rounded-xl p-3 transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-300"
                    style={{
                      background: 'var(--color-surface-container-low)',
                      boxShadow: 'none',
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: pin.color }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#fff' }}>
                        {pin.icon}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold" style={{ color: 'var(--color-on-surface)' }}>
                        {pin.label}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--color-on-surface-variant)' }}>
                        {pin.sublabel}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* KNM exam tip */}
            <div className="rounded-xl p-3 flex gap-2" style={{ background: '#fcecdd', border: '1px solid #ffcfb0' }}>
              <span className="material-symbols-outlined shrink-0 mt-0.5" style={{ color: '#a24000', fontSize: 15 }}>
                lightbulb
              </span>
              <p className="text-xs leading-relaxed" style={{ color: '#a24000' }}>
                <strong>Examentip:</strong> Amsterdam is de officiële hoofdstad, maar de{' '}
                <strong>regering zit in Den Haag</strong>.
              </p>
            </div>
          </div>
        </div>
      </LessonCard>
    </>
  );
}
