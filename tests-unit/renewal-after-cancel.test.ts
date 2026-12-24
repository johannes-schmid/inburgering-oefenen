import { describe, expect, it, vi } from 'vitest';

import { fulfilModulePayment } from '@/lib/mollie-modules';

const PAST = '2020-01-01';

function world(sub: { status: string; canceledAt?: string }) {
  const meta = { modules: ['knm'], module_until: { knm: PAST } };
  const updates: Record<string, unknown>[] = [];
  const mollie = {
    customerSubscriptions: { get: async () => sub },
  };
  const supabase = { auth: { admin: {
    getUserById: async () => ({ data: { user: { email: 'k@example.com', user_metadata: meta } } }),
    updateUserById: async (_: string, u: Record<string, unknown>) => { updates.push(u); return {}; },
  } } };
  const payment = {
    id: 'tr_9', status: 'paid', subscriptionId: 'sub_1', customerId: 'cst_1', sequenceType: 'recurring',
    amount: { currency: 'EUR', value: '9.95' }, createdAt: '2026-12-23T02:00:00+00:00', paidAt: '2026-12-28T09:00:00+00:00',
    metadata: { kind: 'modules', userId: 'u1', modules: ['knm'] },
  };
  return { updates, run: () => fulfilModulePayment(mollie as never, supabase as never, payment as never) };
}

describe('een verlenging die binnenkomt', () => {
  it('na opzegging: de einddatum blijft staan', async () => {
    const w = world({ status: 'canceled', canceledAt: '2026-12-23T17:02:28+00:00' });
    await w.run();
    expect(w.updates).toEqual([]);
  });

  it('op een lopend abonnement: gewoon toegekend', async () => {
    const w = world({ status: 'active' });
    await w.run();
    expect(w.updates).toHaveLength(1);
  });
});

describe('het abonnement na een eerste betaling', () => {
  it('begint een dag na de betaalde maand', async () => {
    vi.useFakeTimers({ now: new Date('2026-11-23T10:00:00Z'), toFake: ['Date'] });
    try {
      const create = vi.fn(async () => ({}));
      const supabase = { auth: { admin: { getUserById: async () => ({ data: { user: { user_metadata: {} } } }), updateUserById: async () => ({}) } } };
      const payment = { id: 'tr_1', status: 'paid', customerId: 'cst_1', sequenceType: 'first', amount: { currency: 'EUR', value: '9.95' }, metadata: { kind: 'modules', userId: 'u1', modules: ['knm'] } };
      await fulfilModulePayment({ customerSubscriptions: { create } } as never, supabase as never, payment as never);
      expect(create).toHaveBeenCalledWith(expect.objectContaining({ startDate: '2026-12-24', interval: '1 month' }));
    } finally {
      vi.useRealTimers();
    }
  });
});
