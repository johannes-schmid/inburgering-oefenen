import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { cancelDeps, cancelForUser } from '@/lib/billing/cancel';

/**
 * Self-service cancellation.
 *
 * The pricing page promises "Je kunt maandelijks opzeggen". Under the Dutch implementation of the
 * consumer directive (Wet Van Der Meer) an online subscription has to be cancellable as easily as it
 * was taken out — so this is one authenticated POST from the account page, with no e-mail, no phone
 * call and no retention interstitial. Do not add one.
 *
 * What cancelling does and does not do is in `lib/billing/cancel.ts`, shared with the admin route.
 */

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Niet ingelogd.' }, { status: 401 });
  }

  const result = await cancelForUser(cancelDeps(createAdminClient(), user.id));

  switch (result.status) {
    case 'cancelled':
      return NextResponse.json({ cancelled: result.cancelled, accessUntil: result.accessUntil, debit: result.debit });
    case 'partial':
      return NextResponse.json(
        {
          error:
            'Niet alles kon worden opgezegd. Neem contact met ons op, dan regelen wij het — je betaalt niets extra.',
          cancelled: result.cancelled,
          failed: result.failed,
        },
        { status: 502 }
      );
    case 'unavailable':
      return NextResponse.json(
        { error: 'Opzeggen lukt nu even niet. Probeer het later opnieuw of neem contact met ons op.', code: 'unavailable' },
        { status: 503 }
      );
    case 'no_subscription':
      return NextResponse.json(
        { error: 'Er staat geen actief abonnement open.', code: 'no_subscription' },
        { status: 400 }
      );
    default:
      return NextResponse.json(
        { error: 'Er staat geen abonnement open op dit account.', code: 'no_customer' },
        { status: 400 }
      );
  }
}
