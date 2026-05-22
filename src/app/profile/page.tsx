'use client';

import React, { useEffect, useState } from 'react';
import { LMSNavbar } from '@/components/lms/LMSNavbar';
import { supabase } from '@/lib/supabase';
import { COURSES } from '@/constants/courses';
import {
  User,
  Mail,
  Shield,
  Award,
  BookOpen,
  LogOut,
  Crown,
  CheckCircle2,
  Lock,
  Zap,
  Calendar,
  ExternalLink,
  MessageCircle,
  Trophy,
  GraduationCap,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  const [authUser, setAuthUser] = useState<any>(null);
  const [subscription, setSubscription] = useState<any>(null);
  const [courseProgress, setCourseProgress] = useState<{ [key: string]: number }>({});
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          window.location.href = '/login?next=/profile';
          return;
        }

        setAuthUser(user);

        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        setUserData(profile ?? {
          id: user.id,
          name: user.user_metadata?.full_name ?? user.user_metadata?.name ?? 'Sanctuary Scholar',
          email: user.email ?? '',
          avatar_url: user.user_metadata?.avatar_url ?? null,
          line_user_id: user.user_metadata?.line_id ?? null,
        });

        const { data: sub } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'active')
          .gt('expiry_date', new Date().toISOString())
          .order('expiry_date', { ascending: false })
          .limit(1)
          .maybeSingle();

        setSubscription(sub);

        const progressData: { [key: string]: number } = {};
        COURSES.forEach(course => {
          const saved = localStorage.getItem(`lms_progress_${course.slug}`);
          progressData[course.slug] = saved !== null ? parseInt(saved, 10) : (course.progress ?? 0);
        });
        setCourseProgress(progressData);

      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-royal-blue"></div>
        <p className="text-royal-blue font-serif font-bold text-lg animate-pulse">กำลังโหลดโปรไฟล์...</p>
      </div>
    );
  }

  const name = userData?.name ?? 'Sanctuary Scholar';
  const email = userData?.email ?? authUser?.email ?? '';
  const avatarUrl = userData?.avatar_url ?? authUser?.user_metadata?.avatar_url ?? null;
  const lineId = userData?.line_user_id ?? authUser?.user_metadata?.line_id ?? null;
  const initials = name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase();
  const isVip = !!subscription;

  const completedCourses = COURSES.filter(c => (courseProgress[c.slug] ?? 0) === 100);
  const activeCourses = COURSES.filter(c => {
    const p = courseProgress[c.slug] ?? 0;
    return p > 0 && p < 100;
  });
  const totalProgress = COURSES.length > 0
    ? Math.round(Object.values(courseProgress).reduce((a, b) => a + b, 0) / COURSES.length)
    : 0;

  const memberSince = authUser?.created_at
    ? new Date(authUser.created_at).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })
    : null;

  const vipExpiry = subscription?.expiry_date
    ? new Date(subscription.expiry_date).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })
    : null;

  return (
    <main className="min-h-screen bg-[#FAF9F6] pb-24 selection:bg-gold selection:text-royal-blue">
      <LMSNavbar />

      <div className="max-w-5xl mx-auto px-4 pt-10 space-y-8">

        {/* ── Header Card ── */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-royal-blue text-white p-8 md:p-10 shadow-2xl">
          <div className="absolute top-0 right-0 w-72 h-72 bg-gold/10 blur-[80px] rounded-full -mr-20 -mt-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 blur-[60px] rounded-full -ml-20 -mb-20 pointer-events-none"></div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="relative shrink-0">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={name}
                  className="w-24 h-24 rounded-2xl object-cover ring-4 ring-gold/30 shadow-xl"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold font-serif font-black text-3xl shadow-xl">
                  {initials}
                </div>
              )}
              {isVip && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gold rounded-full flex items-center justify-center shadow-lg">
                  <Crown size={14} className="text-royal-blue" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold tracking-widest uppercase mb-1">
                <GraduationCap size={11} />
                {isVip ? 'FA-OS VIP Member' : 'Sanctuary Member'}
              </div>
              <h1 className="text-3xl md:text-4xl font-serif font-black">{name}</h1>
              <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start text-white/60 text-sm">
                {email && (
                  <span className="flex items-center gap-1.5">
                    <Mail size={13} /> {email}
                  </span>
                )}
                {lineId && (
                  <span className="flex items-center gap-1.5">
                    <MessageCircle size={13} /> LINE Connected
                  </span>
                )}
              </div>
              {memberSince && (
                <p className="text-white/40 text-xs flex items-center justify-center sm:justify-start gap-1.5">
                  <Calendar size={11} /> เป็นสมาชิกตั้งแต่ {memberSince}
                </p>
              )}
            </div>

            {/* Sign out */}
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-red-500/20 border border-white/10 hover:border-red-400/30 text-white/70 hover:text-red-300 text-xs font-bold transition-all"
            >
              <LogOut size={14} />
              {signingOut ? 'กำลังออก...' : 'ออกจากระบบ'}
            </button>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Progress เฉลี่ย', value: `${totalProgress}%`, icon: <Zap size={18} className="text-gold" /> },
            { label: 'คอร์สที่สำเร็จ', value: `${completedCourses.length}`, icon: <Trophy size={18} className="text-gold" /> },
            { label: 'กำลังเรียนอยู่', value: `${activeCourses.length}`, icon: <BookOpen size={18} className="text-gold" /> },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-royal-blue/5 shadow-md flex items-center gap-4">
              <div className="p-3 bg-royal-blue/5 rounded-xl">{s.icon}</div>
              <div>
                <p className="text-2xl font-serif font-black text-royal-blue">{s.value}</p>
                <p className="text-[10px] font-bold text-royal-blue/40 uppercase tracking-wider">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* ── Left / Main ── */}
          <div className="lg:col-span-2 space-y-8">

            {/* Membership Card */}
            <div className="bg-white rounded-[2rem] p-6 border border-royal-blue/5 shadow-lg space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <Shield size={20} />
                </div>
                <div>
                  <h2 className="font-serif font-black text-royal-blue">สถานะสมาชิก</h2>
                  <p className="text-[10px] text-royal-blue/40 uppercase tracking-widest font-bold">Membership Status</p>
                </div>
              </div>

              {isVip ? (
                <div className="rounded-2xl bg-royal-blue p-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-[30px] rounded-full pointer-events-none"></div>
                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center gap-2">
                      <Crown size={16} className="text-gold" />
                      <span className="text-gold font-black text-sm uppercase tracking-widest">FA-OS VIP Access</span>
                    </div>
                    <p className="text-white/60 text-xs leading-relaxed">
                      เข้าถึงทุกเครื่องมือระดับพรีเมียม คอร์สขั้นสูง Wise Brother AI และเทมเพลตทั้งหมดได้ไม่จำกัด
                    </p>
                    {vipExpiry && (
                      <div className="flex items-center gap-2 text-white/40 text-xs">
                        <Calendar size={11} />
                        <span>หมดอายุ: {vipExpiry}</span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {['All Courses Unlocked', 'AI Coach Access', 'All Templates', 'PLC Community'].map(f => (
                        <span key={f} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-bold text-white/70">
                          <CheckCircle2 size={9} className="text-gold" /> {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-royal-blue/10 p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <Lock size={16} className="text-royal-blue/30 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-royal-blue">General Sanctuary Member</p>
                      <p className="text-xs text-royal-blue/50 mt-1 leading-relaxed">
                        อัปเกรดเป็น VIP เพื่อปลดล็อกคอร์สขั้นสูง เครื่องมือ AI และแหล่งข้อมูลเฉพาะสมาชิก
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/membership"
                    className="w-full bg-royal-blue text-gold font-black text-xs uppercase tracking-widest py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gold hover:text-royal-blue transition-all"
                  >
                    <Crown size={13} /> Upgrade to VIP
                  </Link>
                </div>
              )}
            </div>

            {/* Courses in progress */}
            {activeCourses.length > 0 && (
              <div className="bg-white rounded-[2rem] p-6 border border-royal-blue/5 shadow-lg space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h2 className="font-serif font-black text-royal-blue">กำลังเรียนอยู่</h2>
                    <p className="text-[10px] text-royal-blue/40 uppercase tracking-widest font-bold">In Progress</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {activeCourses.map(course => {
                    const progress = courseProgress[course.slug] ?? 0;
                    const firstLessonId = course.syllabus[0]?.lessons[0]?.id ?? 'l1';
                    return (
                      <div key={course.id} className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F9FA] hover:bg-royal-blue/[0.02] border border-royal-blue/5 transition-all group">
                        <img src={course.image} alt={course.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                        <div className="flex-1 min-w-0 space-y-2">
                          <p className="text-sm font-serif font-bold text-royal-blue truncate">{course.title}</p>
                          <div className="w-full h-2 bg-royal-blue/5 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-royal-blue to-gold rounded-full transition-all"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-royal-blue/40 font-bold">{progress}% เสร็จสมบูรณ์</p>
                        </div>
                        <Link
                          href={`/lms/${course.slug}/player/${firstLessonId}`}
                          className="shrink-0 p-2 rounded-xl bg-royal-blue/5 hover:bg-gold hover:text-royal-blue text-royal-blue transition-all"
                        >
                          <ChevronRight size={16} />
                        </Link>
                      </div>
                    );
                  })}
                </div>
                <Link href="/lms/dashboard" className="text-xs font-bold text-royal-blue/50 hover:text-royal-blue flex items-center gap-1 transition-colors">
                  ดูทั้งหมดใน Dashboard <ChevronRight size={12} />
                </Link>
              </div>
            )}
          </div>

          {/* ── Right Sidebar ── */}
          <div className="space-y-6">

            {/* Account Info */}
            <div className="bg-white rounded-[2rem] p-6 border border-royal-blue/5 shadow-lg space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <User size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-black text-royal-blue">ข้อมูลบัญชี</h3>
                  <p className="text-[10px] text-royal-blue/40 uppercase tracking-widest font-bold">Account Info</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-royal-blue/5">
                  <span className="text-royal-blue/50 text-xs font-bold uppercase tracking-wider">ชื่อ</span>
                  <span className="font-bold text-royal-blue text-xs truncate max-w-[60%] text-right">{name}</span>
                </div>
                {email && (
                  <div className="flex items-center justify-between py-2 border-b border-royal-blue/5">
                    <span className="text-royal-blue/50 text-xs font-bold uppercase tracking-wider">Email</span>
                    <span className="font-bold text-royal-blue text-xs truncate max-w-[60%] text-right">{email}</span>
                  </div>
                )}
                <div className="flex items-center justify-between py-2 border-b border-royal-blue/5">
                  <span className="text-royal-blue/50 text-xs font-bold uppercase tracking-wider">LINE</span>
                  {lineId ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#06C755]/10 text-[#06C755] text-[10px] font-black">
                      <CheckCircle2 size={9} /> Connected
                    </span>
                  ) : (
                    <span className="text-royal-blue/30 text-xs">ยังไม่ได้เชื่อมต่อ</span>
                  )}
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-royal-blue/50 text-xs font-bold uppercase tracking-wider">สมาชิกตั้งแต่</span>
                  <span className="font-bold text-royal-blue text-xs text-right">{memberSince ?? '—'}</span>
                </div>
              </div>
            </div>

            {/* Certificates */}
            <div className="bg-white rounded-[2rem] p-6 border border-royal-blue/5 shadow-lg space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-black text-royal-blue">เกียรติบัตร</h3>
                  <p className="text-[10px] text-royal-blue/40 uppercase tracking-widest font-bold">Certificates</p>
                </div>
              </div>
              {completedCourses.length > 0 ? (
                <div className="space-y-3">
                  {completedCourses.map(course => (
                    <div key={course.id} className="flex items-center gap-3 p-3 rounded-xl bg-royal-blue text-white relative overflow-hidden">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-gold shrink-0">
                        <Trophy size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] font-bold text-gold uppercase tracking-widest">Certified</p>
                        <p className="text-xs font-serif font-bold text-white truncate">{course.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center border border-dashed border-royal-blue/10 rounded-2xl space-y-2">
                  <Lock className="w-7 h-7 text-royal-blue/20 mx-auto" />
                  <p className="text-xs font-bold text-royal-blue/50">ยังไม่มีเกียรติบัตร</p>
                  <p className="text-[10px] text-royal-blue/30 leading-relaxed">เรียนให้จบ 100% เพื่อรับเกียรติบัตร</p>
                </div>
              )}
            </div>

            {/* Quick links */}
            <div className="space-y-2">
              {[
                { label: 'ไปที่ Dashboard', href: '/lms/dashboard', icon: <GraduationCap size={14} /> },
                { label: 'สำรวจคอร์สเรียน', href: '/lms', icon: <BookOpen size={14} /> },
                { label: 'PLC Community', href: '/lms/community', icon: <ExternalLink size={14} /> },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-royal-blue/5 shadow-sm hover:shadow-md hover:border-gold/20 transition-all group text-sm font-bold text-royal-blue"
                >
                  <span className="flex items-center gap-2.5 text-xs">
                    <span className="text-gold">{link.icon}</span>
                    {link.label}
                  </span>
                  <ChevronRight size={14} className="text-royal-blue/20 group-hover:text-gold transition-colors" />
                </Link>
              ))}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
