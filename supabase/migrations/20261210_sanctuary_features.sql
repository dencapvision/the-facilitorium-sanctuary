-- Migration: Sanctuary Features (5-Level Progress, Template 9-Box Canvases, AAR & 7-Day Commitments, Community Feed Extensions)
-- Date: 2026-12-10

-- ============================================================
-- 1. Profile & Existing Table Fixes
-- ============================================================
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS avatar_url TEXT,
  ADD COLUMN IF NOT EXISTS member_code TEXT;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'users_member_code_key'
  ) THEN
    ALTER TABLE public.users ADD CONSTRAINT users_member_code_key UNIQUE (member_code);
  END IF;
END $$;

UPDATE public.users
SET member_code = 'FA-' || UPPER(SUBSTRING(REPLACE(id::text, '-', '') FROM 1 FOR 6))
WHERE member_code IS NULL;

CREATE OR REPLACE FUNCTION public.assign_member_code()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.member_code IS NULL THEN
    NEW.member_code := 'FA-' || UPPER(SUBSTRING(REPLACE(NEW.id::text, '-', '') FROM 1 FOR 6));
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_assign_member_code ON public.users;
CREATE TRIGGER trg_assign_member_code
  BEFORE INSERT ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION public.assign_member_code();

-- Safe public profile view for Community Feed author attribution
CREATE OR REPLACE VIEW public.public_profiles AS
SELECT id, name, avatar_url, role, member_code
FROM public.users;

GRANT SELECT ON public.public_profiles TO anon, authenticated, service_role;

-- Ensure authenticated users have explicit grants on user_progress (if table exists)
DO $$
BEGIN
  IF to_regclass('public.user_progress') IS NOT NULL THEN
    EXECUTE 'GRANT SELECT, INSERT, UPDATE ON public.user_progress TO authenticated';
    EXECUTE 'GRANT ALL ON public.user_progress TO service_role';
  END IF;
END $$;

-- ============================================================
-- 2. Saved Template 9 ช่อง Canvases
-- ============================================================
CREATE TABLE IF NOT EXISTS public.template_canvases (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  preset_key  TEXT,
  canvas_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_archived BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_template_canvases_user_updated
  ON public.template_canvases (user_id, updated_at DESC);

ALTER TABLE public.template_canvases ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.template_canvases TO authenticated;
GRANT ALL ON public.template_canvases TO service_role;

DROP POLICY IF EXISTS "template_canvases_select_own" ON public.template_canvases;
DROP POLICY IF EXISTS "template_canvases_insert_own" ON public.template_canvases;
DROP POLICY IF EXISTS "template_canvases_update_own" ON public.template_canvases;
DROP POLICY IF EXISTS "template_canvases_delete_own" ON public.template_canvases;

CREATE POLICY "template_canvases_select_own"
  ON public.template_canvases FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "template_canvases_insert_own"
  ON public.template_canvases FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "template_canvases_update_own"
  ON public.template_canvases FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "template_canvases_delete_own"
  ON public.template_canvases FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- 3. AAR Reflection Logs & 7-Day Action Commitment Checklist
-- ============================================================
CREATE TABLE IF NOT EXISTS public.aar_reflections (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  framework         TEXT NOT NULL CHECK (framework IN ('what_so_what_now_what', 'start_stay_stop')),
  session_title     TEXT NOT NULL,
  responses         JSONB NOT NULL DEFAULT '{}'::jsonb,
  mood_tag          TEXT,
  shared_to_post_id UUID,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_aar_reflections_user_created
  ON public.aar_reflections (user_id, created_at DESC);

ALTER TABLE public.aar_reflections ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.aar_reflections TO authenticated;
GRANT ALL ON public.aar_reflections TO service_role;

DROP POLICY IF EXISTS "aar_reflections_select_own" ON public.aar_reflections;
DROP POLICY IF EXISTS "aar_reflections_insert_own" ON public.aar_reflections;
DROP POLICY IF EXISTS "aar_reflections_update_own" ON public.aar_reflections;
DROP POLICY IF EXISTS "aar_reflections_delete_own" ON public.aar_reflections;

CREATE POLICY "aar_reflections_select_own"
  ON public.aar_reflections FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "aar_reflections_insert_own"
  ON public.aar_reflections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "aar_reflections_update_own"
  ON public.aar_reflections FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "aar_reflections_delete_own"
  ON public.aar_reflections FOR DELETE
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.action_commitments (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  aar_id         UUID REFERENCES public.aar_reflections(id) ON DELETE SET NULL,
  title          TEXT NOT NULL,
  days_completed JSONB NOT NULL DEFAULT '[false,false,false,false,false,false,false]'::jsonb,
  start_date     DATE NOT NULL DEFAULT CURRENT_DATE,
  is_completed   BOOLEAN NOT NULL DEFAULT false,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_action_commitments_user_created
  ON public.action_commitments (user_id, created_at DESC);

ALTER TABLE public.action_commitments ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.action_commitments TO authenticated;
GRANT ALL ON public.action_commitments TO service_role;

DROP POLICY IF EXISTS "action_commitments_select_own" ON public.action_commitments;
DROP POLICY IF EXISTS "action_commitments_insert_own" ON public.action_commitments;
DROP POLICY IF EXISTS "action_commitments_update_own" ON public.action_commitments;
DROP POLICY IF EXISTS "action_commitments_delete_own" ON public.action_commitments;

CREATE POLICY "action_commitments_select_own"
  ON public.action_commitments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "action_commitments_insert_own"
  ON public.action_commitments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "action_commitments_update_own"
  ON public.action_commitments FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "action_commitments_delete_own"
  ON public.action_commitments FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- 4. Sanctuary Community Feed Extensions
-- ============================================================
ALTER TABLE public.forum_posts
  ADD COLUMN IF NOT EXISTS aar_id        UUID REFERENCES public.aar_reflections(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS author_name   TEXT,
  ADD COLUMN IF NOT EXISTS author_avatar TEXT;

ALTER TABLE public.forum_comments
  ADD COLUMN IF NOT EXISTS author_name   TEXT,
  ADD COLUMN IF NOT EXISTS author_avatar TEXT;

INSERT INTO public.forum_categories (title, slug, description, icon_name, color)
VALUES
  ('AAR สะท้อนคิด', 'aar-reflections', 'แบ่งปันบทเรียนหลังเวที What - So What - Now What และ Start - Stay - Stop', 'Sparkles', 'gold'),
  ('เทคนิคการพูด & Pitch', 'speaking-pitch', 'แชร์โครงสร้าง 10-Second Hook, 4P Pitch และ StorySelling ที่ใช้ได้ผลจริง', 'Lightbulb', 'gold'),
  ('งานพิธีกร & เวที', 'mc-stage', 'เทคนิค Stage Facilitator, Cue Sheet และการแก้ปัญหาเฉพาะหน้าบนเวที', 'BookOpen', 'royal-blue'),
  ('ภาวะผู้นำ', 'leadership', 'การสื่อสารวิสัยทัศน์ 3P, GROW Coaching และ Meaningful Dialogue ในองค์กร', 'Users', 'royal-blue')
ON CONFLICT (slug) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.forum_post_reactions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id       UUID NOT NULL REFERENCES public.forum_posts(id) ON DELETE CASCADE,
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  reaction_type TEXT NOT NULL DEFAULT 'resonance',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(post_id, user_id, reaction_type)
);

CREATE INDEX IF NOT EXISTS idx_forum_post_reactions_post
  ON public.forum_post_reactions (post_id);

ALTER TABLE public.forum_post_reactions ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.forum_post_reactions TO anon, authenticated;
GRANT INSERT, DELETE ON public.forum_post_reactions TO authenticated;
GRANT ALL ON public.forum_post_reactions TO service_role;

DROP POLICY IF EXISTS "reactions_public_read" ON public.forum_post_reactions;
DROP POLICY IF EXISTS "reactions_insert_own"  ON public.forum_post_reactions;
DROP POLICY IF EXISTS "reactions_delete_own"  ON public.forum_post_reactions;

CREATE POLICY "reactions_public_read"
  ON public.forum_post_reactions FOR SELECT
  USING (true);

CREATE POLICY "reactions_insert_own"
  ON public.forum_post_reactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "reactions_delete_own"
  ON public.forum_post_reactions FOR DELETE
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.sync_forum_post_sparks_count()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_post_id UUID;
BEGIN
  target_post_id := COALESCE(NEW.post_id, OLD.post_id);
  UPDATE public.forum_posts
  SET sparks_count = (
    SELECT COUNT(*)::INTEGER
    FROM public.forum_post_reactions
    WHERE post_id = target_post_id
  )
  WHERE id = target_post_id;
  RETURN COALESCE(NEW, OLD);
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_forum_post_sparks ON public.forum_post_reactions;
CREATE TRIGGER trg_sync_forum_post_sparks
  AFTER INSERT OR DELETE ON public.forum_post_reactions
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_forum_post_sparks_count();

-- ============================================================
-- 5. 5-Level Progress Tracker (L1 - L5)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.level_progress (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  level_key       TEXT NOT NULL CHECK (level_key IN ('L1', 'L2', 'L3', 'L4', 'L5')),
  status          TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  progress_pct    INTEGER NOT NULL DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
  completed_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, level_key)
);

ALTER TABLE public.level_progress ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.level_progress TO authenticated;
GRANT ALL ON public.level_progress TO service_role;

DROP POLICY IF EXISTS "level_progress_select_own" ON public.level_progress;
DROP POLICY IF EXISTS "level_progress_insert_own" ON public.level_progress;
DROP POLICY IF EXISTS "level_progress_update_own" ON public.level_progress;

CREATE POLICY "level_progress_select_own"
  ON public.level_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "level_progress_insert_own"
  ON public.level_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "level_progress_update_own"
  ON public.level_progress FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
