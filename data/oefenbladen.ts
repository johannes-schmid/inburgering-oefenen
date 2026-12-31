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
import type { Level, OnderdeelSlug } from '@/data/skills';

type Locale = 'nl' | 'en' | 'ar';
type Tekst = Record<Locale, string>;

export type Oefenblad = {
  slug: string;
  /** Een blad om op te oefenen, of een overzicht van het examen om bij de hand te houden. */
  kind: 'oefenblad' | 'overzicht';
  /** `null` bij KNM, dat geen niveau heeft. */
  level: Level | null;
  skill: OnderdeelSlug;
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
    videoDate: '2027-01-09',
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
  {
    slug: 'examen-spreken-a2',
    kind: 'overzicht',
    level: 'a2',
    skill: 'spreken',
    title: {
      nl: 'Het examen Spreken A2 in het kort',
      en: 'The A2 speaking exam at a glance',
      ar: 'امتحان التحدث A2 باختصار',
    },
    lead: {
      nl: 'Aanmelden, de examendag, de cijfers en vier soorten vragen op twee bladzijden.',
      en: 'Signing up, exam day, the numbers and four types of questions on two pages.',
      ar: 'التسجيل ويوم الامتحان والأرقام وأربعة أنواع من الأسئلة في صفحتين.',
    },
    description: {
      nl: 'Gratis overzicht (pdf) van het examen Spreken A2: aanmelden, examendag, aantal vragen, tijd en vier soorten vragen. Handig om te printen. Zonder account.',
      en: 'Free PDF overview of the Dutch A2 speaking exam: signing up, exam day, number of questions, time and four question types. Easy to print. No account.',
      ar: 'ملخص مجاني (PDF) لامتحان التحدث A2: التسجيل ويوم الامتحان وعدد الأسئلة والوقت وأربعة أنواع من الأسئلة. مناسب للطباعة والحفظ على الهاتف. من دون حساب.',
    },
    pages: 2,
    videoDate: '2027-01-16',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'knm-kaart',
    kind: 'oefenblad',
    level: null,
    skill: 'knm',
    title: {
      nl: 'De kaart van Nederland',
      en: 'The map of the Netherlands',
      ar: 'خريطة هولندا',
    },
    lead: {
      nl: 'De twaalf provincies met hun hoofdsteden, en een lege kaart om zelf in te vullen.',
      en: 'The twelve provinces with their capitals, and an empty map to fill in yourself.',
      ar: 'المقاطعات الاثنتا عشرة مع عواصمها، وخريطة فارغة لتملأها بنفسك.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) voor KNM: de kaart van Nederland met twaalf provincies en hoofdsteden, en een lege kaart om in te vullen. Met de antwoorden.',
      en: 'Free KNM practice sheet (PDF): a map of the Netherlands with twelve provinces and their capitals, plus an empty map to fill in. Answers included.',
      ar: 'ورقة تدريب مجانية (PDF) لامتحان KNM: خريطة هولندا مع المقاطعات الاثنتي عشرة وعواصمها، وخريطة فارغة لتملأها بنفسك، مع الإجابات. من دون تسجيل حساب.',
    },
    pages: 2,
    videoDate: '2027-01-12',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'luisteren-b1-afspraken',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'luisteren',
    title: {
      nl: 'Wat spreken ze af?',
      en: 'What do they agree on?',
      ar: 'على ماذا يتفقون؟',
    },
    lead: {
      nl: 'Zes vragen bij korte gesprekken. Het plan verandert, en jij hoort wat er echt is afgesproken.',
      en: 'Six questions about short conversations. The plan changes, and you listen for what they really agree.',
      ar: 'ستة أسئلة عن محادثات قصيرة. تتغير الخطة، وعليك أن تسمع ما اتفقوا عليه فعلًا.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij de video over luisteren op B1: zes vragen over afspraken die veranderen, met de antwoorden en uitleg achterin. Geen account.',
      en: 'Free practice sheet (PDF) for the B1 listening video: six questions about plans that change, with answers and explanations at the back. No account.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو الاستماع لمستوى B1: ستة أسئلة عن مواعيد تتغير، مع الإجابات والشرح في الصفحات الأخيرة. من دون حساب أو بريد إلكتروني.',
    },
    pages: 5,
    videoDate: '2027-01-14',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'examen-lezen-b1',
    kind: 'overzicht',
    level: 'b1',
    skill: 'lezen',
    title: {
      nl: 'Het staatsexamen Lezen B1 in het kort',
      en: 'The B1 reading state exam at a glance',
      ar: 'امتحان الدولة للقراءة B1 باختصار',
    },
    lead: {
      nl: 'Aanmelden bij DUO, de examendag, de cijfers en drie soorten vragen op twee bladzijden.',
      en: 'Signing up with DUO, exam day, the numbers and three types of questions on two pages.',
      ar: 'التسجيل لدى DUO ويوم الامتحان والأرقام وثلاثة أنواع من الأسئلة في صفحتين.',
    },
    description: {
      nl: 'Gratis overzicht (pdf) van het staatsexamen NT2 Lezen B1: aanmelden bij DUO, examendag, teksten, vragen, tijd en wat je meeneemt. Zonder account.',
      en: 'Free PDF overview of the NT2 state exam in reading at B1: signing up with DUO, exam day, texts, questions, time and what to bring. No account needed.',
      ar: 'ملخص مجاني (PDF) لامتحان الدولة NT2 للقراءة B1: التسجيل لدى DUO ويوم الامتحان والنصوص والأسئلة والوقت وما يجب أن تحضره معك. مناسب للطباعة، ومن دون حساب.',
    },
    pages: 2,
    videoDate: '2027-01-23',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'knm-water',
    kind: 'oefenblad',
    level: null,
    skill: 'knm',
    title: {
      nl: 'Nederland en het water',
      en: 'The Netherlands and the water',
      ar: 'هولندا والماء',
    },
    lead: {
      nl: 'Acht woorden over dijken, polders en de Deltawerken, met een oefening en vijf vragen.',
      en: 'Eight words about dikes, polders and the Delta Works, with an exercise and five questions.',
      ar: 'ثماني كلمات عن السدود والأراضي المستصلحة ومشروع الدلتا، مع تمرين وخمسة أسئلة.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) voor KNM over Nederland en het water: dijk, polder, Afsluitdijk, Watersnoodramp en Deltawerken. Met oefening en antwoorden.',
      en: 'Free KNM practice sheet (PDF) about the Netherlands and water: dike, polder, Afsluitdijk, the 1953 flood and the Delta Works. Answers included.',
      ar: 'ورقة تدريب مجانية (PDF) لامتحان KNM عن هولندا والماء: السد والأرض المستصلحة وAfsluitdijk وفيضان عام 1953 ومشروع الدلتا، مع تمرين والإجابات. من دون حساب.',
    },
    pages: 2,
    videoDate: '2027-01-19',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'schrijven-b1-emails',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'schrijven',
    title: {
      nl: 'Vier e-mails schrijven, met voorbeelden',
      en: 'Writing four emails, with examples',
      ar: 'كتابة أربع رسائل بريد إلكتروني مع أمثلة',
    },
    lead: {
      nl: 'Aan je docent, een webwinkel, je collega’s en je verhuurder. Schrijf zelf en vergelijk met het voorbeeld.',
      en: 'To your teacher, a web shop, your colleagues and your landlord. Write your own and compare with the example.',
      ar: 'إلى معلمتك ومتجر إلكتروني وزملائك ومالك البيت. اكتب بنفسك ثم قارن بالمثال.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij de video over schrijven op B1: vier e-mails met schrijflijnen, en achterin een voorbeeld met uitleg bij elke opdracht.',
      en: 'Free practice sheet (PDF) for the B1 writing video: four emails with lines to write on, and an example with explanation for each task at the back.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو الكتابة لمستوى B1: أربع رسائل بريد إلكتروني مع أسطر للكتابة، ومثال مع شرح لكل مهمة في الصفحات الأخيرة. من دون حساب.',
    },
    pages: 6,
    videoDate: '2027-01-21',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'spreken-b1-deel1',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'spreken',
    title: {
      nl: 'Spreken deel 1: acht opdrachten met voorbeeld',
      en: 'Speaking part 1: eight tasks with examples',
      ar: 'التحدث، الجزء الأول: ثماني مهام مع أمثلة',
    },
    lead: {
      nl: 'Iemand zegt iets en jij reageert in 20 seconden. Achterin staat bij elke opdracht een voorbeeld.',
      en: 'Someone says something and you respond in 20 seconds. Each task has an example at the back.',
      ar: 'يقول شخص شيئًا وأنت ترد خلال 20 ثانية. في الصفحات الأخيرة مثال لكل مهمة.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij de video over spreken op B1, deel 1: acht situaties waarop je in 20 seconden reageert. Met voorbeelden en uitleg achterin.',
      en: 'Free practice sheet (PDF) for the B1 speaking video, part 1: eight situations you respond to in 20 seconds. Examples and explanations at the back.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو التحدث لمستوى B1، الجزء الأول: ثمانية مواقف ترد عليها خلال 20 ثانية، مع أمثلة وشرح في الصفحات الأخيرة. من دون حساب.',
    },
    pages: 5,
    videoDate: '2027-01-26',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'knm-instanties',
    kind: 'oefenblad',
    level: null,
    skill: 'knm',
    title: {
      nl: 'Twintig vragen over instanties en school',
      en: 'Twenty questions about public services and school',
      ar: 'عشرون سؤالًا عن المؤسسات والمدرسة',
    },
    lead: {
      nl: 'Gemeente, DigiD, politie en onderwijs. Kruis je antwoord aan en kijk het achterin na.',
      en: 'Municipality, DigiD, police and education. Mark your answers and check them at the back.',
      ar: 'البلدية وDigiD والشرطة والتعليم. ضع علامة على إجابتك ثم راجعها في الصفحات الأخيرة.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) voor KNM: twintig vragen over de gemeente, DigiD, de politie en het onderwijs. Met alle antwoorden en uitleg. Zonder account.',
      en: 'Free KNM practice sheet (PDF): twenty questions about the municipality, DigiD, the police and education. With all answers and explanations. No account.',
      ar: 'ورقة تدريب مجانية (PDF) لامتحان KNM: عشرون سؤالًا عن البلدية وDigiD والشرطة والتعليم في هولندا، مع جميع الإجابات والشرح في الصفحات الأخيرة. من دون حساب.',
    },
    pages: 9,
    videoDate: '2027-01-28',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'luisteren-b1-oefenexamen',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'luisteren',
    title: {
      nl: 'Oefenexamen Luisteren B1: tien vragen',
      en: 'B1 listening practice exam: ten questions',
      ar: 'امتحان تدريبي للاستماع B1: عشرة أسئلة',
    },
    lead: {
      nl: 'Tien gesprekken over werk, opleiding en dingen regelen. Luister naar de video en kruis aan op papier.',
      en: 'Ten conversations about work, study and everyday business. Listen to the video and mark your answers on paper.',
      ar: 'عشر محادثات عن العمل والدراسة والشؤون اليومية. استمع إلى الفيديو وضع علامة على إجابتك على الورق.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij het oefenexamen Luisteren B1 op video: tien vragen over werk en opleiding, met de antwoorden en uitleg. Zonder account.',
      en: 'Free practice sheet (PDF) for the B1 listening practice exam on video: ten questions about work and study, with answers and explanations. No account.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو الامتحان التدريبي للاستماع B1: عشرة أسئلة عن العمل والدراسة، مع الإجابات والشرح في الصفحات الأخيرة. من دون حساب.',
    },
    pages: 8,
    videoDate: '2027-01-30',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'examen-knm',
    kind: 'overzicht',
    level: null,
    skill: 'knm',
    title: {
      nl: 'Het examen KNM in het kort',
      en: 'The KNM exam at a glance',
      ar: 'امتحان KNM باختصار',
    },
    lead: {
      nl: 'Aanmelden, de examendag, de acht thema’s en de uitslag, op twee pagina’s.',
      en: 'Registration, exam day, the eight themes and the result, on two pages.',
      ar: 'التسجيل ويوم الامتحان والمواضيع الثمانية والنتيجة، في صفحتين.',
    },
    description: {
      nl: 'Gratis overzicht (pdf) van het inburgeringsexamen KNM: aanmelden, wat je meeneemt, 45 minuten, acht thema’s en de uitslag. Om te printen of te bewaren.',
      en: 'Free overview (PDF) of the KNM civic integration exam: registration, what to bring, 45 minutes, eight themes and your result. To print or to keep.',
      ar: 'ملخص مجاني (PDF) لامتحان الاندماج KNM: التسجيل، وما تحضره معك، ومدة 45 دقيقة، والمواضيع الثمانية، والنتيجة. للطباعة أو للحفظ على هاتفك. من دون حساب.',
    },
    pages: 2,
    videoDate: '2027-02-02',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'luisteren-b1-oefenexamen-2',
    kind: 'oefenblad',
    level: 'b1',
    skill: 'luisteren',
    title: {
      nl: 'Oefenexamen 2 Luisteren B1: tien vragen',
      en: 'B1 listening practice exam 2: ten questions',
      ar: 'الامتحان التدريبي الثاني للاستماع B1: عشرة أسئلة',
    },
    lead: {
      nl: 'Tien gesprekken uit het dagelijks leven: de huisarts, de verhuurder, het station. Kruis je antwoord aan.',
      en: 'Ten everyday conversations: the doctor, the landlord, the station. Mark your answers.',
      ar: 'عشر محادثات من الحياة اليومية: الطبيب والمؤجر والمحطة. ضع علامة على إجابتك.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) bij oefenexamen 2 Luisteren B1 op video: tien vragen over het dagelijks leven, met antwoorden en uitleg. Zonder account.',
      en: 'Free practice sheet (PDF) for B1 listening practice exam 2 on video: ten questions about daily life, with answers and explanations. No account.',
      ar: 'ورقة تدريب مجانية (PDF) مع فيديو الامتحان التدريبي الثاني للاستماع B1: عشرة أسئلة عن الحياة اليومية، مع الإجابات والشرح. من دون حساب أو بريد إلكتروني.',
    },
    pages: 8,
    videoDate: '2027-02-04',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'knm-staat-omgang',
    kind: 'oefenblad',
    level: null,
    skill: 'knm',
    title: {
      nl: 'Twintig vragen over democratie, wet en omgangsvormen',
      en: 'Twenty questions about democracy, law and social customs',
      ar: 'عشرون سؤالًا عن الديمقراطية والقانون وآداب التعامل',
    },
    lead: {
      nl: 'Stemmen, de Grondwet, je rechten en hoe je met elkaar omgaat. De antwoorden staan achterin.',
      en: 'Voting, the constitution, your rights and how people treat each other. The answers are at the back.',
      ar: 'الانتخاب والدستور وحقوقك وطريقة التعامل بين الناس. الإجابات في الصفحات الأخيرة.',
    },
    description: {
      nl: 'Gratis oefenblad (pdf) voor KNM: twintig vragen over stemmen, de Grondwet, je rechten en omgangsvormen. Met alle antwoorden en uitleg. Zonder account.',
      en: 'Free KNM practice sheet (PDF): twenty questions about voting, the constitution, your rights and social customs. With answers and explanations. No account.',
      ar: 'ورقة تدريب مجانية (PDF) لامتحان KNM: عشرون سؤالًا عن الانتخاب والدستور وحقوقك وآداب التعامل في هولندا، مع جميع الإجابات والشرح. من دون حساب.',
    },
    pages: 9,
    videoDate: '2027-02-06',
    videoUrl: null,
    status: 'concept',
  },
  {
    slug: 'examen-schrijven-b1',
    kind: 'overzicht',
    level: 'b1',
    skill: 'schrijven',
    title: {
      nl: 'Het staatsexamen Schrijven B1 in het kort',
      en: 'The B1 writing state exam at a glance',
      ar: 'امتحان الدولة للكتابة B1 باختصار',
    },
    lead: {
      nl: 'Aanmelden, de examendag, de twaalf opdrachten en de uitslag, op twee pagina’s.',
      en: 'Registration, exam day, the twelve tasks and the result, on two pages.',
      ar: 'التسجيل ويوم الامتحان والمهام الاثنتا عشرة والنتيجة، في صفحتين.',
    },
    description: {
      nl: 'Gratis overzicht (pdf) van het staatsexamen NT2 Schrijven B1: aanmelden, wat je meeneemt, twaalf opdrachten in 100 minuten en de uitslag. Zonder account.',
      en: 'Free overview (PDF) of the NT2 state exam Writing B1: registration, what to bring, twelve tasks in 100 minutes and your result. No account needed.',
      ar: 'ملخص مجاني (PDF) لامتحان الدولة NT2 للكتابة B1: التسجيل، وما تحضره معك، واثنتا عشرة مهمة في 100 دقيقة، والنتيجة. للطباعة أو للحفظ. من دون حساب.',
    },
    pages: 2,
    videoDate: '2027-02-09',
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
