// ============= FANFUEL NAVIGATION STRUCTURE =============

export interface MenuItem {
  id: string;
  label: string;
  path?: string;
  icon?: string;
  children?: MenuItem[];
}

export interface MainNavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
}

export interface CategoryMenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  children: MenuItem[];
}

// ============= MAIN NAVIGATION (Top Bar - Right Aligned) =============
export const MAIN_NAV: MainNavItem[] = [
  { id: 'portfolio', label: 'Portfólio', path: '/portfolio', icon: 'TrendingUp' },
  { id: 'learn', label: 'Aprenda', path: '/learn', icon: 'GraduationCap' },
  { id: 'friends', label: 'Amigos', path: '/friends', icon: 'Users' },
  { id: 'store', label: 'Loja', path: '/store', icon: 'ShoppingBag' },
  { id: 'save', label: 'Poupe', path: '/stake', icon: 'PiggyBank' },
];

// ============= CATEGORY MENU (Cascade Dropdown) =============

// --- MÚSICA ---
const musicMenu: CategoryMenuItem = {
  id: 'music',
  label: 'Música',
  icon: 'Music',
  path: '/music',
  children: [
    {
      id: 'musicas',
      label: 'Músicas',
      path: '/music/songs',
      children: [
        { id: 'trap', label: 'Trap', path: '/music/songs?genre=trap' },
        { id: 'funk', label: 'Funk', path: '/music/songs?genre=funk' },
        { id: 'rock', label: 'Rock', path: '/music/songs?genre=rock' },
        { id: 'rap', label: 'Rap', path: '/music/songs?genre=rap' },
        { id: 'pagode', label: 'Pagode', path: '/music/songs?genre=pagode' },
        { id: 'piseiro', label: 'Piseiro', path: '/music/songs?genre=piseiro' },
        { id: 'afrobeats', label: 'Afrobeats', path: '/music/songs?genre=afrobeats' },
        { id: 'rnb', label: 'R&B', path: '/music/songs?genre=rnb' },
        { id: 'eletronico', label: 'Eletrônico', path: '/music/songs?genre=eletronico' },
        { id: 'pagodao', label: 'Pagodão', path: '/music/songs?genre=pagodao' },
        { id: 'jazz', label: 'Jazz', path: '/music/songs?genre=jazz' },
      ],
    },
    {
      id: 'catalogos',
      label: 'Catálogos e Fundos',
      path: '/catalogs',
      children: [
        {
          id: 'underground',
          label: 'Underground',
          children: [
            { id: 'underground-nacionais', label: 'Nacionais', path: '/catalogs?type=underground&origin=nacional' },
            { id: 'underground-internacionais', label: 'Internacionais', path: '/catalogs?type=underground&origin=internacional' },
            { id: 'underground-mistos', label: 'Mistos', path: '/catalogs?type=underground&origin=misto' },
          ],
        },
        {
          id: 'mainstream',
          label: 'Mainstream',
          children: [
            { id: 'mainstream-nacionais', label: 'Nacionais', path: '/catalogs?type=mainstream&origin=nacional' },
            { id: 'mainstream-internacionais', label: 'Internacionais', path: '/catalogs?type=mainstream&origin=internacional' },
            { id: 'mainstream-mistos', label: 'Mistos', path: '/catalogs?type=mainstream&origin=misto' },
          ],
        },
      ],
    },
    {
      id: 'artistas',
      label: 'Artistas',
      path: '/artists',
      children: [
        {
          id: 'artistas-nacionais',
          label: 'Nacionais',
          children: [
            { id: 'artistas-nordeste', label: 'Nordeste', path: '/artists?origin=nacional&region=nordeste' },
            { id: 'artistas-sudeste', label: 'Sudeste', path: '/artists?origin=nacional&region=sudeste' },
            { id: 'artistas-centro-oeste', label: 'Centro-Oeste', path: '/artists?origin=nacional&region=centro-oeste' },
            { id: 'artistas-norte', label: 'Norte', path: '/artists?origin=nacional&region=norte' },
            { id: 'artistas-sul', label: 'Sul', path: '/artists?origin=nacional&region=sul' },
          ],
        },
        {
          id: 'artistas-internacionais',
          label: 'Internacionais',
          children: [
            { id: 'artistas-eua', label: 'Estados Unidos', path: '/artists?origin=internacional&country=eua' },
            { id: 'artistas-africa', label: 'África', path: '/artists?origin=internacional&country=africa' },
            { id: 'artistas-latam', label: 'América Latina', path: '/artists?origin=internacional&country=latam' },
            { id: 'artistas-europa', label: 'Europa', path: '/artists?origin=internacional&country=europa' },
            { id: 'artistas-asia', label: 'Ásia', path: '/artists?origin=internacional&country=asia' },
          ],
        },
      ],
    },
    {
      id: 'selos',
      label: 'Selos/Gravadoras',
      path: '/music/labels',
      children: [
        { id: 'selos-nacionais', label: 'Nacionais', path: '/music/labels?origin=nacional' },
        { id: 'selos-internacionais', label: 'Internacionais', path: '/music/labels?origin=internacional' },
      ],
    },
  ],
};

// --- EVENTOS ---
const eventsMenu: CategoryMenuItem = {
  id: 'events',
  label: 'Eventos',
  icon: 'CalendarDays',
  path: '/events',
  children: [
    {
      id: 'festas',
      label: 'Festas',
      path: '/events/parties',
      children: [
        { id: 'festas-nordeste', label: 'Nordeste', path: '/events/parties?region=nordeste' },
        { id: 'festas-sudeste', label: 'Sudeste', path: '/events/parties?region=sudeste' },
        { id: 'festas-centro-oeste', label: 'Centro-Oeste', path: '/events/parties?region=centro-oeste' },
        { id: 'festas-norte', label: 'Norte', path: '/events/parties?region=norte' },
        { id: 'festas-sul', label: 'Sul', path: '/events/parties?region=sul' },
      ],
    },
    {
      id: 'festivais',
      label: 'Festivais',
      path: '/events/festivals',
      children: [
        { id: 'fest-5k', label: 'Até 5.000 pessoas', path: '/events/festivals?size=5k' },
        { id: 'fest-10k', label: '5.000 a 10.000 pessoas', path: '/events/festivals?size=10k' },
        { id: 'fest-20k', label: '10.000 a 20.000 pessoas', path: '/events/festivals?size=20k' },
        { id: 'fest-30k', label: '20.000 a 30.000 pessoas', path: '/events/festivals?size=30k' },
        { id: 'fest-30k-plus', label: 'Acima de 30.000 pessoas', path: '/events/festivals?size=30k-plus' },
      ],
    },
    {
      id: 'produtoras',
      label: 'Produtoras',
      path: '/events/producers',
      children: [
        { id: 'produtoras-nacionais', label: 'Nacionais', path: '/events/producers?origin=nacional' },
        { id: 'produtoras-internacionais', label: 'Internacionais', path: '/events/producers?origin=internacional' },
      ],
    },
  ],
};

// --- ESPORTES ---
const sportsMenu: CategoryMenuItem = {
  id: 'sports',
  label: 'Esportes',
  icon: 'Trophy',
  path: '/sports',
  children: [
    {
      id: 'futebol',
      label: 'Futebol',
      path: '/sports/football',
      children: [
        {
          id: 'futebol-categoria',
          label: 'Por Categoria',
          children: [
            { id: 'futebol-masc-sub16', label: 'Masculino Sub 16', path: '/sports/football?cat=masc-sub16' },
            { id: 'futebol-masc-pro', label: 'Masculino Profissional', path: '/sports/football?cat=masc-pro' },
            { id: 'futebol-fem', label: 'Feminino', path: '/sports/football?cat=fem' },
            { id: 'futebol-praia', label: 'Futebol de Praia', path: '/sports/football?cat=praia' },
            { id: 'futsal', label: 'Futsal', path: '/sports/football?cat=futsal' },
          ],
        },
        {
          id: 'futebol-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'futebol-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'futebol-serie-a', label: 'Série A', path: '/sports/football/athletes?origin=br&league=serie-a' },
                { id: 'futebol-serie-b', label: 'Série B', path: '/sports/football/athletes?origin=br&league=serie-b' },
                { id: 'futebol-exterior', label: 'Jogando no Exterior', path: '/sports/football/athletes?origin=br&league=exterior' },
              ],
            },
            {
              id: 'futebol-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'futebol-am-sul', label: 'América do Sul', path: '/sports/football/athletes?origin=int&region=am-sul' },
                { id: 'futebol-europa', label: 'Europa', path: '/sports/football/athletes?origin=int&region=europa' },
                { id: 'futebol-am-norte', label: 'América do Norte', path: '/sports/football/athletes?origin=int&region=am-norte' },
                { id: 'futebol-africa', label: 'África', path: '/sports/football/athletes?origin=int&region=africa' },
                { id: 'futebol-asia', label: 'Ásia', path: '/sports/football/athletes?origin=int&region=asia' },
              ],
            },
          ],
        },
        {
          id: 'futebol-clubes',
          label: 'Clubes/Times',
          children: [
            {
              id: 'futebol-clubes-br',
              label: 'Brasileiro(a)s',
              children: [
                { id: 'clubes-serie-a', label: 'Série A', path: '/sports/football/clubs?origin=br&league=serie-a' },
                { id: 'clubes-serie-b', label: 'Série B', path: '/sports/football/clubs?origin=br&league=serie-b' },
                { id: 'clubes-serie-c', label: 'Série C', path: '/sports/football/clubs?origin=br&league=serie-c' },
                { id: 'clubes-serie-d', label: 'Série D', path: '/sports/football/clubs?origin=br&league=serie-d' },
              ],
            },
            {
              id: 'futebol-clubes-int',
              label: 'Internacionais',
              children: [
                { id: 'clubes-europa', label: 'Europa', path: '/sports/football/clubs?origin=int&region=europa' },
                { id: 'clubes-am-sul', label: 'América do Sul', path: '/sports/football/clubs?origin=int&region=am-sul' },
                { id: 'clubes-am-norte', label: 'América do Norte', path: '/sports/football/clubs?origin=int&region=am-norte' },
                { id: 'clubes-asia', label: 'Ásia', path: '/sports/football/clubs?origin=int&region=asia' },
              ],
            },
          ],
        },
        {
          id: 'futebol-competicoes',
          label: 'Competições/Ligas',
          children: [
            { id: 'kings-league', label: 'Kings League', path: '/sports/football/competitions?comp=kings-league' },
            { id: 'copinha', label: 'Copa São Paulo de Futebol Júnior', path: '/sports/football/competitions?comp=copinha' },
            { id: 'taca-favelas', label: 'Taça das Favelas', path: '/sports/football/competitions?comp=taca-favelas' },
          ],
        },
        {
          id: 'torcidas',
          label: 'Torcidas Organizadas',
          children: [
            { id: 'gavioes', label: 'Gaviões da Fiel', path: '/sports/football/fans?org=gavioes' },
            { id: 'torcida-jovem', label: 'Torcida Jovem', path: '/sports/football/fans?org=torcida-jovem' },
            { id: 'independente', label: 'Independente', path: '/sports/football/fans?org=independente' },
          ],
        },
      ],
    },
    {
      id: 'basquete',
      label: 'Basquete',
      path: '/sports/basketball',
      children: [
        {
          id: 'basquete-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'basquete-atletas-br',
              label: 'Brasileiro(a)s',
              children: [
                { id: 'basquete-nbb', label: 'NBB', path: '/sports/basketball/athletes?origin=br&league=nbb' },
                { id: 'basquete-nba', label: 'NBA', path: '/sports/basketball/athletes?origin=br&league=nba' },
                { id: 'basquete-outras', label: 'Outras ligas', path: '/sports/basketball/athletes?origin=br&league=outras' },
              ],
            },
            {
              id: 'basquete-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'basquete-int-nba', label: 'NBA', path: '/sports/basketball/athletes?origin=int&league=nba' },
                { id: 'basquete-euroleague', label: 'EuroLeague', path: '/sports/basketball/athletes?origin=int&league=euroleague' },
                { id: 'basquete-latam', label: 'América Latina', path: '/sports/basketball/athletes?origin=int&league=latam' },
              ],
            },
          ],
        },
        {
          id: 'basquete-clubes',
          label: 'Clubes/Times',
          children: [
            { id: 'nbb-clubes', label: 'NBB (Nacional)', path: '/sports/basketball/clubs?league=nbb' },
            { id: 'lbf', label: 'LBF – Liga de Basquete Feminino', path: '/sports/basketball/clubs?league=lbf' },
            { id: 'liga-ouro', label: 'Liga Ouro', path: '/sports/basketball/clubs?league=liga-ouro' },
            { id: 'copa-super8', label: 'Copa Super 8', path: '/sports/basketball/clubs?league=super8' },
            { id: 'cbb', label: 'Campeonato Brasileiro de Clubes', path: '/sports/basketball/clubs?league=cbb' },
          ],
        },
        {
          id: 'basquete-competicoes',
          label: 'Competições',
          children: [
            { id: 'comp-nbb', label: 'NBB', path: '/sports/basketball/competitions?comp=nbb' },
            { id: 'comp-lbf', label: 'LBF', path: '/sports/basketball/competitions?comp=lbf' },
            { id: 'comp-liga-ouro', label: 'Liga Ouro', path: '/sports/basketball/competitions?comp=liga-ouro' },
            { id: 'comp-super8', label: 'Copa Super 8', path: '/sports/basketball/competitions?comp=super8' },
            { id: 'comp-cbb', label: 'Campeonato Brasileiro de Clubes', path: '/sports/basketball/competitions?comp=cbb' },
          ],
        },
      ],
    },
    {
      id: 'volei',
      label: 'Vôlei',
      path: '/sports/volleyball',
      children: [
        {
          id: 'volei-categoria',
          label: 'Por Categoria',
          children: [
            { id: 'volei-masc', label: 'Masculino', path: '/sports/volleyball?cat=masculino' },
            { id: 'volei-fem', label: 'Feminino', path: '/sports/volleyball?cat=feminino' },
            { id: 'volei-praia', label: 'Vôlei de Praia', path: '/sports/volleyball?cat=praia' },
          ],
        },
        {
          id: 'volei-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'volei-atletas-br',
              label: 'Brasileiro(a)s',
              children: [
                { id: 'volei-superliga', label: 'Superliga', path: '/sports/volleyball/athletes?origin=br&league=superliga' },
                { id: 'volei-exterior', label: 'Jogando no Exterior', path: '/sports/volleyball/athletes?origin=br&league=exterior' },
                { id: 'volei-selecao', label: 'Seleção Brasileira', path: '/sports/volleyball/athletes?origin=br&league=selecao' },
              ],
            },
            {
              id: 'volei-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'volei-int-europa', label: 'Europa', path: '/sports/volleyball/athletes?origin=int&region=europa' },
                { id: 'volei-int-asia', label: 'Ásia', path: '/sports/volleyball/athletes?origin=int&region=asia' },
                { id: 'volei-int-am-norte', label: 'América do Norte', path: '/sports/volleyball/athletes?origin=int&region=am-norte' },
              ],
            },
          ],
        },
        {
          id: 'volei-clubes',
          label: 'Clubes/Times',
          children: [
            { id: 'superliga-masc', label: 'Superliga Masculina', path: '/sports/volleyball/clubs?league=superliga-masc' },
            { id: 'superliga-fem', label: 'Superliga Feminina', path: '/sports/volleyball/clubs?league=superliga-fem' },
            { id: 'volei-ligas-int', label: 'Ligas Internacionais', path: '/sports/volleyball/clubs?league=internacional' },
          ],
        },
      ],
    },
    {
      id: 'judo',
      label: 'Judô',
      path: '/sports/judo',
      children: [
        {
          id: 'judo-peso',
          label: 'Por Categoria de Peso',
          children: [
            { id: 'judo-ligeiro', label: 'Ligeiro', path: '/sports/judo?weight=ligeiro' },
            { id: 'judo-meio-leve', label: 'Meio-Leve', path: '/sports/judo?weight=meio-leve' },
            { id: 'judo-leve', label: 'Leve', path: '/sports/judo?weight=leve' },
            { id: 'judo-meio-medio', label: 'Meio-Médio', path: '/sports/judo?weight=meio-medio' },
            { id: 'judo-medio', label: 'Médio', path: '/sports/judo?weight=medio' },
            { id: 'judo-meio-pesado', label: 'Meio-Pesado', path: '/sports/judo?weight=meio-pesado' },
            { id: 'judo-pesado', label: 'Pesado', path: '/sports/judo?weight=pesado' },
          ],
        },
        {
          id: 'judo-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'judo-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'judo-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/judo/athletes?origin=br&type=medalhistas' },
                { id: 'judo-selecao', label: 'Seleção Brasileira', path: '/sports/judo/athletes?origin=br&type=selecao' },
                { id: 'judo-promessas', label: 'Promessas', path: '/sports/judo/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'judo-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'judo-japao', label: 'Japão', path: '/sports/judo/athletes?origin=int&country=japao' },
                { id: 'judo-franca', label: 'França', path: '/sports/judo/athletes?origin=int&country=franca' },
                { id: 'judo-coreia', label: 'Coreia do Sul', path: '/sports/judo/athletes?origin=int&country=coreia' },
                { id: 'judo-outros', label: 'Outros', path: '/sports/judo/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'skate',
      label: 'Skate',
      path: '/sports/skate',
      children: [
        {
          id: 'skate-modalidade',
          label: 'Por Modalidade',
          children: [
            { id: 'skate-street', label: 'Street', path: '/sports/skate?mod=street' },
            { id: 'skate-park', label: 'Park', path: '/sports/skate?mod=park' },
            { id: 'skate-vert', label: 'Vert', path: '/sports/skate?mod=vert' },
          ],
        },
        {
          id: 'skate-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'skate-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'skate-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/skate/athletes?origin=br&type=medalhistas' },
                { id: 'skate-mundial', label: 'Circuito Mundial', path: '/sports/skate/athletes?origin=br&type=mundial' },
                { id: 'skate-promessas', label: 'Promessas', path: '/sports/skate/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'skate-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'skate-eua', label: 'Estados Unidos', path: '/sports/skate/athletes?origin=int&country=eua' },
                { id: 'skate-japao', label: 'Japão', path: '/sports/skate/athletes?origin=int&country=japao' },
                { id: 'skate-europa', label: 'Europa', path: '/sports/skate/athletes?origin=int&country=europa' },
                { id: 'skate-outros', label: 'Outros', path: '/sports/skate/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'boxe',
      label: 'Boxe',
      path: '/sports/boxing',
      children: [
        {
          id: 'boxe-ligas',
          label: 'Ligas',
          children: [
            { id: 'ccboxe', label: 'CCBOXE', path: '/sports/boxing/leagues?league=ccboxe' },
            { id: 'fight-music', label: 'Fight Music Show', path: '/sports/boxing/leagues?league=fight-music' },
          ],
        },
        {
          id: 'boxe-peso',
          label: 'Por Categoria de Peso',
          children: [
            { id: 'boxe-mosca', label: 'Peso Mosca', path: '/sports/boxing?weight=mosca' },
            { id: 'boxe-galo', label: 'Peso Galo', path: '/sports/boxing?weight=galo' },
            { id: 'boxe-pena', label: 'Peso Pena', path: '/sports/boxing?weight=pena' },
            { id: 'boxe-leve', label: 'Peso Leve', path: '/sports/boxing?weight=leve' },
            { id: 'boxe-meio-medio', label: 'Peso Meio-Médio', path: '/sports/boxing?weight=meio-medio' },
            { id: 'boxe-medio', label: 'Peso Médio', path: '/sports/boxing?weight=medio' },
            { id: 'boxe-meio-pesado', label: 'Peso Meio-Pesado', path: '/sports/boxing?weight=meio-pesado' },
            { id: 'boxe-pesado', label: 'Peso Pesado', path: '/sports/boxing?weight=pesado' },
          ],
        },
        {
          id: 'boxe-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'boxe-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'boxe-campeoes', label: 'Campeões Mundiais', path: '/sports/boxing/athletes?origin=br&type=campeoes' },
                { id: 'boxe-ranqueados', label: 'Ranqueados', path: '/sports/boxing/athletes?origin=br&type=ranqueados' },
                { id: 'boxe-promessas', label: 'Promessas', path: '/sports/boxing/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'boxe-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'boxe-eua', label: 'Estados Unidos', path: '/sports/boxing/athletes?origin=int&country=eua' },
                { id: 'boxe-mexico', label: 'México', path: '/sports/boxing/athletes?origin=int&country=mexico' },
                { id: 'boxe-uk', label: 'Reino Unido', path: '/sports/boxing/athletes?origin=int&country=uk' },
                { id: 'boxe-outros', label: 'Outros', path: '/sports/boxing/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'mma',
      label: 'MMA/UFC',
      path: '/sports/mma',
      children: [
        {
          id: 'mma-peso',
          label: 'Por Categoria de Peso',
          children: [
            { id: 'mma-palha', label: 'Peso Palha', path: '/sports/mma?weight=palha' },
            { id: 'mma-mosca', label: 'Peso Mosca', path: '/sports/mma?weight=mosca' },
            { id: 'mma-galo', label: 'Peso Galo', path: '/sports/mma?weight=galo' },
            { id: 'mma-pena', label: 'Peso Pena', path: '/sports/mma?weight=pena' },
            { id: 'mma-leve', label: 'Peso Leve', path: '/sports/mma?weight=leve' },
            { id: 'mma-meio-medio', label: 'Peso Meio-Médio', path: '/sports/mma?weight=meio-medio' },
            { id: 'mma-medio', label: 'Peso Médio', path: '/sports/mma?weight=medio' },
            { id: 'mma-meio-pesado', label: 'Peso Meio-Pesado', path: '/sports/mma?weight=meio-pesado' },
            { id: 'mma-pesado', label: 'Peso Pesado', path: '/sports/mma?weight=pesado' },
          ],
        },
        {
          id: 'mma-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'mma-atletas-br',
              label: 'Brasileiro(a)s',
              children: [
                { id: 'mma-campeoes', label: 'Campeões/Ex-Campeões UFC', path: '/sports/mma/athletes?origin=br&type=campeoes' },
                { id: 'mma-top15', label: 'Top 15 Ranqueados', path: '/sports/mma/athletes?origin=br&type=top15' },
                { id: 'mma-promessas', label: 'Promessas', path: '/sports/mma/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'mma-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'mma-eua', label: 'Estados Unidos', path: '/sports/mma/athletes?origin=int&country=eua' },
                { id: 'mma-russia', label: 'Rússia/Daguestão', path: '/sports/mma/athletes?origin=int&country=russia' },
                { id: 'mma-europa', label: 'Europa', path: '/sports/mma/athletes?origin=int&country=europa' },
                { id: 'mma-outros', label: 'Outros', path: '/sports/mma/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
        {
          id: 'mma-orgs',
          label: 'Organizações',
          children: [
            { id: 'ufc', label: 'UFC', path: '/sports/mma/orgs?org=ufc' },
            { id: 'bellator', label: 'Bellator', path: '/sports/mma/orgs?org=bellator' },
            { id: 'one', label: 'ONE Championship', path: '/sports/mma/orgs?org=one' },
            { id: 'pfl', label: 'PFL', path: '/sports/mma/orgs?org=pfl' },
          ],
        },
      ],
    },
    {
      id: 'automobilismo',
      label: 'Automobilismo',
      path: '/sports/motorsport',
      children: [
        {
          id: 'auto-categoria',
          label: 'Por Categoria',
          children: [
            { id: 'f1', label: 'Fórmula 1', path: '/sports/motorsport?cat=f1' },
            { id: 'formula-e', label: 'Fórmula E', path: '/sports/motorsport?cat=formula-e' },
            { id: 'stock-car', label: 'Stock Car Brasil', path: '/sports/motorsport?cat=stock-car' },
            { id: 'indycar', label: 'IndyCar', path: '/sports/motorsport?cat=indycar' },
            { id: 'nascar', label: 'NASCAR', path: '/sports/motorsport?cat=nascar' },
            { id: 'wec', label: 'WEC/Le Mans', path: '/sports/motorsport?cat=wec' },
          ],
        },
        {
          id: 'auto-pilotos',
          label: 'Pilotos',
          children: [
            {
              id: 'pilotos-br',
              label: 'Brasileiros',
              children: [
                { id: 'pilotos-f1', label: 'Fórmula 1', path: '/sports/motorsport/drivers?origin=br&cat=f1' },
                { id: 'pilotos-stock', label: 'Stock Car', path: '/sports/motorsport/drivers?origin=br&cat=stock-car' },
                { id: 'pilotos-outras', label: 'Outras Categorias', path: '/sports/motorsport/drivers?origin=br&cat=outras' },
                { id: 'pilotos-lendas', label: 'Lendas/Históricos', path: '/sports/motorsport/drivers?origin=br&cat=lendas' },
              ],
            },
            {
              id: 'pilotos-int',
              label: 'Internacionais',
              children: [
                { id: 'pilotos-int-f1', label: 'Fórmula 1', path: '/sports/motorsport/drivers?origin=int&cat=f1' },
                { id: 'pilotos-int-outras', label: 'Outras Categorias', path: '/sports/motorsport/drivers?origin=int&cat=outras' },
              ],
            },
          ],
        },
        {
          id: 'auto-equipes',
          label: 'Equipes',
          children: [
            { id: 'equipes-f1', label: 'Fórmula 1', path: '/sports/motorsport/teams?cat=f1' },
            { id: 'equipes-stock', label: 'Stock Car Brasil', path: '/sports/motorsport/teams?cat=stock-car' },
            { id: 'equipes-indycar', label: 'IndyCar', path: '/sports/motorsport/teams?cat=indycar' },
          ],
        },
      ],
    },
    {
      id: 'vela',
      label: 'Vela',
      path: '/sports/sailing',
      children: [
        {
          id: 'vela-classe',
          label: 'Por Classe',
          children: [
            { id: 'laser', label: 'Laser', path: '/sports/sailing?class=laser' },
            { id: '49er', label: '49er', path: '/sports/sailing?class=49er' },
            { id: 'nacra17', label: 'Nacra 17', path: '/sports/sailing?class=nacra17' },
            { id: 'finn', label: 'Finn', path: '/sports/sailing?class=finn' },
            { id: 'rsx', label: 'RS:X', path: '/sports/sailing?class=rsx' },
          ],
        },
        {
          id: 'vela-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'vela-atletas-br',
              label: 'Brasileiro(a)s',
              children: [
                { id: 'vela-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/sailing/athletes?origin=br&type=medalhistas' },
                { id: 'vela-mundial', label: 'Circuito Mundial', path: '/sports/sailing/athletes?origin=br&type=mundial' },
                { id: 'vela-promessas', label: 'Promessas', path: '/sports/sailing/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'vela-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'vela-europa', label: 'Europa', path: '/sports/sailing/athletes?origin=int&region=europa' },
                { id: 'vela-oceania', label: 'Oceania', path: '/sports/sailing/athletes?origin=int&region=oceania' },
                { id: 'vela-am-norte', label: 'América do Norte', path: '/sports/sailing/athletes?origin=int&region=am-norte' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'atletismo',
      label: 'Atletismo',
      path: '/sports/athletics',
      children: [
        {
          id: 'atletismo-modalidade',
          label: 'Por Modalidade',
          children: [
            { id: 'velocidade', label: 'Velocidade (100m, 200m, 400m)', path: '/sports/athletics?mod=velocidade' },
            { id: 'meio-fundo', label: 'Meio-Fundo (800m, 1500m)', path: '/sports/athletics?mod=meio-fundo' },
            { id: 'fundo', label: 'Fundo (5000m, 10000m, Maratona)', path: '/sports/athletics?mod=fundo' },
            { id: 'saltos', label: 'Saltos (Altura, Distância, Triplo, Vara)', path: '/sports/athletics?mod=saltos' },
            { id: 'arremessos', label: 'Arremessos (Peso, Disco, Dardo, Martelo)', path: '/sports/athletics?mod=arremessos' },
            { id: 'combinadas', label: 'Provas Combinadas (Decatlo, Heptatlo)', path: '/sports/athletics?mod=combinadas' },
            { id: 'revezamentos', label: 'Revezamentos', path: '/sports/athletics?mod=revezamentos' },
          ],
        },
        {
          id: 'atletismo-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'atletismo-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'atletismo-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/athletics/athletes?origin=br&type=medalhistas' },
                { id: 'atletismo-recordistas', label: 'Recordistas', path: '/sports/athletics/athletes?origin=br&type=recordistas' },
                { id: 'atletismo-promessas', label: 'Promessas', path: '/sports/athletics/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'atletismo-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'atletismo-eua', label: 'Estados Unidos', path: '/sports/athletics/athletes?origin=int&country=eua' },
                { id: 'atletismo-jamaica', label: 'Jamaica', path: '/sports/athletics/athletes?origin=int&country=jamaica' },
                { id: 'atletismo-quenia', label: 'Quênia/Etiópia', path: '/sports/athletics/athletes?origin=int&country=quenia' },
                { id: 'atletismo-europa', label: 'Europa', path: '/sports/athletics/athletes?origin=int&country=europa' },
                { id: 'atletismo-outros', label: 'Outros', path: '/sports/athletics/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ginastica',
      label: 'Ginástica Artística',
      path: '/sports/gymnastics',
      children: [
        {
          id: 'ginastica-categoria',
          label: 'Por Categoria',
          children: [
            { id: 'ginastica-masc', label: 'Masculino', path: '/sports/gymnastics?cat=masculino' },
            { id: 'ginastica-fem', label: 'Feminino', path: '/sports/gymnastics?cat=feminino' },
          ],
        },
        {
          id: 'ginastica-aparelho',
          label: 'Por Aparelho',
          children: [
            { id: 'solo', label: 'Solo', path: '/sports/gymnastics?apparatus=solo' },
            { id: 'salto', label: 'Salto', path: '/sports/gymnastics?apparatus=salto' },
            { id: 'barras', label: 'Barras (Assimétricas/Paralelas/Fixa)', path: '/sports/gymnastics?apparatus=barras' },
            { id: 'trave', label: 'Trave', path: '/sports/gymnastics?apparatus=trave' },
            { id: 'argolas', label: 'Argolas', path: '/sports/gymnastics?apparatus=argolas' },
            { id: 'cavalo', label: 'Cavalo com Alças', path: '/sports/gymnastics?apparatus=cavalo' },
          ],
        },
        {
          id: 'ginastica-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'ginastica-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'ginastica-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/gymnastics/athletes?origin=br&type=medalhistas' },
                { id: 'ginastica-selecao', label: 'Seleção Brasileira', path: '/sports/gymnastics/athletes?origin=br&type=selecao' },
                { id: 'ginastica-promessas', label: 'Promessas', path: '/sports/gymnastics/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'ginastica-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'ginastica-eua', label: 'Estados Unidos', path: '/sports/gymnastics/athletes?origin=int&country=eua' },
                { id: 'ginastica-china', label: 'China', path: '/sports/gymnastics/athletes?origin=int&country=china' },
                { id: 'ginastica-russia', label: 'Rússia', path: '/sports/gymnastics/athletes?origin=int&country=russia' },
                { id: 'ginastica-japao', label: 'Japão', path: '/sports/gymnastics/athletes?origin=int&country=japao' },
                { id: 'ginastica-outros', label: 'Outros', path: '/sports/gymnastics/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'natacao',
      label: 'Natação',
      path: '/sports/swimming',
      children: [
        {
          id: 'natacao-modalidade',
          label: 'Por Modalidade',
          children: [
            { id: 'livre', label: 'Livre (50m, 100m, 200m, 400m, 800m, 1500m)', path: '/sports/swimming?mod=livre' },
            { id: 'costas', label: 'Costas', path: '/sports/swimming?mod=costas' },
            { id: 'peito', label: 'Peito', path: '/sports/swimming?mod=peito' },
            { id: 'borboleta', label: 'Borboleta', path: '/sports/swimming?mod=borboleta' },
            { id: 'medley', label: 'Medley', path: '/sports/swimming?mod=medley' },
            { id: 'aguas-abertas', label: 'Águas Abertas', path: '/sports/swimming?mod=aguas-abertas' },
          ],
        },
        {
          id: 'natacao-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'natacao-atletas-br',
              label: 'Brasileiro(a)s',
              children: [
                { id: 'natacao-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/swimming/athletes?origin=br&type=medalhistas' },
                { id: 'natacao-recordistas', label: 'Recordistas Sul-Americanos', path: '/sports/swimming/athletes?origin=br&type=recordistas' },
                { id: 'natacao-promessas', label: 'Promessas', path: '/sports/swimming/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'natacao-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'natacao-eua', label: 'Estados Unidos', path: '/sports/swimming/athletes?origin=int&country=eua' },
                { id: 'natacao-australia', label: 'Austrália', path: '/sports/swimming/athletes?origin=int&country=australia' },
                { id: 'natacao-europa', label: 'Europa', path: '/sports/swimming/athletes?origin=int&country=europa' },
                { id: 'natacao-asia', label: 'Ásia', path: '/sports/swimming/athletes?origin=int&country=asia' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'tenis',
      label: 'Tênis',
      path: '/sports/tennis',
      children: [
        {
          id: 'tenis-categoria',
          label: 'Por Categoria',
          children: [
            { id: 'simples-masc', label: 'Simples Masculino', path: '/sports/tennis?cat=simples-masc' },
            { id: 'simples-fem', label: 'Simples Feminino', path: '/sports/tennis?cat=simples-fem' },
            { id: 'duplas-masc', label: 'Duplas Masculinas', path: '/sports/tennis?cat=duplas-masc' },
            { id: 'duplas-fem', label: 'Duplas Femininas', path: '/sports/tennis?cat=duplas-fem' },
            { id: 'duplas-mistas', label: 'Duplas Mistas', path: '/sports/tennis?cat=duplas-mistas' },
          ],
        },
        {
          id: 'tenis-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'tenis-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'tenis-top100', label: 'Top 100 ATP/WTA', path: '/sports/tennis/athletes?origin=br&type=top100' },
                { id: 'tenis-challenger', label: 'Circuito Challenger', path: '/sports/tennis/athletes?origin=br&type=challenger' },
                { id: 'tenis-juvenil', label: 'Juvenil/Promessas', path: '/sports/tennis/athletes?origin=br&type=juvenil' },
              ],
            },
            {
              id: 'tenis-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'tenis-top10-atp', label: 'Top 10 ATP', path: '/sports/tennis/athletes?origin=int&type=top10-atp' },
                { id: 'tenis-top10-wta', label: 'Top 10 WTA', path: '/sports/tennis/athletes?origin=int&type=top10-wta' },
                { id: 'tenis-lendas', label: 'Lendas/Veteranos', path: '/sports/tennis/athletes?origin=int&type=lendas' },
              ],
            },
          ],
        },
        {
          id: 'tenis-competicoes',
          label: 'Competições',
          children: [
            { id: 'grand-slams', label: 'Grand Slams', path: '/sports/tennis/competitions?type=grand-slams' },
            { id: 'masters-1000', label: 'Masters 1000', path: '/sports/tennis/competitions?type=masters-1000' },
            { id: 'atp-500', label: 'ATP/WTA 500', path: '/sports/tennis/competitions?type=atp-500' },
            { id: 'atp-250', label: 'ATP/WTA 250', path: '/sports/tennis/competitions?type=atp-250' },
            { id: 'davis-cup', label: 'Copa Davis/Billie Jean King Cup', path: '/sports/tennis/competitions?type=davis-cup' },
          ],
        },
      ],
    },
    {
      id: 'canoagem',
      label: 'Canoagem de Velocidade',
      path: '/sports/canoeing',
      children: [
        {
          id: 'canoagem-modalidade',
          label: 'Por Modalidade',
          children: [
            { id: 'k1', label: 'Caiaque Individual (K1)', path: '/sports/canoeing?mod=k1' },
            { id: 'k2', label: 'Caiaque Duplo (K2)', path: '/sports/canoeing?mod=k2' },
            { id: 'c1', label: 'Canoa Individual (C1)', path: '/sports/canoeing?mod=c1' },
            { id: 'c2', label: 'Canoa Dupla (C2)', path: '/sports/canoeing?mod=c2' },
          ],
        },
        {
          id: 'canoagem-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'canoagem-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'canoagem-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/canoeing/athletes?origin=br&type=medalhistas' },
                { id: 'canoagem-selecao', label: 'Seleção Brasileira', path: '/sports/canoeing/athletes?origin=br&type=selecao' },
                { id: 'canoagem-promessas', label: 'Promessas', path: '/sports/canoeing/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'canoagem-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'canoagem-alemanha', label: 'Alemanha', path: '/sports/canoeing/athletes?origin=int&country=alemanha' },
                { id: 'canoagem-hungria', label: 'Hungria', path: '/sports/canoeing/athletes?origin=int&country=hungria' },
                { id: 'canoagem-outros', label: 'Outros', path: '/sports/canoeing/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'tenis-mesa',
      label: 'Tênis de Mesa',
      path: '/sports/table-tennis',
      children: [
        {
          id: 'tenis-mesa-categoria',
          label: 'Por Categoria',
          children: [
            { id: 'tenis-mesa-simples-masc', label: 'Simples Masculino', path: '/sports/table-tennis?cat=simples-masc' },
            { id: 'tenis-mesa-simples-fem', label: 'Simples Feminino', path: '/sports/table-tennis?cat=simples-fem' },
            { id: 'tenis-mesa-duplas', label: 'Duplas', path: '/sports/table-tennis?cat=duplas' },
            { id: 'tenis-mesa-equipes', label: 'Equipes', path: '/sports/table-tennis?cat=equipes' },
          ],
        },
        {
          id: 'tenis-mesa-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'tenis-mesa-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'tenis-mesa-selecao', label: 'Seleção Brasileira', path: '/sports/table-tennis/athletes?origin=br&type=selecao' },
                { id: 'tenis-mesa-promessas', label: 'Promessas', path: '/sports/table-tennis/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'tenis-mesa-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'tenis-mesa-china', label: 'China', path: '/sports/table-tennis/athletes?origin=int&country=china' },
                { id: 'tenis-mesa-japao', label: 'Japão', path: '/sports/table-tennis/athletes?origin=int&country=japao' },
                { id: 'tenis-mesa-coreia', label: 'Coreia do Sul', path: '/sports/table-tennis/athletes?origin=int&country=coreia' },
                { id: 'tenis-mesa-europa', label: 'Europa', path: '/sports/table-tennis/athletes?origin=int&country=europa' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'surfe',
      label: 'Surfe',
      path: '/sports/surf',
      children: [
        {
          id: 'surfe-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'surfe-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'surfe-ct', label: 'Championship Tour (CT)', path: '/sports/surf/athletes?origin=br&type=ct' },
                { id: 'surfe-challenger', label: 'Challenger Series', path: '/sports/surf/athletes?origin=br&type=challenger' },
                { id: 'surfe-promessas', label: 'Promessas', path: '/sports/surf/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'surfe-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'surfe-eua', label: 'Estados Unidos', path: '/sports/surf/athletes?origin=int&country=eua' },
                { id: 'surfe-australia', label: 'Austrália', path: '/sports/surf/athletes?origin=int&country=australia' },
                { id: 'surfe-havai', label: 'Havaí', path: '/sports/surf/athletes?origin=int&country=havai' },
                { id: 'surfe-outros', label: 'Outros', path: '/sports/surf/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
        {
          id: 'surfe-competicoes',
          label: 'Competições',
          children: [
            { id: 'circuito-brasileiro', label: 'Circuito Brasileiro', path: '/sports/surf/competitions?type=circuito-brasileiro' },
            { id: 'wsl-ct', label: 'WSL Championship Tour', path: '/sports/surf/competitions?type=wsl-ct' },
            { id: 'challenger-series', label: 'Challenger Series', path: '/sports/surf/competitions?type=challenger-series' },
            { id: 'big-wave', label: 'Big Wave Tour', path: '/sports/surf/competitions?type=big-wave' },
          ],
        },
      ],
    },
    {
      id: 'hipismo',
      label: 'Hipismo',
      path: '/sports/equestrian',
      children: [
        {
          id: 'hipismo-modalidade',
          label: 'Por Modalidade',
          children: [
            { id: 'hipismo-saltos', label: 'Saltos', path: '/sports/equestrian?mod=saltos' },
            { id: 'adestramento', label: 'Adestramento', path: '/sports/equestrian?mod=adestramento' },
            { id: 'cce', label: 'CCE (Concurso Completo de Equitação)', path: '/sports/equestrian?mod=cce' },
          ],
        },
        {
          id: 'hipismo-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'hipismo-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'hipismo-medalhistas', label: 'Medalhistas Olímpicos/Pan-Americanos', path: '/sports/equestrian/athletes?origin=br&type=medalhistas' },
                { id: 'hipismo-internacional', label: 'Circuito Internacional', path: '/sports/equestrian/athletes?origin=br&type=internacional' },
                { id: 'hipismo-promessas', label: 'Promessas', path: '/sports/equestrian/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'hipismo-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'hipismo-alemanha', label: 'Alemanha', path: '/sports/equestrian/athletes?origin=int&country=alemanha' },
                { id: 'hipismo-holanda', label: 'Holanda', path: '/sports/equestrian/athletes?origin=int&country=holanda' },
                { id: 'hipismo-uk', label: 'Reino Unido', path: '/sports/equestrian/athletes?origin=int&country=uk' },
                { id: 'hipismo-eua', label: 'Estados Unidos', path: '/sports/equestrian/athletes?origin=int&country=eua' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'taekwondo',
      label: 'Taekwondo',
      path: '/sports/taekwondo',
      children: [
        {
          id: 'taekwondo-peso',
          label: 'Por Categoria de Peso',
          children: [
            { id: 'taekwondo-masc', label: 'Masculino (4 categorias)', path: '/sports/taekwondo?cat=masculino' },
            { id: 'taekwondo-fem', label: 'Feminino (4 categorias)', path: '/sports/taekwondo?cat=feminino' },
          ],
        },
        {
          id: 'taekwondo-atletas',
          label: 'Atletas',
          children: [
            {
              id: 'taekwondo-atletas-br',
              label: 'Brasileiros',
              children: [
                { id: 'taekwondo-medalhistas', label: 'Medalhistas Olímpicos', path: '/sports/taekwondo/athletes?origin=br&type=medalhistas' },
                { id: 'taekwondo-selecao', label: 'Seleção Brasileira', path: '/sports/taekwondo/athletes?origin=br&type=selecao' },
                { id: 'taekwondo-promessas', label: 'Promessas', path: '/sports/taekwondo/athletes?origin=br&type=promessas' },
              ],
            },
            {
              id: 'taekwondo-atletas-int',
              label: 'Internacionais',
              children: [
                { id: 'taekwondo-coreia', label: 'Coreia do Sul', path: '/sports/taekwondo/athletes?origin=int&country=coreia' },
                { id: 'taekwondo-ira', label: 'Irã', path: '/sports/taekwondo/athletes?origin=int&country=ira' },
                { id: 'taekwondo-espanha', label: 'Espanha', path: '/sports/taekwondo/athletes?origin=int&country=espanha' },
                { id: 'taekwondo-outros', label: 'Outros', path: '/sports/taekwondo/athletes?origin=int&country=outros' },
              ],
            },
          ],
        },
      ],
    },
  ],
};

// --- INFLUENCIADORES ---
const influencerCategories = [
  'Cultura e Música',
  'Moda e Lifestyle',
  'Pautas Sociais',
  'Política',
  'Beleza',
  'Filmes e Séries',
  'Esportes',
  'Games',
  'Literatura',
];

const influencersMenu: CategoryMenuItem = {
  id: 'influencers',
  label: 'Influenciadores',
  icon: 'Sparkles',
  path: '/influencers',
  children: [
    {
      id: 'influencers-br',
      label: 'Brasileiro(a)s',
      path: '/influencers?origin=br',
      children: [
        {
          id: 'influencers-br-micro',
          label: 'Micro',
          children: influencerCategories.map(cat => ({
            id: `inf-br-micro-${cat.toLowerCase().replace(/\s+/g, '-')}`,
            label: cat,
            path: `/influencers?origin=br&size=micro&cat=${encodeURIComponent(cat)}`,
          })),
        },
        {
          id: 'influencers-br-macro',
          label: 'Macro',
          children: influencerCategories.map(cat => ({
            id: `inf-br-macro-${cat.toLowerCase().replace(/\s+/g, '-')}`,
            label: cat,
            path: `/influencers?origin=br&size=macro&cat=${encodeURIComponent(cat)}`,
          })),
        },
      ],
    },
    {
      id: 'influencers-int',
      label: 'Internacionais',
      path: '/influencers?origin=int',
      children: [
        {
          id: 'influencers-int-micro',
          label: 'Micro',
          children: influencerCategories.map(cat => ({
            id: `inf-int-micro-${cat.toLowerCase().replace(/\s+/g, '-')}`,
            label: cat,
            path: `/influencers?origin=int&size=micro&cat=${encodeURIComponent(cat)}`,
          })),
        },
        {
          id: 'influencers-int-macro',
          label: 'Macro',
          children: influencerCategories.map(cat => ({
            id: `inf-int-macro-${cat.toLowerCase().replace(/\s+/g, '-')}`,
            label: cat,
            path: `/influencers?origin=int&size=macro&cat=${encodeURIComponent(cat)}`,
          })),
        },
      ],
    },
    {
      id: 'influencers-porte',
      label: 'Por Porte',
      children: [
        {
          id: 'influencers-porte-br',
          label: 'Brasileiros',
          children: [
            { id: 'inf-porte-br-micro', label: 'Micro (até 100k)', path: '/influencers?origin=br&porte=micro' },
            { id: 'inf-porte-br-medio', label: 'Médio (100k a 500k)', path: '/influencers?origin=br&porte=medio' },
            { id: 'inf-porte-br-grande', label: 'Grande (500k a 2M)', path: '/influencers?origin=br&porte=grande' },
            { id: 'inf-porte-br-mega', label: 'Mega (acima de 2M)', path: '/influencers?origin=br&porte=mega' },
          ],
        },
        {
          id: 'influencers-porte-int',
          label: 'Internacionais',
          children: [
            { id: 'inf-porte-int-micro', label: 'Micro (até 100k)', path: '/influencers?origin=int&porte=micro' },
            { id: 'inf-porte-int-medio', label: 'Médio (100k a 500k)', path: '/influencers?origin=int&porte=medio' },
            { id: 'inf-porte-int-grande', label: 'Grande (500k a 2M)', path: '/influencers?origin=int&porte=grande' },
            { id: 'inf-porte-int-mega', label: 'Mega (acima de 2M)', path: '/influencers?origin=int&porte=mega' },
          ],
        },
      ],
    },
  ],
};

// --- PODCASTS E STREAMERS ---
const podcastCategories = [
  'Entretenimento',
  'Cultura e Sociedade',
  'True Crime',
  'Comédia',
  'Entrevistas',
  'Música',
  'Esportes',
  'Negócios e Empreendedorismo',
  'Tecnologia',
  'Educação',
  'Política',
  'Saúde e Bem-estar',
];

const streamerCategories = [
  'IRL',
  'Gameplay',
  'E-sports Profissional',
  'Música ao Vivo',
  'Just Chatting / Reacts',
  'Watch Parties',
  'Educacional',
];

const podcastsMenu: CategoryMenuItem = {
  id: 'podcasts',
  label: 'Podcasts e Streamers',
  icon: 'Mic',
  path: '/podcasts',
  children: [
    {
      id: 'podcasts-main',
      label: 'Podcasts',
      path: '/podcasts',
      children: [
        {
          id: 'podcasts-plataforma',
          label: 'Por Plataforma',
          children: [
            { id: 'podcasts-spotify', label: 'Spotify', path: '/podcasts?platform=spotify' },
            { id: 'podcasts-youtube', label: 'YouTube', path: '/podcasts?platform=youtube' },
            { id: 'podcasts-apple', label: 'Apple Podcasts', path: '/podcasts?platform=apple' },
            { id: 'podcasts-deezer', label: 'Deezer', path: '/podcasts?platform=deezer' },
          ],
        },
        {
          id: 'podcasts-categoria',
          label: 'Por Categoria',
          children: podcastCategories.map(cat => ({
            id: `podcasts-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`,
            label: cat,
            path: `/podcasts?cat=${encodeURIComponent(cat)}`,
          })),
        },
        {
          id: 'podcasts-origem',
          label: 'Por Origem',
          children: [
            { id: 'podcasts-nacionais', label: 'Nacionais', path: '/podcasts?origin=nacional' },
            { id: 'podcasts-internacionais', label: 'Internacionais', path: '/podcasts?origin=internacional' },
          ],
        },
      ],
    },
    {
      id: 'streamers-main',
      label: 'Streamers',
      path: '/streamers',
      children: [
        {
          id: 'streamers-plataforma',
          label: 'Por Plataforma',
          children: [
            { id: 'streamers-twitch', label: 'Twitch', path: '/streamers?platform=twitch' },
            { id: 'streamers-youtube', label: 'YouTube Gaming', path: '/streamers?platform=youtube' },
            { id: 'streamers-kick', label: 'Kick', path: '/streamers?platform=kick' },
            { id: 'streamers-tiktok', label: 'TikTok Live', path: '/streamers?platform=tiktok' },
          ],
        },
        {
          id: 'streamers-categoria',
          label: 'Por Categoria de Conteúdo',
          children: streamerCategories.map(cat => ({
            id: `streamers-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`,
            label: cat,
            path: `/streamers?cat=${encodeURIComponent(cat)}`,
          })),
        },
      ],
    },
  ],
};

// --- CINEMA/TV ---
const cinemaGenres = ['Drama', 'Gospel', 'Documentárias', 'Suspense', 'Comédia', 'Ação', 'Biográficas'];

const cinemaMenu: CategoryMenuItem = {
  id: 'cinema',
  label: 'Cinema/TV',
  icon: 'Film',
  path: '/cinema',
  children: [
    {
      id: 'series-nacionais',
      label: 'Séries Nacionais',
      path: '/cinema/series?origin=nacional',
      children: cinemaGenres.map(g => ({
        id: `series-nac-${g.toLowerCase()}`,
        label: g,
        path: `/cinema/series?origin=nacional&genre=${g.toLowerCase()}`,
      })),
    },
    {
      id: 'filmes-nacionais',
      label: 'Filmes Nacionais',
      path: '/cinema/movies?origin=nacional',
      children: cinemaGenres.map(g => ({
        id: `filmes-nac-${g.toLowerCase()}`,
        label: g,
        path: `/cinema/movies?origin=nacional&genre=${g.toLowerCase()}`,
      })),
    },
    {
      id: 'series-internacionais',
      label: 'Séries Internacionais',
      path: '/cinema/series?origin=internacional',
      children: cinemaGenres.map(g => ({
        id: `series-int-${g.toLowerCase()}`,
        label: g,
        path: `/cinema/series?origin=internacional&genre=${g.toLowerCase()}`,
      })),
    },
    {
      id: 'filmes-internacionais',
      label: 'Filmes Internacionais',
      path: '/cinema/movies?origin=internacional',
      children: cinemaGenres.map(g => ({
        id: `filmes-int-${g.toLowerCase()}`,
        label: g,
        path: `/cinema/movies?origin=internacional&genre=${g.toLowerCase()}`,
      })),
    },
    {
      id: 'diretores',
      label: 'Diretoras e Diretores',
      path: '/cinema/directors',
      children: [
        { id: 'diretores-br', label: 'Brasileiro(a)s', path: '/cinema/directors?origin=br' },
        { id: 'diretores-latam', label: 'Latino americano(a)s', path: '/cinema/directors?origin=latam' },
        { id: 'diretores-africa', label: 'Africano(a)s', path: '/cinema/directors?origin=africa' },
        { id: 'diretores-asia', label: 'Asiático(a)s', path: '/cinema/directors?origin=asia' },
        { id: 'diretores-usa', label: 'Americano(a)s', path: '/cinema/directors?origin=usa' },
        { id: 'diretores-europa', label: 'Europeus', path: '/cinema/directors?origin=europa' },
      ],
    },
    {
      id: 'atores',
      label: 'Atrizes e Atores',
      path: '/cinema/actors',
      children: [
        { id: 'atores-br', label: 'Brasileiro(a)s', path: '/cinema/actors?origin=br' },
        { id: 'atores-latam', label: 'Latino americano(a)s', path: '/cinema/actors?origin=latam' },
        { id: 'atores-africa', label: 'Africano(a)s', path: '/cinema/actors?origin=africa' },
        { id: 'atores-asia', label: 'Asiático(a)s', path: '/cinema/actors?origin=asia' },
        { id: 'atores-usa', label: 'Americano(a)s', path: '/cinema/actors?origin=usa' },
        { id: 'atores-europa', label: 'Europeus', path: '/cinema/actors?origin=europa' },
      ],
    },
  ],
};

// --- GAMES ---
const gamesMenu: CategoryMenuItem = {
  id: 'games',
  label: 'Games',
  icon: 'Gamepad2',
  path: '/games',
  children: [
    {
      id: 'jogos',
      label: 'Jogos',
      path: '/games',
      children: [
        { id: 'battle-royale', label: 'Battle Royale', path: '/games?genre=battle-royale' },
        { id: 'fps', label: 'FPS (Tiro em Primeira Pessoa)', path: '/games?genre=fps' },
        { id: 'moba', label: 'MOBA', path: '/games?genre=moba' },
        { id: 'rpg', label: 'RPG', path: '/games?genre=rpg' },
        { id: 'sports-sim', label: 'Sports / Simuladores Esportivos', path: '/games?genre=sports' },
        { id: 'simulacao', label: 'Simulação / Sandbox', path: '/games?genre=simulacao' },
        { id: 'horror', label: 'Horror', path: '/games?genre=horror' },
        { id: 'aventura', label: 'Aventura / Ação', path: '/games?genre=aventura' },
        { id: 'indie', label: 'Indie', path: '/games?genre=indie' },
        { id: 'mobile', label: 'Mobile', path: '/games?genre=mobile' },
      ],
    },
    {
      id: 'esports',
      label: 'E-sports / Competitivo',
      path: '/games/esports',
      children: [
        {
          id: 'esports-jogo',
          label: 'Por Jogo',
          children: [
            { id: 'esports-lol', label: 'League of Legends', path: '/games/esports?game=lol' },
            { id: 'esports-valorant', label: 'Valorant', path: '/games/esports?game=valorant' },
            { id: 'esports-cs2', label: 'CS2', path: '/games/esports?game=cs2' },
            { id: 'esports-freefire', label: 'Free Fire', path: '/games/esports?game=freefire' },
            { id: 'esports-fortnite', label: 'Fortnite', path: '/games/esports?game=fortnite' },
            { id: 'esports-fifa', label: 'FIFA / EA FC', path: '/games/esports?game=fifa' },
            { id: 'esports-r6', label: 'Rainbow Six Siege', path: '/games/esports?game=r6' },
            { id: 'esports-rocket', label: 'Rocket League', path: '/games/esports?game=rocket-league' },
            { id: 'esports-pubg', label: 'PUBG', path: '/games/esports?game=pubg' },
            { id: 'esports-dota2', label: 'Dota 2', path: '/games/esports?game=dota2' },
          ],
        },
        {
          id: 'esports-regiao',
          label: 'Por Região',
          children: [
            { id: 'esports-brasil', label: 'Brasil', path: '/games/esports?region=brasil' },
            { id: 'esports-latam', label: 'América Latina', path: '/games/esports?region=latam' },
            { id: 'esports-na', label: 'América do Norte', path: '/games/esports?region=na' },
            { id: 'esports-europa', label: 'Europa', path: '/games/esports?region=europa' },
            { id: 'esports-asia', label: 'Ásia', path: '/games/esports?region=asia' },
          ],
        },
      ],
    },
    {
      id: 'estudios',
      label: 'Estúdios e Desenvolvedores',
      path: '/games/studios',
      children: [
        {
          id: 'estudios-nacionais',
          label: 'Nacionais',
          children: [
            { id: 'estudios-nac-indies', label: 'Indies', path: '/games/studios?origin=nacional&size=indie' },
            { id: 'estudios-nac-medio', label: 'Médio porte', path: '/games/studios?origin=nacional&size=medio' },
            { id: 'estudios-nac-aaa', label: 'AAA', path: '/games/studios?origin=nacional&size=aaa' },
          ],
        },
        {
          id: 'estudios-internacionais',
          label: 'Internacionais',
          children: [
            { id: 'estudios-int-indies', label: 'Indies', path: '/games/studios?origin=internacional&size=indie' },
            { id: 'estudios-int-medio', label: 'Médio porte', path: '/games/studios?origin=internacional&size=medio' },
            { id: 'estudios-int-aaa', label: 'AAA', path: '/games/studios?origin=internacional&size=aaa' },
          ],
        },
      ],
    },
    {
      id: 'pro-players',
      label: 'Pro Players',
      path: '/games/players',
      children: [
        {
          id: 'pro-players-br',
          label: 'Brasileiros',
          children: [
            { id: 'pro-br-lol', label: 'League of Legends', path: '/games/players?origin=br&game=lol' },
            { id: 'pro-br-valorant', label: 'Valorant', path: '/games/players?origin=br&game=valorant' },
            { id: 'pro-br-cs2', label: 'CS2', path: '/games/players?origin=br&game=cs2' },
            { id: 'pro-br-freefire', label: 'Free Fire', path: '/games/players?origin=br&game=freefire' },
            { id: 'pro-br-fifa', label: 'FIFA / EA FC', path: '/games/players?origin=br&game=fifa' },
            { id: 'pro-br-r6', label: 'Rainbow Six', path: '/games/players?origin=br&game=r6' },
            { id: 'pro-br-outros', label: 'Outros', path: '/games/players?origin=br&game=outros' },
          ],
        },
        {
          id: 'pro-players-int',
          label: 'Internacionais',
          children: [
            { id: 'pro-int-lol', label: 'League of Legends', path: '/games/players?origin=int&game=lol' },
            { id: 'pro-int-valorant', label: 'Valorant', path: '/games/players?origin=int&game=valorant' },
            { id: 'pro-int-cs2', label: 'CS2', path: '/games/players?origin=int&game=cs2' },
            { id: 'pro-int-fortnite', label: 'Fortnite', path: '/games/players?origin=int&game=fortnite' },
            { id: 'pro-int-fifa', label: 'FIFA / EA FC', path: '/games/players?origin=int&game=fifa' },
            { id: 'pro-int-outros', label: 'Outros', path: '/games/players?origin=int&game=outros' },
          ],
        },
      ],
    },
    {
      id: 'orgs-esports',
      label: 'Organizações de E-sports',
      path: '/games/orgs',
      children: [
        {
          id: 'orgs-br',
          label: 'Brasileiras',
          children: [
            { id: 'org-loud', label: 'LOUD', path: '/games/orgs?org=loud' },
            { id: 'org-furia', label: 'FURIA', path: '/games/orgs?org=furia' },
            { id: 'org-pain', label: 'paiN Gaming', path: '/games/orgs?org=pain' },
            { id: 'org-intz', label: 'INTZ', path: '/games/orgs?org=intz' },
            { id: 'org-red', label: 'RED Canids', path: '/games/orgs?org=red-canids' },
            { id: 'org-mibr', label: 'MIBR', path: '/games/orgs?org=mibr' },
            { id: 'org-fluxo', label: 'Fluxo', path: '/games/orgs?org=fluxo' },
            { id: 'org-los-grandes', label: 'Los Grandes', path: '/games/orgs?org=los-grandes' },
            { id: 'org-keyd', label: 'Vivo Keyd', path: '/games/orgs?org=keyd' },
            { id: 'org-outras-br', label: 'Outras', path: '/games/orgs?origin=br&other=true' },
          ],
        },
        {
          id: 'orgs-int',
          label: 'Internacionais',
          children: [
            { id: 'org-liquid', label: 'Team Liquid', path: '/games/orgs?org=liquid' },
            { id: 'org-c9', label: 'Cloud9', path: '/games/orgs?org=c9' },
            { id: 'org-g2', label: 'G2 Esports', path: '/games/orgs?org=g2' },
            { id: 'org-faze', label: 'FaZe Clan', path: '/games/orgs?org=faze' },
            { id: 'org-100t', label: '100 Thieves', path: '/games/orgs?org=100t' },
            { id: 'org-tsm', label: 'TSM', path: '/games/orgs?org=tsm' },
            { id: 'org-fnatic', label: 'Fnatic', path: '/games/orgs?org=fnatic' },
            { id: 'org-nrg', label: 'NRG', path: '/games/orgs?org=nrg' },
            { id: 'org-sentinels', label: 'Sentinels', path: '/games/orgs?org=sentinels' },
            { id: 'org-outras-int', label: 'Outras', path: '/games/orgs?origin=int&other=true' },
          ],
        },
      ],
    },
  ],
};

// --- LITERATURA ---
const literatureMenu: CategoryMenuItem = {
  id: 'literature',
  label: 'Literatura',
  icon: 'BookOpen',
  path: '/literature',
  children: [
    {
      id: 'livros',
      label: 'Livros',
      path: '/literature/books',
      children: [
        {
          id: 'ficcao',
          label: 'Ficção',
          children: [
            { id: 'romance', label: 'Romance', path: '/literature/books?type=ficcao&genre=romance' },
            { id: 'fantasia', label: 'Fantasia', path: '/literature/books?type=ficcao&genre=fantasia' },
            { id: 'ficcao-cientifica', label: 'Ficção Científica', path: '/literature/books?type=ficcao&genre=ficcao-cientifica' },
            { id: 'terror', label: 'Terror / Horror', path: '/literature/books?type=ficcao&genre=terror' },
            { id: 'suspense', label: 'Suspense / Thriller', path: '/literature/books?type=ficcao&genre=suspense' },
            { id: 'ya', label: 'Jovem Adulto (YA)', path: '/literature/books?type=ficcao&genre=ya' },
            { id: 'contos', label: 'Contos', path: '/literature/books?type=ficcao&genre=contos' },
          ],
        },
        {
          id: 'nao-ficcao',
          label: 'Não-Ficção',
          children: [
            { id: 'biografias', label: 'Biografias e Autobiografias', path: '/literature/books?type=nao-ficcao&genre=biografias' },
            { id: 'autoajuda', label: 'Autoajuda e Desenvolvimento Pessoal', path: '/literature/books?type=nao-ficcao&genre=autoajuda' },
            { id: 'negocios', label: 'Negócios e Empreendedorismo', path: '/literature/books?type=nao-ficcao&genre=negocios' },
            { id: 'historia', label: 'História', path: '/literature/books?type=nao-ficcao&genre=historia' },
            { id: 'ciencia', label: 'Ciência e Tecnologia', path: '/literature/books?type=nao-ficcao&genre=ciencia' },
            { id: 'politica', label: 'Política e Sociedade', path: '/literature/books?type=nao-ficcao&genre=politica' },
            { id: 'espiritualidade', label: 'Espiritualidade e Religião', path: '/literature/books?type=nao-ficcao&genre=espiritualidade' },
          ],
        },
      ],
    },
    {
      id: 'autores',
      label: 'Autores e Autoras',
      path: '/literature/authors',
      children: [
        {
          id: 'autores-nacionais',
          label: 'Nacionais',
          children: [
            { id: 'autores-contemporaneos', label: 'Contemporâneos', path: '/literature/authors?origin=nacional&type=contemporaneos' },
            { id: 'autores-classicos', label: 'Clássicos', path: '/literature/authors?origin=nacional&type=classicos' },
            { id: 'autores-independentes', label: 'Independentes / Self-publishing', path: '/literature/authors?origin=nacional&type=independentes' },
            { id: 'autores-bestsellers', label: 'Best-sellers', path: '/literature/authors?origin=nacional&type=bestsellers' },
          ],
        },
        {
          id: 'autores-internacionais',
          label: 'Internacionais',
          children: [
            { id: 'autores-latam', label: 'América Latina', path: '/literature/authors?origin=internacional&region=latam' },
            { id: 'autores-eua', label: 'Estados Unidos', path: '/literature/authors?origin=internacional&region=eua' },
            { id: 'autores-europa', label: 'Europa', path: '/literature/authors?origin=internacional&region=europa' },
            { id: 'autores-africa', label: 'África', path: '/literature/authors?origin=internacional&region=africa' },
            { id: 'autores-asia', label: 'Ásia', path: '/literature/authors?origin=internacional&region=asia' },
          ],
        },
      ],
    },
    {
      id: 'editoras',
      label: 'Editoras',
      path: '/literature/publishers',
      children: [
        {
          id: 'editoras-nacionais',
          label: 'Nacionais',
          children: [
            { id: 'editoras-grandes', label: 'Grandes', path: '/literature/publishers?origin=nacional&size=grandes' },
            { id: 'editoras-medias', label: 'Médias', path: '/literature/publishers?origin=nacional&size=medias' },
            { id: 'editoras-independentes', label: 'Independentes', path: '/literature/publishers?origin=nacional&size=independentes' },
          ],
        },
        {
          id: 'editoras-internacionais',
          label: 'Internacionais',
          children: [
            { id: 'editoras-int-grandes', label: 'Grandes', path: '/literature/publishers?origin=internacional&size=grandes' },
            { id: 'editoras-int-independentes', label: 'Independentes', path: '/literature/publishers?origin=internacional&size=independentes' },
          ],
        },
      ],
    },
    {
      id: 'quadrinhos',
      label: 'Quadrinhos e Graphic Novels',
      path: '/literature/comics',
      children: [
        {
          id: 'quadrinhos-nacionais',
          label: 'Nacionais',
          children: [
            { id: 'super-herois-br', label: 'Super-heróis brasileiros', path: '/literature/comics?origin=nacional&type=super-herois' },
            { id: 'autorais-br', label: 'Independentes / Autorais', path: '/literature/comics?origin=nacional&type=autorais' },
            { id: 'webcomics', label: 'Webcomics', path: '/literature/comics?origin=nacional&type=webcomics' },
            { id: 'mangas-br', label: 'Mangás brasileiros', path: '/literature/comics?origin=nacional&type=mangas' },
          ],
        },
        {
          id: 'quadrinhos-internacionais',
          label: 'Internacionais',
          children: [
            { id: 'mangas-jp', label: 'Mangás (Japoneses)', path: '/literature/comics?origin=internacional&type=mangas-jp' },
            { id: 'manhwas', label: 'Manhwas (Coreanos)', path: '/literature/comics?origin=internacional&type=manhwas' },
            { id: 'graphic-novels', label: 'Graphic Novels Independentes', path: '/literature/comics?origin=internacional&type=graphic-novels' },
          ],
        },
      ],
    },
    {
      id: 'audiobooks',
      label: 'Audiobooks e E-books',
      path: '/literature/digital',
      children: [
        {
          id: 'digital-plataforma',
          label: 'Por Plataforma',
          children: [
            { id: 'audible', label: 'Audible', path: '/literature/digital?platform=audible' },
            { id: 'storytel', label: 'Storytel', path: '/literature/digital?platform=storytel' },
            { id: 'ubook', label: 'Ubook', path: '/literature/digital?platform=ubook' },
            { id: 'kindle', label: 'Kindle / Amazon', path: '/literature/digital?platform=kindle' },
            { id: 'kobo', label: 'Kobo', path: '/literature/digital?platform=kobo' },
            { id: 'google-books', label: 'Google Play Livros', path: '/literature/digital?platform=google' },
          ],
        },
        {
          id: 'digital-categoria',
          label: 'Por Categoria',
          children: [
            { id: 'digital-ficcao', label: 'Ficção', path: '/literature/digital?cat=ficcao' },
            { id: 'digital-nao-ficcao', label: 'Não-Ficção', path: '/literature/digital?cat=nao-ficcao' },
            { id: 'digital-infantil', label: 'Infantil', path: '/literature/digital?cat=infantil' },
            { id: 'digital-educacional', label: 'Educacional', path: '/literature/digital?cat=educacional' },
          ],
        },
      ],
    },
  ],
};

// ============= EXPORT ALL CATEGORY MENUS =============
export const CATEGORY_MENUS: CategoryMenuItem[] = [
  musicMenu,
  eventsMenu,
  sportsMenu,
  influencersMenu,
  podcastsMenu,
  cinemaMenu,
  gamesMenu,
  literatureMenu,
];
