import { describe, expect, it } from 'vitest';
import { accessAfterCancel, readDebit, type DebitPayment } from '@/lib/billing/running-debit';

const pay = (over: Partial<DebitPayment> = {}): DebitPayment => ({
  id: 'tr_1', status: 'pending', sequenceType: 'recurring', subscriptionId: 'sub_1',
  amount: { value: '9.95' }, createdAt: '2026-12-23T02:00:00+00:00', metadata: { kind: 'modules' }, ...over,
});

describe('readDebit', () => {
  it('ziet een lopende verlenging van dit abonnement', () => {
    expect(readDebit([pay()], ['sub_1'])).toEqual({ outcome: 'running', createdOn: '2026-12-23', amountCents: 995 });
  });
  it('telt betaalde en andermans afschrijvingen niet mee', () => {
    expect(readDebit([pay({ status: 'paid' }), pay({ subscriptionId: 'sub_other' })], ['sub_1']).outcome).toBe('none');
  });
  it('houdt de afschrijving voor een wijziging apart', () => {
    expect(readDebit([pay({ subscriptionId: undefined, metadata: { kind: 'modules_change' } })], ['sub_1']).outcome).toBe('change_pending');
  });
});

describe('accessAfterCancel: wie betaalt, houdt toegang', () => {
  it('zonder lopende afschrijving: tot de verlengdatum', () => {
    expect(accessAfterCancel('2027-01-23', null)).toBe('2027-01-23');
  });
  it('met een lopende afschrijving: tot het einde van de maand die hij betaalt', () => {
    expect(accessAfterCancel('2027-01-23', '2026-12-23')).toBe('2027-01-23');
  });
  it('ook als Mollie de verlengdatum nog niet had doorgeschoven', () => {
    expect(accessAfterCancel('2026-12-23', '2026-12-23')).toBe('2027-01-23');
    expect(accessAfterCancel('2027-01-31', '2027-01-31')).toBe('2027-02-28');
  });
  it('zonder verlengdatum: een maand na de afschrijving, of onbekend', () => {
    expect(accessAfterCancel(null, '2026-12-23')).toBe('2027-01-23');
    expect(accessAfterCancel(null, null)).toBeNull();
  });
});
