/**
 * Facturen voor de klant: lezen uit Mollie, nummeren in `invoices`.
 *
 * **Mollie is de bron van wat er betaald is** — ook de maandelijkse incasso's, die nergens anders
 * staan (`lib/admin/mrr.ts`). `invoices` bewaart alleen wat er bij uitgifte op de factuur kwam,
 * zodat een tweede download dezelfde factuur geeft, met hetzelfde nummer.
 *
 * Server-only: gebruikt de Mollie-sleutel en de service-rol.
 */
import createMollieClient from '@mollie/api-client';
import { createAdminClient } from '@/lib/supabase/admin';
import { VAT_RATE, formatInvoiceNumber, invoiceablePayments, type InvoiceablePayment, type MolliePaymentLike } from './core';

export type IssuedInvoice = {
  number: string;
  seq: number;
  issuedOn: string;
  paidOn: string;
  description: string;
  amountCents: number;
  vatRate: number;
  customerName: string | null;
  customerEmail: string;
};

function client() {
  const apiKey = process.env.MOLLIE_API_KEY;
  return apiKey ? createMollieClient({ apiKey }) : null;
}

function asLike(p: {
  id: string; status: string; amount: { value: string; currency: string };
  amountRefunded?: { value: string; currency: string }; description: string;
  paidAt?: string | null; createdAt: string;
}): MolliePaymentLike {
  return {
    id: p.id,
    status: p.status,
    amount: p.amount,
    amountRefunded: p.amountRefunded,
    description: p.description,
    paidAt: p.paidAt ?? undefined,
    createdAt: p.createdAt,
  };
}

/**
 * De betalingen van deze klant die een factuur kunnen krijgen. `[]` als Mollie onbereikbaar is —
 * de accountpagina mag daar niet op omvallen; de sectie verdwijnt dan.
 */
export async function listInvoiceablePayments(customerId: string): Promise<InvoiceablePayment[]> {
  const mollie = client();
  if (!mollie) return [];
  try {
    const page = await mollie.customerPayments.page({ customerId, limit: 250 });
    return invoiceablePayments(page.map(asLike));
  } catch (err) {
    console.error('invoices: Mollie-betalingen niet op te halen', err);
    return [];
  }
}

/**
 * Geeft de factuur voor één betaling uit, of de al bestaande. `null` als de betaling niet van
 * deze klant is of (nog) geen factuur kan krijgen — de route maakt daar een 404 van, zodat een
 * geraden betaling-id niets prijsgeeft.
 */
export async function issueInvoice(opts: {
  userId: string;
  customerId: string;
  paymentId: string;
  customerName: string | null;
  customerEmail: string;
}): Promise<IssuedInvoice | null> {
  const mollie = client();
  if (!mollie) return null;

  let payment;
  try {
    payment = await mollie.payments.get(opts.paymentId);
  } catch {
    return null;
  }
  if (payment.customerId !== opts.customerId) return null;
  const [row] = invoiceablePayments([asLike(payment)]);
  if (!row) return null;

  const { data, error } = await createAdminClient().rpc('issue_invoice', {
    p_payment_id: row.id,
    p_user_id: opts.userId,
    p_customer_name: opts.customerName,
    p_customer_email: opts.customerEmail,
    p_description: row.description,
    p_amount_cents: row.amountCents,
    p_vat_rate: VAT_RATE,
    p_paid_on: row.paidOn,
  });
  if (error || !data) {
    console.error('invoices: uitgifte mislukt', error);
    return null;
  }
  const inv = data as {
    seq: number; issued_on: string; paid_on: string; description: string; amount_cents: number;
    vat_rate: string | number; customer_name: string | null; customer_email: string;
  };
  return {
    number: formatInvoiceNumber(inv.seq),
    seq: inv.seq,
    issuedOn: inv.issued_on,
    paidOn: inv.paid_on,
    description: inv.description,
    amountCents: inv.amount_cents,
    vatRate: Number(inv.vat_rate),
    customerName: inv.customer_name,
    customerEmail: inv.customer_email,
  };
}
