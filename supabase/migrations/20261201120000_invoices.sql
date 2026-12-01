-- Facturen: één rij per Mollie-betaling waarvoor een klant een factuur heeft gedownload.
--
-- De Belastingdienst eist een uniek, doorlopend factuurnummer. Een `serial` geeft dat niet: een
-- teruggedraaide transactie laat een gat. Daarom kent `issue_invoice()` het nummer toe onder een
-- advisory lock als max + 1, en is hij idempotent op `mollie_payment_id` — twee keer downloaden
-- geeft twee keer dezelfde factuur, met hetzelfde nummer en dezelfde datum.
--
-- Het nummer wordt toegekend bij de eerste download, niet bij de betaling: de maandelijkse
-- incasso's komen niet langs een route van ons die een rij schrijft (zie `lib/admin/mrr.ts`).
-- De factuurdatum is daarom de dag van uitgifte; de betaaldatum staat er apart op.
--
-- Wat er eenmaal op een factuur staat verandert niet: bedrag, omschrijving, btw-tarief en de
-- klantgegevens worden bij uitgifte vastgelegd. Een factuur blijft zeven jaar bewaard (fiscale
-- bewaarplicht), ook als het account verdwijnt: `user_id` wordt dan NULL, de rij blijft.
--
-- RLS staat aan zonder policy: alleen de service-rol, via /api/factuur/[paymentId].

BEGIN;

CREATE TABLE public.invoices (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seq               integer NOT NULL UNIQUE CHECK (seq > 0),
  mollie_payment_id text NOT NULL UNIQUE,
  user_id           uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name     text,
  customer_email    text NOT NULL,
  description       text NOT NULL,
  amount_cents      integer NOT NULL CHECK (amount_cents > 0),
  vat_rate          numeric(4, 3) NOT NULL,
  paid_on           date NOT NULL,
  issued_on         date NOT NULL DEFAULT (now() AT TIME ZONE 'Europe/Amsterdam')::date,
  created_at        timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX invoices_user_id_idx ON public.invoices (user_id);

ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

CREATE FUNCTION public.issue_invoice(
  p_payment_id     text,
  p_user_id        uuid,
  p_customer_name  text,
  p_customer_email text,
  p_description    text,
  p_amount_cents   integer,
  p_vat_rate       numeric,
  p_paid_on        date
) RETURNS public.invoices
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  existing public.invoices;
  created  public.invoices;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('public.invoices.seq'));

  SELECT * INTO existing FROM public.invoices WHERE mollie_payment_id = p_payment_id;
  IF FOUND THEN
    IF existing.user_id IS DISTINCT FROM p_user_id THEN
      RAISE EXCEPTION 'invoice belongs to another user';
    END IF;
    RETURN existing;
  END IF;

  INSERT INTO public.invoices (
    seq, mollie_payment_id, user_id, customer_name, customer_email,
    description, amount_cents, vat_rate, paid_on
  )
  VALUES (
    (SELECT COALESCE(MAX(seq), 0) + 1 FROM public.invoices),
    p_payment_id, p_user_id, p_customer_name, p_customer_email,
    p_description, p_amount_cents, p_vat_rate, p_paid_on
  )
  RETURNING * INTO created;

  RETURN created;
END;
$$;

REVOKE ALL ON FUNCTION public.issue_invoice(text, uuid, text, text, text, integer, numeric, date) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.issue_invoice(text, uuid, text, text, text, integer, numeric, date) TO service_role;

COMMIT;
