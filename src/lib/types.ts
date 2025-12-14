// ============= FANFUEL TYPES =============

// Asset Categories
export type AssetCategory = 'music' | 'sports' | 'cinema' | 'games' | 'literature';

// Music Subcategories
export type MusicGenre = 'trap' | 'funk' | 'electronic' | 'afrobeats' | 'rnb' | 'pagode';

// Sports Subcategories  
export type SportsCategory = 'youth' | 'esports' | 'nba_draft' | 'womens_football' | 'gymnastics';

// Cinema/TV Subcategories
export type CinemaCategory = 'movies' | 'series' | 'theater' | 'ott';

// Games Subcategories
export type GamesCategory = 'pc' | 'android' | 'ios';

// Literature Subcategories
export type LiteratureCategory = 'gospel' | 'drama' | 'self_help';

// ============= BASE INTERFACES =============

export interface Artist {
  id: string;
  slug: string;
  name: string;
  image_url: string | null;
  cover_image_url: string | null;
  genre: string | null;
  followers: string | null;
  monthly_listeners: string | null;
  verified: boolean;
  bio: string | null;
  achievements: string[] | null;
  social_instagram: string | null;
  social_twitter: string | null;
  social_tiktok: string | null;
  total_raised: number;
  tracks_tokenized: number;
  created_at: string;
}

export interface MusicToken {
  id: string;
  title: string;
  artist_id: string;
  cover_url: string | null;
  spotify_embed: string | null;
  current_price: number;
  price_change_24h: number;
  volume_24h: number;
  total_volume: number;
  holders_count: number;
  yes_odds: number;
  no_odds: number;
  prediction_question: string | null;
  current_streams: string | null;
  target_streams: string | null;
  deadline: string | null;
  royalty_yield: string | null;
  risk_level: string;
  is_hot: boolean;
  is_trending: boolean;
  is_new: boolean;
  category: string | null;
  total_raised: number;
  target_raise: number;
  token_price: number;
  tokens_available: number;
  total_tokens: number;
  payment_frequency: string;
  estimated_monthly_royalty: number;
  royalty_percentage: number;
  spotify_plays: number;
  created_at: string;
  artists?: Artist;
}

export interface CatalogToken {
  id: string;
  name: string;
  symbol: string;
  description: string | null;
  artists: string[] | null;
  tracks_count: number;
  aum: number;
  yield: string | null;
  risk: string;
  performance_30d: string | null;
  holders_count: number;
  token_price: number;
  min_investment: number;
  payment_frequency: string;
  estimated_monthly_return: number;
  total_raised: number;
  target_raise: number;
  created_at: string;
}

// ============= NEW FANFUEL ASSET TYPES =============

export interface BaseAsset {
  id: string;
  name: string;
  image_url: string | null;
  cover_url: string | null;
  description: string | null;
  category: AssetCategory;
  subcategory: string;
  current_price: number;
  price_change_24h: number;
  volume_24h: number;
  total_volume: number;
  holders_count: number;
  yes_odds: number;
  no_odds: number;
  prediction_question: string | null;
  deadline: string | null;
  risk_level: string;
  is_hot: boolean;
  is_trending: boolean;
  is_new: boolean;
  total_raised: number;
  target_raise: number;
  token_price: number;
  tokens_available: number;
  total_tokens: number;
  estimated_return: number;
  created_at: string;
}

// Sports Asset (players, teams, athletes)
export interface SportsAsset extends BaseAsset {
  category: 'sports';
  subcategory: SportsCategory;
  athlete_name: string;
  team: string | null;
  position: string | null;
  age: number | null;
  stats: Record<string, any> | null;
  league: string | null;
}

// Cinema/TV Asset (movies, series, theater productions)
export interface CinemaAsset extends BaseAsset {
  category: 'cinema';
  subcategory: CinemaCategory;
  director: string | null;
  cast: string[] | null;
  release_date: string | null;
  box_office_target: number | null;
  production_company: string | null;
  streaming_platform: string | null;
}

// Games Asset (Brazilian games)
export interface GamesAsset extends BaseAsset {
  category: 'games';
  subcategory: GamesCategory;
  developer: string | null;
  publisher: string | null;
  platforms: string[];
  downloads_target: number | null;
  revenue_target: number | null;
}

// Literature Asset (books)
export interface LiteratureAsset extends BaseAsset {
  category: 'literature';
  subcategory: LiteratureCategory;
  author: string;
  publisher: string | null;
  isbn: string | null;
  sales_target: number | null;
  genre: string | null;
}

// Union type for all assets
export type FanFuelAsset = MusicToken | SportsAsset | CinemaAsset | GamesAsset | LiteratureAsset;

// ============= STORE TYPES =============

export interface StoreProduct {
  id: string;
  asset_id: string;
  asset_type: AssetCategory;
  name: string;
  description: string | null;
  image_url: string | null;
  price_ff: number; // Price in FF tokens
  stock: number;
  category: 'clothing' | 'accessories' | 'collectibles' | 'digital' | 'experiences';
  created_at: string;
}

// ============= STAKING/POOL TYPES =============

export interface StakingPool {
  id: string;
  name: string;
  category: AssetCategory;
  description: string | null;
  apy: number; // Annual Percentage Yield
  total_staked: number;
  min_stake: number;
  lock_period_days: number;
  rewards_token: string;
  is_active: boolean;
  created_at: string;
}

export interface LiquidityPool {
  id: string;
  name: string;
  token_a: string;
  token_b: string;
  total_liquidity: number;
  apy: number;
  volume_24h: number;
  fee_percentage: number;
  is_active: boolean;
  created_at: string;
}

export interface UserStake {
  id: string;
  user_id: string;
  pool_id: string;
  pool_type: 'staking' | 'liquidity';
  amount_staked: number;
  rewards_earned: number;
  staked_at: string;
  unlock_at: string | null;
}

// ============= LEARN TO EARN TYPES =============

export interface LearnToEarnAction {
  id: string;
  type: 'daily_login' | 'complete_profile' | 'share_social' | 'watch_video' | 'first_investment' | 'referral';
  name: string;
  description: string;
  reward_ff: number;
  is_repeatable: boolean;
  cooldown_hours: number | null;
  icon: string;
}

export interface UserLearnToEarnProgress {
  id: string;
  user_id: string;
  action_id: string;
  completed_at: string;
  reward_claimed: number;
}

// ============= USER TYPES =============

export interface UserHolding {
  id: string;
  user_id: string;
  token_type: 'music' | 'catalog' | 'bet' | 'sports' | 'cinema' | 'games' | 'literature';
  music_token_id: string | null;
  catalog_token_id: string | null;
  quantity: number;
  purchase_price: number;
  bet_side: 'yes' | 'no' | null;
  bet_amount: number | null;
  created_at: string;
  music_tokens?: MusicToken;
  catalog_tokens?: CatalogToken;
}

export interface Profile {
  id: string;
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  balance: number; // Legacy R$ balance
  balance_ff: number; // FF Token balance
  total_invested: number;
  total_royalties_earned: number;
  learn_to_earn_credits: number;
  profile_completed: boolean;
  social_twitter: string | null;
  social_instagram: string | null;
  referral_code: string | null;
  created_at: string;
  updated_at: string;
}

// ============= FF TOKEN TYPES =============

export interface FFTokenTransaction {
  id: string;
  user_id: string;
  type: 'buy' | 'sell' | 'stake' | 'unstake' | 'reward' | 'purchase' | 'transfer';
  amount: number;
  description: string | null;
  reference_id: string | null;
  created_at: string;
}

// ============= NAVIGATION TYPES =============

export interface CategoryConfig {
  id: AssetCategory;
  name: string;
  icon: string;
  color: string;
  subcategories: {
    id: string;
    name: string;
    icon?: string;
  }[];
}

export const CATEGORY_CONFIG: CategoryConfig[] = [
  {
    id: 'music',
    name: 'Música',
    icon: 'Music',
    color: 'primary',
    subcategories: [
      { id: 'trap', name: 'Trap' },
      { id: 'funk', name: 'Funk' },
      { id: 'electronic', name: 'Eletrônico' },
      { id: 'afrobeats', name: 'Afrobeats' },
      { id: 'rnb', name: 'R&B' },
      { id: 'pagode', name: 'Pagode' },
    ],
  },
  {
    id: 'sports',
    name: 'Esportes',
    icon: 'Trophy',
    color: 'orange',
    subcategories: [
      { id: 'youth', name: 'Sub 13-16' },
      { id: 'esports', name: 'E-Sports' },
      { id: 'nba_draft', name: 'NBA Draft' },
      { id: 'womens_football', name: 'Futebol Feminino' },
      { id: 'gymnastics', name: 'Ginástica Artística' },
    ],
  },
  {
    id: 'cinema',
    name: 'Cinema/TV',
    icon: 'Film',
    color: 'purple',
    subcategories: [
      { id: 'movies', name: 'Filmes' },
      { id: 'series', name: 'Séries' },
      { id: 'theater', name: 'Teatro' },
      { id: 'ott', name: 'Streaming' },
    ],
  },
  {
    id: 'games',
    name: 'Games BR',
    icon: 'Gamepad2',
    color: 'cyan',
    subcategories: [
      { id: 'pc', name: 'PC' },
      { id: 'android', name: 'Android' },
      { id: 'ios', name: 'iOS' },
    ],
  },
  {
    id: 'literature',
    name: 'Literatura',
    icon: 'BookOpen',
    color: 'amber',
    subcategories: [
      { id: 'gospel', name: 'Gospel' },
      { id: 'drama', name: 'Drama' },
      { id: 'self_help', name: 'Autoajuda' },
    ],
  },
];
