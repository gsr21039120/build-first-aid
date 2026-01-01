import { useState, useEffect } from 'react';
import { Clock, Filter, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';

interface Release {
  id: string;
  nome: string;
  imagem_url: string | null;
  tipo_lancamento: string;
  data_lancamento: string | null;
  artistas: string[];
  genero: string;
  is_lancamento: boolean;
  created_at: string;
}

const CATEGORIES = [
  { value: 'all', label: 'Todas' },
  { value: 'music', label: 'Música' },
  { value: 'events', label: 'Eventos' },
  { value: 'sports', label: 'Esportes' },
  { value: 'cinema', label: 'Cinema/TV' },
  { value: 'games', label: 'Games' },
  { value: 'literature', label: 'Literatura' },
];

export default function Releases() {
  const navigate = useNavigate();
  const [releases, setReleases] = useState<Release[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    async function fetchReleases() {
      const { data, error } = await supabase
        .from('fanfuel_musicas')
        .select('*')
        .or('is_lancamento.eq.true,status.eq.pre_lancamento')
        .order('created_at', { ascending: false });
      
      if (data) setReleases(data as Release[]);
      setLoading(false);
    }
    fetchReleases();
  }, []);

  const isNewRelease = (createdAt: string) => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return new Date(createdAt) > sevenDaysAgo;
  };

  const filteredReleases = releases.filter((release) => {
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'music') return true; // For now only music
    return false;
  });

  const sortedReleases = [...filteredReleases].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Lançamentos</h1>
              <p className="text-muted-foreground">Novos ativos disponíveis para investimento</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8 p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Filtros:</span>
          </div>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Mais recentes</SelectItem>
              <SelectItem value="oldest">Mais antigos</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Releases Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-card rounded-xl h-72 animate-pulse border border-border" />
            ))}
          </div>
        ) : sortedReleases.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Nenhum lançamento encontrado</h3>
            <p className="text-muted-foreground">Novos ativos serão listados aqui em breve.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedReleases.map((release) => (
              <Card 
                key={release.id} 
                className="overflow-hidden hover:border-primary/40 transition-all group cursor-pointer"
                onClick={() => navigate(`/music?id=${release.id}`)}
              >
                <CardContent className="p-0">
                  {/* Cover Image */}
                  <div className="relative aspect-square overflow-hidden">
                    {release.imagem_url ? (
                      <img 
                        src={release.imagem_url} 
                        alt={release.nome}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                        <Sparkles className="w-12 h-12 text-primary/40" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {isNewRelease(release.created_at) && (
                        <Badge className="bg-primary text-primary-foreground">
                          NOVO
                        </Badge>
                      )}
                      <Badge variant="secondary" className="capitalize">
                        {release.tipo_lancamento}
                      </Badge>
                    </div>

                    {/* Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-bold text-white text-lg truncate">{release.nome}</h3>
                      <p className="text-white/70 text-sm truncate">
                        {release.artistas?.join(', ') || 'Artista'}
                      </p>
                      <p className="text-white/50 text-xs mt-1 capitalize">
                        {release.genero?.replace('_', ' ')}
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Clock className="w-4 h-4" />
                      <span>
                        {release.data_lancamento 
                          ? new Date(release.data_lancamento).toLocaleDateString('pt-BR')
                          : 'Em breve'
                        }
                      </span>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}