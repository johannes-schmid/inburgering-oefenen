import { describe, expect, it } from 'vitest';
import {
  formatInvoiceNumber,
  invoiceablePayments,
  paidDateAmsterdam,
  vatBreakdown,
  type MolliePaymentLike,
} from '@/lib/invoices/core';

describe('vatBreakdown', () => {
  it('splitst een bedrag incl. 21% btw zonder dat er een cent wegvalt', () => {
    expect(vatBreakdown(995)).toEqual({ totalCents: 995, exclCents: 822, vatCents: 173 });
    expect(vatBreakdown(2995)).toEqual({ totalCents: 2995, exclCents: 2475, vatCents: 520 });
    expect(vatBreakdown(896)).toEqual({ totalCents: 896, exclCents: 740, vatCents: 156 });
  });

  it('telt altijd op tot het betaalde bedrag', () => {
    for (let c = 1; c < 5000; c += 7) {
      const b = vatBreakdown(c);
      expect(b.exclCents + b.vatCents).toBe(c);
    }
  });
});

describe('formatInvoiceNumber', () => {
  it('nummert doorlopend met een vast voorvoegsel', () => {
    expect(formatInvoiceNumber(1)).toBe('IO-00001');
    expect(formatInvoiceNumber(1234)).toBe('IO-01234');
    expect(formatInvoiceNumber(123456)).toBe('IO-123456');
  });
});

describe('paidDateAmsterdam', () => {
  it('leest de betaaldatum in Nederlandse tijd, niet in UTC', () => {
    expect(paidDateAmsterdam('2026-11-30T23:30:00+00:00')).toBe('2026-12-01');
    expect(paidDateAmsterdam('2026-07-15T10:00:00+00:00')).toBe('2026-07-15');
  });
});

const base: MolliePaymentLike = {
  id: 'tr_1',
  status: 'paid',
  amount: { value: '9.95', currency: 'EUR' },
  description: 'Inburgering Oefenen — Lezen A2',
  paidAt: '2026-11-01T10:00:00+00:00',
  createdAt: '2026-11-01T09:59:00+00:00',
};

describe('invoiceablePayments', () => {
  it('neemt alleen betaalde euro-betalingen met een bedrag, nieuwste eerst', () => {
    const rows = invoiceablePayments([
      base,
      { ...base, id: 'tr_2', paidAt: '2026-12-01T10:00:00+00:00' },
      { ...base, id: 'tr_open', status: 'open', paidAt: undefined },
      { ...base, id: 'tr_failed', status: 'failed', paidAt: undefined },
      { ...base, id: 'tr_zero', amount: { value: '0.00', currency: 'EUR' } },
      { ...base, id: 'tr_usd', amount: { value: '9.95', currency: 'USD' } },
    ]);
    expect(rows.map(r => r.id)).toEqual(['tr_2', 'tr_1']);
    expect(rows[0]).toMatchObject({ amountCents: 995, paidOn: '2026-12-01' });
  });

  it('laat een volledig terugbetaalde betaling weg', () => {
    const rows = invoiceablePayments([
      { ...base, amountRefunded: { value: '9.95', currency: 'EUR' } },
      { ...base, id: 'tr_part', amountRefunded: { value: '2.00', currency: 'EUR' } },
    ]);
    expect(rows.map(r => r.id)).toEqual(['tr_part']);
  });
});

describe('invoiceHtml', () => {
  const inv = {
    number: 'IO-00007', seq: 7, issuedOn: '2026-12-01', paidOn: '2026-11-30',
    description: 'Inburgering Oefenen — Lezen A2 <script>', amountCents: 995, vatRate: 0.21,
    customerName: 'Ali & co', customerEmail: 'ali@example.com',
  };

  it('zet nummer, verkoper, btw-uitsplitsing en betaaldatum erop', async () => {
    const { invoiceHtml } = await import('@/lib/invoices/html');
    const html = invoiceHtml(inv);
    expect(html).toContain('IO-00007');
    expect(html).toContain('NL003205081B10');
    expect(html).toContain('77533216');
    expect(html).toContain('€ 8,22');
    expect(html).toContain('€ 1,73');
    expect(html).toContain('€ 9,95');
    expect(html).toContain('30 november 2026');
    expect(html).toContain('1 december 2026');
  });

  it('ontsnapt wat uit Mollie of het profiel komt', async () => {
    const { invoiceHtml } = await import('@/lib/invoices/html');
    const html = invoiceHtml(inv);
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).toContain('Ali &amp; co');
  });
});
