// @ts-check
import { test, expect } from '@playwright/test';
import { available, skipReason, mintSession, applySession, setExamFree } from './helpers/session.mjs';

/**
 * The study portal, with a real session.
 *
 * What matters here is **entitlement**: which of the ten slots a given account may open. That is the
 * revenue boundary, and a bug is expensive in both directions — a locked free exam kills the funnel,
 * an unlocked paid one gives away the catalogue.
 *
 * ## The fixtures, and why they are B1
 * A gate can only be tested on an exam that has items in it: without content the player calls
 * `notFound()` before it ever reaches the entitlement check, and the test would pass for the wrong
 * reason. The exams that have content are B1's, which ship **published and not free** — so those
 * are the paid fixtures, and one of them is borrowed as the free fixture for the length of the run.
 * `setExamFree` restores it afterwards.
 *
 * **The free fixture was B1 Luisteren until 2026-08-21, and that was the wrong-reason trap this
 * comment warns about.** `seed.sql` seeds no exam items at all, so B1 Luisteren exam 1 was empty
 * and 404'd before any gate was reached. It is *still* empty — B1 Luisteren has no DUO reference
 * material and is deliberately unauthored (see `data/skills.ts`). The three onderdelen that were
 * authored on 2026-08-21 — Lezen, Schrijven and Spreken — are the ones with content, so all three
 * fixtures now point at those, and Schrijven is the one borrowed as free.
 *
 * Pure entitlement arithmetic (a bare `lezen` meaning A2, expiry maths, the bundle) is unit-tested
 * in `tests-unit/entitlements.test.ts`, where it needs no fixture at all. Only the wiring is here.
 */

test.skip(!available(), skipReason());

const FREE = '/nl/oefenexamen/b1/schrijven/1';
const PAID = '/nl/oefenexamen/b1/lezen/1';
const OTHER_PAID = '/nl/oefenexamen/b1/spreken/1';

/** @type {(() => Promise<void>) | null} */
let restoreFree = null;

test.beforeAll(async () => {
  if (!available()) return;
  restoreFree = await setExamFree('b1', 'schrijven', 1, true);
});

test.afterAll(async () => {
  if (restoreFree) await restoreFree();
});

test.describe('redirects', () => {
  test('the portal is closed to anonymous visitors', async ({ page }) => {
    for (const path of ['/nl/dashboard', '/nl/dashboard/profiel', '/nl/dashboard/a2/lezen']) {
      await page.goto(path);
      await expect(page, `${path} should redirect`).toHaveURL(/\/login/);
    }
  });

  test('a guest may sit the free exam itself, and is not bounced to /register', async ({ page }) => {
    // Sinds 21-09 is de conversiegrens een overlay in de speler in plaats van een omleiding:
    // een gast maakt de eerste `GUEST_PREVIEW_QUESTIONS` vragen van een gratis examen echt en
    // krijgt `GuestSignupOverlay` pas als hij door wil. Een betaald examen blijft dicht.
    await page.goto(FREE);
    await expect(page).not.toHaveURL(/\/register/);
    await expect(page.locator('main')).toContainText(/oefenexamen/i);

    await page.goto(PAID);
    await expect(page).toHaveURL(/\/register/);
  });

  test('the pre-B1 dashboard path still resolves', async ({ page, context }) => {
    // next.config.ts 308s `/dashboard/lezen` → `/dashboard/a2/lezen`. Signed in, because the
    // redirect is upstream of the auth check and an anonymous visit would only prove the login hop.
    const session = await mintSession('portal-free@test.local', { plan: 'free', modules: [] });
    await applySession(context, session);

    const res = await page.goto('/nl/dashboard/lezen');
    expect(res?.status()).toBe(200);
    expect(page.url()).toContain('/nl/dashboard/a2/lezen');
  });
});

test.describe('a free account', () => {
  test.beforeEach(async ({ context }) => {
    const session = await mintSession('portal-free@test.local', { plan: 'free', modules: [] });
    await applySession(context, session);
  });

  test('sees every module on the dashboard, and the four onderdelen one click in', async ({ page }) => {
    // Het overzicht toont sinds 29-08 modules (A2, B1, KNM, ONA) in plaats van de vier
    // onderdelen: met twee niveaus en KNM waren dat twaalf kaarten, een catalogus in plaats
    // van een overzicht. De belofte "de vier onderdelen zijn altijd zichtbaar" is niet
    // vervallen, hij is één klik verder gaan wonen — dus die klik wordt hier gemaakt.
    await page.goto('/nl/dashboard');
    for (const level of ['a2', 'b1']) {
      await expect(page.locator(`a[href$="/dashboard/${level}"]`).first(), level).toBeVisible();
    }
    await expect(page.locator('a[href$="/dashboard/knm"]').first()).toBeVisible();

    await page.goto('/nl/dashboard/a2');
    for (const skill of ['lezen', 'luisteren', 'schrijven', 'spreken']) {
      await expect(page.locator(`a[href*="/dashboard/a2/${skill}"]`).first(), skill).toBeVisible();
    }
  });

  test('opens the free exam', async ({ page }) => {
    await page.goto(FREE);
    await expect(page).not.toHaveURL(/\/login|\/premium/);
  });

  test('is sent to the upsell on a paid exam, not to an error', async ({ page }) => {
    // The redirect target matters as much as the block: a 404 here would lose the upsell, which is
    // the only reason a locked slot is visible at all. `?vanaf=` is what tells /premium which exam
    // the visitor came from.
    await page.goto(PAID);
    await expect(page).toHaveURL(/\/premium/);
  });
});

test.describe('a module purchase', () => {
  test('unlocks the bought onderdeel and nothing else', async ({ page, context }) => {
    const session = await mintSession('portal-module@test.local', {
      plan: 'free',
      modules: ['b1:lezen'],
    });
    await applySession(context, session);

    // This is the regression that mattered: the player gated on the legacy `plan` alone, so a
    // customer who had bought one module was bounced to /premium from every exam in it — while the
    // dashboard, which already read `ownsModule`, showed the module as owned.
    await page.goto(PAID);
    await expect(page).not.toHaveURL(/\/premium/);

    // And if this one also opened, the four modules would be one product sold four times.
    await page.goto(OTHER_PAID);
    await expect(page).toHaveURL(/\/premium/);
  });

  test('the ten slots in the dashboard agree with the player', async ({ page, context }) => {
    const session = await mintSession('portal-module@test.local', {
      plan: 'free',
      modules: ['b1:lezen'],
    });
    await applySession(context, session);

    // The two screens disagreed before: the per-skill page gated on "has any paid plan" while the
    // overview gated on module ownership, so an owned module's slots all rendered locked.
    await page.goto('/nl/dashboard/b1/lezen');
    // `href$=` and not `href*=`: with all ten B1 slots published and owned, every one of them is
    // a link, and a substring match on ".../lezen/1" also matches ".../lezen/10" — two elements,
    // which strict mode rejects. The loose selector only ever worked because the other nine slots
    // were unpublished and therefore not links.
    await expect(page.locator('a[href$="/oefenexamen/b1/lezen/1"]')).toBeVisible();
  });

  test('access lapses by date after a cancellation', async ({ page, context }) => {
    // `modules_until` in the past means access has run out. Expiry is arithmetic rather than a cron
    // job precisely so a cron that failed to run cannot leave somebody paid-up forever.
    const session = await mintSession('portal-expired@test.local', {
      plan: 'free',
      modules: ['b1:lezen'],
      modules_until: '2020-01-01T00:00:00.000Z',
    });
    await applySession(context, session);

    await page.goto(PAID);
    await expect(page).toHaveURL(/\/premium/);
  });
});

test.describe('a legacy all-access plan', () => {
  test('still opens everything it was sold', async ({ page, context }) => {
    // These accounts bought "alle oefenexamens" before modules existed. Fencing them off now is a
    // support problem, not a revenue win — see the note on `ownsModule`.
    const session = await mintSession('portal-premium@test.local', { plan: 'premium_plus' });
    await applySession(context, session);

    await page.goto(OTHER_PAID);
    await expect(page).not.toHaveURL(/\/premium|\/login/);
  });
});

/**
 * Examenmodus: de score die op de uitslag staat, moet ook in `exam_attempts` staan.
 *
 * Tot 28-12 werd de poging afgesloten vóór het laatste cijfer in `gradesRef` stond. De uitslag
 * toonde dan een percentage en het dashboard bleef leeg. Het nakijken zelf is hier nagebootst:
 * het gaat om de volgorde van bewaren, niet om het model.
 */
test('Schrijven in Examenmodus: the score on the result screen is the score that is saved', async ({ page, context }) => {
  const session = await mintSession('portal-schrijven-score@test.local', { plan: 'free', modules: [] });
  await applySession(context, session);

  const API = process.env.SUPABASE_TEST_URL || 'http://127.0.0.1:54421';
  const key = process.env.SUPABASE_SERVICE_KEY ?? '';
  const rows = `${API}/rest/v1/exam_attempts?user_id=eq.${session.user.id}`;
  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  await fetch(rows, { method: 'DELETE', headers });

  let calls = 0;
  await page.route('**/api/grade-open', async route => {
    calls += 1;
    await new Promise(r => setTimeout(r, 100 * calls));
    await route.fulfill({
      json: {
        status: 'ai_graded', overall: 'Goed.', tips: [], answerText: null, highlights: [],
        criteria: [{ criterion_key: 'k', score: 3, feedback: null, source: 'ai' }],
        rubric: { id: 1, version: 1, criteria: [{ key: 'k', label: 'K' }] },
      },
    });
  });

  await page.goto('/nl/oefenexamen/a2/schrijven/1');
  await page.getByText('Examenmodus', { exact: true }).click();
  await page.getByRole('button', { name: /Start het examen/ }).click();

  const next = page.getByRole('button', { name: 'Volgende', exact: true });
  const submit = page.getByRole('button', { name: 'Examen inleveren' });
  for (;;) {
    await expect(next.or(submit).first()).toBeVisible();
    await page.locator('textarea, input[type="text"]').first().fill('Ik kan morgen niet komen.');
    if (await submit.isVisible()) break;
    await next.click();
  }
  await submit.click();
  await page.getByRole('button', { name: 'Definitief inleveren' }).click();

  await expect(page.getByLabel('100% van de punten')).toBeVisible();
  expect(calls).toBeGreaterThan(1);
  await expect
    .poll(async () => (await (await fetch(`${rows}&completed_at=not.is.null&select=pct,passed`, { headers })).json()))
    .toEqual([{ pct: 100, passed: true }]);
});
