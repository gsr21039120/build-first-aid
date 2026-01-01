import { useState, useRef } from 'react';
import { Upload, FileJson, CheckCircle2, XCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface ImportResult {
  artistasImportados: number;
  artistasFalharam: number;
  musicasImportadas: number;
  musicasFalharam: number;
  erros: string[];
}

interface ArtistData {
  tipo?: string;
  nome: string;
  spotify_id?: string;
  spotify_url?: string;
  genero_principal?: string;
  origem?: string;
  regiao?: string;
  geracao?: string;
  tipo_criador?: string;
  generos?: string[];
  popularidade?: number;
  seguidores?: number;
  imagem_url?: string;
  bio?: string;
}

interface MusicData {
  nome: string;
  spotify_id?: string;
  spotify_url?: string;
  tipo_lancamento?: string;
  artistas?: string[];
  genero?: string;
  data_lancamento?: string;
  popularidade?: number;
  total_faixas?: number;
  tracklist?: any[];
  imagem_url?: string;
  label?: string;
}

export default function AdminImport() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ImportResult | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/json') {
      setFile(selectedFile);
      setResult(null);
    } else {
      toast({
        title: 'Arquivo inválido',
        description: 'Por favor, selecione um arquivo JSON válido.',
        variant: 'destructive',
      });
    }
  };

  const processImport = async () => {
    if (!file) return;

    setImporting(true);
    setProgress(0);
    setResult(null);

    const importResult: ImportResult = {
      artistasImportados: 0,
      artistasFalharam: 0,
      musicasImportadas: 0,
      musicasFalharam: 0,
      erros: [],
    };

    try {
      const fileContent = await file.text();
      const data = JSON.parse(fileContent);

      const artistas: ArtistData[] = data.artistas || [];
      const musicas: MusicData[] = data.musicas || [];
      const total = artistas.length + musicas.length;
      let processed = 0;

      // Map spotify_id to UUID for linking
      const artistIdMap: Record<string, string> = {};

      // Import artists
      for (const artista of artistas) {
        try {
          const artistRecord = {
            nome: artista.nome,
            spotify_id: artista.spotify_id || null,
            spotify_url: artista.spotify_url || null,
            genero_principal: mapGenero(artista.genero_principal) as any,
            origem: (artista.origem === 'internacional' ? 'internacional' : 'nacional') as any,
            regiao: artista.regiao || null,
            geracao: mapGeracao(artista.geracao) as any,
            tipo_criador: mapTipoCriador(artista.tipo_criador || artista.tipo) as any,
            generos: artista.generos || [],
            popularidade: artista.popularidade || 0,
            seguidores: artista.seguidores || 0,
            imagem_url: artista.imagem_url || null,
            bio: artista.bio || null,
            status: 'ativo' as any,
            verified: false,
          };

          const { data: inserted, error } = await supabase
            .from('fanfuel_artistas')
            .upsert([artistRecord], { onConflict: 'spotify_id' })
            .select('id, spotify_id')
            .maybeSingle();

          if (error) throw error;
          
          if (inserted && artista.spotify_id) {
            artistIdMap[artista.spotify_id] = inserted.id;
          }
          importResult.artistasImportados++;
        } catch (err: any) {
          importResult.artistasFalharam++;
          importResult.erros.push(`Artista "${artista.nome}": ${err.message}`);
        }

        processed++;
        setProgress(Math.round((processed / total) * 100));
      }

      // Import songs
      for (const musica of musicas) {
        try {
          const musicRecord = {
            nome: musica.nome,
            spotify_id: musica.spotify_id || null,
            spotify_url: musica.spotify_url || null,
            tipo_lancamento: mapTipoLancamento(musica.tipo_lancamento) as any,
            artistas: musica.artistas || [],
            genero: mapGenero(musica.genero) as any,
            data_lancamento: musica.data_lancamento || null,
            popularidade: musica.popularidade || 0,
            total_faixas: musica.total_faixas || 1,
            tracklist: musica.tracklist || [],
            imagem_url: musica.imagem_url || null,
            label: musica.label || null,
            status: 'ativo' as any,
            is_lancamento: true,
          };

          const { error } = await supabase
            .from('fanfuel_musicas')
            .upsert([musicRecord], { onConflict: 'spotify_id' });

          if (error) throw error;
          importResult.musicasImportadas++;
        } catch (err: any) {
          importResult.musicasFalharam++;
          importResult.erros.push(`Música "${musica.nome}": ${err.message}`);
        }

        processed++;
        setProgress(Math.round((processed / total) * 100));
      }

      setResult(importResult);
      toast({
        title: 'Importação concluída',
        description: `${importResult.artistasImportados} artistas e ${importResult.musicasImportadas} músicas importados.`,
      });
    } catch (err: any) {
      toast({
        title: 'Erro na importação',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setImporting(false);
    }
  };

  const mapGenero = (genero?: string): string => {
    const mapping: Record<string, string> = {
      'trap_nacional': 'trap_nacional',
      'trap_internacional': 'trap_internacional',
      'trap': 'trap_nacional',
      'funk': 'funk',
      'rap': 'rap',
      'pagode': 'pagode',
      'piseiro': 'piseiro',
      'afrobeats': 'afrobeats',
      'rnb': 'rnb',
      'r&b': 'rnb',
      'eletronico': 'eletronico',
      'eletrônico': 'eletronico',
      'pagodao': 'pagodao',
      'pagodão': 'pagodao',
      'jazz': 'jazz',
      'rock': 'rock',
      'hip_hop': 'hip_hop',
      'hip hop': 'hip_hop',
    };
    return mapping[genero?.toLowerCase() || ''] || 'trap_nacional';
  };

  const mapGeracao = (geracao?: string): string => {
    if (geracao === 'rookie' || geracao === '1st_gen' || geracao === '2nd_gen') {
      return geracao;
    }
    return '2nd_gen';
  };

  const mapTipoCriador = (tipo?: string): string => {
    const mapping: Record<string, string> = {
      'artista': 'artista',
      'produtor': 'produtor',
      'dupla': 'dupla',
      'grupo': 'grupo',
    };
    return mapping[tipo?.toLowerCase() || ''] || 'artista';
  };

  const mapTipoLancamento = (tipo?: string): string => {
    const mapping: Record<string, string> = {
      'single': 'single',
      'ep': 'ep',
      'album': 'album',
      'álbum': 'album',
    };
    return mapping[tipo?.toLowerCase() || ''] || 'single';
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Import Admin</h1>
          <p className="text-muted-foreground">Importe artistas e músicas do Spotify via arquivo JSON</p>
        </div>

        <div className="space-y-6">
          {/* Upload Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileJson className="w-5 h-5 text-primary" />
                Upload de JSON
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div 
                className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-foreground font-medium mb-2">
                  {file ? file.name : 'Clique para selecionar um arquivo JSON'}
                </p>
                <p className="text-muted-foreground text-sm">
                  O arquivo deve conter as chaves "artistas" e/ou "musicas"
                </p>
              </div>

              {file && (
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileJson className="w-5 h-5 text-primary" />
                    <span className="text-foreground">{file.name}</span>
                    <span className="text-muted-foreground text-sm">
                      ({(file.size / 1024).toFixed(1)} KB)
                    </span>
                  </div>
                  <Button 
                    onClick={processImport} 
                    disabled={importing}
                    className="gap-2"
                  >
                    {importing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Importando...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Iniciar Importação
                      </>
                    )}
                  </Button>
                </div>
              )}

              {importing && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Progresso</span>
                    <span className="text-sm font-medium text-foreground">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Card */}
          {result && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Resultado da Importação
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-2xl font-bold text-primary">{result.artistasImportados}</p>
                    <p className="text-sm text-muted-foreground">Artistas importados</p>
                  </div>
                  <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-2xl font-bold text-destructive">{result.artistasFalharam}</p>
                    <p className="text-sm text-muted-foreground">Artistas falharam</p>
                  </div>
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-2xl font-bold text-primary">{result.musicasImportadas}</p>
                    <p className="text-sm text-muted-foreground">Músicas importadas</p>
                  </div>
                  <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-2xl font-bold text-destructive">{result.musicasFalharam}</p>
                    <p className="text-sm text-muted-foreground">Músicas falharam</p>
                  </div>
                </div>

                {result.erros.length > 0 && (
                  <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                      <span className="font-medium text-destructive">Erros ({result.erros.length})</span>
                    </div>
                    <div className="max-h-48 overflow-y-auto space-y-1">
                      {result.erros.map((erro, index) => (
                        <p key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                          {erro}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Instructions Card */}
          <Card>
            <CardHeader>
              <CardTitle>Formato do JSON</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-secondary rounded-lg p-4 overflow-x-auto text-xs text-muted-foreground">
{`{
  "artistas": [
    {
      "nome": "Nome do Artista",
      "spotify_id": "abc123",
      "spotify_url": "https://open.spotify.com/artist/abc123",
      "genero_principal": "trap_nacional",
      "origem": "nacional",
      "generos": ["trap", "hip hop"],
      "popularidade": 75,
      "seguidores": 500000,
      "imagem_url": "https://i.scdn.co/image/xxx"
    }
  ],
  "musicas": [
    {
      "nome": "Nome da Música",
      "spotify_id": "xyz789",
      "spotify_url": "https://open.spotify.com/album/xyz789",
      "tipo_lancamento": "single",
      "artistas": ["Artista 1", "Artista 2"],
      "genero": "trap",
      "data_lancamento": "2024-06-15",
      "popularidade": 80,
      "total_faixas": 1,
      "imagem_url": "https://i.scdn.co/image/yyy"
    }
  ]
}`}
              </pre>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}