import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Music, Trophy, Film, Gamepad2, BookOpen, TrendingUp, Flame, ArrowRight, Zap, Shield, Coins, Clock, Calendar, Download } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FFTokenDisplay } from '@/components/ff/FFTokenBadge';
import { CategorySelector } from '@/components/categories/CategorySelector';
import { MarketCard } from '@/components/markets/MarketCard';
import { BuyModal } from '@/components/modals/BuyModal';
import { BetModal } from '@/components/modals/BetModal';
import { supabase } from '@/integrations/supabase/client';
import { MusicToken, Artist, AssetCategory, CATEGORY_CONFIG } from '@/lib/types';
import { formatNumber, formatCurrency, formatCurrencyNoDecimals } from '@/lib/formatters';
type MarketWithArtist = MusicToken & {
  artists: Artist;
};
const upcomingReleases = [{
  id: 1,
  title: 'MR (Album)',
  artist: 'YUNK VINO',
  type: 'Álbum',
  category: 'trap',
  imageUrl: 'https://i.scdn.co/image/ab6761610000e5eb8e3d8d42a49d9cdc84ad0bfb'
}, {
  id: 2,
  title: 'TURNÊ 10 ANOS',
  artist: 'RECAYD MOB',
  type: 'Bilheteria',
  category: 'trap',
  imageUrl: 'https://i.scdn.co/image/ab6761610000e5eb5e0f7bea0c7a3c5e8d4f2a1b'
}, {
  id: 3,
  title: 'CATÁLOGO DEREK',
  artist: 'DEREK',
  type: 'Catálogo',
  category: 'trap',
  imageUrl: '/covers/paparazzi.jpg'
}];
const categoryIcons = {
  music: Music,
  sports: Trophy,
  cinema: Film,
  games: Gamepad2,
  literature: BookOpen
};
export default function Index() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [markets, setMarkets] = useState<MarketWithArtist[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory | null>(null);
  const [selectedMarket, setSelectedMarket] = useState<MarketWithArtist | null>(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [betModalOpen, setBetModalOpen] = useState(false);
  useEffect(() => {
    async function fetchMarkets() {
      const {
        data
      } = await supabase.from('music_tokens').select('*, artists(*)').order('is_hot', {
        ascending: false
      }).order('volume_24h', {
        ascending: false
      });
      if (data) setMarkets(data as MarketWithArtist[]);
      setLoading(false);
    }
    fetchMarkets();
  }, []);
  const stats = {
    totalAssets: markets.length + 24,
    // Including other categories (simulated)
    totalInvestors: markets.reduce((acc, m) => acc + m.holders_count, 0) + 5420,
    totalVolume: markets.reduce((acc, m) => acc + m.total_volume, 0) + 2500000,
    ffTokenBRL: 28.00,
    ffTokenBRLTrend: 24.5,
    ffTokenUSD: 5.18,
    ffTokenUSDTrend: 5
  };
  return <div className="min-h-screen bg-background">
      {/* Botão de Download Temporário */}
      <div className="bg-primary/10 border-b border-primary/30 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-sm text-foreground">📦 Export JSON da plataforma disponível para download</span>
          <a 
            href="/data/fanfuel_platform_export.json" 
            download="fanfuel_platform_export.json"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" />
            Baixar JSON
          </a>
        </div>
      </div>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary via-card to-secondary border border-border p-8 md:p-12">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-primary opacity-10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent opacity-10 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 text-accent-foreground">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <Flame className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-primary text-sm font-medium">Powered by FF Token</span>
              </div>
              
              <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">
                Acredite na <span className="text-gradient">Arte</span>
              </h1>
              
              <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-2xl">
                Música, Esportes, Cinema, Games e Literatura. 
                Compre frações de ativos, aposte em resultados e ganhe com o sucesso dos seus favoritos.
              </p>

              {/* Category Quick Access */}
              <div className="flex flex-wrap gap-3 mb-8">
                {CATEGORY_CONFIG.map(cat => {
                const Icon = categoryIcons[cat.id];
                return <Link key={cat.id} to={`/${cat.id}`} className={`flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border hover:border-${cat.color}/50 transition-all group`}>
                      <Icon className={`w-4 h-4 text-${cat.color}`} />
                      <span className="text-sm font-medium text-foreground group-hover:text-${cat.color}">
                        {cat.name}
                      </span>
                    </Link>;
              })}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold"
                  onClick={() => navigate(user ? '/portfolio' : '/auth')}
                >
                  <Flame className="w-5 h-5 mr-2" />
                  Começar a Investir
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-border"
                  onClick={() => navigate('/lancamentos')}
                >
                  <ArrowRight className="w-5 h-5 mr-2" />
                  Ver Oportunidades
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Coins className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <p className="text-3xl font-display font-bold text-foreground">{stats.totalAssets}</p>
                <p className="text-muted-foreground text-sm">Ativos Tokenizados</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                </div>
                <p className="text-3xl font-display font-bold text-foreground">{formatNumber(stats.totalInvestors)}</p>
                <p className="text-muted-foreground text-sm">Investidores Ativos</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-success" />
                  </div>
                </div>
                <p className="text-3xl font-display font-bold text-foreground">{formatCurrencyNoDecimals(stats.totalVolume)}</p>
                <p className="text-muted-foreground text-sm">Volume Total</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <FFTokenDisplay 
                  brlPrice={stats.ffTokenBRL} 
                  brlTrend={stats.ffTokenBRLTrend}
                  usdPrice={stats.ffTokenUSD}
                  usdTrend={stats.ffTokenUSDTrend}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-music/10 to-transparent border border-music/20">
              <Zap className="w-8 h-8 text-music mb-4" />
              <h3 className="font-display font-bold text-lg text-foreground mb-2">Invest</h3>
              <p className="text-muted-foreground text-sm">
                Compre frações de direitos autorais, contratos futuros e royalties de artistas, atletas e criadores.
              </p>
            </div>
            
            <div className="p-6 rounded-2xl bg-gradient-to-br from-sports/10 to-transparent border border-sports/20">
              <TrendingUp className="w-8 h-8 text-sports mb-4" />
              <h3 className="font-display font-bold text-lg text-foreground mb-2">Bet</h3>
              <p className="text-muted-foreground text-sm">
                Aposte em resultados: streams, bilheteria, vendas, performance esportiva e mais.
              </p>
            </div>
            
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cinema/10 to-transparent border border-cinema/20">
              <Coins className="w-8 h-8 text-cinema mb-4" />
              <h3 className="font-display font-bold text-lg text-foreground mb-2">Earn</h3>
              <p className="text-muted-foreground text-sm">
                Ganhe FF Tokens com staking, pools de liquidez e nosso programa Learn-to-Earn.
              </p>
            </div>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2">
              <Clock className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-primary text-sm font-medium">LANÇAMENTOS</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Em Breve</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {upcomingReleases.map(release => <Card key={release.id} className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-all">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 p-4">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      {release.imageUrl ? <img src={release.imageUrl} alt={release.artist} className="w-full h-full object-cover group-hover:scale-105 transition-transform" /> : <div className="w-full h-full bg-secondary flex items-center justify-center">
                          <Music className="w-8 h-8 text-muted-foreground" />
                        </div>}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="border-primary/50 text-primary text-xs">
                          {release.type}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {release.category.toUpperCase()}
                        </Badge>
                      </div>
                      <h3 className="font-display font-bold text-foreground truncate">{release.title}</h3>
                      <p className="text-muted-foreground text-sm">{release.artist}</p>
                    </div>
                    
                    <div className="flex-shrink-0">
                      <div className="flex items-center gap-1 text-muted-foreground text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>Em breve</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </section>

        {/* Hot Markets */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Markets em Alta</h2>
              <p className="text-muted-foreground">Os ativos mais negociados nas últimas 24h</p>
            </div>
            <CategorySelector selected={selectedCategory} onChange={setSelectedCategory} />
          </div>
          
          {loading ? <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => <div key={i} className="bg-card rounded-xl h-80 animate-pulse border border-border" />)}
            </div> : <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {markets.filter(m => !selectedCategory || selectedCategory === 'music').slice(0, 6).map(market => <MarketCard key={market.id} market={market} onBuy={m => {
            setSelectedMarket(m as MarketWithArtist);
            setBuyModalOpen(true);
          }} onBet={m => {
            setSelectedMarket(m as MarketWithArtist);
            setBetModalOpen(true);
          }} onStore={() => navigate('/store')} onStake={() => navigate('/stake')} />)}
            </div>}
          
          <div className="flex justify-center mt-8">
            <Link to="/music">
              <Button variant="outline" size="lg" className="border-border">
                Ver Todos os Markets
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <BuyModal market={selectedMarket} open={buyModalOpen} onOpenChange={setBuyModalOpen} />
      <BetModal market={selectedMarket} open={betModalOpen} onOpenChange={setBetModalOpen} />
    </div>;
}