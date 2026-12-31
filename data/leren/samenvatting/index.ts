import type { Samenvatting } from './types';
import { samenvattingen as thema1 } from './thema-1';
import { samenvattingen as thema2 } from './thema-2';
import { samenvattingen as thema3 } from './thema-3';
import { samenvattingen as thema4 } from './thema-4';
import { samenvattingen as thema5 } from './thema-5';
import { samenvattingen as thema6 } from './thema-6';
import { samenvattingen as thema7 } from './thema-7';

export type { Samenvatting } from './types';

/** Per thema, per onderdeel-id (`LerenSection.id`). */
export const LESSON_SUMMARIES: Record<number, Record<string, Samenvatting>> = { 1: thema1, 2: thema2, 3: thema3, 4: thema4, 5: thema5, 6: thema6, 7: thema7 };

/** De examensamenvatting bij één KNM-onderdeel, opgezocht op dezelfde sleutel als `lessonVideo`. */
export function lessonSummary(themaId: number, sectionId: string): Samenvatting | null {
  return LESSON_SUMMARIES[themaId]?.[sectionId] ?? null;
}
