/**
 * Herstelt `exam_attempts.pct` en `passed` van ingeleverde Schrijven- en Spreken-examens die wel
 * zijn nagekeken maar zonder score zijn bewaard (de fout in `ExamShell` tot 28-12-2026).
 *
 * De score komt uit de cijfers die al in `open_criterion_scores` staan; er wordt niets opnieuw
 * nagekeken. Droog tenzij `--execute`. De database staat niet vast in dit bestand:
 *
 *   SUPABASE_URL=… SUPABASE_SERVICE_KEY=… node scripts/backfill-open-scores.mjs [--execute]
 *
 * Vereist Node 24 (importeert `lib/rubrics.ts`, zodat de rekenregel die van de site zelf is).
 */
import { createClient } from '@supabase/supabase-js';
import { effectiveScores, examPctFromTaskPcts, isPassing, pctFromCriteria } from '../lib/rubrics.ts';

const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Zet SUPABASE_URL en SUPABASE_SERVICE_KEY.');
  process.exit(1);
}
const EXECUTE = process.argv.includes('--execute');
const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });

/** PostgREST geeft hooguit 1.000 rijen per keer. */
async function all(build) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await build().order('id').range(from, from + 999);
    if (error) throw new Error(error.message);
    out.push(...data);
    if (data.length < 1000) return out;
  }
}

/** De nieuwe score, of de reden waarom deze poging met rust wordt gelaten. */
function resultFor(attempt, tasks, submissions) {
  if (attempt.pass_threshold_pct == null) return { skip: 'geen oefengrens bewaard' };
  // Een vervangen opdracht neemt zijn inzendingen mee (ON DELETE CASCADE) en zou hier als
  // overgeslagen lezen, dus als nul.
  if (tasks.length !== attempt.total || tasks.some(t => t.created_at > attempt.started_at)) {
    return { skip: 'examen is sindsdien gewijzigd' };
  }
  const latest = new Map(submissions.map(s => [s.task_id, s]));
  if (latest.size === 0) return { skip: 'geen antwoorden' };
  const pcts = tasks.map(t => {
    const s = latest.get(t.id);
    if (!s) return 0;
    if (s.status === 'submitted') return null;
    const scores = effectiveScores(s.open_criterion_scores);
    return pctFromCriteria(scores, scores.map(c => ({ key: c.criterion_key })));
  });
  const pct = examPctFromTaskPcts(pcts);
  if (pct == null) return { skip: 'niet volledig nagekeken' };
  return { pct, passed: isPassing(pct, attempt.pass_threshold_pct), partial: latest.size < tasks.length };
}

const attempts = await all(() => db.from('exam_attempts')
  .select('id, user_id, exam_id, level, skill, exam_number, total, pass_threshold_pct, started_at')
  .in('skill', ['schrijven', 'spreken']).not('completed_at', 'is', null).is('pct', null));
const tasks = await all(() => db.from('open_tasks').select('id, exam_id, created_at'));

console.log(`${EXECUTE ? 'UITVOEREN' : 'DROOG'} op ${new URL(SUPABASE_URL).host}: ${attempts.length} pogingen zonder score`);
const skipped = {};
const users = new Set();
let restored = 0, partial = 0, failed = 0;
for (const a of attempts) {
  const subs = await all(() => db.from('open_submissions')
    .select('id, task_id, status, open_criterion_scores(criterion_key, score, source)').eq('attempt_id', a.id));
  const r = resultFor(a, tasks.filter(t => t.exam_id === a.exam_id), subs);
  if (r.skip) { skipped[r.skip] = (skipped[r.skip] ?? 0) + 1; continue; }
  if (EXECUTE) {
    const { data, error } = await db.from('exam_attempts')
      .update({ pct: r.pct, passed: r.passed }).eq('id', a.id).is('pct', null).select('id');
    if (error || data.length !== 1) { failed++; console.error(`poging ${a.id}: ${error?.message ?? 'niet bijgewerkt'}`); continue; }
  }
  restored++; users.add(a.user_id);
  if (r.partial) partial++;
  console.log(`poging ${a.id}  ${a.level} ${a.skill} ${a.exam_number}  → ${r.pct}% ${r.passed ? 'gehaald' : 'niet gehaald'}${r.partial ? ' (met overgeslagen opdrachten)' : ''}`);
}
console.log({ [EXECUTE ? 'hersteld' : 'te herstellen']: restored, kandidaten: users.size, metOvergeslagen: partial, overgeslagen: skipped, mislukt: failed });
if (failed) process.exitCode = 1;
