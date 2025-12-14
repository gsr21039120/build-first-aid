import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { MarketCard } from '@/components/markets/MarketCard';
import { BuyModal } from '@/components/modals/BuyModal';
import { BetModal } from '@/components/modals/BetModal';
import { supabase } from '@/integrations/supabase/client';
import { MusicToken, Artist } from '@/lib/types';
import { formatNumber, formatCurrency } from '@/lib/formatters';

type MarketWithArtist = MusicToken & { artists: Artist };

export default function Index() {
  const [markets, setMarkets] = useState<MarketWithArtist[]>([]);
  const [loading, setLoading] = useState(true);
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

  const stats = {
    totalTracks: markets.length,
    totalInvestors: markets.reduce((acc, m) => acc + m.holders_count, 0),
    totalVolume: markets.reduce((acc, m) => acc + m.total_volume, 0),
    totalRoyalties: 890000,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero */}
        <section className="mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
            <span className="text-primary text-sm font-medium">Nova era de investimentos musicais</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
            Invista nas músicas<br />que você ama
          </h1>
          
          <p className="text-muted-foreground text-lg mb-8 max-w-lg">
            Compre frações de direitos autorais, receba royalties mensais e acompanhe seus investimentos em tempo real.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="text-2xl font-black text-foreground">{stats.totalTracks}</p>
              <p className="text-muted-foreground text-xs">MÚSICAS TOKENIZADAS</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="text-2xl font-black text-foreground">{formatNumber(stats.totalInvestors)}</p>
              <p className="text-muted-foreground text-xs">INVESTIDORES</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="text-2xl font-black text-foreground">{formatCurrency(stats.totalVolume)}</p>
              <p className="text-muted-foreground text-xs">VOLUME</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="text-2xl font-black text-foreground">{formatCurrency(stats.totalRoyalties)}</p>
              <p className="text-muted-foreground text-xs">ROYALTIES</p>
            </div>
          </div>
        </section>

        {/* Markets */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">Markets em Alta</h2>
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-xl h-80 animate-pulse border border-border" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {markets.map((market) => (
                <MarketCard
                  key={market.id}
                  market={market}
                  onBuy={(m) => { setSelectedMarket(m as MarketWithArtist); setBuyModalOpen(true); }}
                  onBet={(m) => { setSelectedMarket(m as MarketWithArtist); setBetModalOpen(true); }}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <BuyModal market={selectedMarket} open={buyModalOpen} onOpenChange={setBuyModalOpen} />
      <BetModal market={selectedMarket} open={betModalOpen} onOpenChange={setBetModalOpen} />
    </div>
  );
}
