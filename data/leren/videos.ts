/**
 * De uitlegvideo's van KNM: één per onderdeel, in plaats van de ingesproken audiogids.
 *
 * De bestanden staan in de publieke bucket `leren-video` en worden geüpload door
 * `scripts/knm-content/upload-leren-videos.mjs`. Het adres is dat van productie en niet
 * `NEXT_PUBLIC_SUPABASE_URL`: de lokale stack heeft de video's niet, en afspelen is alleen lezen.
 *
 * Een nieuwe versie van een video krijgt een nieuw `VERSION`-nummer. De bestanden worden een
 * jaar bewaard door de browser, dus onder dezelfde naam zou een kandidaat de oude blijven zien.
 */
const BASE = 'https://bbgrsfcevbavgsmnqjrd.supabase.co/storage/v1/object/public/leren-video/knm';
const VERSION = 'v1';

export type LerenVideo = { src: string; poster: string };

const VIDEOS: Record<number, readonly string[]> = {
  1: ['kaart', 'ov', 'water', 'gouden-eeuw', 'kolonien', 'woii', 'na-de-oorlog'],
  2: ['woonwens', 'huis-vinden', 'huurcontract', 'belastingen', 'energie', 'afval'],
  3: ['huisarts', 'spoedgeval', 'doorverwijzen', 'apotheek', 'kind', 'zorgverzekering', 'orgaandonatie', 'thuiszorg'],
  4: ['leerplicht', 'vervolg', 'ouders', 'vakanties', 'opvoeden', 'kosten'],
  5: ['talenten', 'werk-zoeken', 'solliciteren', 'contract', 'salaris', 'meer-dan-werken', 'uitkeringen'],
  6: ['gemeente', 'hulpdiensten', 'belastingdienst', 'hulp-bij-problemen', 'svb'],
  7: ['democratie', 'bestuur', 'machtenscheiding', 'wetten'],
};

export function lessonVideo(themaId: number, sectionId: string): LerenVideo | null {
  if (!VIDEOS[themaId]?.includes(sectionId)) return null;
  const file = `${BASE}/${VERSION}/${themaId}-${sectionId}`;
  return { src: `${file}.mp4`, poster: `${file}.webp` };
}
