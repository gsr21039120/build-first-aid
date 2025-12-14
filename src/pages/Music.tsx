import { useState, useEffect } from 'react';
import { Music as MusicIcon, Flame, TrendingUp, Clock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SubcategorySelector } from '@/components/categories/CategorySelector';
import { MarketCard } from '@/components/markets/MarketCard';
import { BuyModal } from '@/components/modals/BuyModal';
import { BetModal } from '@/components/modals/BetModal';
import { supabase } from '@/integrations/supabase/client';
import { MusicToken, Artist } from '@/lib/types';

type MarketWithArtist = MusicToken & { artists: Artist };

const MUSIC_GENRES = {
  column1: ['trap', 'funk', 'electronic'],
  column2: ['afrobeats', 'rnb', 'pagode'],
};

const genreLabels: Record<string, string> = {
  trap: 'Trap',
  funk: 'Funk',
  electronic: 'Eletrônico',
  afrobeats: 'Afrobeats',
  rnb: 'R&B',
  pagode: 'Pagode',
};

export default function Music() {
  const [markets, setMarkets] = useState<MarketWithArtist[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState<string | null>('trap');
  const [selectedMarket, setSelectedMarket] = useState<MarketWithArtist | null>(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [betModalOpen, setBetModalOpen] = useState(false);

  useEffect(() => {
    async function fetchMarkets() {
      const { data } = await supabase
        .from('music_tokens')
        .select('*, artists(*)')
        .order('is_hot', { ascending: false })
        .order('volume_24h', { ascending: false });
      
      if (data) setMarkets(data as MarketWithArtist[]);
      setLoading(false);
    }
    fetchMarkets();
  }, []);

  const hotMarkets = markets.filter(m => m.is_hot);
  const trendingMarkets = markets.filter(m => m.is_trending);
  const newMarkets = markets.filter(m => m.is_new);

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

        {/* Genre Selector - Two Columns Layout */}
        <div className="mb-8 p-4 rounded-xl bg-card border border-border">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">GÊNEROS</h3>
          <div className="grid grid-cols-2 gap-4">
            {/* Column 1 - Trap, Funk, Eletrônico */}
            <div className="space-y-2">
              {MUSIC_GENRES.column1.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    selectedGenre === genre
                      ? 'bg-music text-primary-foreground font-semibold'
                      : 'bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                >
                  {genreLabels[genre]}
                </button>
              ))}
            </div>
            
            {/* Column 2 - Afrobeats, R&B, Pagode */}
            <div className="space-y-2">
              {MUSIC_GENRES.column2.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    selectedGenre === genre
                      ? 'bg-music text-primary-foreground font-semibold'
                      : 'bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                >
                  {genreLabels[genre]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="hot" className="mb-8">
          <TabsList className="bg-secondary border border-border">
            <TabsTrigger value="hot" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Flame className="w-4 h-4 mr-2" />
              Em Alta
            </TabsTrigger>
            <TabsTrigger value="trending" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <TrendingUp className="w-4 h-4 mr-2" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="new" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Clock className="w-4 h-4 mr-2" />
              Novos
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="hot" className="mt-6">
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-card rounded-xl h-80 animate-pulse border border-border" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(hotMarkets.length > 0 ? hotMarkets : markets).map((market) => (
                  <MarketCard
                    key={market.id}
                    market={market}
                    onBuy={(m) => { setSelectedMarket(m as MarketWithArtist); setBuyModalOpen(true); }}
                    onBet={(m) => { setSelectedMarket(m as MarketWithArtist); setBetModalOpen(true); }}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="trending" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(trendingMarkets.length > 0 ? trendingMarkets : markets).map((market) => (
                <MarketCard
                  key={market.id}
                  market={market}
                  onBuy={(m) => { setSelectedMarket(m as MarketWithArtist); setBuyModalOpen(true); }}
                  onBet={(m) => { setSelectedMarket(m as MarketWithArtist); setBetModalOpen(true); }}
                />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="new" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(newMarkets.length > 0 ? newMarkets : markets).map((market) => (
                <MarketCard
                  key={market.id}
                  market={market}
                  onBuy={(m) => { setSelectedMarket(m as MarketWithArtist); setBuyModalOpen(true); }}
                  onBet={(m) => { setSelectedMarket(m as MarketWithArtist); setBetModalOpen(true); }}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <BuyModal market={selectedMarket} open={buyModalOpen} onOpenChange={setBuyModalOpen} />
      <BetModal market={selectedMarket} open={betModalOpen} onOpenChange={setBetModalOpen} />
    </div>
  );
}
