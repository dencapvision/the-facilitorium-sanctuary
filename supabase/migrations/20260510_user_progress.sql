
-- 1. User Progress Table
CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  completed_lessons JSONB DEFAULT '[]', -- Array of lesson IDs
  progress_percentage INTEGER DEFAULT 0,
  last_accessed_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

-- Enable RLS
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view their own progress" ON public.user_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON public.user_progress FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own progress" ON public.user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 2. Seed Forum Posts (if categories exist)
-- Assuming categories from 20260508 exist: creative-teaching, case-studies, discussions
DO $$
DECLARE
    creative_teaching_id UUID;
    discussions_id UUID;
    admin_user_id UUID;
BEGIN
    SELECT id INTO creative_teaching_id FROM public.forum_categories WHERE slug = 'creative-teaching' LIMIT 1;
    SELECT id INTO discussions_id FROM public.forum_categories WHERE slug = 'discussions' LIMIT 1;
    
    -- Try to find an existing user to associate posts with, otherwise use a placeholder or skip
    SELECT id INTO admin_user_id FROM public.users LIMIT 1;

    IF admin_user_id IS NOT NULL THEN
        -- Seed some posts
        INSERT INTO public.forum_posts (category_id, user_id, title, content, tag, views_count, sparks_count)
        VALUES 
        (creative_teaching_id, admin_user_id, '5 กิจกรรม Ice Breaking สำหรับคลาสออนไลน์ที่ใช้ได้ทันที', 'การสร้างความคุ้นเคยในคลาสออนไลน์ไม่ใช่เรื่องยาก ลองใช้เทคนิค Check-in ด้วยสีหน้า หรือ กิจกรรม Virtual Scavenger Hunt ดูนะครับ...', 'Technique', 125, 42),
        (discussions_id, admin_user_id, 'ขอความเห็น: วิธีรับมือกับผู้เรียนที่มีความต้านทานสูง (Resistant Learner)', 'ในฐานะ Facilitator เพื่อนๆ มีวิธีรับมืออย่างไรเมื่อเจอผู้เรียนที่ไม่ยอมให้ความร่วมมือ หรือตั้งคำถามที่ท้าทายตลอดเวลา?', 'Question', 89, 15),
        (discussions_id, admin_user_id, 'แชร์ประสบการณ์การใช้ AI ช่วยออกแบบ Workshop ครั้งแรก', 'เพิ่งลองใช้ Wise Brother AI ช่วยร่างโครงสร้างกิจกรรม 6D ผลลัพธ์ออกมาน่าทึ่งมากครับ ช่วยประหยัดเวลาไปได้กว่า 3 ชั่วโมง...', 'Experience', 210, 64)
        ON CONFLICT DO NOTHING;
    END IF;
END $$;
