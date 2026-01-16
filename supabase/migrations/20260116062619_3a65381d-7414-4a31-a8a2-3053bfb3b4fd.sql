-- Add fanfuel_musica_id to user_holdings
ALTER TABLE public.user_holdings
ADD COLUMN IF NOT EXISTS fanfuel_musica_id uuid REFERENCES public.fanfuel_musicas(id);

CREATE INDEX IF NOT EXISTS idx_user_holdings_fanfuel_musica_id
ON public.user_holdings(fanfuel_musica_id);

-- Add columns to transactions
ALTER TABLE public.transactions
ADD COLUMN IF NOT EXISTS fanfuel_musica_id uuid REFERENCES public.fanfuel_musicas(id);

CREATE INDEX IF NOT EXISTS idx_transactions_fanfuel_musica_id
ON public.transactions(fanfuel_musica_id);

ALTER TABLE public.transactions
ADD COLUMN IF NOT EXISTS price_per_token numeric;

ALTER TABLE public.transactions
ADD COLUMN IF NOT EXISTS type text;