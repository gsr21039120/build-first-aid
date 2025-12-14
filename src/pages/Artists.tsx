import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { ArtistCard } from '@/components/artists/ArtistCard';
import { supabase } from '@/integrations/supabase/client';
import { Artist } from '@/lib/types';

export default function Artists() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtists() {
      const { data } = await supabase.from('artists').select('*').order('total_raised', { ascending: false });
      if (data) setArtists(data);
      setLoading(false);
    }
    fetchArtists();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Artistas</h1>
        <p className="text-muted-foreground mb-8">Conheça os artistas disponíveis na plataforma</p>
        
        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <div key={i} className="bg-card rounded-xl h-64 animate-pulse border border-border" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {artists.map((artist) => <ArtistCard key={artist.id} artist={artist} />)}
          </div>
        )}
      </main>
    </div>
  );
}
