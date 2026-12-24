'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import type { CancelPreview, DebitOutcome } from '@/lib/billing/running-debit';
import type { SubscriptionSummary } from '@/lib/subscriptions';

/**
 * Het lopende abonnement in de gebruikerslade, live uit Mollie, met de knop om het op te zeggen.
 *
 * Eén bevestiging in de lade zelf: die noemt de klant, de datum waarop de toegang stopt en dat er
 * een mail uitgaat, want alle drie zijn na de klik niet meer terug te draaien.
 */

type State =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; subscriptions: SubscriptionSummary[]; preview: CancelPreview | null }
  | { kind: 'done'; accessUntil: string | null; recorded: boolean; debit: DebitOutcome };

const DEBIT_LINE: Record<DebitOutcome, string> = {
  none: 'Er wordt niets meer afgeschreven.',
  running: 'De lopende afschrijving gaat nog door. Daarna wordt er niets meer afgeschreven.',
  change_pending: 'Alleen de afschrijving voor de laatste wijziging loopt nog.',
  unknown: 'Mollie gaf de lopende betalingen niet terug. Een afschrijving die al liep, gaat nog door.',
};

/** `2027-01-10` → `10 januari 2027`, zonder tijdzoneverschuiving. */
function fmtDay(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('nl-NL', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

function fmtAmount(cents: number): string {
  return `€${(cents / 100).toFixed(2).replace('.', ',')}`;
}

export default function SubscriptionPanel({ userId, email }: { userId: string; email: string }) {
  const router = useRouter();
  const [state, setState] = useState<State>({ kind: 'loading' });
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (): Promise<State> => {
    try {
      const res = await fetch(`/api/admin/cancel-subscription?userId=${encodeURIComponent(userId)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return { kind: 'ready', subscriptions: json.subscriptions, preview: json.preview ?? null };
    } catch (err) {
      return { kind: 'error', message: (err instanceof Error && err.message) || 'Laden is niet gelukt.' };
    }
  }, [userId]);

  useEffect(() => {
    let stale = false;
    load().then(next => { if (!stale) setState(next); });
    return () => { stale = true; };
  }, [load]);

  async function cancel() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/cancel-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setState({ kind: 'done', accessUntil: json.accessUntil, recorded: json.recorded, debit: json.debit });
    } catch (err) {
      setError((err instanceof Error && err.message) || 'Opzeggen is niet gelukt.');
      setState(await load());
    } finally {
      setBusy(false);
      setConfirming(false);
      router.refresh();
    }
  }

  if (state.kind === 'loading') {
    return <p className="text-sm text-on-surface-variant" role="status">Abonnement ophalen…</p>;
  }

  if (state.kind === 'done') {
    return (
      <div className="rounded-xl p-3 bg-surface-container-low space-y-1" role="status">
        <p className="text-sm font-semibold text-on-surface">Abonnement opgezegd</p>
        <p className="text-xs text-on-surface-variant">
          {DEBIT_LINE[state.debit]}
          {state.recorded && state.accessUntil && ` De toegang loopt tot ${fmtDay(state.accessUntil)}.`}
        </p>
        {!state.recorded && (
          <p className="text-xs text-error">
            De einddatum kon niet op het account worden gezet. De modules blijven open tot dat is hersteld.
          </p>
        )}
      </div>
    );
  }

  const live = state.kind === 'ready' ? state.subscriptions : [];
  const preview = state.kind === 'ready' ? state.preview : null;
  const until = preview?.accessUntil;

  return (
    <div className="space-y-2">
      {state.kind === 'error' ? (
        <div className="flex items-center justify-between gap-3 rounded-xl p-3 bg-surface-container-low">
          <p className="text-sm text-on-surface" role="alert">{state.message}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={async () => { setState({ kind: 'loading' }); setState(await load()); }}
          >
            Opnieuw laden
          </Button>
        </div>
      ) : live.length === 0 ? (
        <p className="text-sm text-on-surface-variant">Geen lopend abonnement bij Mollie.</p>
      ) : (
        <div className="rounded-xl p-3 bg-surface-container-low space-y-3">
          {live.map(s => (
            <div key={s.id}>
              <p className="text-sm font-semibold text-on-surface tabular-nums">{fmtAmount(s.amountCents)} per maand</p>
              <p className="text-xs text-on-surface-variant">{s.description}</p>
              <p className="text-xs text-on-surface-variant">
                {s.nextPaymentDate ? `Volgende incasso: ${fmtDay(s.nextPaymentDate)}` : 'Geen volgende incasso bekend'}
              </p>
            </div>
          ))}

          {confirming ? (
            <div className="space-y-2.5">
              <p className="text-sm text-on-surface">
                Abonnement van <span className="font-semibold break-all">{email}</span> opzeggen?{' '}
                {until ? `De toegang loopt tot ${fmtDay(until)}.` : 'De modules blijven open.'}{' '}
                {preview?.debitRunning && 'Er loopt al een afschrijving voor de volgende maand; die gaat nog door. '}
                De klant krijgt een
                bevestiging per e-mail.
              </p>
              <div className="flex gap-2">
                <Button variant="destructive" onClick={cancel} disabled={busy}>
                  {busy ? 'Bezig met opzeggen…' : 'Ja, opzeggen'}
                </Button>
                <Button variant="ghost" onClick={() => setConfirming(false)} disabled={busy}>
                  Behouden
                </Button>
              </div>
            </div>
          ) : (
            <Button variant="destructive" onClick={() => { setError(null); setConfirming(true); }}>
              Abonnement opzeggen
            </Button>
          )}
        </div>
      )}
      {error && <p className="text-xs text-error" role="alert">{error}</p>}
    </div>
  );
}
