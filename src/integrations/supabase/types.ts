export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      artists: {
        Row: {
          achievements: string[] | null
          bio: string | null
          cover_image_url: string | null
          created_at: string
          followers: string | null
          genre: string | null
          id: string
          image_url: string | null
          monthly_listeners: string | null
          name: string
          slug: string
          social_instagram: string | null
          social_tiktok: string | null
          social_twitter: string | null
          total_raised: number | null
          tracks_tokenized: number | null
          verified: boolean | null
        }
        Insert: {
          achievements?: string[] | null
          bio?: string | null
          cover_image_url?: string | null
          created_at?: string
          followers?: string | null
          genre?: string | null
          id?: string
          image_url?: string | null
          monthly_listeners?: string | null
          name: string
          slug: string
          social_instagram?: string | null
          social_tiktok?: string | null
          social_twitter?: string | null
          total_raised?: number | null
          tracks_tokenized?: number | null
          verified?: boolean | null
        }
        Update: {
          achievements?: string[] | null
          bio?: string | null
          cover_image_url?: string | null
          created_at?: string
          followers?: string | null
          genre?: string | null
          id?: string
          image_url?: string | null
          monthly_listeners?: string | null
          name?: string
          slug?: string
          social_instagram?: string | null
          social_tiktok?: string | null
          social_twitter?: string | null
          total_raised?: number | null
          tracks_tokenized?: number | null
          verified?: boolean | null
        }
        Relationships: []
      }
      catalog_tokens: {
        Row: {
          artists: string[] | null
          aum: number | null
          created_at: string
          description: string | null
          estimated_monthly_return: number | null
          holders_count: number | null
          id: string
          min_investment: number | null
          name: string
          payment_frequency: string | null
          performance_30d: string | null
          risk: string | null
          symbol: string
          target_raise: number | null
          token_price: number | null
          total_raised: number | null
          tracks_count: number | null
          yield: string | null
        }
        Insert: {
          artists?: string[] | null
          aum?: number | null
          created_at?: string
          description?: string | null
          estimated_monthly_return?: number | null
          holders_count?: number | null
          id?: string
          min_investment?: number | null
          name: string
          payment_frequency?: string | null
          performance_30d?: string | null
          risk?: string | null
          symbol: string
          target_raise?: number | null
          token_price?: number | null
          total_raised?: number | null
          tracks_count?: number | null
          yield?: string | null
        }
        Update: {
          artists?: string[] | null
          aum?: number | null
          created_at?: string
          description?: string | null
          estimated_monthly_return?: number | null
          holders_count?: number | null
          id?: string
          min_investment?: number | null
          name?: string
          payment_frequency?: string | null
          performance_30d?: string | null
          risk?: string | null
          symbol?: string
          target_raise?: number | null
          token_price?: number | null
          total_raised?: number | null
          tracks_count?: number | null
          yield?: string | null
        }
        Relationships: []
      }
      music_tokens: {
        Row: {
          artist_id: string
          category: string | null
          cover_url: string | null
          created_at: string
          current_price: number | null
          current_streams: string | null
          deadline: string | null
          estimated_monthly_royalty: number | null
          holders_count: number | null
          id: string
          is_hot: boolean | null
          is_new: boolean | null
          is_trending: boolean | null
          no_odds: number | null
          payment_frequency: string | null
          prediction_question: string | null
          price_change_24h: number | null
          risk_level: string | null
          royalty_percentage: number | null
          royalty_yield: string | null
          spotify_embed: string | null
          spotify_plays: number | null
          target_raise: number | null
          target_streams: string | null
          title: string
          token_price: number | null
          tokens_available: number | null
          total_raised: number | null
          total_tokens: number | null
          total_volume: number | null
          volume_24h: number | null
          yes_odds: number | null
        }
        Insert: {
          artist_id: string
          category?: string | null
          cover_url?: string | null
          created_at?: string
          current_price?: number | null
          current_streams?: string | null
          deadline?: string | null
          estimated_monthly_royalty?: number | null
          holders_count?: number | null
          id?: string
          is_hot?: boolean | null
          is_new?: boolean | null
          is_trending?: boolean | null
          no_odds?: number | null
          payment_frequency?: string | null
          prediction_question?: string | null
          price_change_24h?: number | null
          risk_level?: string | null
          royalty_percentage?: number | null
          royalty_yield?: string | null
          spotify_embed?: string | null
          spotify_plays?: number | null
          target_raise?: number | null
          target_streams?: string | null
          title: string
          token_price?: number | null
          tokens_available?: number | null
          total_raised?: number | null
          total_tokens?: number | null
          total_volume?: number | null
          volume_24h?: number | null
          yes_odds?: number | null
        }
        Update: {
          artist_id?: string
          category?: string | null
          cover_url?: string | null
          created_at?: string
          current_price?: number | null
          current_streams?: string | null
          deadline?: string | null
          estimated_monthly_royalty?: number | null
          holders_count?: number | null
          id?: string
          is_hot?: boolean | null
          is_new?: boolean | null
          is_trending?: boolean | null
          no_odds?: number | null
          payment_frequency?: string | null
          prediction_question?: string | null
          price_change_24h?: number | null
          risk_level?: string | null
          royalty_percentage?: number | null
          royalty_yield?: string | null
          spotify_embed?: string | null
          spotify_plays?: number | null
          target_raise?: number | null
          target_streams?: string | null
          title?: string
          token_price?: number | null
          tokens_available?: number | null
          total_raised?: number | null
          total_tokens?: number | null
          total_volume?: number | null
          volume_24h?: number | null
          yes_odds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "music_tokens_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          balance: number | null
          created_at: string
          display_name: string | null
          id: string
          total_invested: number | null
          total_royalties_earned: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          balance?: number | null
          created_at?: string
          display_name?: string | null
          id?: string
          total_invested?: number | null
          total_royalties_earned?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          balance?: number | null
          created_at?: string
          display_name?: string | null
          id?: string
          total_invested?: number | null
          total_royalties_earned?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          catalog_token_id: string | null
          created_at: string
          description: string | null
          id: string
          music_token_id: string | null
          quantity: number | null
          token_type: string
          transaction_type: string
          user_id: string
        }
        Insert: {
          amount: number
          catalog_token_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          music_token_id?: string | null
          quantity?: number | null
          token_type: string
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          catalog_token_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          music_token_id?: string | null
          quantity?: number | null
          token_type?: string
          transaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_catalog_token_id_fkey"
            columns: ["catalog_token_id"]
            isOneToOne: false
            referencedRelation: "catalog_tokens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_music_token_id_fkey"
            columns: ["music_token_id"]
            isOneToOne: false
            referencedRelation: "music_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
      user_holdings: {
        Row: {
          bet_amount: number | null
          bet_side: string | null
          catalog_token_id: string | null
          created_at: string
          id: string
          music_token_id: string | null
          purchase_price: number
          quantity: number
          token_type: string
          user_id: string
        }
        Insert: {
          bet_amount?: number | null
          bet_side?: string | null
          catalog_token_id?: string | null
          created_at?: string
          id?: string
          music_token_id?: string | null
          purchase_price: number
          quantity?: number
          token_type: string
          user_id: string
        }
        Update: {
          bet_amount?: number | null
          bet_side?: string | null
          catalog_token_id?: string | null
          created_at?: string
          id?: string
          music_token_id?: string | null
          purchase_price?: number
          quantity?: number
          token_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_holdings_catalog_token_id_fkey"
            columns: ["catalog_token_id"]
            isOneToOne: false
            referencedRelation: "catalog_tokens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_holdings_music_token_id_fkey"
            columns: ["music_token_id"]
            isOneToOne: false
            referencedRelation: "music_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
