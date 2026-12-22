/**
 * Alles opzeggen voor één account — gedeeld door de knop op `/dashboard/profiel`
 * (`/api/cancel-subscription`) en die in `/admin/users` (`/api/admin/cancel-subscription`).
 *
 * Opzeggen stopt elk lopend Mollie-abonnement en trekt **geen** toegang in: de lopende periode is
 * betaald, dus elke module krijgt de datum waarop de volgende incasso zou vallen als einddatum.
 *
 * De metadata wordt ook bij een gedeeltelijke mislukking geschreven: als drie van de vier
 * abonnementen gestopt zijn, is "er is niets opgezegd" het verkeerde antwoord.
 *
 * Server-only: gebruikt de Mollie-sleutel en de service role.
 */
import { Resend } from 'resend';
import type { SupabaseClient } from '@supabase/supabase-js';
import { cancelAll } from '@/lib/billing/metadata';
import { renewingModules } from '@/lib/entitlements';
import { cancelAllSubscriptions, fetchLiveSubscriptions, type SubscriptionSummary } from '@/lib/subscriptions';
import { cancellationEmail, cancellationSubject } from '@/lib/email/templates/cancellation';
import type { EmailLocale } from '@/lib/email/i18n';

type Meta = Record<string, unknown>;

type CancellationMail = {
  email?: string;
  firstName: string;
  locale: EmailLocale;
  accessUntil: string | null;
  modules: string[];
};

export type CancelDeps = {
  readUser: () => Promise<{ email?: string; meta: Meta } | null>;
  writeMeta: (meta: Meta) => Promise<boolean>;
  fetchLive: (customerId: string) => Promise<SubscriptionSummary[]>;
  cancelAll: typeof cancelAllSubscriptions;
  sendEmail: (mail: CancellationMail) => Promise<void>;
};

export type CancelResult =
  | { status: 'not_found' | 'no_customer' | 'no_subscription' | 'unavailable' }
  | { status: 'partial'; cancelled: number; failed: number }
  /** `recorded: false`: Mollie incasseert niets meer, maar de einddatum staat niet op het account. */
  | { status: 'cancelled'; cancelled: number; accessUntil: string | null; recorded: boolean };

export function mollieCustomerId(meta: Meta): string | null {
  return typeof meta.mollie_customer_id === 'string' ? meta.mollie_customer_id : null;
}

export async function cancelForUser(deps: CancelDeps): Promise<CancelResult> {
  const user = await deps.readUser();
  if (!user) return { status: 'not_found' };
  const { meta } = user;

  const customerId = mollieCustomerId(meta);
  if (!customerId) return { status: 'no_customer' };

  let live: SubscriptionSummary[];
  try {
    live = await deps.fetchLive(customerId);
  } catch (err) {
    console.error('[cancel] list failed', customerId, err instanceof Error ? err.message : err);
    return { status: 'unavailable' };
  }
  if (live.length === 0) return { status: 'no_subscription' };

  const { cancelled, failed, accessUntil } = await deps.cancelAll(customerId);
  if (cancelled.length === 0 && failed.length === 0) return { status: 'unavailable' };

  let recorded = true;
  if (cancelled.length > 0) {
    recorded = await deps.writeMeta({
      ...meta,
      subscription_canceled_at: new Date().toISOString(),
      // Een datum per module (co-terming): wat al eerder was opgezegd houdt zijn eigen datum. Zonder
      // volgende incassodatum blijft alles open — gokken kan iemand afsluiten binnen een betaalde
      // maand. Zie `cancelAll()`.
      ...cancelAll(meta, accessUntil),
    });
    await deps.sendEmail({
      email: user.email,
      firstName: typeof meta.full_name === 'string' ? meta.full_name.split(' ')[0] : '',
      locale: meta.locale === 'en' || meta.locale === 'ar' ? meta.locale : 'nl',
      accessUntil,
      modules: renewingModules(meta),
    });
  }

  if (failed.length > 0) return { status: 'partial', cancelled: cancelled.length, failed: failed.length };
  return { status: 'cancelled', cancelled: cancelled.length, accessUntil, recorded };
}

export function cancelDeps(admin: SupabaseClient, userId: string): CancelDeps {
  return {
    readUser: async () => {
      const { data } = await admin.auth.admin.getUserById(userId);
      return data?.user ? { email: data.user.email, meta: data.user.user_metadata ?? {} } : null;
    },
    writeMeta: async meta => {
      const { error } = await admin.auth.admin.updateUserById(userId, { user_metadata: meta });
      if (error) console.error('[cancel] metadata write failed', userId, error.message);
      return !error;
    },
    fetchLive: fetchLiveSubscriptions,
    cancelAll: cancelAllSubscriptions,
    sendEmail: sendCancellationEmail,
  };
}

/**
 * Gooit nooit: het abonnement is al opgezegd als dit draait, dus een storing bij Resend mag van een
 * geslaagde opzegging geen fout maken.
 */
async function sendCancellationEmail({ email, firstName, locale, accessUntil, modules }: CancellationMail): Promise<void> {
  if (!email || !process.env.RESEND_API_KEY) return;
  try {
    const baseUrl = process.env.BASE_URL || 'https://inburgeringoefenen.nl';
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'Inburgering Oefenen <support@inburgeringoefenen.nl>',
      to: email,
      subject: cancellationSubject(locale),
      html: cancellationEmail(
        { firstName, accessUntil, modules, accountUrl: `${baseUrl}/${locale}/dashboard/profiel` },
        locale
      ),
    });
    if (error) console.error('[cancel] confirmation email refused:', email, error.message);
  } catch (err) {
    console.error('[cancel] confirmation email failed:', email, (err as Error)?.message);
  }
}
