import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { UserHolding } from '@/lib/types';
import { formatCurrency } from '@/lib/formatters';
import { Wallet, TrendingUp, Music } from 'lucide-react';

export default function Portfolio() {
  const { user, profile, loading: authLoading } = useAuth();
  const [holdings, setHoldings] = useState<UserHolding[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHoldings() {
      if (!user) return;
      const { data } = await supabase
        .from('user_holdings')
        .select('*, music_tokens(*, artists(*)), catalog_tokens(*)')
        .eq('user_id', user.id);
      if (data) setHoldings(data as unknown as UserHolding[]);
      setLoading(false);
    }
    if (user) fetchHoldings();
  }, [user]);

  if (authLoading) return <div className="min-h-screen bg-background flex items-center justify-center">Carregando...</div>;
  if (!user) return <Navigate to="/auth" />;

  const totalValue = holdings.reduce((acc, h) => acc + h.quantity * h.purchase_price, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Meu Portfólio</h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Saldo</CardTitle>
              <Wallet className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{formatCurrency(profile?.balance ?? 0)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Investido</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">{formatCurrency(totalValue)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Posições</CardTitle>
              <Music className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{holdings.length}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Minhas Posições</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-muted-foreground">Carregando...</p>
            ) : holdings.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">Você ainda não tem posições. Explore os markets!</p>
            ) : (
              <div className="space-y-3">
                {holdings.map((h) => (
                  <div key={h.id} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold">
                        {h.token_type === 'bet' ? '📊' : '🎵'}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {(h.music_tokens as any)?.title || (h.catalog_tokens as any)?.name || 'Posição'}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{h.token_type}</Badge>
                          {h.bet_side && <Badge variant={h.bet_side === 'yes' ? 'default' : 'destructive'}>{h.bet_side.toUpperCase()}</Badge>}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">{formatCurrency(h.quantity * h.purchase_price)}</p>
                      <p className="text-muted-foreground text-sm">{h.quantity}x</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
