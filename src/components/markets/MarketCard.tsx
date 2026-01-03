import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FFIcon } from '@/components/ff/FFIcon';
import { MusicToken, Artist } from '@/lib/types';
import { formatNumber, formatPercent, formatToken } from '@/lib/formatters';
import { getArtistDisplayName } from '@/lib/artistNames';
import { CheckCircle2, ShoppingBag, Coins } from 'lucide-react';

interface MarketCardProps {
  market: MusicToken & { artists?: Artist };
  onBuy?: (market: MusicToken) => void;
  onBet?: (market: MusicToken) => void;
  onStore?: (market: MusicToken) => void;
  onStake?: (market: MusicToken) => void;
}

export function MarketCard({ market, onBuy, onBet, onStore, onStake }: MarketCardProps) {
  const artist = market.artists;
  const pricePositive = market.price_change_24h >= 0;

  return (
    <Card className="overflow-hidden hover:border-primary/40 transition-all group">
      <CardContent className="p-0">
        <div className="flex items-center gap-2 px-4 pt-3">
          {market.is_hot && (
            <Badge variant="outline" className="bg-warning/20 text-warning border-warning/30">
              🔥 HOT
            </Badge>
          )}
          {market.is_trending && (
            <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
              📈 Trending
            </Badge>
          )}
          {market.is_new && (
            <Badge variant="outline" className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              🆕 Novo
            </Badge>
          )}
          <span className="ml-auto text-muted-foreground text-xs">{market.category}</span>
        </div>

        {/* Album Cover + Info */}
        <div className="flex items-center gap-3 p-4">
          <div className="relative">
            {market.cover_url ? (
              <img 
                src={market.cover_url} 
                alt={market.title}
                className="w-14 h-14 rounded-xl object-cover shadow-lg"
              />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-lg">
                {market.title?.[0] || 'M'}
              </div>
            )}
          </div>
          
          {/* Artist Photo + Name */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {artist?.image_url && (
                <img 
                  src={artist.image_url} 
                  alt={artist.name}
                  className="w-6 h-6 rounded-full object-cover border border-border"
                />
              )}
              <p className="text-muted-foreground text-sm flex items-center gap-1">
                {artist?.name ? getArtistDisplayName(artist.name) : ''}
                {artist?.verified && <CheckCircle2 className="w-3 h-3 text-blue-500" />}
              </p>
            </div>
            <h3 className="text-foreground font-bold truncate">{market.title}</h3>
            <p className="text-xs text-muted-foreground">{market.category}</p>
          </div>
          <div className="text-right">
            <p className={`text-lg font-bold ${pricePositive ? 'text-primary' : 'text-destructive'}`}>
              {formatPercent(market.price_change_24h)}
            </p>
            <p className="text-muted-foreground text-xs">24h</p>
          </div>
        </div>

        <div className="px-4 pb-3">
          <p className="text-foreground text-sm font-medium">{market.prediction_question}</p>
        </div>

        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex-1 bg-secondary rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary to-primary/80 h-full transition-all"
                style={{ width: `${market.yes_odds}%` }}
              />
            </div>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-primary font-bold">SIM {market.yes_odds}%</span>
            <span className="text-destructive font-bold">NÃO {market.no_odds}%</span>
          </div>
        </div>

        {/* Action Buttons - Buy, Bet, Store, Stake */}
        <div className="grid grid-cols-4 gap-1 px-4 pb-3">
          <Button
            onClick={(e) => { e.preventDefault(); onBuy?.(market); }}
            className="flex-1"
            size="sm"
          >
            <span className="inline-flex items-center gap-1">
              <FFIcon size="xs" />
              {formatToken(market.token_price, { decimals: false })}
            </span>
          </Button>
          <Button
            onClick={(e) => { e.preventDefault(); onBet?.(market); }}
            variant="secondary"
            size="sm"
          >
            📊 Bet
          </Button>
          <Button
            onClick={(e) => { e.preventDefault(); onStore?.(market); }}
            variant="outline"
            size="sm"
            className="gap-1"
          >
            <ShoppingBag className="w-3 h-3" />
          </Button>
          <Button
            onClick={(e) => { e.preventDefault(); onStake?.(market); }}
            variant="outline"
            size="sm"
            className="gap-1"
          >
            <Coins className="w-3 h-3" />
          </Button>
        </div>

        <div className="bg-secondary/50 px-4 py-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">
              <span className="text-foreground font-medium">R$ {formatNumber(market.volume_24h)}</span> vol 24h
            </span>
            <span className="text-muted-foreground">
              <span className="text-foreground font-medium">{market.holders_count}</span> holders
            </span>
          </div>
          <span className="text-primary font-medium">{market.royalty_yield}</span>
        </div>
      </CardContent>
    </Card>
  );
}
