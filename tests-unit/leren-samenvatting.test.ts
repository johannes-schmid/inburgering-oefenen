import { describe, expect, it } from 'vitest';
import { THEMAS } from '@/data/leren';
import { LESSON_SUMMARIES, lessonSummary } from '@/data/leren/samenvatting';

describe('de examensamenvattingen van KNM', () => {
  it('heeft voor elk onderdeel een samenvatting met inhoud', () => {
    const missing = THEMAS.flatMap(t => t.sections
      .filter(s => { const x = lessonSummary(t.id, s.id); return !x || x.blokken.length === 0 || !x.letOp; })
      .map(s => `${t.id}-${s.id}`));
    expect(missing).toEqual([]);
  });

  it('heeft geen samenvatting die aan geen onderdeel hangt', () => {
    const summaries = Object.entries(LESSON_SUMMARIES).flatMap(([thema, per]) => Object.keys(per).map(id => `${thema}-${id}`));
    const sections = THEMAS.flatMap(t => t.sections.map(s => `${t.id}-${s.id}`));
    expect(summaries.sort()).toEqual(sections.sort());
  });

  it('geeft niets terug voor een onderdeel dat niet bestaat', () => {
    expect(lessonSummary(1, 'huisarts')).toBeNull();
    expect(lessonSummary(9, 'kaart')).toBeNull();
  });
});

describe('de KNM-lessen beloven geen audioles', () => {
  it('noemt in geen themabeschrijving audio', () => {
    expect(THEMAS.filter(t => /audio|luisterles/i.test(t.description)).map(t => t.slug)).toEqual([]);
  });
});
