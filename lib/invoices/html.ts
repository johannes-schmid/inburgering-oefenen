/**
 * De factuur als losse HTML, die `/api/factuur/[paymentId]` in Chromium tot een PDF print.
 *
 * Bewust een string en geen pagina: een route die een factuur toont zou een tweede poort nodig
 * hebben (Chromium heeft geen sessie), en een factuur hoort nergens als URL te bestaan. De route
 * controleert sessie en eigendom en geeft deze HTML rechtstreeks aan `page.setContent()`.
 *
 * Kopjes in het Nederlands met de Engelse vertaling eronder: een groot deel van de kopers leest
 * Engels en dient de factuur in bij een werkgever. De inhoud zelf is Nederlands.
 */
import { vatBreakdown } from './core';
import type { IssuedInvoice } from './server';

export const SELLER = {
  name: 'Samen Sterk in Taal',
  tradeName: 'Inburgering Oefenen',
  street: 'van Naeltwijckstraat 13',
  city: '2274 NV Voorburg',
  country: 'Nederland',
  kvk: '77533216',
  vat: 'NL003205081B10',
  email: 'contact@inburgeringoefenen.nl',
  web: 'inburgeringoefenen.nl',
} as const;

const MONTHS = [
  'januari', 'februari', 'maart', 'april', 'mei', 'juni',
  'juli', 'augustus', 'september', 'oktober', 'november', 'december',
];

function date(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

function money(cents: number): string {
  return `€ ${(cents / 100).toFixed(2).replace('.', ',')}`;
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function label(nl: string, en: string): string {
  return `<span class="l">${nl}<i>${en}</i></span>`;
}

export function invoiceHtml(inv: IssuedInvoice): string {
  const { exclCents, vatCents, totalCents } = vatBreakdown(inv.amountCents, inv.vatRate);
  const pct = `${Math.round(inv.vatRate * 100)}%`;

  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<title>Factuur ${esc(inv.number)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;800&family=Public+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 22mm 20mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 10pt/1.55 'Public Sans', system-ui, sans-serif; color: #1a1c20; }
  h1, .brand, .total b { font-family: 'Manrope', system-ui, sans-serif; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; }
  .brand { font-weight: 800; font-size: 15pt; color: #002b6d; letter-spacing: -0.01em; }
  .brand small { display: block; font: 400 9pt 'Public Sans', sans-serif; color: #5b6170; letter-spacing: 0; }
  h1 { margin: 0; font-size: 22pt; font-weight: 800; color: #002b6d; letter-spacing: -0.02em; text-align: right; }
  h1 i { display: block; font: 400 9pt 'Public Sans', sans-serif; color: #5b6170; letter-spacing: 0; }
  .l { display: block; font-size: 8pt; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: #5b6170; }
  .l i { font-style: normal; font-weight: 400; text-transform: none; letter-spacing: 0; margin-inline-start: 6px; }
  .parties { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 36px 0 28px; }
  .meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding: 14px 16px; background: #f2f4f8; border-radius: 8px; }
  .meta b { font-weight: 600; font-variant-numeric: tabular-nums; }
  table { width: 100%; border-collapse: collapse; margin-top: 28px; font-variant-numeric: tabular-nums; }
  th { text-align: start; padding: 0 0 8px; }
  th.n, td.n { text-align: end; white-space: nowrap; }
  td { padding: 12px 0; vertical-align: top; }
  tbody td { background: linear-gradient(#e4e7ee, #e4e7ee) bottom / 100% 1px no-repeat; }
  .sums { margin-inline-start: auto; width: 55%; margin-top: 12px; font-variant-numeric: tabular-nums; }
  .sums div { display: flex; justify-content: space-between; padding: 4px 0; }
  .total { margin-top: 6px; padding: 10px 12px !important; background: #002b6d; color: #fff; border-radius: 8px; }
  .total .l, .total .l i { color: #c9d4ea; }
  .total b { font-size: 13pt; }
  .paid { margin-top: 22px; padding: 10px 12px; background: #e7f2ec; color: #1f5c44; border-radius: 8px; font-weight: 600; }
  .paid span { font-weight: 400; }
  footer { margin-top: 40px; font-size: 8.5pt; color: #5b6170; }
</style>
</head>
<body>
  <div class="top">
    <div class="brand">${esc(SELLER.tradeName)}<small>${esc(SELLER.name)}</small></div>
    <h1>Factuur<i>Invoice</i></h1>
  </div>

  <div class="parties">
    <div>
      ${label('Van', 'From')}
      ${esc(SELLER.name)}<br>
      ${esc(SELLER.street)}<br>
      ${esc(SELLER.city)}<br>
      ${esc(SELLER.country)}<br>
      KvK ${esc(SELLER.kvk)} · btw ${esc(SELLER.vat)}
    </div>
    <div>
      ${label('Aan', 'To')}
      ${inv.customerName ? `${esc(inv.customerName)}<br>` : ''}
      ${esc(inv.customerEmail)}
    </div>
  </div>

  <div class="meta">
    <div>${label('Factuurnummer', 'Invoice no.')}<b>${esc(inv.number)}</b></div>
    <div>${label('Factuurdatum', 'Invoice date')}<b>${date(inv.issuedOn)}</b></div>
    <div>${label('Betaald op', 'Paid on')}<b>${date(inv.paidOn)}</b></div>
  </div>

  <table>
    <thead>
      <tr>
        <th>${label('Omschrijving', 'Description')}</th>
        <th class="n">${label('Btw', 'VAT')}</th>
        <th class="n">${label('Bedrag excl. btw', 'Excl. VAT')}</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>${esc(inv.description)}<br><span style="color:#5b6170">Online oefenabonnement · Online practice subscription</span></td>
        <td class="n">${pct}</td>
        <td class="n">${money(exclCents)}</td>
      </tr>
    </tbody>
  </table>

  <div class="sums">
    <div>${label('Subtotaal', 'Subtotal')}<span>${money(exclCents)}</span></div>
    <div>${label(`Btw ${pct}`, `VAT ${pct}`)}<span>${money(vatCents)}</span></div>
    <div class="total">${label('Totaal', 'Total')}<b>${money(totalCents)}</b></div>
  </div>

  <div class="paid">Voldaan op ${date(inv.paidOn)} <span>· Paid in full, nothing left to pay</span></div>

  <footer>
    ${esc(SELLER.tradeName)} is een handelsnaam van ${esc(SELLER.name)}. Vragen over deze factuur:
    ${esc(SELLER.email)} · ${esc(SELLER.web)}
  </footer>
</body>
</html>`;
}
