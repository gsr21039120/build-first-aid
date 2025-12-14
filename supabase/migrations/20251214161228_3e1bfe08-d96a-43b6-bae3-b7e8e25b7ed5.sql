-- Tabela de perfis de usuários
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  balance DECIMAL(12,2) DEFAULT 10000.00,
  total_invested DECIMAL(12,2) DEFAULT 0.00,
  total_royalties_earned DECIMAL(12,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Tabela de artistas
CREATE TABLE public.artists (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  image_url TEXT,
  cover_image_url TEXT,
  genre TEXT,
  followers TEXT,
  monthly_listeners TEXT,
  verified BOOLEAN DEFAULT false,
  bio TEXT,
  achievements TEXT[],
  social_instagram TEXT,
  social_twitter TEXT,
  social_tiktok TEXT,
  total_raised DECIMAL(12,2) DEFAULT 0,
  tracks_tokenized INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Tabela de músicas tokenizadas (markets)
CREATE TABLE public.music_tokens (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  artist_id UUID REFERENCES public.artists(id) ON DELETE CASCADE NOT NULL,
  cover_url TEXT,
  spotify_embed TEXT,
  current_price DECIMAL(8,4) DEFAULT 1.00,
  price_change_24h DECIMAL(6,2) DEFAULT 0.00,
  volume_24h DECIMAL(12,2) DEFAULT 0.00,
  total_volume DECIMAL(12,2) DEFAULT 0.00,
  holders_count INTEGER DEFAULT 0,
  yes_odds INTEGER DEFAULT 50,
  no_odds INTEGER DEFAULT 50,
  prediction_question TEXT,
  current_streams TEXT,
  target_streams TEXT,
  deadline DATE,
  royalty_yield TEXT,
  risk_level TEXT DEFAULT 'Médio',
  is_hot BOOLEAN DEFAULT false,
  is_trending BOOLEAN DEFAULT false,
  is_new BOOLEAN DEFAULT false,
  category TEXT,
  total_raised DECIMAL(12,2) DEFAULT 0.00,
  target_raise DECIMAL(12,2) DEFAULT 100000.00,
  token_price DECIMAL(10,2) DEFAULT 10.00,
  tokens_available INTEGER DEFAULT 10000,
  total_tokens INTEGER DEFAULT 10000,
  payment_frequency TEXT DEFAULT 'Mensal',
  estimated_monthly_royalty DECIMAL(8,2) DEFAULT 0.50,
  royalty_percentage INTEGER DEFAULT 15,
  spotify_plays BIGINT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Tabela de catálogos/índices
CREATE TABLE public.catalog_tokens (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  symbol TEXT NOT NULL,
  description TEXT,
  artists TEXT[],
  tracks_count INTEGER DEFAULT 0,
  aum DECIMAL(12,2) DEFAULT 0.00,
  yield TEXT,
  risk TEXT DEFAULT 'Médio',
  performance_30d TEXT,
  holders_count INTEGER DEFAULT 0,
  token_price DECIMAL(10,2) DEFAULT 100.00,
  min_investment DECIMAL(10,2) DEFAULT 100.00,
  payment_frequency TEXT DEFAULT 'Mensal',
  estimated_monthly_return DECIMAL(8,2) DEFAULT 2.00,
  total_raised DECIMAL(12,2) DEFAULT 0.00,
  target_raise DECIMAL(12,2) DEFAULT 1000000.00,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Tabela de posições/holdings do usuário
CREATE TABLE public.user_holdings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  token_type TEXT NOT NULL CHECK (token_type IN ('music', 'catalog', 'bet')),
  music_token_id UUID REFERENCES public.music_tokens(id) ON DELETE CASCADE,
  catalog_token_id UUID REFERENCES public.catalog_tokens(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  purchase_price DECIMAL(10,2) NOT NULL,
  bet_side TEXT CHECK (bet_side IN ('yes', 'no', NULL)),
  bet_amount DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Tabela de transações
CREATE TABLE public.transactions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('buy', 'sell', 'bet', 'royalty')),
  token_type TEXT NOT NULL CHECK (token_type IN ('music', 'catalog', 'bet')),
  music_token_id UUID REFERENCES public.music_tokens(id) ON DELETE SET NULL,
  catalog_token_id UUID REFERENCES public.catalog_tokens(id) ON DELETE SET NULL,
  amount DECIMAL(12,2) NOT NULL,
  quantity INTEGER DEFAULT 1,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.music_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_holdings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Artists policies (público para leitura)
CREATE POLICY "Anyone can view artists" ON public.artists FOR SELECT USING (true);

-- Music tokens policies (público para leitura)
CREATE POLICY "Anyone can view music tokens" ON public.music_tokens FOR SELECT USING (true);

-- Catalog tokens policies (público para leitura)
CREATE POLICY "Anyone can view catalog tokens" ON public.catalog_tokens FOR SELECT USING (true);

-- User holdings policies
CREATE POLICY "Users can view their own holdings" ON public.user_holdings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own holdings" ON public.user_holdings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own holdings" ON public.user_holdings FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own holdings" ON public.user_holdings FOR DELETE USING (auth.uid() = user_id);

-- Transactions policies
CREATE POLICY "Users can view their own transactions" ON public.transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own transactions" ON public.transactions FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Trigger para criar perfil automaticamente
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, balance)
  VALUES (NEW.id, NEW.raw_user_meta_data ->> 'display_name', 10000.00);
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();