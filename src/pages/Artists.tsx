import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { CheckCircle2, Users, Music } from 'lucide-react';

interface FanFuelArtist {
  id: string;
  nome: string;
  spotify_id: string | null;
  spotify_url: string | null;
  genero_principal: string | null;
  origem: string | null;
  regiao: string | null;
  geracao: string | null;
  tipo_criador: string | null;
  generos: string[] | null;
  popularidade: number | null;
  seguidores: number | null;
  imagem_url: string | null;
  bio: string | null;
  status: string | null;
  verified: boolean | null;
  created_at: string;
}

export default function Artists() {
  const [artists, setArtists] = useState<FanFuelArtist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtists() {
      const { data } = await supabase
        .from('fanfuel_artistas')
        .select('*')
        .eq('status', 'ativo')
        .order('popularidade', { ascending: false });
      if (data) setArtists(data);
      setLoading(false);
    }
    fetchArtists();
  }, []);

  const formatFollowers = (num: number | null) => {
    if (!num) return '0';
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const genreLabels: Record<string, string> = {
    trap_nacional: 'Trap Nacional',
    trap_internacional: 'Trap Internacional',
    funk: 'Funk',
    rap: 'Rap',
    pagode: 'Pagode',
    piseiro: 'Piseiro',
    afrobeats: 'Afrobeats',
    rnb: 'R&B',
    eletronico: 'Eletrônico',
    pagodao: 'Pagodão',
    jazz: 'Jazz',
    rock: 'Rock',
    hip_hop: 'Hip Hop',
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Artistas</h1>
        <p className="text-muted-foreground mb-8">Conheça os artistas disponíveis na plataforma</p>
        
        {loading ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-card rounded-xl h-64 animate-pulse border border-border" />
            ))}
          </div>
        ) : artists.length === 0 ? (
          <div className="text-center py-12">
            <Music className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Nenhum artista encontrado</h3>
            <p className="text-muted-foreground">Importe artistas pela página /admin/import</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {artists.map((artist) => (
              <Link key={artist.id} to={`/artist/${artist.spotify_id || artist.id}`}>
                <Card className="overflow-hidden hover:border-primary/40 transition-all group cursor-pointer h-full">
                  <CardContent className="p-0">
                    {/* Artist Image */}
                    <div className="relative aspect-square overflow-hidden">
                      {artist.imagem_url ? (
                        <img 
                          src={artist.imagem_url} 
                          alt={artist.nome}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                          <span className="text-5xl font-bold text-primary-foreground">
                            {artist.nome[0]}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      
                      {/* Verified Badge */}
                      {artist.verified && (
                        <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}

                      {/* Name Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="font-bold text-white text-lg truncate">{artist.nome}</h3>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {genreLabels[artist.genero_principal || ''] || artist.genero_principal}
                        </Badge>
                      </div>
                    </div>

                    {/* Info Footer */}
                    <div className="p-4 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>{formatFollowers(artist.seguidores)} seguidores</span>
                      </div>
                      <Badge variant="outline" className="text-xs capitalize">
                        {artist.origem}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
