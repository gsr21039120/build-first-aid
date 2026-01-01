-- ============= FANFUEL DATABASE RESTRUCTURE =============

-- 1. Create ENUMS for type safety
CREATE TYPE genero_musical AS ENUM (
  'trap_nacional', 'trap_internacional', 'funk', 'rap', 'pagode', 'piseiro', 
  'afrobeats', 'rnb', 'eletronico', 'pagodao', 'jazz', 'rock', 'hip_hop', 'outros'
);

CREATE TYPE origem_tipo AS ENUM ('nacional', 'internacional');

CREATE TYPE geracao_artista AS ENUM ('rookie', '1st_gen', '2nd_gen');

CREATE TYPE tipo_criador AS ENUM ('artista', 'produtor', 'dupla', 'grupo');

CREATE TYPE tipo_lancamento AS ENUM ('single', 'ep', 'album');

CREATE TYPE tipo_venda AS ENUM ('mercado', 'privada');

CREATE TYPE status_ativo AS ENUM ('ativo', 'inativo', 'pre_lancamento', 'encerrado');

CREATE TYPE tipo_ativo_token AS ENUM ('artista', 'musica');

-- 2. Create fanfuel_artistas table
CREATE TABLE public.fanfuel_artistas (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  spotify_id TEXT UNIQUE,
  spotify_url TEXT,
  genero_principal genero_musical DEFAULT 'trap_nacional',
  origem origem_tipo DEFAULT 'nacional',
  regiao TEXT,
  geracao geracao_artista DEFAULT '2nd_gen',
  tipo_criador tipo_criador DEFAULT 'artista',
  popularidade INTEGER DEFAULT 0 CHECK (popularidade >= 0 AND popularidade <= 100),
  seguidores INTEGER DEFAULT 0,
  generos TEXT[] DEFAULT '{}',
  imagem_url TEXT,
  bio TEXT,
  status status_ativo DEFAULT 'ativo',
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 3. Create fanfuel_musicas table
CREATE TABLE public.fanfuel_musicas (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  spotify_id TEXT UNIQUE,
  spotify_url TEXT,
  tipo_lancamento tipo_lancamento DEFAULT 'single',
  artista_principal_id UUID REFERENCES public.fanfuel_artistas(id) ON DELETE SET NULL,
  artistas_ids UUID[] DEFAULT '{}',
  artistas TEXT[] DEFAULT '{}',
  genero genero_musical DEFAULT 'trap_nacional',
  imagem_url TEXT,
  data_lancamento DATE,
  duracao_ms INTEGER,
  popularidade INTEGER DEFAULT 0 CHECK (popularidade >= 0 AND popularidade <= 100),
  isrc TEXT,
  preview_url TEXT,
  explicito BOOLEAN DEFAULT false,
  tracklist JSONB DEFAULT '[]',
  total_faixas INTEGER DEFAULT 1,
  label TEXT,
  tipo_venda tipo_venda DEFAULT 'mercado',
  is_lancamento BOOLEAN DEFAULT false,
  status status_ativo DEFAULT 'ativo',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 4. Create fanfuel_tokens table
CREATE TABLE public.fanfuel_tokens (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ativo_tipo tipo_ativo_token NOT NULL,
  ativo_id UUID NOT NULL,
  simbolo TEXT NOT NULL UNIQUE,
  nome_token TEXT NOT NULL,
  supply_total INTEGER DEFAULT 10000,
  supply_disponivel INTEGER DEFAULT 10000,
  preco_unitario NUMERIC(10,2) DEFAULT 10.00,
  revenue_share NUMERIC(5,2) DEFAULT 2.50,
  tipo_venda tipo_venda DEFAULT 'mercado',
  status status_ativo DEFAULT 'ativo',
  data_inicio TIMESTAMP WITH TIME ZONE,
  data_fim TIMESTAMP WITH TIME ZONE,
  is_hot BOOLEAN DEFAULT false,
  is_trending BOOLEAN DEFAULT false,
  is_new BOOLEAN DEFAULT true,
  volume_24h NUMERIC(12,2) DEFAULT 0,
  total_volume NUMERIC(12,2) DEFAULT 0,
  holders_count INTEGER DEFAULT 0,
  prediction_question TEXT,
  yes_odds INTEGER DEFAULT 50 CHECK (yes_odds >= 0 AND yes_odds <= 100),
  no_odds INTEGER DEFAULT 50 CHECK (no_odds >= 0 AND no_odds <= 100),
  deadline DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 5. Enable RLS
ALTER TABLE public.fanfuel_artistas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fanfuel_musicas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fanfuel_tokens ENABLE ROW LEVEL SECURITY;

-- 6. Create public read policies (anyone can view assets)
CREATE POLICY "Anyone can view artists" 
ON public.fanfuel_artistas 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can view songs" 
ON public.fanfuel_musicas 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can view tokens" 
ON public.fanfuel_tokens 
FOR SELECT 
USING (true);

-- 7. Create admin insert/update/delete policies (will be admin-only later)
-- For now, allowing service role only via Edge Functions

-- 8. Create updated_at trigger function if not exists
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- 9. Create triggers for automatic timestamp updates
CREATE TRIGGER update_fanfuel_artistas_updated_at
BEFORE UPDATE ON public.fanfuel_artistas
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_fanfuel_musicas_updated_at
BEFORE UPDATE ON public.fanfuel_musicas
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_fanfuel_tokens_updated_at
BEFORE UPDATE ON public.fanfuel_tokens
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- 10. Create indexes for performance
CREATE INDEX idx_fanfuel_artistas_genero ON public.fanfuel_artistas(genero_principal);
CREATE INDEX idx_fanfuel_artistas_origem ON public.fanfuel_artistas(origem);
CREATE INDEX idx_fanfuel_artistas_spotify_id ON public.fanfuel_artistas(spotify_id);
CREATE INDEX idx_fanfuel_artistas_popularidade ON public.fanfuel_artistas(popularidade DESC);

CREATE INDEX idx_fanfuel_musicas_genero ON public.fanfuel_musicas(genero);
CREATE INDEX idx_fanfuel_musicas_artista ON public.fanfuel_musicas(artista_principal_id);
CREATE INDEX idx_fanfuel_musicas_data ON public.fanfuel_musicas(data_lancamento DESC);
CREATE INDEX idx_fanfuel_musicas_is_lancamento ON public.fanfuel_musicas(is_lancamento);
CREATE INDEX idx_fanfuel_musicas_spotify_id ON public.fanfuel_musicas(spotify_id);

CREATE INDEX idx_fanfuel_tokens_ativo ON public.fanfuel_tokens(ativo_tipo, ativo_id);
CREATE INDEX idx_fanfuel_tokens_hot ON public.fanfuel_tokens(is_hot);
CREATE INDEX idx_fanfuel_tokens_trending ON public.fanfuel_tokens(is_trending);
CREATE INDEX idx_fanfuel_tokens_volume ON public.fanfuel_tokens(volume_24h DESC);