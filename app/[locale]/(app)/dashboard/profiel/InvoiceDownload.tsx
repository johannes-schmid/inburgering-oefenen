'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Download, Loader2, TriangleAlert } from 'lucide-react';

/**
 * Download van één factuur. Via `fetch` en niet als gewone link: de PDF wordt op aanvraag in
 * Chromium gemaakt en dat duurt een paar seconden, en een `<a download>` geeft in die tijd geen
 * enkel teken van leven. Zo staat er "Bezig…" en, als het misgaat, een foutmelding op de rij.
 */
export default function InvoiceDownload({ paymentId, label }: { paymentId: string; label: string }) {
  const t = useTranslations('portal');
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle');

  async function download() {
    setState('busy');
    try {
      const res = await fetch(`/api/factuur/${paymentId}`);
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const name = /filename="([^"]+)"/.exec(res.headers.get('Content-Disposition') ?? '')?.[1] ?? 'Factuur.pdf';
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.click();
      URL.revokeObjectURL(url);
      setState('idle');
    } catch {
      setState('error');
    }
  }

  return (
    <span className="flex items-center gap-2">
      {state === 'error' && (
        <span className="g-set-sub text-end text-[#a24000]" role="alert">
          <TriangleAlert aria-hidden className="inline size-3.5 align-[-2px]" /> {t('invoices_error')}
        </span>
      )}
      <button
        type="button"
        className="g-btn g-btn-ghost g-btn-sm"
        onClick={download}
        disabled={state === 'busy'}
        aria-busy={state === 'busy'}
        aria-label={`${t('invoices_download')}: ${label}`}
      >
        {state === 'busy'
          ? <><Loader2 className="g-spin" aria-hidden />{t('invoices_busy')}</>
          : <><Download aria-hidden />{t('invoices_download')}</>}
      </button>
    </span>
  );
}
