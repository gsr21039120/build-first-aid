import { useState } from 'react';
import { TrendingUp, Lock, Coins, Droplets, Music, Trophy, Film, Gamepad2, BookOpen, Flame } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { FFIcon } from '@/components/ff/FFIcon';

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

type StakingPool = typeof STAKING_POOLS[0];
type LiquidityPool = typeof LIQUIDITY_POOLS[0];

export default function Stake() {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [stakeModalOpen, setStakeModalOpen] = useState(false);
  const [liquidityModalOpen, setLiquidityModalOpen] = useState(false);
  const [selectedPool, setSelectedPool] = useState<StakingPool | null>(null);
  const [selectedLiquidityPool, setSelectedLiquidityPool] = useState<LiquidityPool | null>(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleStakeClick = (pool: StakingPool) => {
    if (!user) {
      toast({
        title: "Login necessário",
        description: "Faça login para fazer stake de FF Tokens",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }
    setSelectedPool(pool);
    setAmount('');
    setStakeModalOpen(true);
  };

  const handleLiquidityClick = (pool: LiquidityPool) => {
    if (!user) {
      toast({
        title: "Login necessário",
        description: "Faça login para adicionar liquidez",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }
    setSelectedLiquidityPool(pool);
    setAmount('');
    setLiquidityModalOpen(true);
  };

  const handleStakeConfirm = async () => {
    if (!selectedPool || !amount || parseFloat(amount) < selectedPool.minStake) {
      toast({
        title: "Valor inválido",
        description: `O valor mínimo para stake é ${selectedPool?.minStake} FF`,
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    // Simulate staking action
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    setStakeModalOpen(false);
    
    toast({
      title: "Stake realizado com sucesso!",
      description: `Você fez stake de ${amount} FF no ${selectedPool.name}. Rendimento estimado: ${selectedPool.apy}% APY`,
    });
  };

  const handleLiquidityConfirm = async () => {
    if (!selectedLiquidityPool || !amount || parseFloat(amount) < 100) {
      toast({
        title: "Valor inválido",
        description: "O valor mínimo para adicionar liquidez é 100 FF",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    // Simulate adding liquidity
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    setLiquidityModalOpen(false);
    
    toast({
      title: "Liquidez adicionada com sucesso!",
      description: `Você adicionou ${amount} FF ao pool ${selectedLiquidityPool.name}. Rendimento estimado: ${selectedLiquidityPool.apy}% APY`,
    });
  };

  const userBalance = profile?.balance ?? 10000;

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg">
              <Flame className="w-6 h-6 text-white" />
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
              <p className="text-2xl font-display font-bold text-green-500">18.5%</p>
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

        {/* User Balance Card */}
        {user && (
          <Card className="bg-gradient-to-r from-orange-500/10 to-orange-600/5 border-orange-500/20 mb-8">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FFIcon size="lg" />
                <div>
                  <p className="text-sm text-muted-foreground">Seu Saldo</p>
                  <p className="text-xl font-bold text-foreground">{userBalance.toLocaleString('pt-BR')} FF</p>
                </div>
              </div>
              <Badge className="bg-green-500/10 text-green-500 border-0">
                Disponível para Stake
              </Badge>
            </CardContent>
          </Card>
        )}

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
                  <Card key={pool.id} className="bg-card border-border hover:border-primary/40 transition-all">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-${pool.color}/10 flex items-center justify-center`}>
                            <Icon className={`w-5 h-5 text-${pool.color}`} />
                          </div>
                          <CardTitle className="text-lg">{pool.name}</CardTitle>
                        </div>
                        <Badge className="bg-green-500/10 text-green-500 border-0">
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
                        
                        <Button 
                          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white mt-4" 
                          onClick={() => handleStakeClick(pool)}
                        >
                          <Flame className="w-4 h-4 mr-2" />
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
                <Card key={pool.id} className="bg-card border-border hover:border-primary/40 transition-all">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FFIcon size="sm" />
                        <CardTitle className="text-lg">{pool.name}</CardTitle>
                      </div>
                      <Badge className="bg-green-500/10 text-green-500 border-0">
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
                      
                      <Button 
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white mt-4"
                        onClick={() => handleLiquidityClick(pool)}
                      >
                        <Droplets className="w-4 h-4 mr-2" />
                        Adicionar Liquidez
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Info Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-orange-500/20 to-transparent border border-orange-500/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center">
              <Flame className="w-8 h-8 text-orange-500" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">Modo Demonstração</h2>
              <p className="text-muted-foreground">
                Staking e pools de liquidez estão em modo de demonstração. A integração completa com a blockchain será lançada em breve.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Stake Modal */}
      <Dialog open={stakeModalOpen} onOpenChange={setStakeModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FFIcon size="md" />
              Fazer Stake - {selectedPool?.name}
            </DialogTitle>
            <DialogDescription>
              Faça stake de seus FF Tokens para ganhar {selectedPool?.apy}% APY
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="bg-secondary rounded-lg p-3">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Seu saldo</span>
                <span className="text-foreground font-medium">{userBalance.toLocaleString('pt-BR')} FF</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Mínimo</span>
                <span className="text-foreground font-medium">{selectedPool?.minStake} FF</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="amount">Quantidade de FF</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Ex: 1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min={selectedPool?.minStake}
                max={userBalance}
              />
              <div className="flex gap-2">
                {[100, 500, 1000, 5000].map((val) => (
                  <Button
                    key={val}
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount(String(Math.min(val, userBalance)))}
                    className="flex-1 text-xs"
                  >
                    {val}
                  </Button>
                ))}
              </div>
            </div>

            <div className="bg-green-500/10 rounded-lg p-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Lock Period</span>
                <span className="text-foreground font-medium">{selectedPool?.lockPeriod} dias</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-muted-foreground">Rendimento estimado</span>
                <span className="text-green-500 font-bold">
                  +{amount ? ((parseFloat(amount) * (selectedPool?.apy || 0) / 100) / 12).toFixed(2) : '0.00'} FF/mês
                </span>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setStakeModalOpen(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={handleStakeConfirm}
              disabled={loading || !amount || parseFloat(amount) < (selectedPool?.minStake || 0)}
              className="bg-gradient-to-r from-orange-500 to-orange-600"
            >
              {loading ? 'Processando...' : 'Confirmar Stake'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Liquidity Modal */}
      <Dialog open={liquidityModalOpen} onOpenChange={setLiquidityModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-primary" />
              Adicionar Liquidez - {selectedLiquidityPool?.name}
            </DialogTitle>
            <DialogDescription>
              Adicione liquidez ao pool para ganhar {selectedLiquidityPool?.apy}% APY
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="bg-secondary rounded-lg p-3">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Seu saldo</span>
                <span className="text-foreground font-medium">{userBalance.toLocaleString('pt-BR')} FF</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Taxa do pool</span>
                <span className="text-foreground font-medium">{selectedLiquidityPool?.fee}%</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="liquidity-amount">Quantidade de FF</Label>
              <Input
                id="liquidity-amount"
                type="number"
                placeholder="Ex: 1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min={100}
                max={userBalance}
              />
              <div className="flex gap-2">
                {[500, 1000, 2500, 5000].map((val) => (
                  <Button
                    key={val}
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount(String(Math.min(val, userBalance)))}
                    className="flex-1 text-xs"
                  >
                    {val}
                  </Button>
                ))}
              </div>
            </div>

            <div className="bg-green-500/10 rounded-lg p-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Rendimento estimado</span>
                <span className="text-green-500 font-bold">
                  +{amount ? ((parseFloat(amount) * (selectedLiquidityPool?.apy || 0) / 100) / 12).toFixed(2) : '0.00'} FF/mês
                </span>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setLiquidityModalOpen(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={handleLiquidityConfirm}
              disabled={loading || !amount || parseFloat(amount) < 100}
              className="bg-gradient-to-r from-orange-500 to-orange-600"
            >
              {loading ? 'Processando...' : 'Confirmar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
