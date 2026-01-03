import { useState, useEffect } from 'react';
import { Music as MusicIcon, Flame, TrendingUp, Clock, Star, Lock, ShoppingBag, Coins } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BuyModal } from '@/components/modals/BuyModal';
import { BetModal } from '@/components/modals/BetModal';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate, Link } from 'react-router-dom';
import { FFIcon } from '@/components/ff/FFIcon';

// Map of MC/DJ prefixes to full names
const ARTIST_NAME_CORRECTIONS: Record<string, string> = {
  'MC GP': 'GP',
  'Raffa': 'Raffa Moreira',
  'Fab': 'Fab Godamn',
  'Jovem': 'Jovem Dex',
  'Tasha': 'Tasha & Tracie',
  'LPT': 'LPT Zlatan',
  'Major': 'Major RD',
  'Derek': 'Derek',
  'Yunk': 'Yunk Vino',
  'Matuê': 'Matuê',
  'Veigh': 'Veigh',
};

// Helper to get the correct display name for an artist
const getDisplayName = (fullName: string) => {
  // Check if we have a correction for this name
  const corrected = ARTIST_NAME_CORRECTIONS[fullName];
  if (corrected) return corrected;
  
  // For names starting with MC, DJ, etc - get the actual name part
  const parts = fullName.split(' ');
  if (parts.length > 1 && ['MC', 'DJ', 'MC,'].includes(parts[0])) {
    return parts.slice(1).join(' ');
  }
  
  // Otherwise return first name
  return parts[0];
};

interface FanFuelMusica {
  id: string;
  nome: string;
  spotify_id: string | null;
  spotify_url: string | null;
  tipo_lancamento: string | null;
  artistas: string[] | null;
  genero: string | null;
  data_lancamento: string | null;
  popularidade: number | null;
  total_faixas: number | null;
  imagem_url: string | null;
  label: string | null;
  status: string | null;
  is_lancamento: boolean | null;
  tipo_venda: string | null;
  created_at: string;
}

interface FanFuelArtist {
  id: string;
  nome: string;
  imagem_url: string | null;
  popularidade: number | null;
  verified: boolean | null;
}

const MUSIC_GENRES = {
  column1: ['trap_nacional', 'funk', 'eletronico'],
  column2: ['afrobeats', 'rnb', 'pagode'],
};

const genreLabels: Record<string, string> = {
  trap_nacional: 'Trap Nacional',
  trap_internacional: 'Trap Internacional',
  trap: 'Trap',
  funk: 'Funk',
  eletronico: 'Eletrônico',
  afrobeats: 'Afrobeats',
  rnb: 'R&B',
  pagode: 'Pagode',
  rap: 'Rap',
  piseiro: 'Piseiro',
  pagodao: 'Pagodão',
  jazz: 'Jazz',
  rock: 'Rock',
  hip_hop: 'Hip Hop',
};

const YEARS = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'];

export default function Music() {
  const navigate = useNavigate();
  const [musicas, setMusicas] = useState<FanFuelMusica[]>([]);
  const [featuredArtists, setFeaturedArtists] = useState<FanFuelArtist[]>([]);
  const [artistsMap, setArtistsMap] = useState<Record<string, FanFuelArtist>>({});
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedMusica, setSelectedMusica] = useState<FanFuelMusica | null>(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [betModalOpen, setBetModalOpen] = useState(false);

  useEffect(() => {
    async function fetchData() {
      // Fetch all artists to build a map for quick lookup
      const { data: allArtists } = await supabase
        .from('fanfuel_artistas')
        .select('id, nome, imagem_url, popularidade, verified')
        .eq('status', 'ativo');
      
      if (allArtists) {
        const map: Record<string, FanFuelArtist> = {};
        allArtists.forEach(artist => {
          map[artist.nome.toLowerCase()] = artist;
        });
        setArtistsMap(map);
        setFeaturedArtists(allArtists.sort((a, b) => (b.popularidade || 0) - (a.popularidade || 0)).slice(0, 10));
      }

      // Fetch musics
      const { data: musicData } = await supabase
        .from('fanfuel_musicas')
        .select('*')
        .eq('status', 'ativo')
        .order('popularidade', { ascending: false });
      
      if (musicData) setMusicas(musicData);
      setLoading(false);
    }
    fetchData();
  }, []);

  // Filter musics
  const filteredMusicas = musicas.filter(m => {
    if (selectedGenre && m.genero !== selectedGenre) return false;
    // Year filter: if year is selected, music must have a release date that starts with that year
    if (selectedYear) {
      if (!m.data_lancamento) return false;
      if (!m.data_lancamento.startsWith(selectedYear)) return false;
    }
    if (selectedType && m.tipo_lancamento !== selectedType) return false;
    return true;
  });

  const hotMusicas = filteredMusicas.filter(m => m.popularidade && m.popularidade >= 70);
  const trendingMusicas = filteredMusicas.filter(m => m.is_lancamento);
  const newMusicas = filteredMusicas.filter(m => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 30);
    return new Date(m.created_at) > sevenDaysAgo;
  });

  const handleBuy = (musica: FanFuelMusica) => {
    setSelectedMusica(musica);
    setBuyModalOpen(true);
  };

  const handleBet = (musica: FanFuelMusica) => {
    setSelectedMusica(musica);
    setBetModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-music flex items-center justify-center">
              <MusicIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Música</h1>
              <p className="text-muted-foreground">Invista em direitos autorais e royalties musicais</p>
            </div>
          </div>
        </div>

        {/* Featured Artists Section */}
        {featuredArtists.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Artistas em Destaque</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {featuredArtists.map((artist) => (
                <Link 
                  key={artist.id} 
                  to={`/artist/${artist.id}`}
                  className="flex-shrink-0 group"
                >
                  <div className="w-24 flex flex-col items-center gap-2">
                    <div className="relative">
                      {artist.imagem_url ? (
                        <img 
                          src={artist.imagem_url} 
                          alt={artist.nome}
                          className="w-20 h-20 rounded-full object-cover border-2 border-primary/30 group-hover:border-primary transition-colors"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-2xl font-bold text-primary-foreground">
                          {artist.nome[0]}
                        </div>
                      )}
                      {artist.verified && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-foreground text-center truncate w-full">{artist.nome}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Filters Section */}
        <div className="mb-8 p-4 rounded-xl bg-card border border-border">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Genre Filter */}
            <div className="flex-1 min-w-[200px]">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">GÊNERO</h3>
              <Select value={selectedGenre || 'all'} onValueChange={(v) => setSelectedGenre(v === 'all' ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os gêneros" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os gêneros</SelectItem>
                  {[...MUSIC_GENRES.column1, ...MUSIC_GENRES.column2].map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genreLabels[genre] || genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Year Filter */}
            <div className="flex-1 min-w-[150px]">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">ANO</h3>
              <Select value={selectedYear || 'all'} onValueChange={(v) => setSelectedYear(v === 'all' ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os anos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os anos</SelectItem>
                  {YEARS.map((year) => (
                    <SelectItem key={year} value={year}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Type Filter */}
            <div className="flex-1 min-w-[150px]">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">TIPO</h3>
              <Select value={selectedType || 'all'} onValueChange={(v) => setSelectedType(v === 'all' ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os tipos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="album">Álbum</SelectItem>
                  <SelectItem value="ep">EP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="hot" className="mb-8">
          <TabsList className="bg-secondary border border-border">
            <TabsTrigger value="hot" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Flame className="w-4 h-4 mr-2" />
              Em Alta ({hotMusicas.length})
            </TabsTrigger>
            <TabsTrigger value="trending" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <TrendingUp className="w-4 h-4 mr-2" />
              Lançamentos ({trendingMusicas.length})
            </TabsTrigger>
            <TabsTrigger value="new" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Clock className="w-4 h-4 mr-2" />
              Novos ({newMusicas.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="hot" className="mt-6">
            <MusicGrid 
              musicas={hotMusicas.length > 0 ? hotMusicas : filteredMusicas} 
              onBuy={handleBuy} 
              onBet={handleBet}
              loading={loading}
              artistsMap={artistsMap}
            />
          </TabsContent>
          
          <TabsContent value="trending" className="mt-6">
            <MusicGrid 
              musicas={trendingMusicas.length > 0 ? trendingMusicas : filteredMusicas} 
              onBuy={handleBuy} 
              onBet={handleBet}
              loading={loading}
              artistsMap={artistsMap}
            />
          </TabsContent>
          
          <TabsContent value="new" className="mt-6">
            <MusicGrid 
              musicas={newMusicas.length > 0 ? newMusicas : filteredMusicas} 
              onBuy={handleBuy} 
              onBet={handleBet}
              loading={loading}
              artistsMap={artistsMap}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Modals - Convert to compatible format */}
      <BuyModal 
        market={selectedMusica ? {
          id: selectedMusica.id,
          title: selectedMusica.nome,
          cover_url: selectedMusica.imagem_url,
          token_price: 15,
          tokens_available: 1000,
          total_tokens: 10000,
          artist_id: '',
          artists: { name: selectedMusica.artistas?.[0] || 'Artista' } as any
        } as any : null} 
        open={buyModalOpen} 
        onOpenChange={setBuyModalOpen} 
      />
      <BetModal 
        market={selectedMusica ? {
          id: selectedMusica.id,
          title: selectedMusica.nome,
          cover_url: selectedMusica.imagem_url,
          prediction_question: `${selectedMusica.nome} vai atingir 1M de streams?`,
          yes_odds: 60,
          no_odds: 40,
          artist_id: '',
          artists: { name: selectedMusica.artistas?.[0] || 'Artista' } as any
        } as any : null} 
        open={betModalOpen} 
        onOpenChange={setBetModalOpen} 
      />
    </div>
  );
}

interface MusicGridProps {
  musicas: FanFuelMusica[];
  onBuy: (m: FanFuelMusica) => void;
  onBet: (m: FanFuelMusica) => void;
  loading: boolean;
  artistsMap: Record<string, FanFuelArtist>;
}

function MusicGrid({ musicas, onBuy, onBet, loading, artistsMap }: MusicGridProps) {
  if (loading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-card rounded-xl h-80 animate-pulse border border-border" />
        ))}
      </div>
    );
  }

  if (musicas.length === 0) {
    return (
      <div className="text-center py-12">
        <MusicIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Nenhuma música encontrada</h3>
        <p className="text-muted-foreground">Ajuste os filtros ou importe dados pela página /admin/import</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {musicas.map((musica) => (
        <MusicCard key={musica.id} musica={musica} onBuy={onBuy} onBet={onBet} artistsMap={artistsMap} />
      ))}
    </div>
  );
}

interface MusicCardProps {
  musica: FanFuelMusica;
  onBuy: (m: FanFuelMusica) => void;
  onBet: (m: FanFuelMusica) => void;
  artistsMap: Record<string, FanFuelArtist>;
}

function MusicCard({ musica, onBuy, onBet, artistsMap }: MusicCardProps) {
  const isPrivateSale = musica.tipo_venda === 'privada';
  
  // Find artist info from the map
  const mainArtistName = musica.artistas?.[0] || '';
  const artistInfo = artistsMap[mainArtistName.toLowerCase()];

  return (
    <Card className="overflow-hidden hover:border-primary/40 transition-all group">
      <CardContent className="p-0">
        {/* Badges */}
        <div className="flex items-center gap-2 px-4 pt-3 flex-wrap">
          {musica.popularidade && musica.popularidade >= 70 && (
            <Badge variant="outline" className="bg-orange-500/20 text-orange-400 border-orange-500/30 gap-1">
              <FFIcon size="xs" />
              HOT
            </Badge>
          )}
          {musica.is_lancamento && (
            <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
              NOVO
            </Badge>
          )}
          {isPrivateSale && (
            <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30">
              <Lock className="w-3 h-3 mr-1" />
              Privada
            </Badge>
          )}
          <Badge variant="secondary" className="ml-auto text-xs capitalize">
            {musica.tipo_lancamento}
          </Badge>
        </div>

        {/* Cover + Artist Photo + Info */}
        <div className="flex items-center gap-3 p-4">
          {/* Album Cover */}
          <div className="relative">
            {musica.imagem_url ? (
              <img 
                src={musica.imagem_url} 
                alt={musica.nome}
                className="w-16 h-16 rounded-xl object-cover shadow-lg"
              />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-lg">
                {musica.nome[0]}
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            {/* Artist name with photo - only first name */}
            <div className="flex items-center gap-2 mb-1">
              {artistInfo?.imagem_url ? (
                <img 
                  src={artistInfo.imagem_url} 
                  alt={mainArtistName}
                  className="w-6 h-6 rounded-full object-cover border border-primary/30"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center text-xs font-bold text-primary-foreground">
                  {mainArtistName[0] || '?'}
                </div>
              )}
              <p className="text-muted-foreground text-sm truncate flex items-center gap-1">
                {musica.artistas?.map(a => getDisplayName(a)).join(', ') || 'Artista'}
                {artistInfo?.verified && (
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-blue-500 rounded-full text-[10px] text-white">✓</span>
                )}
              </p>
            </div>
            <h3 className="text-foreground font-bold truncate">{musica.nome}</h3>
            <p className="text-xs text-muted-foreground capitalize">
              {genreLabels[musica.genero || ''] || musica.genero}
            </p>
          </div>

          <div className="text-right">
            <p className="text-lg font-bold text-primary">{musica.popularidade || 0}</p>
            <p className="text-muted-foreground text-xs">Pop.</p>
          </div>
        </div>

        {/* Price Info */}
        <div className="px-4 pb-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Preço:</span>
            <span className="text-foreground font-bold">R$ 15,00/token</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-muted-foreground">Revenue Share:</span>
            <span className="text-primary font-bold">2.5%</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 px-4 pb-3">
          {isPrivateSale ? (
            <Button
              variant="outline"
              size="sm"
              className="col-span-2 bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20"
            >
              <Lock className="w-4 h-4 mr-2" />
              Venda Privada - Entrar na Lista
            </Button>
          ) : (
            <>
              <Button
                onClick={(e) => { e.preventDefault(); onBuy(musica); }}
                size="sm"
              >
                🎵 Investir
              </Button>
              <Button
                onClick={(e) => { e.preventDefault(); onBet(musica); }}
                variant="secondary"
                size="sm"
              >
                📊 Apostar
              </Button>
            </>
          )}
        </div>

        {/* Store and Stake Links */}
        <div className="grid grid-cols-2 gap-2 px-4 pb-3">
          <Link to="/store" className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              <ShoppingBag className="w-4 h-4 mr-1" />
              Store
            </Button>
          </Link>
          <Link to="/stake" className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              <Coins className="w-4 h-4 mr-1" />
              Stake
            </Button>
          </Link>
        </div>

        {/* Footer */}
        <div className="bg-secondary/50 px-4 py-3 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {musica.total_faixas} {musica.total_faixas === 1 ? 'faixa' : 'faixas'}
          </span>
          <span className="text-muted-foreground">
            {musica.data_lancamento ? new Date(musica.data_lancamento).toLocaleDateString('pt-BR') : 'Em breve'}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
