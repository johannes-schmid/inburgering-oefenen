'use client';

import StepTimeline from './StepTimeline';
import LessonVideo from './LessonVideo';
import ExamSummary from './samenvatting/ExamSummary';
import type { LerenSection } from '@/data/leren/types';
import { lessonSummary } from '@/data/leren/samenvatting';
import { lessonVideo } from '@/data/leren/videos';

const MARKER_RE = /<!--\s*(STEP_TIMELINE|WIDGET):([\w-]+)\s*-->/g;

/**
 * De inhoud van één KNM-onderdeel: de video met de uitleg, de lestekst, en als afsluiting de
 * samenvatting voor het examen.
 *
 * Video en samenvatting hangen aan (thema, onderdeel) en niet aan een marker in de tekst: thema 2
 * heeft geen `WIDGET`-markers en zou anders stil zonder samenvatting blijven. De `WIDGET`-markers
 * die nog in de gegenereerde lestekst staan leveren daarom bewust niets op.
 */
export default function SectionContent({ themaId, section }: { themaId: number; section: LerenSection }) {
  const video = lessonVideo(themaId, section.id);
  const summary = lessonSummary(themaId, section.id);

  return (
    <>
      {video && <LessonVideo key={video.src} video={video} title={section.title} />}
      <SectionBody section={section} />
      {summary && <ExamSummary data={summary} />}
    </>
  );
}

function SectionBody({ section }: { section: LerenSection }) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  const pushHtml = (html: string) => {
    if (html.trim()) parts.push(<div key={parts.length} dangerouslySetInnerHTML={{ __html: html }} />);
  };

  for (const match of section.contentHtml.matchAll(MARKER_RE)) {
    pushHtml(section.contentHtml.slice(lastIndex, match.index));
    const timeline = match[1] === 'STEP_TIMELINE' ? section.stepTimelines?.[match[2]] : undefined;
    if (timeline) parts.push(<StepTimeline key={parts.length} {...timeline} />);
    lastIndex = match.index + match[0].length;
  }
  pushHtml(section.contentHtml.slice(lastIndex));

  return <div className="leren-section-content" style={{ paddingBottom: 0 }}>{parts}</div>;
}
