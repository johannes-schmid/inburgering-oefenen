import type { PictoName } from '@/components/leren/samenvatting/Picto';

export type Tegel = { icon: PictoName; titel: string; tekst?: string };

/** De bouwstenen van een examensamenvatting: één beeld met een paar woorden. `ExamSummary` tekent ze. */
export type Blok = { kop?: string } & (
  /** Een tekening: kaart met namen, doorsnede van een dijk, huis, de Kamers. */
  | { type: 'beeld'; beeld: 'kaart' | 'waterkaart' | 'dijk' | 'driehoek' | 'huis' | 'kamers' }
  /** Grote getallen: leeftijden, bedragen, telefoonnummers. */
  | { type: 'cijfers'; items: { cijfer: string; titel: string; tekst?: string; icon?: PictoName }[] }
  | { type: 'tijdlijn'; items: (Tegel & { jaar: string })[] }
  /** Kalenderblaadjes. */
  | { type: 'dagen'; items: { dag: string; maand: string; titel: string; tekst?: string }[] }
  | { type: 'tegels'; items: Tegel[] }
  /** "Situatie → waar ga je heen". De vraagvorm die in het examen het meest voorkomt. */
  | { type: 'wegwijzer'; links?: string; rechts?: string; items: { icon: PictoName; als: string; dan: string }[] }
  | { type: 'versus'; items: { icon: PictoName; titel: string; punten: string[] }[] }
  | { type: 'stappen'; items: Tegel[] }
  | { type: 'mag'; wel: string[]; niet: string[]; welKop?: string; nietKop?: string }
  /** Balken op een leeftijdsas. */
  | { type: 'leeftijd'; van: number; tot: number; stappen: number[]; items: { van: number; tot: number; titel: string; accent?: boolean }[] }
  /** Bedrag erin, wat eraf gaat, bedrag eruit. */
  | { type: 'som'; begin: Tegel; eraf: Tegel[]; eind: Tegel }
  | { type: 'bakken'; items: (Tegel & { kleur: 'blauw' | 'groen' | 'oranje' | 'geel' | 'grijs' | 'rood' })[] }
);

export type Samenvatting = {
  blokken: Blok[];
  /** De verwarring waar examenvragen op spelen. */
  letOp: string;
};
