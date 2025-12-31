import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { CatalogToken } from '@/lib/types';
import { formatNumber, formatCurrency } from '@/lib/formatters';

interface CatalogCardProps {
  catalog: CatalogToken;
  onBuy?: (catalog: CatalogToken) => void;
  coverImage?: string;
}

export function CatalogCard({ catalog, onBuy, coverImage }: CatalogCardProps) {
  const [showAllArtists, setShowAllArtists] = useState(false);
  const raisedPercent = catalog.target_raise > 0 ? (catalog.total_raised / catalog.target_raise) * 100 : 0;
  const isComingSoon = catalog.payment_frequency === 'Em breve' || catalog.token_price === 0;

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'baixo': return 'bg-primary/20 text-primary border-primary/30';
      case 'médio': return 'bg-warning/20 text-warning border-warning/30';
      case 'alto': return 'bg-destructive/20 text-destructive border-destructive/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const displayedArtists = showAllArtists ? catalog.artists : catalog.artists?.slice(0, 3);
  const hasMoreArtists = (catalog.artists?.length ?? 0) > 3;

  return (
    <Card className={`overflow-hidden hover:border-primary/40 transition-all ${isComingSoon ? 'opacity-80' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {coverImage ? (
              <img 
                src={coverImage} 
                alt={catalog.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-xl font-bold text-primary-foreground">
                {catalog.symbol.slice(0, 2)}
              </div>
            )}
            <div>
              <h3 className="text-foreground font-bold">{catalog.name}</h3>
              <p className="text-muted-foreground text-sm">{catalog.symbol}</p>
            </div>
          </div>
          {isComingSoon ? (
            <Badge variant="outline" className="border-primary/50 text-primary">
              <Clock className="w-3 h-3 mr-1" />
              Em Breve
            </Badge>
          ) : (
            <Badge variant="outline" className={getRiskColor(catalog.risk)}>
              {catalog.risk}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-sm">{catalog.description}</p>

        <div className="space-y-2">
          <div className="flex flex-wrap gap-1">
            {displayedArtists?.map((artist, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {artist}
              </Badge>
            ))}
          </div>
          {hasMoreArtists && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
              onClick={() => setShowAllArtists(!showAllArtists)}
            >
              {showAllArtists ? (
                <>
                  <ChevronUp className="w-3 h-3 mr-1" />
                  Mostrar menos
                </>
              ) : (
                <>
                  <ChevronDown className="w-3 h-3 mr-1" />
                  Ver todos ({catalog.artists?.length})
                </>
              )}
            </Button>
          )}
        </div>

        {!isComingSoon && (
          <>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-secondary rounded-lg p-2">
                <p className="text-muted-foreground text-xs">AUM</p>
                <p className="text-foreground font-bold text-sm">R$ {formatNumber(catalog.aum)}</p>
              </div>
              <div className="bg-secondary rounded-lg p-2">
                <p className="text-muted-foreground text-xs">Yield</p>
                <p className="text-primary font-bold text-sm">{catalog.yield}</p>
              </div>
              <div className="bg-secondary rounded-lg p-2">
                <p className="text-muted-foreground text-xs">30d</p>
                <p className="text-primary font-bold text-sm">{catalog.performance_30d || '-'}</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Captado</span>
                <span>{raisedPercent.toFixed(0)}%</span>
              </div>
              <Progress value={raisedPercent} className="h-2" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground font-bold">{formatCurrency(catalog.token_price)}</p>
                <p className="text-muted-foreground text-xs">mín. {formatCurrency(catalog.min_investment)}</p>
              </div>
              <Button onClick={() => onBuy?.(catalog)} size="sm">
                Investir
              </Button>
            </div>
          </>
        )}

        {isComingSoon && (
          <div className="text-center py-4">
            <p className="text-muted-foreground text-sm">Disponível em breve</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
