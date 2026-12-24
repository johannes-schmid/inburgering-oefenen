import { describe, expect, it } from 'vitest';
import { cancellationEmail } from '@/lib/email/templates/cancellation';

const base = { firstName: 'Sam', accessUntil: '2027-01-23', modules: ['knm'], accountUrl: 'https://x.test' };
const NEVER_AGAIN = 'We hebben je opzegging verwerkt. Er wordt niets meer afgeschreven.';

describe('opzegbevestiging', () => {
  it('belooft alleen "niets meer" als er niets meer komt', () => {
    expect(cancellationEmail({ ...base, debit: 'none' }, 'nl')).toContain(NEVER_AGAIN);
    for (const debit of ['running', 'change_pending', 'unknown'] as const) {
      expect(cancellationEmail({ ...base, debit, debitCents: 995 }, 'nl')).not.toContain(NEVER_AGAIN);
    }
  });
  it('noemt het bedrag dat nog wordt afgeschreven, in elke taal', () => {
    for (const l of ['nl', 'en', 'ar'] as const) {
      expect(cancellationEmail({ ...base, debit: 'running', debitCents: 995 }, l)).toContain('9,95');
    }
  });
  it('belooft nergens een terugbetaling', () => {
    for (const debit of ['none', 'running', 'change_pending', 'unknown'] as const) {
      expect(cancellationEmail({ ...base, debit, debitCents: 995 }, 'nl')).not.toMatch(/terug(betal|betaal)|krijgt.*terug/i);
    }
  });
});
