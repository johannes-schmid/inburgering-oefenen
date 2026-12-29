'use client';

import StepTimeline from './StepTimeline';
import NetherlandsMap from './widgets/NetherlandsMap';
import LessonVideo from './LessonVideo';
import TradeRoutesMap from './widgets/TradeRoutesMap';
import ColoniesMap from './widgets/ColoniesMap';
import WaterDefense from './widgets/WaterDefense';
import OVReisSimulator from './widgets/OVReisSimulator';
import WW2Timeline from './widgets/WW2Timeline';
import NieuweNederlanders from './widgets/NieuweNederlanders';
import WoonChoice from './widgets/WoonChoice';
import HuisVinden from './widgets/HuisVinden';
import Huurcontract from './widgets/Huurcontract';
import OpstalInboedel from './widgets/OpstalInboedel';
import Meterkast from './widgets/Meterkast';
import Sorteerspel from './widgets/Sorteerspel';
import type { LerenSection } from '@/data/leren/types';
import { lessonVideo } from '@/data/leren/videos';
import type { AudioCue } from '@/lib/leren-audio-cues';
import type React from 'react';

const MARKER_RE = /<!--\s*(STEP_TIMELINE|WIDGET):([\w-]+)\s*-->/g;

type WidgetProps = { audioUrl?: string; audioCues?: AudioCue[] };
const WIDGETS: Record<string, React.ComponentType<WidgetProps>> = {
  'netherlands-map': NetherlandsMap,
  'trade-routes-map': TradeRoutesMap,
  'colonies-map': ColoniesMap,
  'water-defense': WaterDefense,
  'ov-reis': OVReisSimulator,
  'ww2-timeline': WW2Timeline,
  'nieuwe-nederlanders': NieuweNederlanders,
  'woon-choice': WoonChoice,
  'huis-vinden': HuisVinden,
  'huurcontract': Huurcontract,
  'opstal-inboedel': OpstalInboedel,
  'meterkast': Meterkast,
  'sorteerspel': Sorteerspel,
};

/**
 * De inhoud van één KNM-onderdeel: eerst de video met de uitleg, dan de lestekst.
 *
 * De video vervangt de ingesproken audiogids. De markers `lesson-audio` en `les-themaN-…` staan
 * nog in de gegenereerde lestekst en leveren daarom bewust niets op; de widgets waar je zelf iets
 * mee doet (de kaart, het reizen met het ov) blijven, zonder hun oude audio.
 */
export default function SectionContent({ themaId, section }: { themaId: number; section: LerenSection }) {
  const video = lessonVideo(themaId, section.id);

  return (
    <>
      {video && <LessonVideo key={video.src} video={video} title={section.title} />}
      <SectionBody section={section} />
    </>
  );
}

function SectionBody({ section }: { section: LerenSection }) {
  const hasMarkers = MARKER_RE.test(section.contentHtml);
  MARKER_RE.lastIndex = 0;

  if (!hasMarkers && !section.stepTimelines) {
    return (
      <div
        className="leren-section-content"
        style={{ paddingBottom: 0 }}
        dangerouslySetInnerHTML={{ __html: section.contentHtml }}
      />
    );
  }

  type Part =
    | { type: 'html'; html: string }
    | { type: 'timeline'; id: string }
    | { type: 'widget'; id: string };

  const parts: Part[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  MARKER_RE.lastIndex = 0;
  while ((match = MARKER_RE.exec(section.contentHtml)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'html', html: section.contentHtml.slice(lastIndex, match.index) });
    }
    const markerType = match[1];
    const id = match[2];
    if (markerType === 'STEP_TIMELINE') {
      parts.push({ type: 'timeline', id });
    } else {
      parts.push({ type: 'widget', id });
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < section.contentHtml.length) {
    parts.push({ type: 'html', html: section.contentHtml.slice(lastIndex) });
  }

  return (
    <div className="leren-section-content" style={{ paddingBottom: 0 }}>
      {parts.map((part, i) => {
        if (part.type === 'html') {
          return <div key={i} dangerouslySetInnerHTML={{ __html: part.html }} />;
        }
        if (part.type === 'timeline') {
          const data = section.stepTimelines?.[part.id];
          return data ? <StepTimeline key={i} {...data} /> : null;
        }
        /* Bij het water hing de provinciekaart alleen als beeld bij de audio. */
        if (section.id === 'water' && part.id === 'netherlands-map') return null;
        const Widget = WIDGETS[part.id];
        return Widget ? <Widget key={i} /> : null;
      })}
    </div>
  );
}
