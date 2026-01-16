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
      fanfuel_artistas: {
        Row: {
          bio: string | null
          created_at: string
          genero_principal: Database["public"]["Enums"]["genero_musical"] | null
          generos: string[] | null
          geracao: Database["public"]["Enums"]["geracao_artista"] | null
          id: string
          imagem_url: string | null
          nome: string
          origem: Database["public"]["Enums"]["origem_tipo"] | null
          popularidade: number | null
          regiao: string | null
          seguidores: number | null
          spotify_id: string | null
          spotify_url: string | null
          status: Database["public"]["Enums"]["status_ativo"] | null
          tipo_criador: Database["public"]["Enums"]["tipo_criador"] | null
          updated_at: string
          verified: boolean | null
        }
        Insert: {
          bio?: string | null
          created_at?: string
          genero_principal?:
            | Database["public"]["Enums"]["genero_musical"]
            | null
          generos?: string[] | null
          geracao?: Database["public"]["Enums"]["geracao_artista"] | null
          id?: string
          imagem_url?: string | null
          nome: string
          origem?: Database["public"]["Enums"]["origem_tipo"] | null
          popularidade?: number | null
          regiao?: string | null
          seguidores?: number | null
          spotify_id?: string | null
          spotify_url?: string | null
          status?: Database["public"]["Enums"]["status_ativo"] | null
          tipo_criador?: Database["public"]["Enums"]["tipo_criador"] | null
          updated_at?: string
          verified?: boolean | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          genero_principal?:
            | Database["public"]["Enums"]["genero_musical"]
            | null
          generos?: string[] | null
          geracao?: Database["public"]["Enums"]["geracao_artista"] | null
          id?: string
          imagem_url?: string | null
          nome?: string
          origem?: Database["public"]["Enums"]["origem_tipo"] | null
          popularidade?: number | null
          regiao?: string | null
          seguidores?: number | null
          spotify_id?: string | null
          spotify_url?: string | null
          status?: Database["public"]["Enums"]["status_ativo"] | null
          tipo_criador?: Database["public"]["Enums"]["tipo_criador"] | null
          updated_at?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      fanfuel_musicas: {
        Row: {
          artista_principal_id: string | null
          artistas: string[] | null
          artistas_ids: string[] | null
          created_at: string
          data_lancamento: string | null
          duracao_ms: number | null
          explicito: boolean | null
          genero: Database["public"]["Enums"]["genero_musical"] | null
          id: string
          imagem_url: string | null
          is_lancamento: boolean | null
          isrc: string | null
          label: string | null
          nome: string
          popularidade: number | null
          preview_url: string | null
          spotify_id: string | null
          spotify_url: string | null
          status: Database["public"]["Enums"]["status_ativo"] | null
          tipo_lancamento: Database["public"]["Enums"]["tipo_lancamento"] | null
          tipo_venda: Database["public"]["Enums"]["tipo_venda"] | null
          total_faixas: number | null
          tracklist: Json | null
          updated_at: string
        }
        Insert: {
          artista_principal_id?: string | null
          artistas?: string[] | null
          artistas_ids?: string[] | null
          created_at?: string
          data_lancamento?: string | null
          duracao_ms?: number | null
          explicito?: boolean | null
          genero?: Database["public"]["Enums"]["genero_musical"] | null
          id?: string
          imagem_url?: string | null
          is_lancamento?: boolean | null
          isrc?: string | null
          label?: string | null
          nome: string
          popularidade?: number | null
          preview_url?: string | null
          spotify_id?: string | null
          spotify_url?: string | null
          status?: Database["public"]["Enums"]["status_ativo"] | null
          tipo_lancamento?:
            | Database["public"]["Enums"]["tipo_lancamento"]
            | null
          tipo_venda?: Database["public"]["Enums"]["tipo_venda"] | null
          total_faixas?: number | null
          tracklist?: Json | null
          updated_at?: string
        }
        Update: {
          artista_principal_id?: string | null
          artistas?: string[] | null
          artistas_ids?: string[] | null
          created_at?: string
          data_lancamento?: string | null
          duracao_ms?: number | null
          explicito?: boolean | null
          genero?: Database["public"]["Enums"]["genero_musical"] | null
          id?: string
          imagem_url?: string | null
          is_lancamento?: boolean | null
          isrc?: string | null
          label?: string | null
          nome?: string
          popularidade?: number | null
          preview_url?: string | null
          spotify_id?: string | null
          spotify_url?: string | null
          status?: Database["public"]["Enums"]["status_ativo"] | null
          tipo_lancamento?:
            | Database["public"]["Enums"]["tipo_lancamento"]
            | null
          tipo_venda?: Database["public"]["Enums"]["tipo_venda"] | null
          total_faixas?: number | null
          tracklist?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fanfuel_musicas_artista_principal_id_fkey"
            columns: ["artista_principal_id"]
            isOneToOne: false
            referencedRelation: "fanfuel_artistas"
            referencedColumns: ["id"]
          },
        ]
      }
      fanfuel_tokens: {
        Row: {
          ativo_id: string
          ativo_tipo: Database["public"]["Enums"]["tipo_ativo_token"]
          created_at: string
          data_fim: string | null
          data_inicio: string | null
          deadline: string | null
          holders_count: number | null
          id: string
          is_hot: boolean | null
          is_new: boolean | null
          is_trending: boolean | null
          no_odds: number | null
          nome_token: string
          preco_unitario: number | null
          prediction_question: string | null
          revenue_share: number | null
          simbolo: string
          status: Database["public"]["Enums"]["status_ativo"] | null
          supply_disponivel: number | null
          supply_total: number | null
          tipo_venda: Database["public"]["Enums"]["tipo_venda"] | null
          total_volume: number | null
          updated_at: string
          volume_24h: number | null
          yes_odds: number | null
        }
        Insert: {
          ativo_id: string
          ativo_tipo: Database["public"]["Enums"]["tipo_ativo_token"]
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          deadline?: string | null
          holders_count?: number | null
          id?: string
          is_hot?: boolean | null
          is_new?: boolean | null
          is_trending?: boolean | null
          no_odds?: number | null
          nome_token: string
          preco_unitario?: number | null
          prediction_question?: string | null
          revenue_share?: number | null
          simbolo: string
          status?: Database["public"]["Enums"]["status_ativo"] | null
          supply_disponivel?: number | null
          supply_total?: number | null
          tipo_venda?: Database["public"]["Enums"]["tipo_venda"] | null
          total_volume?: number | null
          updated_at?: string
          volume_24h?: number | null
          yes_odds?: number | null
        }
        Update: {
          ativo_id?: string
          ativo_tipo?: Database["public"]["Enums"]["tipo_ativo_token"]
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          deadline?: string | null
          holders_count?: number | null
          id?: string
          is_hot?: boolean | null
          is_new?: boolean | null
          is_trending?: boolean | null
          no_odds?: number | null
          nome_token?: string
          preco_unitario?: number | null
          prediction_question?: string | null
          revenue_share?: number | null
          simbolo?: string
          status?: Database["public"]["Enums"]["status_ativo"] | null
          supply_disponivel?: number | null
          supply_total?: number | null
          tipo_venda?: Database["public"]["Enums"]["tipo_venda"] | null
          total_volume?: number | null
          updated_at?: string
          volume_24h?: number | null
          yes_odds?: number | null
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
          fanfuel_musica_id: string | null
          id: string
          music_token_id: string | null
          price_per_token: number | null
          quantity: number | null
          token_type: string
          transaction_type: string
          type: string | null
          user_id: string
        }
        Insert: {
          amount: number
          catalog_token_id?: string | null
          created_at?: string
          description?: string | null
          fanfuel_musica_id?: string | null
          id?: string
          music_token_id?: string | null
          price_per_token?: number | null
          quantity?: number | null
          token_type: string
          transaction_type: string
          type?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          catalog_token_id?: string | null
          created_at?: string
          description?: string | null
          fanfuel_musica_id?: string | null
          id?: string
          music_token_id?: string | null
          price_per_token?: number | null
          quantity?: number | null
          token_type?: string
          transaction_type?: string
          type?: string | null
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
            foreignKeyName: "transactions_fanfuel_musica_id_fkey"
            columns: ["fanfuel_musica_id"]
            isOneToOne: false
            referencedRelation: "fanfuel_musicas"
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
          fanfuel_musica_id: string | null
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
          fanfuel_musica_id?: string | null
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
          fanfuel_musica_id?: string | null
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
            foreignKeyName: "user_holdings_fanfuel_musica_id_fkey"
            columns: ["fanfuel_musica_id"]
            isOneToOne: false
            referencedRelation: "fanfuel_musicas"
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
      genero_musical:
        | "trap_nacional"
        | "trap_internacional"
        | "funk"
        | "rap"
        | "pagode"
        | "piseiro"
        | "afrobeats"
        | "rnb"
        | "eletronico"
        | "pagodao"
        | "jazz"
        | "rock"
        | "hip_hop"
        | "outros"
      geracao_artista: "rookie" | "1st_gen" | "2nd_gen"
      origem_tipo: "nacional" | "internacional"
      status_ativo: "ativo" | "inativo" | "pre_lancamento" | "encerrado"
      tipo_ativo_token: "artista" | "musica"
      tipo_criador: "artista" | "produtor" | "dupla" | "grupo"
      tipo_lancamento: "single" | "ep" | "album"
      tipo_venda: "mercado" | "privada"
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
    Enums: {
      genero_musical: [
        "trap_nacional",
        "trap_internacional",
        "funk",
        "rap",
        "pagode",
        "piseiro",
        "afrobeats",
        "rnb",
        "eletronico",
        "pagodao",
        "jazz",
        "rock",
        "hip_hop",
        "outros",
      ],
      geracao_artista: ["rookie", "1st_gen", "2nd_gen"],
      origem_tipo: ["nacional", "internacional"],
      status_ativo: ["ativo", "inativo", "pre_lancamento", "encerrado"],
      tipo_ativo_token: ["artista", "musica"],
      tipo_criador: ["artista", "produtor", "dupla", "grupo"],
      tipo_lancamento: ["single", "ep", "album"],
      tipo_venda: ["mercado", "privada"],
    },
  },
} as const
