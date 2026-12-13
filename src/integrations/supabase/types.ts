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
      energy_sites: {
        Row: {
          acc_no: string | null
          action_required: string | null
          area: string | null
          assigned_surveyor: string | null
          building_id: string | null
          building_name: string | null
          created_at: string
          date_survey_completed: string | null
          id: string
          linked_main_water_meter: string | null
          location: string | null
          mps_as_per_loc: string | null
          mru: string | null
          msn: string | null
          new_data: string | null
          premise: string | null
          premise_desc: string | null
          sub_water_meter: string | null
          surveyor_remarks: string | null
          type: string | null
          usn: string
          week_of_submission: string | null
        }
        ComputedFields: never
        Insert: {
          acc_no?: string | null
          action_required?: string | null
          area?: string | null
          assigned_surveyor?: string | null
          building_id?: string | null
          building_name?: string | null
          created_at?: string
          date_survey_completed?: string | null
          id?: string
          linked_main_water_meter?: string | null
          location?: string | null
          mps_as_per_loc?: string | null
          mru?: string | null
          msn?: string | null
          new_data?: string | null
          premise?: string | null
          premise_desc?: string | null
          sub_water_meter?: string | null
          surveyor_remarks?: string | null
          type?: string | null
          usn: string
          week_of_submission?: string | null
        }
        Update: {
          acc_no?: string | null
          action_required?: string | null
          area?: string | null
          assigned_surveyor?: string | null
          building_id?: string | null
          building_name?: string | null
          created_at?: string
          date_survey_completed?: string | null
          id?: string
          linked_main_water_meter?: string | null
          location?: string | null
          mps_as_per_loc?: string | null
          mru?: string | null
          msn?: string | null
          new_data?: string | null
          premise?: string | null
          premise_desc?: string | null
          sub_water_meter?: string | null
          surveyor_remarks?: string | null
          type?: string | null
          usn?: string
          week_of_submission?: string | null
        }
        Relationships: []
      }
      geofix_field_users: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          display_name: string | null
          id: string
          password: string
          updated_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          id?: string
          password: string
          updated_at?: string
          username: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          id?: string
          password?: string
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
      geofix_meters: {
        Row: {
          acc_no: string | null
          action_required: string | null
          area: string | null
          building_id: string | null
          building_name: string | null
          created_at: string
          id: string
          install_status: string | null
          latitude: number | null
          longitude: number | null
          manufacturer: string | null
          meter_type: string | null
          mru: string | null
          msn: string | null
          premise: string | null
          premise_desc: string | null
          raw_location: string | null
          serial: string
          updated_at: string
          utility: string
        }
        ComputedFields: never
        Insert: {
          acc_no?: string | null
          action_required?: string | null
          area?: string | null
          building_id?: string | null
          building_name?: string | null
          created_at?: string
          id?: string
          install_status?: string | null
          latitude?: number | null
          longitude?: number | null
          manufacturer?: string | null
          meter_type?: string | null
          mru?: string | null
          msn?: string | null
          premise?: string | null
          premise_desc?: string | null
          raw_location?: string | null
          serial: string
          updated_at?: string
          utility: string
        }
        Update: {
          acc_no?: string | null
          action_required?: string | null
          area?: string | null
          building_id?: string | null
          building_name?: string | null
          created_at?: string
          id?: string
          install_status?: string | null
          latitude?: number | null
          longitude?: number | null
          manufacturer?: string | null
          meter_type?: string | null
          mru?: string | null
          msn?: string | null
          premise?: string | null
          premise_desc?: string | null
          raw_location?: string | null
          serial?: string
          updated_at?: string
          utility?: string
        }
        Relationships: []
      }
      geofix_requests: {
        Row: {
          area: string | null
          building_name: string | null
          created_at: string
          found_meter_new_latitude: number | null
          found_meter_new_longitude: number | null
          found_placement: string | null
          found_serial: string | null
          id: string
          meter_id: string | null
          new_latitude: number | null
          new_longitude: number | null
          old_latitude: number | null
          old_longitude: number | null
          remarks: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          scenario: string
          serial: string
          status: string
          submitted_by: string
          submitted_by_name: string | null
          updated_at: string
          utility: string | null
          week_label: string | null
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          building_name?: string | null
          created_at?: string
          found_meter_new_latitude?: number | null
          found_meter_new_longitude?: number | null
          found_placement?: string | null
          found_serial?: string | null
          id?: string
          meter_id?: string | null
          new_latitude?: number | null
          new_longitude?: number | null
          old_latitude?: number | null
          old_longitude?: number | null
          remarks?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scenario: string
          serial: string
          status?: string
          submitted_by: string
          submitted_by_name?: string | null
          updated_at?: string
          utility?: string | null
          week_label?: string | null
        }
        Update: {
          area?: string | null
          building_name?: string | null
          created_at?: string
          found_meter_new_latitude?: number | null
          found_meter_new_longitude?: number | null
          found_placement?: string | null
          found_serial?: string | null
          id?: string
          meter_id?: string | null
          new_latitude?: number | null
          new_longitude?: number | null
          old_latitude?: number | null
          old_longitude?: number | null
          remarks?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scenario?: string
          serial?: string
          status?: string
          submitted_by?: string
          submitted_by_name?: string | null
          updated_at?: string
          utility?: string | null
          week_label?: string | null
        }
        Relationships: []
      }
      verifications: {
        Row: {
          completed_date: string | null
          created_at: string
          id: string
          notes: string | null
          remarks: string | null
          site_type: string
          status: string
          surveyor_name: string | null
          usn: string
          visited_at: string
          wrong_fields: string | null
        }
        ComputedFields: never
        Insert: {
          completed_date?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          remarks?: string | null
          site_type: string
          status: string
          surveyor_name?: string | null
          usn: string
          visited_at?: string
          wrong_fields?: string | null
        }
        Update: {
          completed_date?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          remarks?: string | null
          site_type?: string
          status?: string
          surveyor_name?: string | null
          usn?: string
          visited_at?: string
          wrong_fields?: string | null
        }
        Relationships: []
      }
      water_sites: {
        Row: {
          acc_no: string | null
          action_required: string | null
          area: string | null
          assigned_surveyor: string | null
          building_id: string | null
          building_name: string | null
          created_at: string
          date_survey_completed: string | null
          id: string
          linked_main_water_meter: string | null
          location: string | null
          main_installation: string | null
          mps_as_per_loc: string | null
          mru: string | null
          msn: string | null
          new_data: string | null
          premise: string | null
          premise_desc: string | null
          serial_number: string
          size: string | null
          surveyor_remarks: string | null
          week_of_submission: string | null
        }
        ComputedFields: never
        Insert: {
          acc_no?: string | null
          action_required?: string | null
          area?: string | null
          assigned_surveyor?: string | null
          building_id?: string | null
          building_name?: string | null
          created_at?: string
          date_survey_completed?: string | null
          id?: string
          linked_main_water_meter?: string | null
          location?: string | null
          main_installation?: string | null
          mps_as_per_loc?: string | null
          mru?: string | null
          msn?: string | null
          new_data?: string | null
          premise?: string | null
          premise_desc?: string | null
          serial_number: string
          size?: string | null
          surveyor_remarks?: string | null
          week_of_submission?: string | null
        }
        Update: {
          acc_no?: string | null
          action_required?: string | null
          area?: string | null
          assigned_surveyor?: string | null
          building_id?: string | null
          building_name?: string | null
          created_at?: string
          date_survey_completed?: string | null
          id?: string
          linked_main_water_meter?: string | null
          location?: string | null
          main_installation?: string | null
          mps_as_per_loc?: string | null
          mru?: string | null
          msn?: string | null
          new_data?: string | null
          premise?: string | null
          premise_desc?: string | null
          serial_number?: string
          size?: string | null
          surveyor_remarks?: string | null
          week_of_submission?: string | null
        }
        Relationships: []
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
