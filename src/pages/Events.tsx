import { useState } from 'react';
import { Calendar, MapPin, Users, Ticket, TrendingUp, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Event {
  id: string;
  name: string;
  type: 'party' | 'festival' | 'concert';
  date: string;
  location: string;
  capacity: number;
  ticketsSold: number;
  tokenPrice: number;
  priceChange: number;
  image: string;
  featured?: boolean;
}

const mockEvents: Event[] = [
  {
    id: '1',
    name: 'Trap Invasion 2025',
    type: 'party',
    date: '2025-02-15',
    location: 'São Paulo, SP',
    capacity: 5000,
    ticketsSold: 3200,
    tokenPrice: 45.00,
    priceChange: 12.5,
    image: '🎪',
    featured: true,
  },
  {
    id: '2',
    name: 'Funk Festival Brasil',
    type: 'festival',
    date: '2025-03-20',
    location: 'Rio de Janeiro, RJ',
    capacity: 30000,
    ticketsSold: 18500,
    tokenPrice: 120.00,
    priceChange: 8.3,
    image: '🎭',
    featured: true,
  },
  {
    id: '3',
    name: 'Underground Session',
    type: 'party',
    date: '2025-01-28',
    location: 'Belo Horizonte, MG',
    capacity: 2000,
    ticketsSold: 1800,
    tokenPrice: 28.00,
    priceChange: -2.1,
    image: '🎤',
  },
  {
    id: '4',
    name: 'Pagode na Praia',
    type: 'concert',
    date: '2025-02-01',
    location: 'Salvador, BA',
    capacity: 8000,
    ticketsSold: 6500,
    tokenPrice: 65.00,
    priceChange: 15.8,
    image: '🏖️',
  },
];

export default function Events() {
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredEvents = selectedType === 'all' 
    ? mockEvents 
    : mockEvents.filter(e => e.type === selectedType);

  const featuredEvents = mockEvents.filter(e => e.featured);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Ticket className="w-4 h-4" />
              Eventos Tokenizados
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Invista em <span className="text-primary">Eventos</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Participe do sucesso dos maiores eventos do Brasil. 
              Compre tokens e lucre com a bilheteria.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-12 border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Eventos em Destaque
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:border-primary/50 transition-colors">
                <div className="flex">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-5xl">
                    {event.image}
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Badge variant="secondary" className="mb-2">
                          {event.type === 'party' ? 'Festa' : event.type === 'festival' ? 'Festival' : 'Show'}
                        </Badge>
                        <h3 className="font-bold text-lg">{event.name}</h3>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">R$ {event.tokenPrice.toFixed(2)}</p>
                        <p className={`text-xs ${event.priceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {event.priceChange >= 0 ? '+' : ''}{event.priceChange}%
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(event.date).toLocaleDateString('pt-BR')}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {event.location}
                      </span>
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Ingressos vendidos</span>
                        <span>{Math.round((event.ticketsSold / event.capacity) * 100)}%</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${(event.ticketsSold / event.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Tabs defaultValue="all" onValueChange={setSelectedType}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Todos os Eventos</h2>
              <TabsList>
                <TabsTrigger value="all">Todos</TabsTrigger>
                <TabsTrigger value="party">Festas</TabsTrigger>
                <TabsTrigger value="festival">Festivais</TabsTrigger>
                <TabsTrigger value="concert">Shows</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value={selectedType} className="mt-0">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredEvents.map((event) => (
                  <Card key={event.id} className="overflow-hidden hover:border-primary/50 transition-colors group cursor-pointer">
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                      {event.image}
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="outline" className="mb-2">
                        {event.type === 'party' ? 'Festa' : event.type === 'festival' ? 'Festival' : 'Show'}
                      </Badge>
                      <h3 className="font-bold mb-2">{event.name}</h3>
                      
                      <div className="space-y-1 text-sm text-muted-foreground mb-4">
                        <p className="flex items-center gap-2">
                          <Calendar className="w-3 h-3" />
                          {new Date(event.date).toLocaleDateString('pt-BR')}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </p>
                        <p className="flex items-center gap-2">
                          <Users className="w-3 h-3" />
                          {event.capacity.toLocaleString()} pessoas
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">Preço do Token</p>
                          <p className="font-bold text-primary">R$ {event.tokenPrice.toFixed(2)}</p>
                        </div>
                        <Button size="sm">Investir</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Nenhum evento encontrado</h3>
              <p className="text-muted-foreground">
                Novos eventos serão adicionados em breve.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
