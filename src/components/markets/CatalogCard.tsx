import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CatalogToken } from '@/lib/types';
import { formatNumber, formatCurrency } from '@/lib/formatters';

interface CatalogCardProps {
  catalog: CatalogToken;
  onBuy?: (catalog: CatalogToken) => void;
}

export function CatalogCard({ catalog, onBuy }: CatalogCardProps) {
  const raisedPercent = (catalog.total_raised / catalog.target_raise) * 100;

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'baixo': return 'bg-primary/20 text-primary border-primary/30';
      case 'médio': return 'bg-warning/20 text-warning border-warning/30';
      case 'alto': return 'bg-destructive/20 text-destructive border-destructive/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="overflow-hidden hover:border-primary/40 transition-all">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-xl font-bold text-primary-foreground">
              {catalog.symbol.slice(0, 2)}
            </div>
            <div>
              <h3 className="text-foreground font-bold">{catalog.name}</h3>
              <p className="text-muted-foreground text-sm">{catalog.symbol}</p>
            </div>
          </div>
          <Badge variant="outline" className={getRiskColor(catalog.risk)}>
            {catalog.risk}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-sm">{catalog.description}</p>

        <div className="flex flex-wrap gap-1">
          {catalog.artists?.slice(0, 3).map((artist, i) => (
            <Badge key={i} variant="secondary" className="text-xs">
              {artist}
            </Badge>
          ))}
          {(catalog.artists?.length ?? 0) > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{(catalog.artists?.length ?? 0) - 3}
            </Badge>
          )}
        </div>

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
            <p className="text-primary font-bold text-sm">{catalog.performance_30d}</p>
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
      </CardContent>
    </Card>
  );
}
