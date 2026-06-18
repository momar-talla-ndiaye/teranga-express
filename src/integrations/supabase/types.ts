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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          created_at: string
          departure_time: string
          email: string | null
          full_name: string
          id: string
          notes: string | null
          passengers: number
          phone: string
          reference: string
          return_date: string | null
          route_id: string
          status: Database["public"]["Enums"]["booking_status"]
          total_xof: number
          travel_date: string
          trip_type: Database["public"]["Enums"]["trip_type"]
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          departure_time: string
          email?: string | null
          full_name: string
          id?: string
          notes?: string | null
          passengers: number
          phone: string
          reference?: string
          return_date?: string | null
          route_id: string
          status?: Database["public"]["Enums"]["booking_status"]
          total_xof: number
          travel_date: string
          trip_type?: Database["public"]["Enums"]["trip_type"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          departure_time?: string
          email?: string | null
          full_name?: string
          id?: string
          notes?: string | null
          passengers?: number
          phone?: string
          reference?: string
          return_date?: string | null
          route_id?: string
          status?: Database["public"]["Enums"]["booking_status"]
          total_xof?: number
          travel_date?: string
          trip_type?: Database["public"]["Enums"]["trip_type"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
        ]
      }
      cities: {
        Row: {
          country: Database["public"]["Enums"]["country_code"]
          country_name_en: string
          country_name_fr: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          region: string
          slug: string
          type: Database["public"]["Enums"]["city_type"]
          updated_at: string
        }
        Insert: {
          country: Database["public"]["Enums"]["country_code"]
          country_name_en: string
          country_name_fr: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          region: string
          slug: string
          type: Database["public"]["Enums"]["city_type"]
          updated_at?: string
        }
        Update: {
          country?: Database["public"]["Enums"]["country_code"]
          country_name_en?: string
          country_name_fr?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          region?: string
          slug?: string
          type?: Database["public"]["Enums"]["city_type"]
          updated_at?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          status: Database["public"]["Enums"]["message_status"]
          subject: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          subject?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          preferred_lang: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          preferred_lang?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          preferred_lang?: string
          updated_at?: string
        }
        Relationships: []
      }
      routes: {
        Row: {
          created_at: string
          departures: string[]
          duration_min: number
          from_city_id: string
          id: string
          is_active: boolean
          price_xof: number
          stops: string[]
          to_city_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          departures?: string[]
          duration_min: number
          from_city_id: string
          id?: string
          is_active?: boolean
          price_xof: number
          stops?: string[]
          to_city_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          departures?: string[]
          duration_min?: number
          from_city_id?: string
          id?: string
          is_active?: boolean
          price_xof?: number
          stops?: string[]
          to_city_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "routes_from_city_id_fkey"
            columns: ["from_city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "routes_to_city_id_fkey"
            columns: ["to_city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      testimonials: {
        Row: {
          author_name: string
          city: string | null
          content: string
          created_at: string
          id: string
          is_published: boolean
          rating: number
          updated_at: string
        }
        Insert: {
          author_name: string
          city?: string | null
          content: string
          created_at?: string
          id?: string
          is_published?: boolean
          rating: number
          updated_at?: string
        }
        Update: {
          author_name?: string
          city?: string | null
          content?: string
          created_at?: string
          id?: string
          is_published?: boolean
          rating?: number
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "agent" | "customer"
      booking_status: "pending" | "confirmed" | "cancelled" | "completed"
      city_type: "senegal" | "sousregion"
      country_code: "SN" | "ML" | "GN" | "GM" | "MR" | "GW"
      message_status: "new" | "read" | "replied" | "archived"
      trip_type: "one_way" | "round_trip"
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
      app_role: ["admin", "agent", "customer"],
      booking_status: ["pending", "confirmed", "cancelled", "completed"],
      city_type: ["senegal", "sousregion"],
      country_code: ["SN", "ML", "GN", "GM", "MR", "GW"],
      message_status: ["new", "read", "replied", "archived"],
      trip_type: ["one_way", "round_trip"],
    },
  },
} as const
