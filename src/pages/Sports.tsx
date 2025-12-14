import { Trophy, Users, Gamepad, Star, Medal } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const SPORTS_CATEGORIES = [
  { id: 'youth', name: 'Sub 13-16', icon: Users, description: 'Jovens talentos do futebol brasileiro' },
  { id: 'esports', name: 'E-Sports', icon: Gamepad, description: 'Jogadores profissionais de games competitivos' },
  { id: 'nba_draft', name: 'NBA Draft', icon: Star, description: 'Prospectos para o draft da NBA' },
  { id: 'womens_football', name: 'Futebol Feminino', icon: Trophy, description: 'Atletas do futebol feminino brasileiro' },
  { id: 'gymnastics', name: 'Ginástica Artística', icon: Medal, description: 'Ginastas olímpicos e promessas' },
];

// Mock data for demonstration
const MOCK_ATHLETES = [
  {
    id: '1',
    name: 'Lucas Silva',
    category: 'youth',
    team: 'Flamengo Sub-15',
    position: 'Atacante',
    age: 14,
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=200',
    price: 250,
    change: 12.5,
    investors: 342,
  },
  {
    id: '2',
    name: 'FalleN',
    category: 'esports',
    team: 'Imperial',
    position: 'AWP',
    age: 32,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=200',
    price: 1500,
    change: 8.3,
    investors: 1205,
  },
  {
    id: '3',
    name: 'Maria Eduarda',
    category: 'womens_football',
    team: 'Corinthians',
    position: 'Meio-campo',
    age: 22,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200',
    price: 450,
    change: -2.1,
    investors: 567,
  },
];

export default function Sports() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-sports flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Esportes</h1>
              <p className="text-muted-foreground">Invista no futuro de atletas promissores</p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {SPORTS_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Card key={cat.id} className="bg-card border-border hover:border-sports/50 transition-all cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-xl bg-sports/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-sports/20 transition-colors">
                    <Icon className="w-6 h-6 text-sports" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{cat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Coming Soon Banner */}
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-sports/20 to-transparent border border-sports/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-sports/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-sports" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">Em Breve</h2>
              <p className="text-muted-foreground">
                Estamos finalizando parcerias com clubes e ligas para trazer as melhores oportunidades de investimento em atletas.
              </p>
            </div>
          </div>
        </div>

        {/* Preview Athletes */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Preview de Atletas</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {MOCK_ATHLETES.map((athlete) => (
            <Card key={athlete.id} className="bg-card border-border overflow-hidden">
              <div className="aspect-video relative bg-secondary">
                <img 
                  src={athlete.image} 
                  alt={athlete.name}
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <Badge className="absolute top-3 left-3 bg-sports text-primary-foreground">
                  {SPORTS_CATEGORIES.find(c => c.id === athlete.category)?.name}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display font-bold text-foreground">{athlete.name}</h3>
                    <p className="text-sm text-muted-foreground">{athlete.team}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{athlete.price} FF</p>
                    <p className={`text-xs ${athlete.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {athlete.change >= 0 ? '+' : ''}{athlete.change}%
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>{athlete.position}</span>
                  <span>{athlete.age} anos</span>
                  <span>{athlete.investors} investidores</span>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-gradient-sports hover:opacity-90" disabled>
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
