-- Migration: Dual Program Tracks (Communication 5 Levels & Facilitator 5 Levels)
-- Date: 2026-12-11

ALTER TABLE public.level_progress
  ADD COLUMN IF NOT EXISTS program_track TEXT NOT NULL DEFAULT 'communication';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'level_progress_program_track_check'
  ) THEN
    ALTER TABLE public.level_progress
      ADD CONSTRAINT level_progress_program_track_check
      CHECK (program_track IN ('communication', 'facilitator'));
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'level_progress_user_id_level_key_key'
  ) THEN
    ALTER TABLE public.level_progress
      DROP CONSTRAINT level_progress_user_id_level_key_key;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'level_progress_user_track_level_key'
  ) THEN
    ALTER TABLE public.level_progress
      ADD CONSTRAINT level_progress_user_track_level_key
      UNIQUE (user_id, program_track, level_key);
  END IF;
END $$;
