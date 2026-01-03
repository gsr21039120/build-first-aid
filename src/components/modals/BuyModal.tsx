import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { MusicToken, Artist } from '@/lib/types';
import { formatNumber, formatToken } from '@/lib/formatters';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Minus, Plus } from 'lucide-react';
import { getArtistDisplayName } from '@/lib/artistNames';

interface BuyModalProps {
  market: (MusicToken & { artists?: Artist }) | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BuyModal({ market, open, onOpenChange }: BuyModalProps) {
  const { user, profile, refreshProfile } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  if (!market) return null;

  const tokenPrice = market.token_price ?? 15;
  const total = quantity * tokenPrice;
  const canAfford = (profile?.balance ?? 0) >= total;

  const handleBuy = async () => {
    if (!user) {
      toast.error('Você precisa estar logado para comprar');
      return;
    }

    if (!canAfford) {
      toast.error('Saldo insuficiente');
      return;
    }

    setLoading(true);

    try {
      const { error: holdingError } = await supabase.from('user_holdings').insert({
        user_id: user.id,
        token_type: 'music',
        music_token_id: market.id,
        quantity,
        purchase_price: tokenPrice,
      });

      if (holdingError) throw holdingError;

      const { error: transactionError } = await supabase.from('transactions').insert({
        user_id: user.id,
        transaction_type: 'buy',
        token_type: 'music',
        music_token_id: market.id,
        amount: total,
        quantity,
        description: `Compra de ${quantity} token(s) de ${market.title}`,
      });

      if (transactionError) throw transactionError;

      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          balance: (profile?.balance ?? 0) - total,
          total_invested: (profile?.total_invested ?? 0) + total,
        })
        .eq('user_id', user.id);

      if (profileError) throw profileError;

      await refreshProfile();
      toast.success(`Compra realizada com sucesso! ${quantity} token(s) de ${market.title}`);
      onOpenChange(false);
      setQuantity(1);
    } catch (error) {
      console.error('Error buying:', error);
      toast.error('Erro ao realizar compra. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Comprar Token</DialogTitle>
          <DialogDescription>
            {market.title} - {market.artists?.name ? getArtistDisplayName(market.artists.name) : 'Artista'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
            {market.cover_url ? (
              <img 
                src={market.cover_url} 
                alt={market.title}
                className="w-12 h-12 rounded-lg object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-xl font-bold text-primary-foreground">
                {market.title?.[0] || 'M'}
              </div>
            )}
            <div className="flex-1">
              <p className="text-foreground font-medium">{market.title}</p>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{market.category || 'Música'}</Badge>
                <span className="text-primary font-bold">{market.royalty_yield || '2.5%'}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div className="bg-secondary rounded-lg p-2">
              <p className="text-muted-foreground text-xs">Popularidade</p>
              <p className="text-foreground font-bold">{formatNumber(market.spotify_plays ?? 0)}</p>
            </div>
            <div className="bg-secondary rounded-lg p-2">
              <p className="text-muted-foreground text-xs">Holders</p>
              <p className="text-foreground font-bold">{market.holders_count ?? 0}</p>
            </div>
            <div className="bg-secondary rounded-lg p-2">
              <p className="text-muted-foreground text-xs">Revenue Share</p>
              <p className="text-primary font-bold">{(market.estimated_monthly_royalty ?? 2.5).toFixed(1)}%</p>
            </div>
          </div>

          <div>
            <Label>Quantidade</Label>
            {/* Lot buttons */}
            <div className="flex flex-wrap gap-2 mt-2 mb-2">
              {[1, 10, 50, 100, 200, 500].map((lot) => (
                <Button
                  key={lot}
                  variant={quantity === lot ? "default" : "outline"}
                  size="sm"
                  onClick={() => setQuantity(lot)}
                  className="flex-1 min-w-[50px]"
                >
                  {lot}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <Input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="text-center"
                min={1}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="bg-secondary rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Preço unitário (FF)</span>
              <span className="text-foreground">{formatToken(tokenPrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Quantidade</span>
              <span className="text-foreground">{quantity}</span>
            </div>
            <div className="flex justify-between font-bold border-t border-border pt-2">
              <span>Total</span>
              <span className="text-primary">{formatToken(total)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Seu saldo (FF)</span>
              <span className={canAfford ? 'text-primary' : 'text-destructive'}>
                {formatToken(profile?.balance ?? 0)}
              </span>
            </div>
          </div>

          <Button
            onClick={handleBuy}
            disabled={loading || !user || !canAfford}
            className="w-full"
          >
            {loading ? 'Processando...' : !user ? 'Faça login para comprar' : !canAfford ? 'Saldo insuficiente' : 'Confirmar Compra'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
