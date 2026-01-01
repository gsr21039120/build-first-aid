import { useState } from 'react';
import { Mic, Headphones, TrendingUp, Play, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Podcast {
  id: string;
  name: string;
  host: string;
  category: string;
  platform: string;
  subscribers: string;
  tokenPrice: number;
  priceChange: number;
  image: string;
  type: 'podcast' | 'streamer';
}

const mockPodcasts: Podcast[] = [
  {
    id: '1',
    name: 'Podpah',
    host: 'Igão e Mítico',
    category: 'Entretenimento',
    platform: 'YouTube',
    subscribers: '7.2M',
    tokenPrice: 250.00,
    priceChange: 5.2,
    image: '🎙️',
    type: 'podcast',
  },
  {
    id: '2',
    name: 'Flow Podcast',
    host: 'Igor 3K e Monark',
    category: 'Entrevistas',
    platform: 'YouTube',
    subscribers: '4.8M',
    tokenPrice: 180.00,
    priceChange: -1.5,
    image: '🎧',
    type: 'podcast',
  },
  {
    id: '3',
    name: 'Inteligência LTDA',
    host: 'Rogério Vilela',
    category: 'Cultura',
    platform: 'Spotify',
    subscribers: '2.1M',
    tokenPrice: 95.00,
    priceChange: 8.7,
    image: '🧠',
    type: 'podcast',
  },
  {
    id: '4',
    name: 'Gaules',
    host: 'Alexandre Borba',
    category: 'Games',
    platform: 'Twitch',
    subscribers: '4.2M',
    tokenPrice: 320.00,
    priceChange: 12.3,
    image: '🎮',
    type: 'streamer',
  },
  {
    id: '5',
    name: 'Casimiro',
    host: 'Casimiro Miguel',
    category: 'Esportes/React',
    platform: 'Twitch',
    subscribers: '5.8M',
    tokenPrice: 450.00,
    priceChange: 18.5,
    image: '⚽',
    type: 'streamer',
  },
  {
    id: '6',
    name: 'Loud Coringa',
    host: 'Felipe Coringa',
    category: 'Games',
    platform: 'Twitch',
    subscribers: '3.1M',
    tokenPrice: 145.00,
    priceChange: 6.8,
    image: '🃏',
    type: 'streamer',
  },
];

export default function Podcasts() {
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredContent = selectedType === 'all' 
    ? mockPodcasts 
    : mockPodcasts.filter(p => p.type === selectedType);

  const topCreators = mockPodcasts.sort((a, b) => b.tokenPrice - a.tokenPrice).slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Mic className="w-4 h-4" />
              Criadores de Conteúdo
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-primary">Podcasts</span> e Streamers
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Invista nos maiores criadores de conteúdo do Brasil. 
              Apoie quem você acompanha e lucre junto.
            </p>
          </div>
        </div>
      </section>

      {/* Top Creators */}
      <section className="py-12 border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Criadores em Alta
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {topCreators.map((creator, index) => (
              <Card key={creator.id} className="overflow-hidden hover:border-primary/50 transition-colors">
                <div className="relative">
                  <div className="h-32 bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-6xl">
                    {creator.image}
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
                      <h3 className="font-bold text-lg">{creator.name}</h3>
                      <p className="text-sm text-muted-foreground">{creator.host}</p>
                    </div>
                    <Badge variant="outline">{creator.platform}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {creator.subscribers} inscritos
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">R$ {creator.tokenPrice.toFixed(2)}</p>
                      <p className={`text-xs ${creator.priceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {creator.priceChange >= 0 ? '+' : ''}{creator.priceChange}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Tabs defaultValue="all" onValueChange={setSelectedType}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Todos os Criadores</h2>
              <TabsList>
                <TabsTrigger value="all">Todos</TabsTrigger>
                <TabsTrigger value="podcast">
                  <Headphones className="w-4 h-4 mr-1" />
                  Podcasts
                </TabsTrigger>
                <TabsTrigger value="streamer">
                  <Play className="w-4 h-4 mr-1" />
                  Streamers
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value={selectedType} className="mt-0">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredContent.map((creator) => (
                  <Card key={creator.id} className="overflow-hidden hover:border-primary/50 transition-colors group cursor-pointer">
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                      {creator.image}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">
                          {creator.type === 'podcast' ? '🎙️ Podcast' : '📺 Streamer'}
                        </Badge>
                        <Badge variant="secondary">{creator.platform}</Badge>
                      </div>
                      <h3 className="font-bold mb-1">{creator.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{creator.host}</p>
                      <p className="text-xs text-muted-foreground mb-4">{creator.category}</p>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">Preço do Token</p>
                          <p className="font-bold text-primary">R$ {creator.tokenPrice.toFixed(2)}</p>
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
