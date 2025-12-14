import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { CatalogCard } from '@/components/markets/CatalogCard';
import { supabase } from '@/integrations/supabase/client';
import { CatalogToken } from '@/lib/types';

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
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Catálogos</h1>
        <p className="text-muted-foreground mb-8">Invista em cestas diversificadas de artistas</p>
        
        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <div key={i} className="bg-card rounded-xl h-80 animate-pulse border border-border" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {catalogs.map((catalog) => <CatalogCard key={catalog.id} catalog={catalog} />)}
          </div>
        )}
      </main>
    </div>
  );
}
