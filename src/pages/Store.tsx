import { ShoppingBag, Music, Trophy, Film, Gamepad2, BookOpen, Star, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const STORE_CATEGORIES = [
  { id: 'all', name: 'Todos', icon: ShoppingBag },
  { id: 'music', name: 'Música', icon: Music },
  { id: 'sports', name: 'Esportes', icon: Trophy },
  { id: 'cinema', name: 'Cinema', icon: Film },
  { id: 'games', name: 'Games', icon: Gamepad2 },
  { id: 'literature', name: 'Literatura', icon: BookOpen },
];

// Mock products
const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'Camiseta MC Kevinho Tour 2025',
    artist: 'MC Kevinho',
    category: 'music',
    type: 'clothing',
    price: 150,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    stock: 500,
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Poster Autografado - Anitta',
    artist: 'Anitta',
    category: 'music',
    type: 'collectibles',
    price: 250,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
    stock: 100,
    rating: 5.0,
  },
  {
    id: '3',
    name: 'Camisa Oficial Sub-15 Flamengo',
    artist: 'Flamengo',
    category: 'sports',
    type: 'clothing',
    price: 200,
    image: 'https://images.unsplash.com/photo-1580087256394-dc596e1c8f4f?w=400',
    stock: 300,
    rating: 4.9,
  },
  {
    id: '4',
    name: 'Ingresso VIP - Premiere Filme',
    artist: 'O Último Samba',
    category: 'cinema',
    type: 'experiences',
    price: 500,
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400',
    stock: 50,
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Mousepad Gamer - Cidade Fantasma',
    artist: 'Aquiris',
    category: 'games',
    type: 'accessories',
    price: 80,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    stock: 200,
    rating: 4.5,
  },
  {
    id: '6',
    name: 'Livro Autografado - Propósito Eterno',
    artist: 'Pr. Marcos Silva',
    category: 'literature',
    type: 'collectibles',
    price: 120,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    stock: 150,
    rating: 4.9,
  },
];

const typeLabels: Record<string, string> = {
  clothing: 'Vestuário',
  accessories: 'Acessórios',
  collectibles: 'Colecionáveis',
  digital: 'Digital',
  experiences: 'Experiências',
};

export default function Store() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">FanFuel Store</h1>
              <p className="text-muted-foreground">Produtos exclusivos dos seus artistas e marcas favoritas</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Package className="w-4 h-4" />
                <span className="text-sm">Produtos</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">156</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Star className="w-4 h-4" />
                <span className="text-sm">Artistas</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">45</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <ShoppingBag className="w-4 h-4" />
                <span className="text-sm">Vendas</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">2,345</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Star className="w-4 h-4 text-warning" />
                <span className="text-sm">Avaliação</span>
              </div>
              <p className="text-2xl font-display font-bold text-warning">4.8</p>
            </CardContent>
          </Card>
        </div>

        {/* Categories Tabs */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="bg-secondary border border-border flex-wrap h-auto gap-1 p-1">
            {STORE_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {cat.name}
                </TabsTrigger>
              );
            })}
          </TabsList>
          
          <TabsContent value="all" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MOCK_PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
          
          {STORE_CATEGORIES.slice(1).map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_PRODUCTS.filter(p => p.category === cat.id).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Coming Soon */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/20 to-transparent border border-primary/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">Em Breve</h2>
              <p className="text-muted-foreground">
                A loja estará disponível após a integração com os parceiros. Compras serão feitas exclusivamente com FF Tokens.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ProductCard({ product }: { product: typeof MOCK_PRODUCTS[0] }) {
  return (
    <Card className="bg-card border-border overflow-hidden group">
      <div className="aspect-square relative bg-secondary">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 left-3 bg-card/80 text-foreground">
          {typeLabels[product.type]}
        </Badge>
        {product.stock < 100 && (
          <Badge className="absolute top-3 right-3 bg-warning text-warning-foreground">
            Últimas unidades
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="mb-3">
          <h3 className="font-semibold text-foreground line-clamp-2">{product.name}</h3>
          <p className="text-sm text-muted-foreground">{product.artist}</p>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <div className="w-5 h-5 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-[8px] font-bold text-primary-foreground">FF</span>
            </div>
            <span className="font-bold text-foreground">{product.price}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-warning fill-warning" />
            <span className="text-sm text-foreground">{product.rating}</span>
          </div>
        </div>

        <Button className="w-full bg-gradient-primary hover:opacity-90" disabled>
          Comprar
        </Button>
      </CardContent>
    </Card>
  );
}
