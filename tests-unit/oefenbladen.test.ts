import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { OEFENBLADEN, getOefenblad, indexableOefenbladen } from '@/data/oefenbladen';
import { translateDutchPath } from '@/i18n/paths';
import sitemap from '@/app/sitemap';

describe('oefenbladen', () => {
  it('heeft bij elk blad een PDF en een voorblad', () => {
    for (const b of OEFENBLADEN) {
      expect(existsSync(`public/oefenbladen/${b.slug}.pdf`), b.slug).toBe(true);
      expect(existsSync(`public/oefenbladen/${b.slug}.webp`), b.slug).toBe(true);
    }
  });

  it('heeft unieke slugs en unieke beschrijvingen van 140 tot 160 tekens', () => {
    expect(new Set(OEFENBLADEN.map(b => b.slug)).size).toBe(OEFENBLADEN.length);
    const alle = OEFENBLADEN.flatMap(b => Object.values(b.description));
    expect(new Set(alle).size).toBe(alle.length);
    for (const d of alle) {
      expect(d.length, d).toBeGreaterThanOrEqual(140);
      expect(d.length, d).toBeLessThanOrEqual(160);
    }
  });

  it('heeft een niveau, behalve bij KNM', () => {
    for (const b of OEFENBLADEN) expect(b.level === null, b.slug).toBe(b.skill === 'knm');
  });

  /* De slug staat in de videobeschrijving en blijft dus in elke taal dezelfde. */
  it('vertaalt het segment en niet de slug', () => {
    expect(translateDutchPath('oefenbladen/luisteren-b1-mening', 'en')).toBe('practice-sheets/luisteren-b1-mening');
    expect(getOefenblad('bestaat-niet')).toBeUndefined();
  });

  it('zet alleen nagekeken bladen in de sitemap', () => {
    const urls = sitemap().map(e => e.url).filter(u => u.includes('/nl/oefenbladen/'));
    expect(urls.length).toBe(indexableOefenbladen().length);
  });
});
