import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    const { artistas, musicas } = await req.json()

    const results = {
      artistasImportados: 0,
      artistasFalharam: 0,
      musicasImportadas: 0,
      musicasFalharam: 0,
      erros: [] as string[]
    }

    // Import artists
    for (const artista of artistas || []) {
      try {
        const artistRecord = {
          nome: artista.nome,
          spotify_id: artista.spotify_id || null,
          spotify_url: artista.spotify_url || null,
          genero_principal: mapGenero(artista.genero_principal),
          origem: artista.origem === 'internacional' ? 'internacional' : 'nacional',
          regiao: artista.regiao || null,
          geracao: mapGeracao(artista.geracao),
          tipo_criador: mapTipoCriador(artista.tipo_criador || artista.tipo),
          generos: artista.generos || [],
          popularidade: artista.popularidade || 0,
          seguidores: artista.seguidores || 0,
          imagem_url: artista.imagem_url || null,
          bio: artista.bio || null,
          status: 'ativo',
          verified: false,
        }

        const { error } = await supabase
          .from('fanfuel_artistas')
          .upsert([artistRecord], { onConflict: 'spotify_id' })

        if (error) throw error
        results.artistasImportados++
      } catch (err: any) {
        results.artistasFalharam++
        results.erros.push(`Artista "${artista.nome}": ${err.message}`)
      }
    }

    // Import songs
    for (const musica of musicas || []) {
      try {
        const musicRecord = {
          nome: musica.nome,
          spotify_id: musica.spotify_id || null,
          spotify_url: musica.spotify_url || null,
          tipo_lancamento: mapTipoLancamento(musica.tipo_lancamento),
          artistas: musica.artistas || [],
          genero: mapGenero(musica.genero),
          data_lancamento: musica.data_lancamento || null,
          popularidade: musica.popularidade || 0,
          total_faixas: musica.total_faixas || 1,
          tracklist: musica.tracklist || [],
          imagem_url: musica.imagem_url || null,
          label: musica.label || null,
          status: 'ativo',
          is_lancamento: true,
        }

        const { error } = await supabase
          .from('fanfuel_musicas')
          .upsert([musicRecord], { onConflict: 'spotify_id' })

        if (error) throw error
        results.musicasImportadas++
      } catch (err: any) {
        results.musicasFalharam++
        results.erros.push(`Música "${musica.nome}": ${err.message}`)
      }
    }

    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})

function mapGenero(genero?: string): string {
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
  }
  return mapping[genero?.toLowerCase() || ''] || 'trap_nacional'
}

function mapGeracao(geracao?: string): string {
  if (geracao === 'rookie' || geracao === '1st_gen' || geracao === '2nd_gen') {
    return geracao
  }
  return '2nd_gen'
}

function mapTipoCriador(tipo?: string): string {
  const mapping: Record<string, string> = {
    'artista': 'artista',
    'produtor': 'produtor',
    'dupla': 'dupla',
    'grupo': 'grupo',
  }
  return mapping[tipo?.toLowerCase() || ''] || 'artista'
}

function mapTipoLancamento(tipo?: string): string {
  const mapping: Record<string, string> = {
    'single': 'single',
    'ep': 'ep',
    'album': 'album',
    'álbum': 'album',
  }
  return mapping[tipo?.toLowerCase() || ''] || 'single'
}
