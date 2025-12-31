import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MusicToken, Artist } from '@/lib/types';
import { formatCurrency } from '@/lib/formatters';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface BetModalProps {
  market: (MusicToken & { artists?: Artist }) | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BetModal({ market, open, onOpenChange }: BetModalProps) {
  const { user, profile, refreshProfile } = useAuth();
  const [betSide, setBetSide] = useState<'yes' | 'no'>('yes');
  const [amount, setAmount] = useState(50);
  const [loading, setLoading] = useState(false);

  if (!market) return null;

  const potentialReturn = betSide === 'yes'
    ? amount * (100 / market.yes_odds)
    : amount * (100 / market.no_odds);

  const canAfford = (profile?.balance ?? 0) >= amount;

  const handleBet = async () => {
    if (!user) {
      toast.error('Você precisa estar logado para apostar');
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
        token_type: 'bet',
        music_token_id: market.id,
        quantity: 1,
        purchase_price: amount,
        bet_side: betSide,
        bet_amount: amount,
      });

      if (holdingError) throw holdingError;

      const { error: transactionError } = await supabase.from('transactions').insert({
        user_id: user.id,
        transaction_type: 'bet',
        token_type: 'bet',
        music_token_id: market.id,
        amount,
        quantity: 1,
        description: `Aposta ${betSide.toUpperCase()} em ${market.title}`,
      });

      if (transactionError) throw transactionError;

      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          balance: (profile?.balance ?? 0) - amount,
          total_invested: (profile?.total_invested ?? 0) + amount,
        })
        .eq('user_id', user.id);

      if (profileError) throw profileError;

      await refreshProfile();
      toast.success(`Aposta realizada! ${betSide.toUpperCase()} em ${market.title}`);
      onOpenChange(false);
      setAmount(50);
      setBetSide('yes');
    } catch (error) {
      console.error('Error betting:', error);
      toast.error('Erro ao realizar aposta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Fazer Aposta</DialogTitle>
          <DialogDescription>
            {market.prediction_question}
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
              <p className="text-muted-foreground text-sm">{market.artists?.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setBetSide('yes')}
              className={cn(
                'p-4 rounded-lg border-2 text-center transition-all',
                betSide === 'yes'
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              )}
            >
              <p className="text-primary font-bold text-2xl">{market.yes_odds}%</p>
              <p className="text-foreground font-medium">SIM</p>
              <p className="text-muted-foreground text-xs">odds {(100 / market.yes_odds).toFixed(2)}x</p>
            </button>
            <button
              onClick={() => setBetSide('no')}
              className={cn(
                'p-4 rounded-lg border-2 text-center transition-all',
                betSide === 'no'
                  ? 'border-destructive bg-destructive/10'
                  : 'border-border hover:border-destructive/50'
              )}
            >
              <p className="text-destructive font-bold text-2xl">{market.no_odds}%</p>
              <p className="text-foreground font-medium">NÃO</p>
              <p className="text-muted-foreground text-xs">odds {(100 / market.no_odds).toFixed(2)}x</p>
            </button>
          </div>

          <div>
            <Label>Valor da Aposta</Label>
            <div className="flex gap-2 mt-1">
              {[50, 100, 250, 500].map((v) => (
                <Button
                  key={v}
                  variant={amount === v ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setAmount(v)}
                >
                  R$ {v}
                </Button>
              ))}
            </div>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Math.max(10, parseInt(e.target.value) || 10))}
              className="mt-2"
              min={10}
            />
          </div>

          <div className="bg-secondary rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Sua aposta</span>
              <span className="text-foreground">{formatCurrency(amount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Posição</span>
              <span className={betSide === 'yes' ? 'text-primary' : 'text-destructive'}>
                {betSide.toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between font-bold border-t border-border pt-2">
              <span>Retorno potencial</span>
              <span className="text-primary">{formatCurrency(potentialReturn)}</span>
            </div>
          </div>

          <div className="text-xs text-muted-foreground text-center">
            Deadline: {market.deadline ? new Date(market.deadline).toLocaleDateString('pt-BR') : 'N/A'}
          </div>

          <Button
            onClick={handleBet}
            disabled={loading || !user || !canAfford}
            className="w-full"
          >
            {loading ? 'Processando...' : !user ? 'Faça login para apostar' : !canAfford ? 'Saldo insuficiente' : `Apostar ${betSide.toUpperCase()}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
