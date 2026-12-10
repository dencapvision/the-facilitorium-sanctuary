export type UserStatus = 'active' | 'inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar_url?: string;
  line_user_id?: string;
  member_code?: string;
  role?: string;
  status: UserStatus;
  created_at: string;
}

export type SubscriptionStatus = 'active' | 'past_due' | 'canceled' | 'cancelled' | 'incomplete';

export interface Subscription {
  id: string;
  user_id: string;
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  status: SubscriptionStatus;
  start_date: string;
  expiry_date: string;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  duration: string;
  lessons_count: number;
  category: string;
  is_premium: boolean;
  instructor_name: string;
  rating: number;
  created_at: string;
}

export interface Tool {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  icon_name: string; // Lucide icon name
  tag: string;
  is_premium: boolean;
  image_url: string;
  tool_url?: string;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string;
  action: string;
  metadata: Record<string, any>;
  created_at: string;
}

export interface ForumCategory {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon_name: string;
  color: string;
}

export interface ForumPost {
  id: string;
  category_id: string;
  user_id: string;
  aar_id?: string | null;
  title: string;
  content: string;
  tag: string;
  views_count: number;
  sparks_count: number;
  author_name?: string | null;
  author_avatar?: string | null;
  created_at: string;
  author?: Pick<User, 'id' | 'name' | 'avatar_url' | 'member_code'>;
  category?: ForumCategory;
  has_reacted?: boolean;
}

export interface ForumComment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  author_name?: string | null;
  author_avatar?: string | null;
  created_at: string;
  author?: Pick<User, 'id' | 'name' | 'avatar_url' | 'member_code'>;
}

export interface ForumPostReaction {
  id: string;
  post_id: string;
  user_id: string;
  reaction_type: string;
  created_at: string;
}

export interface Certificate {
  id: string;
  user_id: string;
  course_id: string;
  certificate_number: string;
  issued_at: string;
  metadata: Record<string, any>;
  created_at: string;
  course?: Course;
  user?: User;
}

// ============================================================
// Sanctuary FA-OS Types (5 Levels, 9-Box Canvas, AAR, Tracker)
// ============================================================

export type ProgramTrack = 'communication' | 'facilitator';

export type LevelKey = 'L1' | 'L2' | 'L3' | 'L4' | 'L5';

export interface Canvas9BoxData {
  // Part 1: Audience & Context (Boxes 1-4)
  who: string;
  why: string;
  what: string;
  obstacle: string;
  // Part 2: Design & Delivery (Boxes 5-9)
  content: string;
  activity: string;
  example: string;
  method: string;
  evaluation: string;
}

export interface TemplateCanvas {
  id: string;
  user_id?: string;
  title: string;
  preset_key?: LevelKey | string | null;
  canvas_data: Canvas9BoxData;
  is_archived?: boolean;
  created_at: string;
  updated_at: string;
  is_guest?: boolean;
}

export type AARFramework = 'what_so_what_now_what' | 'start_stay_stop';

export interface AARResponses {
  // What - So What - Now What
  what?: string;
  so_what?: string;
  now_what?: string;
  // Start - Stay - Stop
  start?: string;
  stay?: string;
  stop?: string;
}

export interface AARReflection {
  id: string;
  user_id?: string;
  framework: AARFramework;
  session_title: string;
  responses: AARResponses;
  mood_tag?: string | null;
  shared_to_post_id?: string | null;
  created_at: string;
  updated_at: string;
  is_guest?: boolean;
}

export interface ActionCommitment {
  id: string;
  user_id?: string;
  aar_id?: string | null;
  title: string;
  days_completed: boolean[]; // 7-element boolean array
  start_date: string;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
  is_guest?: boolean;
}

export type LevelProgressStatus = 'not_started' | 'in_progress' | 'completed';

export interface LevelProgress {
  id?: string;
  user_id?: string;
  program_track: ProgramTrack;
  level_key: LevelKey;
  status: LevelProgressStatus;
  progress_pct: number;
  completed_items: string[];
  updated_at: string;
}
