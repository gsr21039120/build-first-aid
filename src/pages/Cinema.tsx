import { Film, Clapperboard, Tv, Theater, Play } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const CINEMA_CATEGORIES = [
  { id: 'movies', name: 'Filmes', icon: Film, description: 'Contratos futuros de bilheteria' },
  { id: 'series', name: 'Séries', icon: Tv, description: 'Produções para TV e streaming' },
  { id: 'theater', name: 'Teatro', icon: Theater, description: 'Espetáculos teatrais' },
  { id: 'ott', name: 'Streaming', icon: Play, description: 'Produções originais de plataformas' },
];

// Mock data
const MOCK_PRODUCTIONS = [
  {
    id: '1',
    name: 'O Último Samba',
    category: 'movies',
    director: 'Fernando Meirelles',
    releaseDate: '2025-03',
    targetBoxOffice: 50000000,
    currentRaised: 2500000,
    targetRaise: 5000000,
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400',
    price: 100,
    investors: 892,
  },
  {
    id: '2',
    name: 'Favela Rising',
    category: 'series',
    director: 'José Padilha',
    releaseDate: '2025-06',
    targetBoxOffice: null,
    currentRaised: 1200000,
    targetRaise: 3000000,
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400',
    price: 75,
    investors: 445,
  },
  {
    id: '3',
    name: 'Hamlet Tropical',
    category: 'theater',
    director: 'Grupo Galpão',
    releaseDate: '2025-01',
    targetBoxOffice: 5000000,
    currentRaised: 800000,
    targetRaise: 1500000,
    image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=400',
    price: 50,
    investors: 234,
  },
];

export default function Cinema() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-cinema flex items-center justify-center">
              <Film className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Cinema/TV/OTT</h1>
              <p className="text-muted-foreground">Contratos futuros de bilheteria e produções audiovisuais</p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {CINEMA_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Card key={cat.id} className="bg-card border-border hover:border-cinema/50 transition-all cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-xl bg-cinema/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-cinema/20 transition-colors">
                    <Icon className="w-6 h-6 text-cinema" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{cat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Coming Soon Banner */}
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-cinema/20 to-transparent border border-cinema/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-cinema/20 flex items-center justify-center">
              <Clapperboard className="w-8 h-8 text-cinema" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">Em Breve</h2>
              <p className="text-muted-foreground">
                Parcerias com produtoras e distribuidoras para oferecer contratos futuros de bilheteria e participação em produções.
              </p>
            </div>
          </div>
        </div>

        {/* Preview Productions */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Preview de Produções</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {MOCK_PRODUCTIONS.map((prod) => (
            <Card key={prod.id} className="bg-card border-border overflow-hidden">
              <div className="aspect-video relative bg-secondary">
                <img 
                  src={prod.image} 
                  alt={prod.name}
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <Badge className="absolute top-3 left-3 bg-cinema text-primary-foreground">
                  {CINEMA_CATEGORIES.find(c => c.id === prod.category)?.name}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-display font-bold text-foreground">{prod.name}</h3>
                  <p className="text-sm text-muted-foreground">Dir. {prod.director}</p>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Captação</span>
                    <span className="text-foreground font-medium">
                      {((prod.currentRaised / prod.targetRaise) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <Progress value={(prod.currentRaised / prod.targetRaise) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>R$ {(prod.currentRaised / 1000000).toFixed(1)}M</span>
                    <span>R$ {(prod.targetRaise / 1000000).toFixed(1)}M</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>Lançamento: {prod.releaseDate}</span>
                  <span>{prod.investors} investidores</span>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-gradient-cinema hover:opacity-90" disabled>
                    Investir
                  </Button>
                  <Button variant="outline" className="flex-1 border-border" disabled>
                    Apostar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
