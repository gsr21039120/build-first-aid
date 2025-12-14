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

export interface UserHolding {
  id: string;
  user_id: string;
  token_type: 'music' | 'catalog' | 'bet';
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
  balance: number;
  total_invested: number;
  total_royalties_earned: number;
  created_at: string;
  updated_at: string;
}
