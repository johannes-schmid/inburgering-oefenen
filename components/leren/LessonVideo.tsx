'use client';

import type { LerenVideo } from '@/data/leren/videos';

/**
 * De uitlegvideo boven een KNM-onderdeel. De ondertitels zitten in het beeld, dus er is geen
 * tekstspoor nodig.
 *
 * `preload="none"` met een poster: een les openen kost dan geen megabytes, pas afspelen doet dat.
 * De lespagina bladert bij een veeg over het scherm; vegen op de video is spoelen, dus die
 * aanrakingen gaan niet door naar de pagina.
 */
export default function LessonVideo({ video, title }: { video: LerenVideo; title: string }) {
  return (
    <div
      className="mb-5 overflow-hidden rounded-3xl aspect-video"
      style={{ background: '#c6d5f5', boxShadow: 'var(--shadow-ambient)' }}
      onTouchStart={e => e.stopPropagation()}
      onTouchEnd={e => e.stopPropagation()}
    >
      <video
        className="block h-full w-full"
        src={video.src}
        poster={video.poster}
        controls
        playsInline
        preload="none"
        aria-label={`Video: ${title}`}
      />
    </div>
  );
}
