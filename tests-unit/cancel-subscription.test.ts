import { describe, expect, it } from 'vitest';
import { cancelForUser, type CancelDeps } from '@/lib/billing/cancel';
import { modulesFromMetadata, renewingModules } from '@/lib/entitlements';
import type { SubscriptionSummary } from '@/lib/subscriptions';

const FUTURE = new Date(Date.now() + 20 * 86400_000).toISOString().slice(0, 10);

const SUB: SubscriptionSummary = {
  id: 'sub_1', status: 'active', amountCents: 995, interval: '1 month',
  nextPaymentDate: FUTURE, description: 'A2 Luisteren', discountCode: null,
};

/** Een nagebootste Mollie + auth-tabel: genoeg om te zien wat er wordt weggeschreven en gemaild. */
function world(over: Partial<CancelDeps> = {}, meta: Record<string, unknown> = { modules: ['a2:luisteren'], mollie_customer_id: 'cst_1' }) {
  const state = { meta, mails: [] as { email?: string; modules: string[]; accessUntil: string | null }[], cancelCalls: 0 };
  const deps: CancelDeps = {
    readUser: async () => ({ email: 'klant@example.com', meta: state.meta }),
    writeMeta: async next => { state.meta = next; return true; },
    fetchLive: async () => [SUB],
    cancelAll: async () => { state.cancelCalls++; return { cancelled: ['sub_1'], failed: [], accessUntil: FUTURE }; },
    findDebit: async () => ({ outcome: 'none', createdOn: null, amountCents: 0 }),
    sendEmail: async mail => { state.mails.push(mail); },
    ...over,
  };
  return { state, deps };
}

describe('cancelForUser', () => {
  it('stopt de verlenging maar laat de betaalde periode open', async () => {
    const { state, deps } = world();
    const result = await cancelForUser(deps);
    expect(result).toEqual({ status: 'cancelled', cancelled: 1, accessUntil: FUTURE, recorded: true, debit: 'none' });
    expect(renewingModules(state.meta as never)).toEqual([]);
    expect(modulesFromMetadata(state.meta as never)).toEqual(['a2:luisteren']);
    expect(state.meta.subscription_canceled_at).toEqual(expect.any(String));
  });

  it('mailt de klant wat er is opgezegd en tot wanneer', async () => {
    const { state, deps } = world();
    await cancelForUser(deps);
    expect(state.mails).toEqual([expect.objectContaining({ email: 'klant@example.com', modules: ['a2:luisteren'], accessUntil: FUTURE })]);
  });

  /** De klacht van 23-12: opgezegd op de verlengdag, terwijl de volgende afschrijving al liep. */
  it('een lopende afschrijving telt nog mee: de maand blijft open en de mail noemt het bedrag', async () => {
    const { state, deps } = world({
      findDebit: async () => ({ outcome: 'running', createdOn: '2026-01-01', amountCents: 995 }),
    });
    expect(await cancelForUser(deps)).toMatchObject({ status: 'cancelled', accessUntil: FUTURE, debit: 'running' });
    expect((state.meta.module_until as Record<string, string>)['a2:luisteren']).toBe(FUTURE);
    expect(state.mails).toEqual([expect.objectContaining({ debit: 'running', debitCents: 995, accessUntil: FUTURE })]);
  });

  it('meldt een onbereikbaar Mollie niet als "geen abonnement"', async () => {
    const { state, deps } = world({ fetchLive: async () => { throw new Error('503'); } });
    expect(await cancelForUser(deps)).toEqual({ status: 'unavailable' });
    expect(state.cancelCalls).toBe(0);
    expect(renewingModules(state.meta as never)).toEqual(['a2:luisteren']);
  });

  it('verandert niets zonder lopend abonnement', async () => {
    const { state, deps } = world({ fetchLive: async () => [] });
    expect(await cancelForUser(deps)).toEqual({ status: 'no_subscription' });
    expect(state.cancelCalls).toBe(0);
    expect(state.mails).toEqual([]);
  });

  it('kent geen Mollie-klant op dit account', async () => {
    const { deps } = world({}, { modules: [] });
    expect(await cancelForUser(deps)).toEqual({ status: 'no_customer' });
  });

  it('kent het account niet', async () => {
    const { deps } = world({ readUser: async () => null });
    expect(await cancelForUser(deps)).toEqual({ status: 'not_found' });
  });

  it('legt niets vast als Mollie niets opzegde', async () => {
    const { state, deps } = world({ cancelAll: async () => ({ cancelled: [], failed: ['sub_1'], accessUntil: FUTURE }) });
    expect(await cancelForUser(deps)).toEqual({ status: 'partial', cancelled: 0, failed: 1 });
    expect(renewingModules(state.meta as never)).toEqual(['a2:luisteren']);
    expect(state.mails).toEqual([]);
  });

  it('legt een gedeeltelijke opzegging wel vast, en meldt wat bleef lopen', async () => {
    const { state, deps } = world({ cancelAll: async () => ({ cancelled: ['sub_1'], failed: ['sub_2'], accessUntil: FUTURE }) });
    expect(await cancelForUser(deps)).toEqual({ status: 'partial', cancelled: 1, failed: 1 });
    expect(renewingModules(state.meta as never)).toEqual([]);
  });

  it('meldt het als Mollie opzegde maar het account niet kon worden bijgewerkt', async () => {
    const { deps } = world({ writeMeta: async () => false });
    expect(await cancelForUser(deps)).toMatchObject({ status: 'cancelled', recorded: false });
  });
});
