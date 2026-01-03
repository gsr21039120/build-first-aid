const ARTIST_NAME_CORRECTIONS: Record<string, string> = {
  // Abreviações comuns
  MC: 'MC',
  DJ: 'DJ',

  // Correções pedidas
  'MC GP': 'GP',
  Raffa: 'Raffa Moreira',
  Fab: 'Fab Godamn',
  Jovem: 'Jovem Dex',
  Tasha: 'Tasha & Tracie',
  LPT: 'LPT Zlatan',
  Major: 'Major RD',
  TZ: 'TZ da Coronel',
  Ryu: 'Ryu, the Renner',

  // Outros ajustes úteis
  Yunk: 'Yunk Vino',
};

const clean = (value: string) =>
  value
    .replace(/\s+/g, ' ')
    .replace(/^\s+|\s+$/g, '')
    .replace(/,+$/g, '')
    .trim();

const stripPrefixPunctuation = (value: string) => value.replace(/[^A-Za-zÀ-ÿ]/g, '');

/**
 * Normaliza nomes de artistas sem cortar indevidamente (ex: "TZ da Coronel").
 * - Remove prefixos "MC"/"DJ" quando existirem
 * - Aplica correções pontuais (abreviações -> nome completo)
 */
export function getArtistDisplayName(input: string): string {
  const raw = clean(String(input ?? ''));
  if (!raw) return '';

  const direct = ARTIST_NAME_CORRECTIONS[raw];
  if (direct) return direct;

  const parts = raw.split(' ');
  const prefix = stripPrefixPunctuation(parts[0]);

  if (parts.length > 1 && (prefix === 'MC' || prefix === 'DJ')) {
    const rest = clean(parts.slice(1).join(' '));
    return ARTIST_NAME_CORRECTIONS[rest] ?? rest;
  }

  // Sem prefixo: mantém o nome completo (não corta no 1º nome)
  return raw;
}

export function formatArtistsDisplay(artists: string[] | null | undefined): string {
  const list = (artists ?? []).map(getArtistDisplayName).filter(Boolean);
  return list.length ? list.join(', ') : 'Artista';
}
