/**
 * De oefenbladen bij de YouTube-video's: per video één pagina met een gratis PDF, zonder account en
 * zonder e-mailadres (besluit eigenaar, 28-12-2026). De link staat in de videobeschrijving, dus een
 * slug verandert nooit meer zodra de video online staat.
 *
 * ── EEN NIEUW BLAD ───────────────────────────────────────────────────────────
 * 1. `public/oefenbladen/<slug>.pdf` en `<slug>.webp` (pagina 1 als plaatje, 744×1053).
 * 2. Een regel hieronder. `videoUrl` blijft `null` tot de video online staat.
 *
 * `status` is 'concept' tot de docent het blad heeft nagekeken. De pagina werkt dan wel — de link in
 * de videobeschrijving moet het doen — maar zegt het erbij, en staat op noindex en buiten de sitemap.
 */
import type { Level, SkillSlug } from '@/data/skills';

type Locale = 'nl' | 'en' | 'ar';
type Tekst = Record<Locale, string>;

export type Oefenblad = {
  slug: string;
  /** Een blad om op te oefenen, of een overzicht van het examen om bij de hand te houden. */
  kind: 'oefenblad' | 'overzicht';
  level: Level;
  skill: SkillSlug;
  title: Tekst;
  lead: Tekst;
  /** Metabeschrijving, 140–160 tekens. */
  description: Tekst;
  pages: number;
  /** De dag waarop de video online komt (JJJJ-MM-DD). */
  videoDate: string;
  videoUrl: string | null;
  status: 'concept' | 'reviewed';
};

export const OEFENBLADEN: readonly Oefenblad[] = [
  {
    slug: 'luisteren-b1-mening',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'luisteren',
    title: {
      nl: 'Wat vindt iemand, en waarom?',
      en: 'What does someone think, and why?',
      ar: 'ما رأي المتحدث، ولماذا؟',
    },
    lead: {
      nl: 'Zes vragen bij korte gesprekken. Je luistert naar de video en kruist je antwoord aan op papier.',
      en: 'Six questions about short conversations. Listen to the video and mark your answers on paper.',
      ar: 'ستة أسئلة عن محادثات قصيرة. استمع إلى الفيديو وضع علامة على إجابتك على الورق.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij de video over luisteren op B1: zes vragen over een mening of reden, met de antwoorden en uitleg achterin. Zonder account.',
      en: 'Free practice sheet (PDF) for the B1 listening video: six questions about opinions and reasons, with answers and explanations at the back. No account.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو الاستماع لمستوى B1: ستة أسئلة عن الرأي والسبب، مع الإجابات والشرح في الصفحات الأخيرة. من دون حساب أو بريد إلكتروني.',
    },
    pages: 5,
    videoDate: '2026-12-31',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'schrijven-b1-zinnen',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'schrijven',
    title: {
      nl: 'Maak de tekst af: omdat, want en meer',
      en: 'Finish the text: omdat, want and more',
      ar: 'أكمل النص: omdat و want وغيرهما',
    },
    lead: {
      nl: 'Vier teksten die halverwege stoppen. Jij schrijft verder, en vergelijkt met het voorbeeld achterin.',
      en: 'Four texts that stop halfway. You continue writing, then compare with the example at the back.',
      ar: 'أربعة نصوص تتوقف في المنتصف. أكمل الكتابة، ثم قارن إجابتك بالمثال في الصفحات الأخيرة.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij de video over schrijven op B1: maak vier teksten af met omdat, want en een dubbele punt. Met voorbeelden en uitleg achterin.',
      en: 'Free practice sheet (PDF) for the B1 writing video: finish four Dutch texts with omdat, want and a colon. Example answers and explanations at the back.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو الكتابة لمستوى B1: أكمل أربعة نصوص باستخدام omdat و want والنقطتين، مع أمثلة وشرح في الصفحات الأخيرة. من دون حساب.',
    },
    pages: 6,
    videoDate: '2027-01-02',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'examen-luisteren-a2',
    kind: 'overzicht',
    level: 'a2',
    skill: 'luisteren',
    title: {
      nl: 'Het examen in het kort',
      en: 'The exam at a glance',
      ar: 'الامتحان باختصار',
    },
    lead: {
      nl: 'Aanmelden, de examendag, de cijfers en vijf soorten vragen. Print het, of bewaar het op je telefoon.',
      en: 'Signing up, the exam day, the numbers and five types of questions. Print it, or keep it on your phone.',
      ar: 'التسجيل ويوم الامتحان والأرقام وخمسة أنواع من الأسئلة. اطبعه أو احفظه على هاتفك.',
    },
    description: {
      nl: 'Gratis overzicht (pdf) van het examen Luisteren A2: aanmelden, de examendag, het aantal vragen, de tijd en vijf soorten vragen met tips. Zonder account.',
      en: 'Free overview (PDF) of the Dutch A2 listening exam: how to sign up, the exam day, number of questions, time and five question types. No account needed.',
      ar: 'ملخص مجاني (PDF) لامتحان الاستماع الهولندي A2: التسجيل ويوم الامتحان وعدد الأسئلة والوقت وخمسة أنواع من الأسئلة مع نصائح قصيرة. من دون حساب أو بريد إلكتروني.',
    },
    pages: 2,
    videoDate: '2027-01-05',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'spreken-b1-deel2',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'spreken',
    title: {
      nl: 'Denk 15 seconden, praat 30 seconden',
      en: 'Think for 15 seconds, talk for 30',
      ar: 'فكّر 15 ثانية، ثم تحدث 30 ثانية',
    },
    lead: {
      nl: 'Zes spreekopdrachten met plaatjes en ruimte voor jouw woorden. Je praat hardop mee met de video.',
      en: 'Six speaking tasks with pictures and room for your own words. Speak out loud along with the video.',
      ar: 'ست مهام محادثة مع صور ومساحة لكلماتك. تحدث بصوت عالٍ مع الفيديو.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij de video over spreken op B1, deel 2: zes opdrachten met plaatjes, ruimte voor je woorden en een voorbeeld bij elke opdracht.',
      en: 'Free practice sheet (PDF) for the B1 speaking video, part 2: six tasks with pictures, room for your own notes and an example answer for every single task.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو المحادثة لمستوى B1، الجزء الثاني: ست مهام مع صور ومساحة لكلماتك ومثال لإجابة كل مهمة. من دون حساب أو بريد إلكتروني.',
    },
    pages: 5,
    videoDate: '2027-01-07',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'lezen-b1-signaalwoorden',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'lezen',
    title: {
      nl: 'Tenzij, mits, hoewel: zes teksten',
      en: 'Tenzij, mits, hoewel: six texts',
      ar: 'ستة نصوص مع tenzij و mits و hoewel',
    },
    lead: {
      nl: 'Zes korte teksten met één vraag. De kleine woorden in de tekst wijzen je naar het antwoord.',
      en: 'Six short texts with one question each. The small words in the text point you to the answer.',
      ar: 'ستة نصوص قصيرة، ولكل نص سؤال واحد. الكلمات الصغيرة في النص تدلك على الإجابة.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij de video over lezen op B1: zes teksten met signaalwoorden zoals tenzij, mits en hoewel. Met antwoorden en uitleg achterin.',
      en: 'Free practice sheet (PDF) for the B1 reading video: six Dutch texts with signal words such as tenzij, mits and hoewel. Answers explained at the back.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو القراءة لمستوى B1: ستة نصوص مع كلمات الربط مثل tenzij و mits و hoewel، مع الإجابات والشرح في الصفحات الأخيرة.',
    },
    pages: 6,
    videoDate: '2027-01-12',
    videoUrl: null,
    status: 'concept',
  },
];

export function getOefenblad(slug: string): Oefenblad | undefined {
  return OEFENBLADEN.find(b => b.slug === slug);
}

/** De bladen die in de sitemap mogen en geïndexeerd worden: alleen wat de docent heeft nagekeken. */
export function indexableOefenbladen(): Oefenblad[] {
  return OEFENBLADEN.filter(b => b.status === 'reviewed');
}
