-- Migration: Workshop Registrations (Fa วิถีธรรม & Special Workshops)
-- Date: 2026-12-11

CREATE TABLE IF NOT EXISTS public.workshop_registrations (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_code TEXT UNIQUE NOT NULL,
  workshop_slug     TEXT NOT NULL DEFAULT 'fa-vithitham',
  workshop_title    TEXT NOT NULL,
  first_name        TEXT NOT NULL,
  last_name         TEXT NOT NULL,
  nickname          TEXT NOT NULL,
  line_id           TEXT NOT NULL,
  phone             TEXT NOT NULL,
  goal              TEXT NOT NULL,
  source            TEXT NOT NULL,
  amount_thb        INTEGER NOT NULL DEFAULT 999,
  payment_status    TEXT NOT NULL DEFAULT 'pending_slip',
  user_id           UUID REFERENCES public.users(id) ON DELETE SET NULL,
  line_notified     BOOLEAN NOT NULL DEFAULT false,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_workshop_registrations_slug_created
  ON public.workshop_registrations (workshop_slug, created_at DESC);

ALTER TABLE public.workshop_registrations ENABLE ROW LEVEL SECURITY;

GRANT ALL ON public.workshop_registrations TO service_role;
GRANT SELECT ON public.workshop_registrations TO authenticated;

DROP POLICY IF EXISTS "workshop_reg_select_own" ON public.workshop_registrations;
CREATE POLICY "workshop_reg_select_own"
  ON public.workshop_registrations FOR SELECT
  USING (auth.uid() = user_id);
