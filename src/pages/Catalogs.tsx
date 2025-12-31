import { useState, useEffect } from 'react';
import { CatalogCard } from '@/components/markets/CatalogCard';
import { supabase } from '@/integrations/supabase/client';
import { CatalogToken } from '@/lib/types';

// Mapeamento de imagens de capa para cada catálogo (usando capas de artistas representativos)
const catalogCoverImages: Record<string, string> = {
  'TRAP': '/covers/o_bagulho_e_trap_ii.jpg',
  'FUNK': '/covers/vai_tomando.jpg',
  'DEREK': '/covers/u.jpg',
  'TRAPBR': '/covers/quadrilha_do_g8.jpg',
  'UNDGND': '/covers/calzone_tapes_3.jpg',
  'PROD': '/covers/murda_dance.jpg',
};

export default function Catalogs() {
  const [catalogs, setCatalogs] = useState<CatalogToken[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCatalogs() {
      const { data } = await supabase.from('catalog_tokens').select('*');
      if (data) setCatalogs(data);
      setLoading(false);
    }
    fetchCatalogs();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Catálogos</h1>
        <p className="text-muted-foreground mb-8">Invista em cestas diversificadas de artistas</p>
        
        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <div key={i} className="bg-card rounded-xl h-80 animate-pulse border border-border" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {catalogs.map((catalog) => (
              <CatalogCard 
                key={catalog.id} 
                catalog={catalog} 
                coverImage={catalogCoverImages[catalog.symbol]}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
