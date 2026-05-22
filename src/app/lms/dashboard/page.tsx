'use client';

import React, { useEffect, useState } from 'react';
import { LMSNavbar } from '@/components/lms/LMSNavbar';
import { supabase } from '@/lib/supabase';
import { COURSES, Course } from '@/constants/courses';
import {
  Trophy,
  GraduationCap,
  Award,
  Zap,
  BookOpen,
  Clock,
  ArrowUpRight,
  ChevronRight,
  PlayCircle,
  Compass,
  Lock,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Bookmark,
  ExternalLink,
  Shield,
  Activity,
  FileText
} from 'lucide-react';
import Link from 'next/link';

export default function LMSDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  const [subscription, setSubscription] = useState<any>(null);
  const [courseProgress, setCourseProgress] = useState<{ [key: string]: number }>({});
  const [certificates, setCertificates] = useState<any[]>([]);
  const [recentDiscussions, setRecentDiscussions] = useState<any[]>([]);

  useEffect(() => {
    // Diagnostic logs for Cloudflare Pages build verification
    console.log('[FA-OS Diagnostics] Dashboard - Client Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log('[FA-OS Diagnostics] Dashboard - Client Supabase Key Length:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length);
    console.log('[FA-OS Diagnostics] Dashboard - Document Cookies:', typeof document !== 'undefined' ? document.cookie : 'N/A');

    async function fetchLMSData() {
      try {
        // Step 1: ดึงผู้ใช้ที่ล็อกอินจาก Supabase Auth
        const { data: { user: authUser } } = await supabase.auth.getUser();

        if (!authUser) {
          // ถ้าไม่มีผู้ใช้ล็อกอิน ให้เปลี่ยนทางไปหน้าเข้าสู่ระบบ
          window.location.href = '/login?next=/lms/dashboard';
          return;
        }

        // Step 2: ดึงข้อมูลโปรไฟล์ผู้ใช้
        const { data: user } = await supabase
          .from('users')
          .select('*')
          .eq('id', authUser.id)
          .maybeSingle();

        setUserData(user ?? {
          id: authUser.id,
          name: authUser.user_metadata?.full_name ?? authUser.user_metadata?.name ?? 'Sanctuary Scholar',
          email: authUser.email ?? '',
        });

        // Step 3: ดึงข้อมูลการเป็นสมาชิก VIP / FA-OS Active Subscription
        const { data: sub } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('user_id', authUser.id)
          .eq('status', 'active')
          .gt('expiry_date', new Date().toISOString())
          .order('expiry_date', { ascending: false })
          .limit(1)
          .maybeSingle();

        setSubscription(sub);

        // Step 4: โหลด Course Progress
        const progressData: { [key: string]: number } = {};
        
        // 4.1: โหลดจาก Supabase (ถ้ามี)
        const { data: dbProgress } = await supabase
          .from('user_progress')
          .select('*, courses(slug)')
          .eq('user_id', authUser.id);
        
        if (dbProgress && dbProgress.length > 0) {
          dbProgress.forEach((item: any) => {
            if (item.courses?.slug) {
              progressData[item.courses.slug] = item.progress_percentage;
            }
          });
        }

        // 4.2: โหลดจาก LocalStorage (สำหรับการจดจำสถานะที่ยังไม่ซิงค์)
        COURSES.forEach(course => {
          if (progressData[course.slug] === undefined) {
            const savedProgress = localStorage.getItem(`lms_progress_${course.slug}`);
            if (savedProgress !== null) {
              progressData[course.slug] = parseInt(savedProgress, 10);
            } else {
              progressData[course.slug] = course.progress ?? 0;
            }
          }
        });
        setCourseProgress(progressData);

        // Step 5: ดึงประกาศนียบัตรที่ได้รับจากระบบ Supabase
        const { data: certs } = await supabase
          .from('certificates')
          .select('*')
          .eq('user_id', authUser.id);
        
        setCertificates(certs ?? []);

        // Step 6: ดึงข้อมูล Discussions ล่าสุด
        const { data: posts } = await supabase
          .from('forum_posts')
          .select('*, users(name), forum_categories(title)')
          .order('created_at', { ascending: false })
          .limit(3);
        
        setRecentDiscussions(posts ?? []);

      } catch (err) {
        console.error('Error fetching LMS dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchLMSData();
  }, []);

  // ฟังก์ชันช่วยเหลือในการอัปเดตโปรเกรส (สำหรับการทดสอบและซิงค์ข้อมูล)
  const simulateProgressUpdate = async (courseSlug: string, newProgress: number) => {
    // 1. อัปเดต UI ทันที (Optimistic UI)
    setCourseProgress(prev => ({
      ...prev,
      [courseSlug]: newProgress
    }));

    // 2. เก็บไว้ใน LocalStorage
    localStorage.setItem(`lms_progress_${courseSlug}`, newProgress.toString());

    // 3. พยายามซิงค์ไปยัง Supabase
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // หา course_id จาก slug ใน DB
      const { data: course } = await supabase
        .from('courses')
        .select('id')
        .eq('slug', courseSlug)
        .maybeSingle();

      if (course) {
        await supabase
          .from('user_progress')
          .upsert({
            user_id: user.id,
            course_id: course.id,
            progress_percentage: newProgress,
            last_accessed_at: new Date().toISOString()
          }, { onConflict: 'user_id,course_id' });
        
        console.log(`Synced progress for ${courseSlug} to Supabase`);
      }
    } catch (err) {
      console.error('Failed to sync progress to Supabase:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-royal-blue"></div>
        <p className="text-royal-blue font-serif font-bold text-lg animate-pulse">
          กำลังเข้าสู่ Sanctuary Learning Space...
        </p>
      </div>
    );
  }

  const userName = userData?.name ?? 'Sanctuary Scholar';
  const isVip = !!subscription;

  // คัดแยกคอร์ส: กำลังเรียนอยู่ (Progress > 0) กับ คอร์สที่น่าสนใจ (Progress = 0)
  const activeCourses = COURSES.filter(course => (courseProgress[course.slug] ?? 0) > 0);
  const availableCourses = COURSES.filter(course => (courseProgress[course.slug] ?? 0) === 0);

  // คำนวณภาพรวมสถิติการเรียน
  const totalCourses = COURSES.length;
  const completedCoursesCount = Object.values(courseProgress).filter(p => p === 100).length;
  const averageProgress = Object.keys(courseProgress).length > 0 
    ? Math.round(Object.values(courseProgress).reduce((a, b) => a + b, 0) / totalCourses)
    : 0;

  return (
    <main className="min-h-screen bg-[#FAF9F6] pb-24 selection:bg-gold selection:text-royal-blue">
      {/* Navbar สำหรับหน้า LMS */}
      <LMSNavbar />

      <div className="max-w-7xl mx-auto px-4 pt-12 space-y-12">
        
        {/* ==========================================
            Section 1: Welcome Header & VIP Status
            ========================================== */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-royal-blue text-white p-8 md:p-12 shadow-2xl border border-royal-blue/10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 blur-[90px] rounded-full -mr-20 -mt-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-royal-blue/50 blur-[60px] rounded-full -ml-20 -mb-20 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold tracking-widest uppercase">
                <GraduationCap size={12} className="animate-pulse" />
                Sanctuary Student Portal
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-black leading-tight">
                ยินดีต้อนรับกลับมา, <br className="sm:hidden" />
                <span className="gold-text-gradient">{userName}</span>
              </h1>
              <p className="text-white/70 max-w-2xl text-sm md:text-base leading-relaxed">
                "การเรียนรู้อย่างสร้างสรรค์คือกุญแจสู่การปลดล็อกพลังกลุ่ม" มาร่วมขัดเกลากระบวนการ Facilitation และเรียนรู้วิธีการเปลี่ยนผ่านห้องเรียน/ห้องประชุมให้สมบูรณ์ขึ้นไปอีกขั้นในวันนี้กันครับ
              </p>
            </div>

            {/* สิทธิประโยชน์สมาชิกระดับพรีเมียม (VIP Status Box) */}
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 backdrop-blur-md w-full lg:w-80 shrink-0 shadow-lg relative group">
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-gold rounded-full flex items-center justify-center text-royal-blue shadow-lg animate-bounce">
                <Sparkles size={16} />
              </div>
              <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] mb-1">Membership Status</p>
              <h3 className="text-xl font-serif font-black text-white flex items-center gap-2">
                {isVip ? 'FA-OS VIP Access' : 'General Sanctuary Member'}
              </h3>
              <p className="text-xs text-white/50 mt-2 leading-relaxed">
                {isVip 
                  ? 'คุณสามารถเข้าถึงทุกเครื่องมือระดับพรีเมียม รวมถึง Wise Brother AI และเทมเพลตทั้งหมดได้อย่างไม่จำกัด' 
                  : 'อัปเกรดเป็นสมาชิก VIP เพื่อปลดล็อกคอร์สเรียนขั้นสูง เครื่องมือ AI และแหล่งข้อมูลดิจิทัลเฉพาะสมาชิก'}
              </p>
              {!isVip && (
                <Link 
                  href="/membership" 
                  className="mt-4 w-full bg-gold text-royal-blue h-11 rounded-xl flex items-center justify-center text-xs font-black uppercase tracking-widest hover:bg-white hover:text-royal-blue transition-all active:scale-95 shadow-md shadow-gold/10"
                >
                  Become VIP Member
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ==========================================
            Section 2: Stats & Analytics Cards
            ========================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              label: 'ความคืบหน้าการเรียนเฉลี่ย', 
              value: `${averageProgress}%`, 
              icon: <Zap size={22} className="text-gold" />, 
              desc: 'เฉลี่ยจากหลักสูตรทั้งหมดที่คุณเรียนรู้' 
            },
            { 
              label: 'คอร์สเรียนที่สำเร็จการศึกษา', 
              value: `${completedCoursesCount} คอร์ส`, 
              icon: <Trophy size={22} className="text-gold" />, 
              desc: `จากจำนวนคอร์สเรียนทั้งหมดในระบบ ${totalCourses} คอร์ส` 
            },
            { 
              label: 'เกียรติบัตรที่ได้รับ', 
              value: `${completedCoursesCount} ใบ`, 
              icon: <Award size={22} className="text-gold" />, 
              desc: 'ใบเบิกทางและบันทึกความเชี่ยวชาญของคุณ' 
            }
          ].map((stat, i) => (
            <div 
              key={i} 
              className="bg-white rounded-[2rem] p-6 border border-royal-blue/5 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-start gap-4 group hover:-translate-y-1"
            >
              <div className="p-4 bg-royal-blue/[0.03] group-hover:bg-royal-blue/5 rounded-2xl transition-all duration-300">
                {stat.icon}
              </div>
              <div className="space-y-1 flex-1">
                <p className="text-xs font-bold text-royal-blue/40 uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-serif font-black text-royal-blue leading-none">{stat.value}</p>
                <p className="text-[11px] text-royal-blue/50 pt-2 border-t border-royal-blue/5 mt-2">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ==========================================
            Section 3: Main Dashboard Content Grid
            ========================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* ซ้าย + กลาง: ส่วนคอร์สเรียนหลัก */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* 3.1: คอร์สที่กำลังเรียนอยู่ (Active Courses Track) */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-gold rounded-full"></div>
                  <h2 className="text-2xl font-serif font-bold text-royal-blue">บทเรียนที่คุณกำลังศึกษา (In Progress)</h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-royal-blue/5 text-[10px] font-bold text-royal-blue uppercase tracking-widest">
                  {activeCourses.length} ACTIVE
                </span>
              </div>

              {activeCourses.length > 0 ? (
                <div className="space-y-6">
                  {activeCourses.map(course => {
                    const progress = courseProgress[course.slug] ?? 0;
                    
                    // หาบทเรียนแรกสุดที่จะเรียน
                    const firstLessonId = course.syllabus[0]?.lessons[0]?.id ?? 'l1';
                    
                    return (
                      <div 
                        key={course.id} 
                        className="bg-white rounded-[2.5rem] border border-royal-blue/5 shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300"
                      >
                        <div className="flex flex-col md:flex-row">
                          {/* ภาพคอร์ส */}
                          <div className="md:w-1/3 relative h-48 md:h-auto min-h-[180px] overflow-hidden">
                            <img 
                              src={course.image} 
                              alt={course.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r md:from-black/10 md:to-transparent"></div>
                            
                            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[10px] font-black text-royal-blue uppercase shadow">
                              <Zap size={10} className="text-gold fill-gold" />
                              {course.category}
                            </div>
                          </div>

                          {/* รายละเอียด */}
                          <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                            <div className="space-y-3">
                              <span className="text-[10px] font-bold text-gold uppercase tracking-[0.2em]">{course.level} • {course.duration}</span>
                              <h3 className="text-xl font-serif font-black text-royal-blue group-hover:text-gold transition-colors leading-tight">
                                {course.title}
                              </h3>
                              <p className="text-royal-blue/60 text-xs md:text-sm leading-relaxed line-clamp-2">
                                {course.description}
                              </p>
                            </div>

                            {/* แถบเปอร์เซ็นต์ความคืบหน้า */}
                            <div className="space-y-3">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-royal-blue/40 uppercase tracking-widest">Progress</span>
                                <span className="font-serif font-black text-royal-blue">{progress}%</span>
                              </div>
                              <div className="w-full h-3 bg-royal-blue/5 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-royal-blue to-gold rounded-full shadow-[0_0_12px_rgba(212,175,55,0.2)] transition-all duration-1000"
                                  style={{ width: `${progress}%` }}
                                ></div>
                              </div>
                            </div>

                            {/* ปุ่มคำสั่งดำเนินการ */}
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-royal-blue/5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full overflow-hidden border border-gold/30">
                                  <img src={course.instructor.image} alt={course.instructor.name} className="w-full h-full object-cover" />
                                </div>
                                <span className="text-xs font-bold text-royal-blue/60">{course.instructor.name}</span>
                              </div>

                              <div className="flex items-center gap-3">
                                {/* ปุ่มทดสอบโปรเกรส (สำหรับการพัฒนาและตรวจสอบ) */}
                                {progress < 100 ? (
                                  <button 
                                    onClick={() => simulateProgressUpdate(course.slug, 100)}
                                    className="px-3 py-1.5 rounded-lg border border-dashed border-royal-blue/10 hover:border-gold hover:text-gold text-[10px] text-royal-blue/30 font-bold transition-all"
                                    title="ทำโปรเกรสคอร์สนี้เสร็จสมบูรณ์เพื่อปลดล็อกใบเกียรติบัตร"
                                  >
                                    จำลองสำเร็จ 100%
                                  </button>
                                ) : (
                                  <button 
                                    onClick={() => simulateProgressUpdate(course.slug, 35)}
                                    className="px-3 py-1.5 rounded-lg border border-dashed border-royal-blue/10 hover:border-gold hover:text-gold text-[10px] text-royal-blue/30 font-bold transition-all"
                                  >
                                    เริ่มจำลองใหม่ (35%)
                                  </button>
                                )}

                                <Link 
                                  href={`/lms/${course.slug}/player/${firstLessonId}`} 
                                  className="px-6 py-3 bg-royal-blue hover:bg-gold text-gold hover:text-royal-blue font-black rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-royal-blue/15"
                                >
                                  <PlayCircle size={14} /> 
                                  {progress === 100 ? 'Review Lectures' : 'Resume Learning'}
                                </Link>
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* กรณีไม่มีคอร์สที่กำลังเรียนอยู่ */
                <div className="bg-white rounded-[2.5rem] border border-royal-blue/5 border-dashed p-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-royal-blue/5 rounded-full flex items-center justify-center mx-auto text-gold">
                    <Compass size={28} className="animate-spin-slow" />
                  </div>
                  <h3 className="text-lg font-serif font-black text-royal-blue">ไม่มีบทเรียนค้างศึกษาในขณะนี้</h3>
                  <p className="text-royal-blue/50 text-xs max-w-sm mx-auto leading-relaxed">
                    คุณยังไม่ได้เริ่มต้นการเรียนรู้คอร์สใดๆ ในระบบ Sanctuary มาสำรวจคลังเนื้อหาหลักสูตรที่พร้อมใช้งานเพื่อเร่งพลังศักยภาพ Facilitator ในตัวคุณ
                  </p>
                  <a 
                    href="#catalog"
                    className="inline-flex px-6 py-3 bg-royal-blue text-gold font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-gold hover:text-royal-blue transition-all"
                  >
                    สำรวจหลักสูตรทั้งหมด
                  </a>
                </div>
              )}
            </div>

            {/* 3.2: คอร์สอื่นๆ ในระบบ (Available Library Catalog) */}
            <div id="catalog" className="space-y-6 pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-gold rounded-full"></div>
                  <h2 className="text-2xl font-serif font-bold text-royal-blue">คอร์สเรียนอื่นๆ ที่พร้อมให้เรียนรู้ (Available Catalog)</h2>
                </div>
              </div>

              {availableCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {availableCourses.map(course => {
                    const firstLessonId = course.syllabus[0]?.lessons[0]?.id ?? 'l1';
                    
                    return (
                      <div 
                        key={course.id} 
                        className="bg-white rounded-3xl border border-royal-blue/5 shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          {/* ภาพคอร์ส */}
                          <div className="relative h-44 overflow-hidden">
                            <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-royal-blue/80 to-transparent"></div>
                            
                            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                              <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[9px] font-black text-royal-blue uppercase shadow">
                                {course.category}
                              </span>
                              <span className="text-xs font-serif font-black text-gold">
                                {course.price ? `฿${course.price.toLocaleString()}` : 'FREE'}
                              </span>
                            </div>
                          </div>

                          {/* รายละเอียด */}
                          <div className="p-6 space-y-3">
                            <span className="text-[10px] font-bold text-gold uppercase tracking-[0.2em]">{course.level} • {course.duration}</span>
                            <h3 className="text-lg font-serif font-black text-royal-blue leading-snug line-clamp-2 min-h-[48px]">
                              {course.title}
                            </h3>
                            <p className="text-royal-blue/50 text-xs leading-relaxed line-clamp-2">
                              {course.description}
                            </p>
                          </div>
                        </div>

                        {/* ด้านล่าง */}
                        <div className="p-6 pt-0 border-t border-royal-blue/5 mt-4 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full overflow-hidden border border-gold/30">
                              <img src={course.instructor.image} alt={course.instructor.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-[10px] font-bold text-royal-blue/50 truncate max-w-[80px]">{course.instructor.name}</span>
                          </div>

                          {/* ปุ่มคลิกเริ่มต้นเรียน */}
                          <button 
                            onClick={() => simulateProgressUpdate(course.slug, 5)}
                            className="text-xs font-black uppercase text-gold hover:text-royal-blue flex items-center gap-1.5 py-2 px-3 hover:bg-gold rounded-xl transition-all"
                          >
                            Start Course <ArrowUpRight size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-royal-blue/40 text-xs italic">
                  คุณได้ศึกษาคอร์สเรียนทั้งหมดในระบบ The Sanctuary เรียบร้อยแล้ว! 🎓
                </div>
              )}
            </div>

          </div>

          {/* ขวา: แถบข้างSidebar (เครื่องมือ AI / ประกาศนียบัตร) */}
          <div className="space-y-8">
            
            {/* 3.3: กล่องประกาศนียบัตร (Sanctuary Certificates Box) */}
            <div className="bg-white rounded-[2.5rem] p-6 border border-royal-blue/5 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-black text-royal-blue">เกียรติบัตรของคุณ</h3>
                  <p className="text-[10px] text-royal-blue/40 uppercase tracking-widest font-sans font-bold">LMS Credentials</p>
                </div>
              </div>

              <div className="space-y-4">
                {COURSES.map(course => {
                  const progress = courseProgress[course.slug] ?? 0;
                  const isCompleted = progress === 100;
                  
                  if (!isCompleted) return null;

                  return (
                    <div 
                      key={course.id} 
                      className="p-4 rounded-2xl bg-royal-blue text-white relative overflow-hidden group hover:shadow-lg transition-all"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-[20px] rounded-full pointer-events-none"></div>
                      <div className="relative z-10 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold border border-white/5">
                          <Trophy size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[8px] font-bold text-gold uppercase tracking-[0.2em] mb-0.5">Unlocked Certificate</p>
                          <h4 className="text-xs font-serif font-bold text-white truncate leading-snug">{course.title}</h4>
                          <p className="text-[8px] text-white/50 leading-none mt-1">ID: CERT-FA-{course.id}0X</p>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex gap-2">
                        <button 
                          onClick={() => {
                            alert(`กำลังเปิดและดาวน์โหลดใบรับรอง: ${course.title} จาก The Facilitorium Sanctuary`);
                          }}
                          className="w-full bg-gold hover:bg-white text-royal-blue hover:text-royal-blue text-[9px] font-black uppercase tracking-widest py-2 rounded-lg transition-all flex items-center justify-center gap-1.5"
                        >
                          <FileText size={10} /> View / Download PDF
                        </button>
                      </div>
                    </div>
                  );
                })}

                {completedCoursesCount === 0 && (
                  <div className="p-8 text-center border border-dashed border-royal-blue/10 rounded-2xl space-y-3 bg-royal-blue/[0.01]">
                    <Lock className="text-royal-blue/20 w-8 h-8 mx-auto" />
                    <p className="text-xs font-bold text-royal-blue/60 leading-snug">ยังไม่มีเกียรติบัตรที่ปลดล็อก</p>
                    <p className="text-[10px] text-royal-blue/40 leading-relaxed">
                      เรียนรู้ให้จบสมบูรณ์ 100% ในหลักสูตรที่ลงทะเบียนเพื่อปลดล็อกใบเกียรติบัตรวิทยากรรับรองโดย Den Master FA
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* 3.4: กล่องด่วนเครื่องมืออัจฉริยะ (Quick Access Tools) */}
            <div className="bg-white rounded-[2.5rem] p-6 border border-royal-blue/5 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-black text-royal-blue">เครื่องมือช่วยสอนด่วน</h3>
                  <p className="text-[10px] text-royal-blue/40 uppercase tracking-widest font-sans font-bold">Sanctuary Toolbox</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    name: 'Wise Brother AI',
                    desc: 'ผู้ช่วยออกแบบเวิร์กช็อปและกิจกรรมด้วยพลังปัญญาประดิษฐ์อัจฉริยะ',
                    url: '/tools/wise-brother-ai',
                    icon: <MessageSquare size={16} />,
                    badge: 'AI Engine'
                  },
                  {
                    name: 'Session Architect Pro',
                    desc: 'ตัวช่วยและเทมเพลตวางโครงสร้างหลักสูตรตามสูตร 6D CPS Model',
                    url: '/tools/session-architect-pro',
                    icon: <Compass size={16} />,
                    badge: 'Template'
                  }
                ].map((tool, idx) => (
                  <div 
                    key={idx} 
                    className="p-4 rounded-2xl bg-[#F8F9FA] hover:bg-royal-blue/[0.02] border border-royal-blue/5 hover:border-gold/30 transition-all group relative flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-gold/10 border border-gold/10 text-[8px] font-black text-gold uppercase">
                          {tool.badge}
                        </span>
                      </div>
                      <h4 className="text-sm font-serif font-bold text-royal-blue flex items-center gap-2">
                        {tool.icon}
                        {tool.name}
                      </h4>
                      <p className="text-royal-blue/50 text-[11px] leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                    <Link 
                      href={tool.url}
                      className="text-[10px] font-black uppercase text-royal-blue hover:text-gold flex items-center gap-1 mt-1 group/link"
                    >
                      เปิดเครื่องมือใช้งาน <ChevronRight size={10} className="group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* 3.5: Recent Discussions Widget */}
            <div className="bg-white rounded-[2.5rem] p-6 border border-royal-blue/5 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif font-black text-royal-blue">บทสนทนาล่าสุด</h3>
                    <p className="text-[10px] text-royal-blue/40 uppercase tracking-widest font-sans font-bold">Community Feed</p>
                  </div>
                </div>
                <Link 
                  href="/community" 
                  className="p-2 bg-royal-blue/5 rounded-lg text-royal-blue/40 hover:text-gold transition-colors"
                  title="View all discussions"
                >
                  <ExternalLink size={16} />
                </Link>
              </div>

              <div className="space-y-4">
                {recentDiscussions.length > 0 ? (
                  recentDiscussions.map((post) => (
                    <Link 
                      key={post.id}
                      href={`/community?post=${post.id}`}
                      className="block p-4 rounded-2xl bg-[#F8F9FA] hover:bg-white border border-transparent hover:border-gold/30 hover:shadow-md transition-all group"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded bg-royal-blue/5 text-[8px] font-black text-royal-blue/40 uppercase">
                            {post.forum_categories?.title ?? 'General'}
                          </span>
                          <span className="text-[9px] text-royal-blue/30 font-bold flex items-center gap-1">
                            <Activity size={10} /> {post.sparks_count ?? 0} Sparks
                          </span>
                        </div>
                        <h4 className="text-xs font-serif font-bold text-royal-blue group-hover:text-gold transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-4 h-4 rounded-full bg-gold/20 flex items-center justify-center text-[8px] font-bold text-gold">
                            {post.users?.name?.charAt(0) ?? 'S'}
                          </div>
                          <span className="text-[9px] text-royal-blue/40 font-bold">{post.users?.name ?? 'Anonymous'}</span>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="p-8 text-center border border-dashed border-royal-blue/10 rounded-2xl space-y-3 bg-royal-blue/[0.01]">
                    <MessageSquare className="text-royal-blue/20 w-8 h-8 mx-auto" />
                    <p className="text-xs font-bold text-royal-blue/60 leading-snug">ยังไม่มีบทสนทนาในขณะนี้</p>
                    <p className="text-[10px] text-royal-blue/40 leading-relaxed">
                      มาร่วมเริ่มบทสนทนาแรกของวันนี้เพื่อแลกเปลี่ยนไอเดียกับเพื่อน Facilitator กันครับ
                    </p>
                  </div>
                )}
                
                <Link 
                  href="/community" 
                  className="w-full py-3 border border-royal-blue/5 rounded-xl text-[10px] font-black text-royal-blue/40 hover:text-gold hover:border-gold/30 transition-all flex items-center justify-center gap-2 uppercase tracking-widest bg-royal-blue/[0.01]"
                >
                  Join PLC Mastermind
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>

      <style jsx global>{`
        .gold-text-gradient {
          background: linear-gradient(135deg, #FFDF00 0%, #D4AF37 50%, #AA7C11 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}
