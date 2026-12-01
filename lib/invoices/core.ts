/**
 * De rekenkant van de facturen: welke Mollie-betalingen een factuur krijgen, en hoe een bedrag
 * incl. btw zich splitst. Puur, zonder Mollie of database, zodat het in `tests-unit/` vastligt.
 *
 * **Alle prijzen zijn incl. 21% btw** (`lib/pricing.ts` noemt consumentenprijzen). De factuur
 * rekent dus terug: excl. = afgerond totaal / 1,21, en de btw is het verschil — zo telt de factuur
 * altijd precies op tot wat er is afgeschreven, ook als de afronding een cent verschuift.
 */

export const VAT_RATE = 0.21;

export type MolliePaymentLike = {
  id: string;
  status: string;
  amount: { value: string; currency: string };
  amountRefunded?: { value: string; currency: string };
  description: string;
  paidAt?: string;
  createdAt: string;
};

export type InvoiceablePayment = {
  id: string;
  description: string;
  amountCents: number;
  /** `YYYY-MM-DD` in Nederlandse tijd. */
  paidOn: string;
};

export function toCents(value: string): number {
  return Math.round(parseFloat(value) * 100);
}

export function vatBreakdown(totalCents: number, rate = VAT_RATE) {
  const exclCents = Math.round(totalCents / (1 + rate));
  return { totalCents, exclCents, vatCents: totalCents - exclCents };
}

export function formatInvoiceNumber(seq: number): string {
  return `IO-${String(seq).padStart(5, '0')}`;
}

/** Een betaling om 00:30 Nederlandse tijd is in UTC nog de dag ervoor; de factuur volgt NL. */
export function paidDateAmsterdam(iso: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date(iso));
}

/**
 * Betaald, in euro, met een bedrag, en niet volledig terugbetaald. Een gedeeltelijke terugbetaling
 * houdt haar factuur; een creditnota is (nog) geen onderdeel hiervan.
 */
export function invoiceablePayments(payments: MolliePaymentLike[]): InvoiceablePayment[] {
  return payments
    .filter(p => p.status === 'paid' && p.paidAt && p.amount.currency === 'EUR')
    .filter(p => toCents(p.amount.value) > 0)
    .filter(p => !p.amountRefunded || toCents(p.amountRefunded.value) < toCents(p.amount.value))
    .map(p => ({
      id: p.id,
      description: p.description,
      amountCents: toCents(p.amount.value),
      paidOn: paidDateAmsterdam(p.paidAt!),
    }))
    .sort((a, b) => (a.paidOn < b.paidOn ? 1 : a.paidOn > b.paidOn ? -1 : 0));
}
