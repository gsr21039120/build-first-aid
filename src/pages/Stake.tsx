import { TrendingUp, Lock, Coins, Droplets, Music, Trophy, Film, Gamepad2, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const STAKING_POOLS = [
  {
    id: '1',
    name: 'Pool Música',
    category: 'music',
    icon: Music,
    color: 'music',
    apy: 12.5,
    totalStaked: 2500000,
    minStake: 100,
    lockPeriod: 30,
    participants: 1234,
  },
  {
    id: '2',
    name: 'Pool Esportes',
    category: 'sports',
    icon: Trophy,
    color: 'sports',
    apy: 15.0,
    totalStaked: 1800000,
    minStake: 100,
    lockPeriod: 30,
    participants: 890,
  },
  {
    id: '3',
    name: 'Pool Cinema',
    category: 'cinema',
    icon: Film,
    color: 'cinema',
    apy: 10.0,
    totalStaked: 1200000,
    minStake: 100,
    lockPeriod: 30,
    participants: 567,
  },
  {
    id: '4',
    name: 'Pool Games',
    category: 'games',
    icon: Gamepad2,
    color: 'games',
    apy: 18.0,
    totalStaked: 800000,
    minStake: 50,
    lockPeriod: 14,
    participants: 432,
  },
  {
    id: '5',
    name: 'Pool Literatura',
    category: 'literature',
    icon: BookOpen,
    color: 'literature',
    apy: 8.0,
    totalStaked: 400000,
    minStake: 50,
    lockPeriod: 30,
    participants: 234,
  },
];

const LIQUIDITY_POOLS = [
  {
    id: '1',
    name: 'FF / USDT',
    tokenA: 'FF',
    tokenB: 'USDT',
    totalLiquidity: 5000000,
    apy: 25.0,
    volume24h: 450000,
    fee: 0.3,
    participants: 345,
  },
  {
    id: '2',
    name: 'FF / BRL',
    tokenA: 'FF',
    tokenB: 'BRL',
    totalLiquidity: 3500000,
    apy: 22.0,
    volume24h: 320000,
    fee: 0.3,
    participants: 234,
  },
  {
    id: '3',
    name: 'FF / ETH',
    tokenA: 'FF',
    tokenB: 'ETH',
    totalLiquidity: 2000000,
    apy: 28.0,
    volume24h: 180000,
    fee: 0.3,
    participants: 156,
  },
];

export default function Stake() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Stake & Pools</h1>
              <p className="text-muted-foreground">Ganhe rendimentos com seus FF Tokens</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Coins className="w-4 h-4" />
                <span className="text-sm">Total Staked</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">6.7M FF</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Droplets className="w-4 h-4" />
                <span className="text-sm">Total Liquidity</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">10.5M FF</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">Avg. APY</span>
              </div>
              <p className="text-2xl font-display font-bold text-success">18.5%</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Lock className="w-4 h-4" />
                <span className="text-sm">Participantes</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">3,357</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="staking" className="mb-8">
          <TabsList className="bg-secondary border border-border">
            <TabsTrigger value="staking" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Lock className="w-4 h-4 mr-2" />
              Staking por Categoria
            </TabsTrigger>
            <TabsTrigger value="liquidity" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Droplets className="w-4 h-4 mr-2" />
              Pools de Liquidez
            </TabsTrigger>
          </TabsList>
          
          {/* Staking Pools */}
          <TabsContent value="staking" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {STAKING_POOLS.map((pool) => {
                const Icon = pool.icon;
                return (
                  <Card key={pool.id} className="bg-card border-border">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-${pool.color}/10 flex items-center justify-center`}>
                            <Icon className={`w-5 h-5 text-${pool.color}`} />
                          </div>
                          <CardTitle className="text-lg">{pool.name}</CardTitle>
                        </div>
                        <Badge className="bg-success/10 text-success border-0">
                          {pool.apy}% APY
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Total Staked</span>
                          <span className="text-foreground font-medium">
                            {(pool.totalStaked / 1000000).toFixed(2)}M FF
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Mínimo</span>
                          <span className="text-foreground font-medium">{pool.minStake} FF</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Lock Period</span>
                          <span className="text-foreground font-medium">{pool.lockPeriod} dias</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Participantes</span>
                          <span className="text-foreground font-medium">{pool.participants}</span>
                        </div>
                        
                        <Button className="w-full bg-gradient-primary hover:opacity-90 mt-4" disabled>
                          Fazer Stake
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
          
          {/* Liquidity Pools */}
          <TabsContent value="liquidity" className="mt-6">
            <div className="grid md:grid-cols-3 gap-4">
              {LIQUIDITY_POOLS.map((pool) => (
                <Card key={pool.id} className="bg-card border-border">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{pool.name}</CardTitle>
                      <Badge className="bg-success/10 text-success border-0">
                        {pool.apy}% APY
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Liquidez Total</span>
                        <span className="text-foreground font-medium">
                          ${(pool.totalLiquidity / 1000000).toFixed(2)}M
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Volume 24h</span>
                        <span className="text-foreground font-medium">
                          ${(pool.volume24h / 1000).toFixed(0)}K
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Taxa</span>
                        <span className="text-foreground font-medium">{pool.fee}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Provedores</span>
                        <span className="text-foreground font-medium">{pool.participants}</span>
                      </div>
                      
                      <Button className="w-full bg-gradient-primary hover:opacity-90 mt-4" disabled>
                        Adicionar Liquidez
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Coming Soon */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/20 to-transparent border border-primary/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">Em Breve</h2>
              <p className="text-muted-foreground">
                Staking e pools de liquidez estarão disponíveis após a integração com a API Bitshopp.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
