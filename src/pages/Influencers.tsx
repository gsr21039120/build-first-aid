import { useState } from 'react';
import { Star, TrendingUp, Users, Instagram, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Influencer {
  id: string;
  name: string;
  handle: string;
  niche: string;
  followers: string;
  engagement: string;
  tokenPrice: number;
  priceChange: number;
  image: string;
  size: 'micro' | 'medio' | 'grande' | 'mega';
  origin: 'br' | 'int';
}

const mockInfluencers: Influencer[] = [
  {
    id: '1',
    name: 'Nath Finanças',
    handle: '@nfruth',
    niche: 'Finanças',
    followers: '1.2M',
    engagement: '4.8%',
    tokenPrice: 85.00,
    priceChange: 12.5,
    image: '💰',
    size: 'grande',
    origin: 'br',
  },
  {
    id: '2',
    name: 'Pequena Lo',
    handle: '@pequenalo',
    niche: 'Cultura e Música',
    followers: '3.8M',
    engagement: '6.2%',
    tokenPrice: 220.00,
    priceChange: 8.3,
    image: '🎵',
    size: 'mega',
    origin: 'br',
  },
  {
    id: '3',
    name: 'Spartakus',
    handle: '@spartakus',
    niche: 'Games',
    followers: '850K',
    engagement: '7.1%',
    tokenPrice: 45.00,
    priceChange: -2.1,
    image: '🎮',
    size: 'medio',
    origin: 'br',
  },
  {
    id: '4',
    name: 'Camila Coelho',
    handle: '@camilacoelho',
    niche: 'Moda e Lifestyle',
    followers: '10.2M',
    engagement: '3.5%',
    tokenPrice: 380.00,
    priceChange: 5.8,
    image: '👗',
    size: 'mega',
    origin: 'br',
  },
  {
    id: '5',
    name: 'Whindersson',
    handle: '@wfruth',
    niche: 'Comédia',
    followers: '58M',
    engagement: '2.8%',
    tokenPrice: 520.00,
    priceChange: 3.2,
    image: '😂',
    size: 'mega',
    origin: 'br',
  },
  {
    id: '6',
    name: 'Mari Maria',
    handle: '@marimaria',
    niche: 'Beleza',
    followers: '22M',
    engagement: '4.1%',
    tokenPrice: 290.00,
    priceChange: 7.5,
    image: '💄',
    size: 'mega',
    origin: 'br',
  },
];

const sizeLabels = {
  micro: 'Micro (até 100k)',
  medio: 'Médio (100k-500k)',
  grande: 'Grande (500k-2M)',
  mega: 'Mega (2M+)',
};

export default function Influencers() {
  const [selectedSize, setSelectedSize] = useState<string>('all');

  const filteredInfluencers = selectedSize === 'all' 
    ? mockInfluencers 
    : mockInfluencers.filter(i => i.size === selectedSize);

  const topInfluencers = mockInfluencers.sort((a, b) => b.tokenPrice - a.tokenPrice).slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4" />
              Influenciadores
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Invista em <span className="text-primary">Influenciadores</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Apoie criadores de conteúdo e participe do seu crescimento. 
              Lucre com o sucesso de quem você acompanha.
            </p>
          </div>
        </div>
      </section>

      {/* Top Influencers */}
      <section className="py-12 border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Influenciadores em Alta
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {topInfluencers.map((influencer, index) => (
              <Card key={influencer.id} className="overflow-hidden hover:border-primary/50 transition-colors">
                <div className="relative">
                  <div className="h-32 bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-6xl">
                    {influencer.image}
                  </div>
                  <Badge 
                    className={`absolute top-3 left-3 ${
                      index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-slate-400' : 'bg-amber-600'
                    }`}
                  >
                    #{index + 1}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{influencer.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Instagram className="w-3 h-3" />
                        {influencer.handle}
                      </p>
                    </div>
                    <Badge variant="outline">{influencer.niche}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {influencer.followers}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {influencer.engagement}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">R$ {influencer.tokenPrice.toFixed(2)}</p>
                      <p className={`text-xs ${influencer.priceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {influencer.priceChange >= 0 ? '+' : ''}{influencer.priceChange}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Influencers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Tabs defaultValue="all" onValueChange={setSelectedSize}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <h2 className="text-xl font-bold">Todos os Influenciadores</h2>
              <TabsList className="flex-wrap">
                <TabsTrigger value="all">Todos</TabsTrigger>
                <TabsTrigger value="micro">Micro</TabsTrigger>
                <TabsTrigger value="medio">Médio</TabsTrigger>
                <TabsTrigger value="grande">Grande</TabsTrigger>
                <TabsTrigger value="mega">Mega</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value={selectedSize} className="mt-0">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredInfluencers.map((influencer) => (
                  <Card key={influencer.id} className="overflow-hidden hover:border-primary/50 transition-colors group cursor-pointer">
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                      {influencer.image}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{influencer.niche}</Badge>
                        <Badge variant="secondary">{sizeLabels[influencer.size].split(' ')[0]}</Badge>
                      </div>
                      <h3 className="font-bold mb-1">{influencer.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                        <Instagram className="w-3 h-3" />
                        {influencer.handle}
                      </p>
                      
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {influencer.followers}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {influencer.engagement}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">Preço do Token</p>
                          <p className="font-bold text-primary">R$ {influencer.tokenPrice.toFixed(2)}</p>
                        </div>
                        <Button size="sm">Investir</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
}
