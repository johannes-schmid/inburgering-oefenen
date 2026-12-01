/**
 * De factuur van één Mollie-betaling als PDF — `GET /api/factuur/[paymentId]`.
 *
 * De poort is de sessie plus eigendom: de betaling moet bij de Mollie-klant van dít account horen
 * (`issueInvoice`). Alles wat daar niet door komt is een 404, ook een bestaande betaling van een
 * ander, zodat een geraden id niets prijsgeeft.
 *
 * Dezelfde Chromium als de gids- en tekstboekje-PDF, maar zonder pagina-URL: de HTML gaat via
 * `setContent()` rechtstreeks naar binnen (`lib/invoices/html.ts`), dus er bestaat geen publieke
 * plek waar een factuur te zien is.
 */
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { issueInvoice } from '@/lib/invoices/server';
import { invoiceHtml } from '@/lib/invoices/html';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

async function launch() {
  const puppeteer = (await import('puppeteer-core')).default;
  if (process.env.VERCEL) {
    const chromium = (await import('@sparticuz/chromium')).default;
    return puppeteer.launch({
      args: await puppeteer.defaultArgs({ args: chromium.args, headless: 'shell' }),
      executablePath: await chromium.executablePath(),
      headless: 'shell',
    });
  }
  return puppeteer.launch({
    executablePath:
      process.env.PDF_CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });
}

export async function GET(req: Request, { params }: { params: Promise<{ paymentId: string }> }) {
  const { paymentId } = await params;
  if (!/^tr_[A-Za-z0-9]+$/.test(paymentId)) return new NextResponse('Not found', { status: 404 });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.redirect(new URL('/nl/login?next=/dashboard/profiel', new URL(req.url).origin));
  }

  const meta = user.user_metadata ?? {};
  const customerId = typeof meta.mollie_customer_id === 'string' ? meta.mollie_customer_id : null;
  if (!customerId || !user.email) return new NextResponse('Not found', { status: 404 });

  const name = typeof meta.full_name === 'string' && meta.full_name.trim() ? meta.full_name.trim() : null;
  const invoice = await issueInvoice({
    userId: user.id,
    customerId,
    paymentId,
    customerName: name,
    customerEmail: user.email,
  });
  if (!invoice) return new NextResponse('Not found', { status: 404 });

  let browser: Awaited<ReturnType<typeof launch>>;
  try {
    browser = await launch();
  } catch (err) {
    console.error('factuur: Chromium start niet', err);
    return new NextResponse('PDF unavailable', { status: 500 });
  }
  try {
    const page = await browser.newPage();
    await page.setContent(invoiceHtml(invoice), { waitUntil: 'load', timeout: 30_000 });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true });
    return new NextResponse(Buffer.from(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Factuur-${invoice.number}.pdf"`,
        'Cache-Control': 'private, no-store',
      },
    });
  } finally {
    await browser.close();
  }
}
