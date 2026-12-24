/**
 * De maandelijkse afschrijving die al liep toen iemand opzegde.
 *
 * Een SEPA-incasso staat dagen op `pending`, en opzeggen stopt hem niet. Besluit eigenaar (24-12):
 * **zo'n afschrijving telt nog mee.** De klant betaalt die maand en houdt er toegang voor; er is geen
 * automatische terugbetaling. Wat wél moet: het vóór de klik en in de mail zeggen. De mail "er wordt
 * niets meer afgeschreven" terwijl er nog €9,95 aankwam, was de klacht van 23-12.
 *
 * Leest alleen; server-only waar het Mollie raakt.
 */
import createMollieClient from '@mollie/api-client';
import { addMonth } from '@/lib/billing/coterm';
import { paidDateAmsterdam, toCents } from '@/lib/invoices/core';

export type DebitPayment = {
  id: string;
  status: string;
  sequenceType?: string;
  subscriptionId?: string;
  amount: { value: string };
  createdAt: string;
  metadata?: unknown;
};

/**
 *  - `none`: er loopt niets;
 *  - `running`: de volgende maand wordt nog afgeschreven;
 *  - `change_pending`: alleen de afschrijving voor een eerdere wijziging loopt nog;
 *  - `unknown`: Mollie antwoordde niet. De mail mag dan niet beloven dat er niets meer komt.
 */
export type DebitOutcome = 'none' | 'running' | 'change_pending' | 'unknown';

export type RunningDebit = {
  outcome: DebitOutcome;
  /** `YYYY-MM-DD`, alleen bij `running`. */
  createdOn: string | null;
  amountCents: number;
};

const DAY = 86_400_000;

export function readDebit(payments: DebitPayment[], subscriptionIds: string[]): RunningDebit {
  const running = payments.filter(p => p.sequenceType === 'recurring' && ['open', 'pending'].includes(p.status));
  const renewals = running.filter(p => p.subscriptionId && subscriptionIds.includes(p.subscriptionId));
  if (renewals.length > 0) {
    return {
      outcome: 'running',
      createdOn: renewals.map(p => paidDateAmsterdam(p.createdAt)).sort()[renewals.length - 1],
      amountCents: renewals.reduce((n, p) => n + toCents(p.amount.value), 0),
    };
  }
  const change = running.some(p => (p.metadata as { kind?: unknown } | null | undefined)?.kind === 'modules_change');
  return { outcome: change ? 'change_pending' : 'none', createdOn: null, amountCents: 0 };
}

/** Gooit nooit: dit draait ook nadat het abonnement al is opgezegd. */
export async function findRunningDebit(customerId: string, subscriptionIds: string[]): Promise<RunningDebit> {
  try {
    const apiKey = process.env.MOLLIE_API_KEY;
    if (!apiKey) throw new Error('MOLLIE_API_KEY ontbreekt');
    const page = await createMollieClient({ apiKey }).customerPayments.page({ customerId, limit: 250 });
    return readDebit([...page] as unknown as DebitPayment[], subscriptionIds);
  } catch (err) {
    console.error('[running-debit] list failed', customerId, err instanceof Error ? err.message : err);
    return { outcome: 'unknown', createdOn: null, amountCents: 0 };
  }
}

/**
 * De einddatum na opzeggen: de verlengdatum. Mollie schuift die een maand op zodra het de
 * afschrijving aanmaakt, dus een lopende maand zit er al in. Staat hij nog vlak bij de afschrijving,
 * dan is dat niet gebeurd en telt die maand er alsnog bij: wie betaalt, houdt toegang.
 */
export function accessAfterCancel(nextPaymentDate: string | null, debitCreatedOn: string | null): string | null {
  if (!debitCreatedOn) return nextPaymentDate;
  if (!nextPaymentDate) return addMonth(debitCreatedOn);
  const gap = (Date.parse(nextPaymentDate) - Date.parse(debitCreatedOn)) / DAY;
  return gap < 15 ? addMonth(nextPaymentDate) : nextPaymentDate;
}

export type CancelPreview = { accessUntil: string | null; debitRunning: boolean };

/** Wat opzeggen nu zou doen, vóór de klik. */
export async function previewCancel(
  customerId: string,
  live: { id: string; nextPaymentDate?: string }[],
): Promise<CancelPreview> {
  const next = live.map(s => s.nextPaymentDate ?? '').sort().pop() || null;
  const debit = await findRunningDebit(customerId, live.map(s => s.id));
  return { accessUntil: accessAfterCancel(next, debit.createdOn), debitRunning: debit.outcome === 'running' };
}
