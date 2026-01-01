import { Users, UserPlus, Trophy, Gift, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function Friends() {
  const referralCode = "FANFUEL2024";
  
  const leaderboard = [
    { rank: 1, name: "João Silva", referrals: 47, earnings: 4700 },
    { rank: 2, name: "Maria Santos", referrals: 38, earnings: 3800 },
    { rank: 3, name: "Pedro Costa", referrals: 31, earnings: 3100 },
    { rank: 4, name: "Ana Oliveira", referrals: 28, earnings: 2800 },
    { rank: 5, name: "Lucas Ferreira", referrals: 24, earnings: 2400 },
  ];

  const rewards = [
    { tier: 5, reward: "500 FF Tokens", icon: "🎁" },
    { tier: 10, reward: "1.500 FF Tokens + Badge Exclusivo", icon: "🏅" },
    { tier: 25, reward: "5.000 FF Tokens + Acesso VIP", icon: "⭐" },
    { tier: 50, reward: "15.000 FF Tokens + NFT Exclusivo", icon: "💎" },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              Programa de Indicação
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Convide <span className="text-primary">Amigos</span> e Ganhe
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Ganhe FF Tokens para cada amigo que se cadastrar e investir na plataforma. 
              Quanto mais amigos, mais você ganha!
            </p>
            
            {/* Referral Code Card */}
            <Card className="max-w-md mx-auto bg-card/50 backdrop-blur border-primary/20">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground mb-2">Seu código de indicação</p>
                <div className="flex gap-2">
                  <Input 
                    value={referralCode} 
                    readOnly 
                    className="text-center font-mono text-lg font-bold bg-background"
                  />
                  <Button variant="secondary" size="icon">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Você ganha <span className="text-primary font-bold">100 FF</span> por cada amigo que investir
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-black text-primary">0</p>
              <p className="text-sm text-muted-foreground">Amigos Indicados</p>
            </div>
            <div>
              <p className="text-3xl font-black text-primary">0</p>
              <p className="text-sm text-muted-foreground">Investiram</p>
            </div>
            <div>
              <p className="text-3xl font-black text-primary">0 FF</p>
              <p className="text-sm text-muted-foreground">Ganhos Totais</p>
            </div>
            <div>
              <p className="text-3xl font-black text-primary">-</p>
              <p className="text-sm text-muted-foreground">Seu Ranking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Rewards Tiers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-primary" />
                  Níveis de Recompensa
                </CardTitle>
                <CardDescription>
                  Desbloqueie recompensas especiais ao atingir metas de indicação
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {rewards.map((reward) => (
                  <div 
                    key={reward.tier}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{reward.icon}</span>
                      <div>
                        <p className="font-medium">{reward.tier} Amigos</p>
                        <p className="text-sm text-muted-foreground">{reward.reward}</p>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">0/{reward.tier}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Ranking de Indicações
                </CardTitle>
                <CardDescription>
                  Os maiores indicadores da plataforma este mês
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((user) => (
                    <div 
                      key={user.rank}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          user.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                          user.rank === 2 ? 'bg-slate-400/20 text-slate-400' :
                          user.rank === 3 ? 'bg-amber-600/20 text-amber-600' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {user.rank}
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.referrals} indicações</p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-primary">{user.earnings} FF</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* How it Works */}
          <Card className="mt-8">
            <CardHeader className="text-center">
              <CardTitle>Como Funciona</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <Share2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">1. Compartilhe</h3>
                  <p className="text-sm text-muted-foreground">
                    Envie seu código de indicação para amigos interessados em investir
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <UserPlus className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">2. Amigo se Cadastra</h3>
                  <p className="text-sm text-muted-foreground">
                    Seu amigo usa o código ao criar a conta e faz o primeiro investimento
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <Gift className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">3. Ganhem Juntos</h3>
                  <p className="text-sm text-muted-foreground">
                    Vocês dois ganham FF Tokens como bônus de boas-vindas
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
