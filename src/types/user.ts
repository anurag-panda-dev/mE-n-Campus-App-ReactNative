/**
 * User related types
 */

export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: number;
  username: string;
  email: string;
  full_name?: string;
  role: UserRole;
  is_active: boolean;
  created_at?: string;
}

export interface UserProfile extends User {
  // Additional profile fields can be added here
  avatar_url?: string;
  phone?: string;
  department?: string;
}
