import { BookOpen, Church, Heart, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const LITERATURE_CATEGORIES = [
  { id: 'gospel', name: 'Gospel', icon: Church, description: 'Literatura cristã e religiosa' },
  { id: 'drama', name: 'Drama', icon: Heart, description: 'Romances e ficção dramática' },
  { id: 'self_help', name: 'Autoajuda', icon: Lightbulb, description: 'Desenvolvimento pessoal' },
];

// Mock data
const MOCK_BOOKS = [
  {
    id: '1',
    name: 'Propósito Eterno',
    author: 'Pr. Marcos Silva',
    category: 'gospel',
    publisher: 'Editora Vida',
    releaseDate: '2025-01',
    salesTarget: 100000,
    currentRaised: 45000,
    targetRaise: 80000,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    price: 30,
    investors: 456,
  },
  {
    id: '2',
    name: 'Amor em Tempos de Caos',
    author: 'Ana Carolina Mendes',
    category: 'drama',
    publisher: 'Intrínseca',
    releaseDate: '2025-03',
    salesTarget: 50000,
    currentRaised: 28000,
    targetRaise: 50000,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    price: 25,
    investors: 312,
  },
  {
    id: '3',
    name: 'Mindset do Sucesso',
    author: 'Roberto Shinyashiki',
    category: 'self_help',
    publisher: 'Gente',
    releaseDate: '2025-02',
    salesTarget: 200000,
    currentRaised: 120000,
    targetRaise: 150000,
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400',
    price: 40,
    investors: 890,
  },
];

export default function Literature() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-literature flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Literatura</h1>
              <p className="text-muted-foreground">Invista em livros e autores brasileiros</p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {LITERATURE_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Card key={cat.id} className="bg-card border-border hover:border-literature/50 transition-all cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-xl bg-literature/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-literature/20 transition-colors">
                    <Icon className="w-6 h-6 text-literature" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{cat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Coming Soon Banner */}
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-literature/20 to-transparent border border-literature/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-literature/20 flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-literature" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">Em Breve</h2>
              <p className="text-muted-foreground">
                Parcerias com editoras e autores para oferecer participação em royalties de livros e lançamentos.
              </p>
            </div>
          </div>
        </div>

        {/* Preview Books */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Preview de Livros</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {MOCK_BOOKS.map((book) => (
            <Card key={book.id} className="bg-card border-border overflow-hidden">
              <div className="aspect-[3/4] relative bg-secondary">
                <img 
                  src={book.image} 
                  alt={book.name}
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <Badge className="absolute top-3 left-3 bg-literature text-primary-foreground">
                  {LITERATURE_CATEGORIES.find(c => c.id === book.category)?.name}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-display font-bold text-foreground">{book.name}</h3>
                  <p className="text-sm text-muted-foreground">{book.author}</p>
                  <p className="text-xs text-muted-foreground">{book.publisher}</p>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Captação</span>
                    <span className="text-foreground font-medium">
                      {((book.currentRaised / book.targetRaise) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <Progress value={(book.currentRaised / book.targetRaise) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>R$ {(book.currentRaised / 1000).toFixed(0)}k</span>
                    <span>R$ {(book.targetRaise / 1000).toFixed(0)}k</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>Lançamento: {book.releaseDate}</span>
                  <span>{book.investors} investidores</span>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-gradient-literature hover:opacity-90" disabled>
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
