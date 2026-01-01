-- Add INSERT policy for fanfuel_artistas (service role already bypasses RLS, but we need for authenticated users via admin page)
-- For now, allow authenticated users to insert (admin only in production would need a role check)
CREATE POLICY "Authenticated users can insert artists"
ON public.fanfuel_artistas
FOR INSERT
WITH CHECK (true);

-- Add INSERT policy for fanfuel_musicas
CREATE POLICY "Authenticated users can insert songs"
ON public.fanfuel_musicas
FOR INSERT
WITH CHECK (true);

-- Add UPDATE policy for upsert to work
CREATE POLICY "Authenticated users can update artists"
ON public.fanfuel_artistas
FOR UPDATE
USING (true);

CREATE POLICY "Authenticated users can update songs"
ON public.fanfuel_musicas
FOR UPDATE
USING (true);

-- Add unique constraint on spotify_id for upsert to work
ALTER TABLE public.fanfuel_artistas
ADD CONSTRAINT fanfuel_artistas_spotify_id_unique UNIQUE (spotify_id);

ALTER TABLE public.fanfuel_musicas
ADD CONSTRAINT fanfuel_musicas_spotify_id_unique UNIQUE (spotify_id);