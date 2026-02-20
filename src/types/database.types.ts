export type UserRole = 'student' | 'admin';

export interface UserProfile {
    id: string; // Map to Supabase auth.users.id
    email: string;
    role: UserRole;
    created_at: string;
}

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string
                    role: string
                    created_at: string
                }
                Insert: {
                    id: string
                    email: string
                    role?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    email?: string
                    role?: string
                    created_at?: string
                }
            }
            assessments: {
                Row: {
                    id: string
                    user_id: string
                    type: string
                    raw_data: Json
                    ai_analysis: Json | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    type: string
                    raw_data: Json
                    ai_analysis?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    type?: string
                    raw_data?: Json
                    ai_analysis?: Json | null
                    created_at?: string
                }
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
