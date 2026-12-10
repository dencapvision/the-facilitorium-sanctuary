'use client';

import { supabase } from '@/lib/supabase';
import {
  AARFramework,
  AARReflection,
  AARResponses,
  ActionCommitment,
  Canvas9BoxData,
  ForumCategory,
  ForumComment,
  ForumPost,
  LevelKey,
  LevelProgress,
  LevelProgressStatus,
  ProgramTrack,
  TemplateCanvas,
} from '@/types';

const GUEST_KEYS = {
  canvases: 'fa_os_guest_canvases_v1',
  aars: 'fa_os_guest_aars_v1',
  commitments: 'fa_os_guest_commitments_v1',
  levelProgress: 'fa_os_guest_levels_v1',
} as const;

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function createLocalId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

async function getAuthUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ?? null;
}

// ============================================================
// 1. Template 9 ช่อง Canvases (Supabase + Guest localStorage)
// ============================================================

export async function listCanvases(): Promise<TemplateCanvas[]> {
  const user = await getAuthUser();
  if (!user) {
    return readLocal<TemplateCanvas[]>(GUEST_KEYS.canvases, []);
  }

  const { data, error } = await supabase
    .from('template_canvases')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_archived', false)
    .order('updated_at', { ascending: false });

  if (error) {
    console.error('[sanctuary-storage] listCanvases error:', error.message);
    return readLocal<TemplateCanvas[]>(GUEST_KEYS.canvases, []);
  }

  return (data ?? []) as TemplateCanvas[];
}

export async function saveCanvas(input: {
  id?: string;
  title: string;
  preset_key?: LevelKey | string | null;
  canvas_data: Canvas9BoxData;
}): Promise<TemplateCanvas> {
  const now = new Date().toISOString();
  const user = await getAuthUser();

  if (!user || input.id?.startsWith('guest_')) {
    const existing = readLocal<TemplateCanvas[]>(GUEST_KEYS.canvases, []);
    const existingIndex = input.id ? existing.findIndex((c) => c.id === input.id) : -1;
    const item: TemplateCanvas = {
      id: existingIndex >= 0 ? existing[existingIndex].id : createLocalId('guest'),
      title: input.title,
      preset_key: input.preset_key ?? null,
      canvas_data: input.canvas_data,
      is_archived: false,
      created_at: existingIndex >= 0 ? existing[existingIndex].created_at : now,
      updated_at: now,
      is_guest: true,
    };

    const next =
      existingIndex >= 0
        ? existing.map((c, idx) => (idx === existingIndex ? item : c))
        : [item, ...existing];
    writeLocal(GUEST_KEYS.canvases, next);
    return item;
  }

  if (input.id) {
    const { data, error } = await supabase
      .from('template_canvases')
      .update({
        title: input.title,
        preset_key: input.preset_key ?? null,
        canvas_data: input.canvas_data,
        updated_at: now,
      })
      .eq('id', input.id)
      .eq('user_id', user.id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as TemplateCanvas;
  }

  const { data, error } = await supabase
    .from('template_canvases')
    .insert({
      user_id: user.id,
      title: input.title,
      preset_key: input.preset_key ?? null,
      canvas_data: input.canvas_data,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as TemplateCanvas;
}

export async function deleteCanvas(id: string): Promise<void> {
  if (id.startsWith('guest_')) {
    const existing = readLocal<TemplateCanvas[]>(GUEST_KEYS.canvases, []);
    writeLocal(
      GUEST_KEYS.canvases,
      existing.filter((c) => c.id !== id)
    );
    return;
  }

  const user = await getAuthUser();
  if (!user) return;

  const { error } = await supabase
    .from('template_canvases')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) throw new Error(error.message);
}

export async function syncGuestCanvasesToSupabase(): Promise<number> {
  const user = await getAuthUser();
  if (!user) return 0;

  const guestCanvases = readLocal<TemplateCanvas[]>(GUEST_KEYS.canvases, []);
  if (guestCanvases.length === 0) return 0;

  const rows = guestCanvases.map((c) => ({
    user_id: user.id,
    title: c.title,
    preset_key: c.preset_key ?? null,
    canvas_data: c.canvas_data,
  }));

  const { error } = await supabase.from('template_canvases').insert(rows);
  if (error) {
    console.error('[sanctuary-storage] syncGuestCanvasesToSupabase error:', error.message);
    return 0;
  }

  writeLocal(GUEST_KEYS.canvases, []);
  return rows.length;
}

// ============================================================
// 2. AAR Reflection Logs
// ============================================================

export async function listAARReflections(): Promise<AARReflection[]> {
  const user = await getAuthUser();
  if (!user) {
    return readLocal<AARReflection[]>(GUEST_KEYS.aars, []);
  }

  const { data, error } = await supabase
    .from('aar_reflections')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[sanctuary-storage] listAARReflections error:', error.message);
    return readLocal<AARReflection[]>(GUEST_KEYS.aars, []);
  }

  return (data ?? []) as AARReflection[];
}

export async function saveAARReflection(input: {
  id?: string;
  framework: AARFramework;
  session_title: string;
  responses: AARResponses;
  mood_tag?: string | null;
}): Promise<AARReflection> {
  const now = new Date().toISOString();
  const user = await getAuthUser();

  if (!user || input.id?.startsWith('guest_')) {
    const existing = readLocal<AARReflection[]>(GUEST_KEYS.aars, []);
    const item: AARReflection = {
      id: createLocalId('guest'),
      framework: input.framework,
      session_title: input.session_title,
      responses: input.responses,
      mood_tag: input.mood_tag ?? null,
      created_at: now,
      updated_at: now,
      is_guest: true,
    };
    writeLocal(GUEST_KEYS.aars, [item, ...existing]);
    return item;
  }

  const { data, error } = await supabase
    .from('aar_reflections')
    .insert({
      user_id: user.id,
      framework: input.framework,
      session_title: input.session_title,
      responses: input.responses,
      mood_tag: input.mood_tag ?? null,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as AARReflection;
}

export async function deleteAARReflection(id: string): Promise<void> {
  if (id.startsWith('guest_')) {
    const existing = readLocal<AARReflection[]>(GUEST_KEYS.aars, []);
    writeLocal(
      GUEST_KEYS.aars,
      existing.filter((a) => a.id !== id)
    );
    return;
  }

  const user = await getAuthUser();
  if (!user) return;

  const { error } = await supabase
    .from('aar_reflections')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) throw new Error(error.message);
}

// ============================================================
// 3. 7-Day Action Commitment Checklist
// ============================================================

export async function listActionCommitments(): Promise<ActionCommitment[]> {
  const user = await getAuthUser();
  if (!user) {
    return readLocal<ActionCommitment[]>(GUEST_KEYS.commitments, []);
  }

  const { data, error } = await supabase
    .from('action_commitments')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[sanctuary-storage] listActionCommitments error:', error.message);
    return readLocal<ActionCommitment[]>(GUEST_KEYS.commitments, []);
  }

  return (data ?? []) as ActionCommitment[];
}

export async function createActionCommitment(input: {
  title: string;
  aar_id?: string | null;
  start_date?: string;
}): Promise<ActionCommitment> {
  const now = new Date().toISOString();
  const startDate = input.start_date ?? now.slice(0, 10);
  const days = [false, false, false, false, false, false, false];
  const user = await getAuthUser();

  if (!user) {
    const existing = readLocal<ActionCommitment[]>(GUEST_KEYS.commitments, []);
    const item: ActionCommitment = {
      id: createLocalId('guest'),
      aar_id: input.aar_id ?? null,
      title: input.title,
      days_completed: days,
      start_date: startDate,
      is_completed: false,
      created_at: now,
      updated_at: now,
      is_guest: true,
    };
    writeLocal(GUEST_KEYS.commitments, [item, ...existing]);
    return item;
  }

  const { data, error } = await supabase
    .from('action_commitments')
    .insert({
      user_id: user.id,
      aar_id: input.aar_id && !input.aar_id.startsWith('guest_') ? input.aar_id : null,
      title: input.title,
      days_completed: days,
      start_date: startDate,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ActionCommitment;
}

export async function toggleCommitmentDay(
  id: string,
  dayIndex: number
): Promise<ActionCommitment | null> {
  if (dayIndex < 0 || dayIndex > 6) return null;

  if (id.startsWith('guest_')) {
    const existing = readLocal<ActionCommitment[]>(GUEST_KEYS.commitments, []);
    let updated: ActionCommitment | null = null;
    const next = existing.map((item) => {
      if (item.id !== id) return item;
      const days = [...(item.days_completed || [false, false, false, false, false, false, false])];
      days[dayIndex] = !days[dayIndex];
      updated = {
        ...item,
        days_completed: days,
        is_completed: days.every(Boolean),
        updated_at: new Date().toISOString(),
      };
      return updated;
    });
    writeLocal(GUEST_KEYS.commitments, next);
    return updated;
  }

  const user = await getAuthUser();
  if (!user) return null;

  const { data: current, error: fetchErr } = await supabase
    .from('action_commitments')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (fetchErr || !current) return null;

  const days: boolean[] = Array.isArray(current.days_completed)
    ? [...current.days_completed]
    : [false, false, false, false, false, false, false];
  days[dayIndex] = !days[dayIndex];
  const isCompleted = days.length === 7 && days.every(Boolean);

  const { data, error } = await supabase
    .from('action_commitments')
    .update({
      days_completed: days,
      is_completed: isCompleted,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ActionCommitment;
}

export async function deleteActionCommitment(id: string): Promise<void> {
  if (id.startsWith('guest_')) {
    const existing = readLocal<ActionCommitment[]>(GUEST_KEYS.commitments, []);
    writeLocal(
      GUEST_KEYS.commitments,
      existing.filter((c) => c.id !== id)
    );
    return;
  }

  const user = await getAuthUser();
  if (!user) return;

  const { error } = await supabase
    .from('action_commitments')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) throw new Error(error.message);
}

// ============================================================
// 4. Sanctuary Community Feed (Posts, Reactions, Comments, AAR Import)
// ============================================================

export async function listCommunityCategories(): Promise<ForumCategory[]> {
  const { data, error } = await supabase
    .from('forum_categories')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('[sanctuary-storage] listCommunityCategories error:', error.message);
    return [];
  }
  return (data ?? []) as ForumCategory[];
}

export async function listCommunityPosts(options?: {
  categorySlug?: string;
  sortBy?: 'latest' | 'trending';
}): Promise<ForumPost[]> {
  const user = await getAuthUser();

  let query = supabase
    .from('forum_posts')
    .select('*, category:forum_categories(*)');

  if (options?.sortBy === 'trending') {
    query = query.order('sparks_count', { ascending: false }).order('created_at', { ascending: false });
  } else {
    query = query.order('created_at', { ascending: false });
  }

  const { data: posts, error } = await query;
  if (error) {
    console.error('[sanctuary-storage] listCommunityPosts error:', error.message);
    return [];
  }

  let result = (posts ?? []) as ForumPost[];
  if (options?.categorySlug && options.categorySlug !== 'all') {
    result = result.filter((p) => p.category?.slug === options.categorySlug);
  }

  // Enrich with public_profiles & user's own reactions
  const userIds = Array.from(new Set(result.map((p) => p.user_id).filter(Boolean)));
  const profileMap = new Map<string, { id: string; name: string; avatar_url?: string; member_code?: string }>();

  if (userIds.length > 0) {
    const { data: profiles } = await supabase
      .from('public_profiles')
      .select('id, name, avatar_url, member_code')
      .in('id', userIds);

    (profiles ?? []).forEach((prof: any) => {
      profileMap.set(prof.id, prof);
    });
  }

  const reactedPostIds = new Set<string>();
  if (user && result.length > 0) {
    const { data: reactions } = await supabase
      .from('forum_post_reactions')
      .select('post_id')
      .eq('user_id', user.id)
      .in(
        'post_id',
        result.map((p) => p.id)
      );
    (reactions ?? []).forEach((r: any) => reactedPostIds.add(r.post_id));
  }

  return result.map((post) => {
    const prof = profileMap.get(post.user_id);
    return {
      ...post,
      author: prof ?? {
        id: post.user_id,
        name: post.author_name ?? 'Sanctuary Member',
        avatar_url: post.author_avatar ?? undefined,
      },
      has_reacted: reactedPostIds.has(post.id),
    };
  });
}

export async function createCommunityPost(input: {
  category_id: string;
  title: string;
  content: string;
  tag?: string;
  aar_id?: string | null;
}): Promise<ForumPost> {
  const user = await getAuthUser();
  if (!user) {
    throw new Error('กรุณาเข้าสู่ระบบก่อนโพสต์แบ่งปันใน Sanctuary Community');
  }

  const { data: profile } = await supabase
    .from('public_profiles')
    .select('name, avatar_url')
    .eq('id', user.id)
    .maybeSingle();

  const authorName =
    profile?.name ??
    user.user_metadata?.full_name ??
    user.user_metadata?.name ??
    'Sanctuary Member';
  const authorAvatar = profile?.avatar_url ?? user.user_metadata?.avatar_url ?? null;

  const { data, error } = await supabase
    .from('forum_posts')
    .insert({
      category_id: input.category_id,
      user_id: user.id,
      title: input.title,
      content: input.content,
      tag: input.tag ?? 'AAR',
      aar_id: input.aar_id && !input.aar_id.startsWith('guest_') ? input.aar_id : null,
      author_name: authorName,
      author_avatar: authorAvatar,
    })
    .select('*, category:forum_categories(*)')
    .single();

  if (error) throw new Error(error.message);

  if (input.aar_id && !input.aar_id.startsWith('guest_')) {
    await supabase
      .from('aar_reflections')
      .update({ shared_to_post_id: data.id })
      .eq('id', input.aar_id)
      .eq('user_id', user.id);
  }

  return {
    ...(data as ForumPost),
    author: { id: user.id, name: authorName, avatar_url: authorAvatar ?? undefined },
    has_reacted: false,
  };
}

export async function togglePostReaction(
  postId: string
): Promise<{ reacted: boolean; sparks_count: number }> {
  const user = await getAuthUser();
  if (!user) {
    throw new Error('กรุณาเข้าสู่ระบบเพื่อส่งพลังใจ (Resonance)');
  }

  const { data: existing } = await supabase
    .from('forum_post_reactions')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', user.id)
    .eq('reaction_type', 'resonance')
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from('forum_post_reactions')
      .delete()
      .eq('id', existing.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from('forum_post_reactions').insert({
      post_id: postId,
      user_id: user.id,
      reaction_type: 'resonance',
    });
    if (error) throw new Error(error.message);
  }

  const { data: post } = await supabase
    .from('forum_posts')
    .select('sparks_count')
    .eq('id', postId)
    .single();

  return {
    reacted: !existing,
    sparks_count: post?.sparks_count ?? 0,
  };
}

export async function listPostComments(postId: string): Promise<ForumComment[]> {
  const { data, error } = await supabase
    .from('forum_comments')
    .select('*')
    .eq('post_id', postId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('[sanctuary-storage] listPostComments error:', error.message);
    return [];
  }

  const comments = (data ?? []) as ForumComment[];
  const userIds = Array.from(new Set(comments.map((c) => c.user_id).filter(Boolean)));
  const profileMap = new Map<string, { id: string; name: string; avatar_url?: string }>();

  if (userIds.length > 0) {
    const { data: profiles } = await supabase
      .from('public_profiles')
      .select('id, name, avatar_url')
      .in('id', userIds);
    (profiles ?? []).forEach((p: any) => profileMap.set(p.id, p));
  }

  return comments.map((comment) => {
    const prof = profileMap.get(comment.user_id);
    return {
      ...comment,
      author: prof ?? {
        id: comment.user_id,
        name: comment.author_name ?? 'Sanctuary Member',
        avatar_url: comment.author_avatar ?? undefined,
      },
    };
  });
}

export async function createPostComment(postId: string, content: string): Promise<ForumComment> {
  const user = await getAuthUser();
  if (!user) {
    throw new Error('กรุณาเข้าสู่ระบบก่อนแสดงความคิดเห็น');
  }

  const { data: profile } = await supabase
    .from('public_profiles')
    .select('name, avatar_url')
    .eq('id', user.id)
    .maybeSingle();

  const authorName =
    profile?.name ??
    user.user_metadata?.full_name ??
    user.user_metadata?.name ??
    'Sanctuary Member';
  const authorAvatar = profile?.avatar_url ?? user.user_metadata?.avatar_url ?? null;

  const { data, error } = await supabase
    .from('forum_comments')
    .insert({
      post_id: postId,
      user_id: user.id,
      content,
      author_name: authorName,
      author_avatar: authorAvatar,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);

  return {
    ...(data as ForumComment),
    author: { id: user.id, name: authorName, avatar_url: authorAvatar ?? undefined },
  };
}

export function formatAARForCommunityPost(aar: AARReflection): {
  title: string;
  content: string;
  tag: string;
} {
  const r = aar.responses;
  const body =
    aar.framework === 'what_so_what_now_what'
      ? [
          `What (สิ่งที่เกิดขึ้น): ${r.what || '-'}`,
          `So What (บทเรียนที่ได้): ${r.so_what || '-'}`,
          `Now What (ก้าวต่อไปใน 7 วัน): ${r.now_what || '-'}`,
        ].join('\n\n')
      : [
          `Start (สิ่งที่จะเริ่มทำ): ${r.start || '-'}`,
          `Stay (สิ่งที่ดีอยู่แล้วและจะทำต่อ): ${r.stay || '-'}`,
          `Stop (สิ่งที่จะหยุดหรือปรับลด): ${r.stop || '-'}`,
        ].join('\n\n');

  return {
    title: `[AAR] ${aar.session_title}`,
    content: body,
    tag: 'AAR Reflection',
  };
}

// ============================================================
// 5. 5-Level Progress Tracker (L1 - L5)
// ============================================================

const DEFAULT_LEVEL_KEYS: LevelKey[] = ['L1', 'L2', 'L3', 'L4', 'L5'];

export async function listLevelProgress(
  track: ProgramTrack = 'communication'
): Promise<LevelProgress[]> {
  const user = await getAuthUser();
  const base: LevelProgress[] = DEFAULT_LEVEL_KEYS.map((level_key) => ({
    program_track: track,
    level_key,
    status: 'not_started',
    progress_pct: 0,
    completed_items: [],
    updated_at: new Date().toISOString(),
  }));

  if (!user) {
    const local = readLocal<LevelProgress[]>(`${GUEST_KEYS.levelProgress}_${track}`, []);
    return base.map((item) => local.find((l) => l.level_key === item.level_key) ?? item);
  }

  const { data, error } = await supabase
    .from('level_progress')
    .select('*')
    .eq('user_id', user.id)
    .eq('program_track', track);

  if (error) {
    console.error('[sanctuary-storage] listLevelProgress error:', error.message);
    return base;
  }

  const rows = (data ?? []) as LevelProgress[];
  return base.map((item) => rows.find((r) => r.level_key === item.level_key) ?? item);
}

export async function upsertLevelProgress(input: {
  program_track?: ProgramTrack;
  level_key: LevelKey;
  status: LevelProgressStatus;
  progress_pct: number;
  completed_items?: string[];
}): Promise<LevelProgress> {
  const track: ProgramTrack = input.program_track ?? 'communication';
  const now = new Date().toISOString();
  const user = await getAuthUser();

  if (!user) {
    const storageKey = `${GUEST_KEYS.levelProgress}_${track}`;
    const existing = readLocal<LevelProgress[]>(storageKey, []);
    const item: LevelProgress = {
      program_track: track,
      level_key: input.level_key,
      status: input.status,
      progress_pct: input.progress_pct,
      completed_items: input.completed_items ?? [],
      updated_at: now,
    };
    const next = [item, ...existing.filter((l) => l.level_key !== input.level_key)];
    writeLocal(storageKey, next);
    return item;
  }

  const { data, error } = await supabase
    .from('level_progress')
    .upsert(
      {
        user_id: user.id,
        program_track: track,
        level_key: input.level_key,
        status: input.status,
        progress_pct: input.progress_pct,
        completed_items: input.completed_items ?? [],
        updated_at: now,
      },
      { onConflict: 'user_id,program_track,level_key' }
    )
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as LevelProgress;
}
