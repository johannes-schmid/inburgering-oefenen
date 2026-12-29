import { describe, expect, it } from 'vitest';
import { THEMAS } from '@/data/leren';
import { lessonVideo } from '@/data/leren/videos';

describe("de uitlegvideo's van KNM", () => {
  it('heeft voor elk onderdeel een eigen video en poster', () => {
    const missing = THEMAS.flatMap(t => t.sections.filter(s => !lessonVideo(t.id, s.id)).map(s => `${t.id}-${s.id}`));
    expect(missing).toEqual([]);

    const all = THEMAS.flatMap(t => t.sections.map(s => lessonVideo(t.id, s.id)!.src));
    expect(new Set(all).size).toBe(43);
  });

  it('geeft niets terug voor een onderdeel dat niet bestaat', () => {
    expect(lessonVideo(1, 'huisarts')).toBeNull();
    expect(lessonVideo(9, 'kaart')).toBeNull();
  });
});
