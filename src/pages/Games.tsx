import { Gamepad2, Monitor, Smartphone, Apple } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const GAMES_CATEGORIES = [
  { id: 'pc', name: 'PC', icon: Monitor, description: 'Jogos para computador' },
  { id: 'android', name: 'Android', icon: Smartphone, description: 'Jogos para Android' },
  { id: 'ios', name: 'iOS', icon: Apple, description: 'Jogos para iPhone/iPad' },
];

// Mock data
const MOCK_GAMES = [
  {
    id: '1',
    name: 'Cidade Fantasma',
    developer: 'Aquiris',
    platforms: ['pc', 'android', 'ios'],
    releaseDate: '2025-04',
    downloadsTarget: 5000000,
    currentRaised: 350000,
    targetRaise: 800000,
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400',
    price: 25,
    investors: 1234,
    genre: 'Ação/Aventura',
  },
  {
    id: '2',
    name: 'Samba Soccer',
    developer: 'Tapps Games',
    platforms: ['android', 'ios'],
    releaseDate: '2025-02',
    downloadsTarget: 10000000,
    currentRaised: 500000,
    targetRaise: 600000,
    image: 'https://images.unsplash.com/photo-1493711662062-fa541f7f2f31?w=400',
    price: 15,
    investors: 2456,
    genre: 'Esportes/Casual',
  },
  {
    id: '3',
    name: 'Mata Atlântica',
    developer: 'Rogue Snail',
    platforms: ['pc'],
    releaseDate: '2025-06',
    downloadsTarget: 500000,
    currentRaised: 180000,
    targetRaise: 400000,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    price: 50,
    investors: 567,
    genre: 'Roguelike/Indie',
  },
];

export default function Games() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-games flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Games BR</h1>
              <p className="text-muted-foreground">Invista em jogos brasileiros para PC e mobile</p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {GAMES_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Card key={cat.id} className="bg-card border-border hover:border-games/50 transition-all cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-xl bg-games/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-games/20 transition-colors">
                    <Icon className="w-6 h-6 text-games" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{cat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Coming Soon Banner */}
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-games/20 to-transparent border border-games/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-games/20 flex items-center justify-center">
              <Gamepad2 className="w-8 h-8 text-games" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">Em Breve</h2>
              <p className="text-muted-foreground">
                Parcerias com desenvolvedoras brasileiras para financiamento coletivo e participação nos lucros de jogos.
              </p>
            </div>
          </div>
        </div>

        {/* Preview Games */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Preview de Jogos</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {MOCK_GAMES.map((game) => (
            <Card key={game.id} className="bg-card border-border overflow-hidden">
              <div className="aspect-video relative bg-secondary">
                <img 
                  src={game.image} 
                  alt={game.name}
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute top-3 left-3 flex gap-1">
                  {game.platforms.map((p) => (
                    <Badge key={p} variant="secondary" className="bg-card/80 text-xs">
                      {p.toUpperCase()}
                    </Badge>
                  ))}
                </div>
              </div>
              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-display font-bold text-foreground">{game.name}</h3>
                  <p className="text-sm text-muted-foreground">{game.developer}</p>
                  <Badge variant="outline" className="mt-1 text-xs border-games/30 text-games">
                    {game.genre}
                  </Badge>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Captação</span>
                    <span className="text-foreground font-medium">
                      {((game.currentRaised / game.targetRaise) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <Progress value={(game.currentRaised / game.targetRaise) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>R$ {(game.currentRaised / 1000).toFixed(0)}k</span>
                    <span>R$ {(game.targetRaise / 1000).toFixed(0)}k</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>Lançamento: {game.releaseDate}</span>
                  <span>{game.investors} investidores</span>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-gradient-games hover:opacity-90" disabled>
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
