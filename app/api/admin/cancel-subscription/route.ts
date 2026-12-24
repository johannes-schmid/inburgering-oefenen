/**
 * Een abonnement opzeggen namens een klant, vanuit de lade in `/admin/users`.
 *
 * GET leest de lopende abonnementen live uit Mollie — de metadata van het account zegt alleen wat
 * zou moeten verlengen, niet wat er echt nog incasseert. POST zegt ze allemaal op, met precies
 * hetzelfde gevolg (en dezelfde bevestigingsmail) als wanneer de klant het zelf doet.
 */
import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin/guard';
import { cancelDeps, cancelForUser, mollieCustomerId } from '@/lib/billing/cancel';
import { previewCancel } from '@/lib/billing/running-debit';
import { createAdminClient } from '@/lib/supabase/admin';

const UNAVAILABLE = 'Mollie is niet bereikbaar. Er is niets gewijzigd; probeer het zo opnieuw.';

export async function GET(req: NextRequest) {
  const check = await requireAdmin();
  if (!check.ok) return NextResponse.json({ error: check.error }, { status: check.status });

  const userId = req.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'userId ontbreekt.' }, { status: 400 });

  const deps = cancelDeps(createAdminClient(), userId);
  const user = await deps.readUser();
  if (!user) return NextResponse.json({ error: 'Gebruiker niet gevonden.' }, { status: 404 });

  const customerId = mollieCustomerId(user.meta);
  if (!customerId) return NextResponse.json({ subscriptions: [] });
  try {
    const subscriptions = await deps.fetchLive(customerId);
    const preview = subscriptions.length > 0 ? await previewCancel(customerId, subscriptions) : null;
    return NextResponse.json({ subscriptions, preview });
  } catch (err) {
    console.error('[admin/cancel-subscription] list failed', customerId, err instanceof Error ? err.message : err);
    return NextResponse.json({ error: 'Mollie is niet bereikbaar.' }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  const check = await requireAdmin();
  if (!check.ok) return NextResponse.json({ error: check.error }, { status: check.status });

  const body = (await req.json().catch(() => null)) as { userId?: unknown } | null;
  const userId = typeof body?.userId === 'string' ? body.userId : null;
  if (!userId) return NextResponse.json({ error: 'userId ontbreekt.' }, { status: 400 });

  const result = await cancelForUser(cancelDeps(createAdminClient(), userId));
  console.info('[admin/cancel-subscription]', check.email, userId, JSON.stringify(result));

  switch (result.status) {
    case 'cancelled':
      return NextResponse.json({ accessUntil: result.accessUntil, recorded: result.recorded, debit: result.debit });
    case 'partial':
      return NextResponse.json(
        { error: `${result.failed} abonnement(en) niet opgezegd, ${result.cancelled} wel. Probeer het opnieuw of zeg op in Mollie.` },
        { status: 502 }
      );
    case 'unavailable':
      return NextResponse.json({ error: UNAVAILABLE }, { status: 503 });
    case 'not_found':
      return NextResponse.json({ error: 'Gebruiker niet gevonden.' }, { status: 404 });
    default:
      return NextResponse.json({ error: 'Er loopt geen abonnement op dit account.' }, { status: 409 });
  }
}
