CREATE TABLE public.otkup_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  ime text NOT NULL,
  telefon text NOT NULL,
  email text,
  marka text NOT NULL,
  model text NOT NULL,
  godina int NOT NULL,
  kilometraza int NOT NULL,
  snaga_kw int,
  procjena_eur int,
  napomena text
);
GRANT ALL ON public.otkup_requests TO service_role;
ALTER TABLE public.otkup_requests ENABLE ROW LEVEL SECURITY;