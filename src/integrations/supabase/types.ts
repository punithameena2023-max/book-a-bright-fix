export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      bookings: {
        Row: {
          amount: number | null;
          category_slug: string;
          commission_rate: number | null;
          created_at: string;
          customer_id: string | null;
          customer_name: string;
          details: NonNullable<Json>;
          drop_location: string;
          email: string;
          id: string;
          phone: string;
          pickup: string;
          pickup_time: string;
          provider_id: string | null;
          reference: string;
          request_key: string;
          requirements: string;
          service_date: string;
          service_option: string;
          settlement_status: string;
          status: string;
          vehicle: string;
        };
        ComputedFields: never;
        Insert: {
          amount?: number | null;
          category_slug: string;
          commission_rate?: number | null;
          created_at?: string;
          customer_id?: string | null;
          customer_name: string;
          details?: NonNullable<Json>;
          drop_location?: string;
          email: string;
          id?: string;
          phone: string;
          pickup: string;
          pickup_time: string;
          provider_id?: string | null;
          reference?: string;
          request_key: string;
          requirements?: string;
          service_date: string;
          service_option?: string;
          settlement_status?: string;
          status?: string;
          vehicle?: string;
        };
        Update: {
          amount?: number | null;
          category_slug?: string;
          commission_rate?: number | null;
          created_at?: string;
          customer_id?: string | null;
          customer_name?: string;
          details?: NonNullable<Json>;
          drop_location?: string;
          email?: string;
          id?: string;
          phone?: string;
          pickup?: string;
          pickup_time?: string;
          provider_id?: string | null;
          reference?: string;
          request_key?: string;
          requirements?: string;
          service_date?: string;
          service_option?: string;
          settlement_status?: string;
          status?: string;
          vehicle?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_category_slug_fkey";
            columns: ["category_slug"];
            isOneToOne: false;
            referencedRelation: "service_categories";
            referencedColumns: ["slug"];
          },
          {
            foreignKeyName: "bookings_customer_id_fkey";
            columns: ["customer_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_provider_id_fkey";
            columns: ["provider_id"];
            isOneToOne: false;
            referencedRelation: "featured_providers";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_provider_id_fkey";
            columns: ["provider_id"];
            isOneToOne: false;
            referencedRelation: "providers";
            referencedColumns: ["id"];
          },
        ];
      };
      contact_submissions: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          resolved: boolean;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          message: string;
          name: string;
          resolved?: boolean;
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          name?: string;
          resolved?: boolean;
        };
        Relationships: [];
      };
      messages: {
        Row: {
          body: string;
          booking_id: string;
          created_at: string;
          id: string;
          sender_id: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          booking_id: string;
          created_at?: string;
          id?: string;
          sender_id: string;
        };
        Update: {
          body?: string;
          booking_id?: string;
          created_at?: string;
          id?: string;
          sender_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "messages_booking_id_fkey";
            columns: ["booking_id"];
            isOneToOne: false;
            referencedRelation: "bookings";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "messages_sender_id_fkey";
            columns: ["sender_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      notifications: {
        Row: {
          body: string;
          booking_id: string | null;
          created_at: string;
          id: string;
          read: boolean;
          title: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          booking_id?: string | null;
          created_at?: string;
          id?: string;
          read?: boolean;
          title: string;
          user_id: string;
        };
        Update: {
          body?: string;
          booking_id?: string | null;
          created_at?: string;
          id?: string;
          read?: boolean;
          title?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_booking_id_fkey";
            columns: ["booking_id"];
            isOneToOne: false;
            referencedRelation: "bookings";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notifications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      platform_settings: {
        Row: {
          commission_rate: number;
          id: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          commission_rate?: number;
          id?: number;
          updated_at?: string;
        };
        Update: {
          commission_rate?: number;
          id?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          address: string;
          city: string;
          created_at: string;
          full_name: string;
          id: string;
          phone: string;
        };
        ComputedFields: never;
        Insert: {
          address?: string;
          city?: string;
          created_at?: string;
          full_name?: string;
          id: string;
          phone?: string;
        };
        Update: {
          address?: string;
          city?: string;
          created_at?: string;
          full_name?: string;
          id?: string;
          phone?: string;
        };
        Relationships: [];
      };
      providers: {
        Row: {
          approval: string;
          available: boolean;
          bio: string;
          business_name: string;
          category_slug: string;
          city: string;
          created_at: string;
          id: string;
          phone: string;
          user_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          approval?: string;
          available?: boolean;
          bio?: string;
          business_name: string;
          category_slug: string;
          city?: string;
          created_at?: string;
          id?: string;
          phone: string;
          user_id?: string | null;
        };
        Update: {
          approval?: string;
          available?: boolean;
          bio?: string;
          business_name?: string;
          category_slug?: string;
          city?: string;
          created_at?: string;
          id?: string;
          phone?: string;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "providers_category_slug_fkey";
            columns: ["category_slug"];
            isOneToOne: false;
            referencedRelation: "service_categories";
            referencedColumns: ["slug"];
          },
          {
            foreignKeyName: "providers_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      service_categories: {
        Row: {
          active: boolean;
          description: string;
          name: string;
          slug: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          description?: string;
          name: string;
          slug: string;
          sort_order?: number;
        };
        Update: {
          active?: boolean;
          description?: string;
          name?: string;
          slug?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      featured_providers: {
        Row: {
          available: boolean | null;
          bio: string | null;
          business_name: string | null;
          category_slug: string | null;
          city: string | null;
          id: string | null;
        };
        ComputedFields: never;
        Insert: {
          available?: boolean | null;
          bio?: string | null;
          business_name?: string | null;
          category_slug?: string | null;
          city?: string | null;
          id?: string | null;
        };
        Update: {
          available?: boolean | null;
          bio?: string | null;
          business_name?: string | null;
          category_slug?: string | null;
          city?: string | null;
          id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "providers_category_slug_fkey";
            columns: ["category_slug"];
            isOneToOne: false;
            referencedRelation: "service_categories";
            referencedColumns: ["slug"];
          },
        ];
      };
    };
    Functions: {
      change_booking: {
        Args: { _id: string; _provider_id?: string; _status: string };
        Returns: undefined;
      };
      create_booking: {
        Args: { payload: Json };
        Returns: {
          amount: number | null;
          category_slug: string;
          commission_rate: number | null;
          created_at: string;
          customer_id: string;
          customer_name: string;
          details: NonNullable<Json>;
          drop_location: string;
          email: string;
          id: string;
          phone: string;
          pickup: string;
          pickup_time: string;
          provider_id: string | null;
          reference: string;
          request_key: string;
          requirements: string;
          service_date: string;
          service_option: string;
          settlement_status: string;
          status: string;
          vehicle: string;
        };
        SetofOptions: {
          from: "*";
          to: "bookings";
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      my_booking_providers: {
        Args: Record<PropertyKey, never>;
        Returns: {
          booking_id: string;
          business_name: string;
          phone: string;
        }[];
      };
      set_booking_amount: {
        Args: { _amount: number; _id: string; _settlement?: string };
        Returns: undefined;
      };
    };
    Enums: {
      app_role: "admin" | "customer";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "customer"],
    },
  },
} as const;
