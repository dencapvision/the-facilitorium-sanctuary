'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase';
import { COMMUNICATION_LEVELS_DATA, FACILITATOR_LEVELS_DATA } from '@/constants/levels';
import {
  listAARReflections,
  listActionCommitments,
  listCanvases,
  listLevelProgress,
  syncGuestCanvasesToSupabase,
  toggleCommitmentDay,
  upsertLevelProgress,
} from '@/lib/sanctuary-storage';
import {
  AARReflection,
  ActionCommitment,
  LevelKey,
  LevelProgress,
  LevelProgressStatus,
  ProgramTrack,
  TemplateCanvas,
} from '@/types';
import {
  Trophy,
  Calendar,
  BookOpen,
  MessageSquare,
  ArrowUpRight,
  Clock,
  Target,
  Crown,
  LayoutGrid,
  CheckCircle2,
  Circle,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<{
    id: string;
    name: string;
    email?: string;
    member_code?: string;
  } | null>(null);
  const [subscription, setSubscription] = useState<{
    status?: string;
    expiry_date?: string;
    tier?: string;
  } | null>(null);
  const [activities, setActivities] = useState<
    Array<{ id: string; action: string; created_at: string }>
  >([]);
  const [activeTrack, setActiveTrack] = useState<ProgramTrack>('communication');
  const [progressByTrack, setProgressByTrack] = useState<Record<ProgramTrack, LevelProgress[]>>({
    communication: [],
    facilitator: [],
  });
  const [canvases, setCanvases] = useState<TemplateCanvas[]>([]);
  const [commitments, setCommitments] = useState<ActionCommitment[]>([]);
  const [aars, setAars] = useState<AARReflection[]>([]);

  useEffect(() => {
    async function fetchDashboardData() {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser) {
        window.location.href = '/login';
        return;
      }

      // Sync any guest 9-box canvases created before login
      await syncGuestCanvasesToSupabase().catch(() => 0);

      const [
        { data: user },
        { data: sub },
        { data: logs },
        commProg,
        facProg,
        savedCanvases,
        savedCommitments,
        savedAars,
      ] = await Promise.all([
        supabase.from('users').select('*').eq('id', authUser.id).maybeSingle(),
        supabase
          .from('subscriptions')
          .select('*')
          .eq('user_id', authUser.id)
          .eq('status', 'active')
          .gt('expiry_date', new Date().toISOString())
          .order('expiry_date', { ascending: false })
          .limit(1)
          .maybeSingle(),
        supabase
          .from('activity_logs')
          .select('*')
          .eq('user_id', authUser.id)
          .order('created_at', { ascending: false })
          .limit(4),
        listLevelProgress('communication'),
        listLevelProgress('facilitator'),
        listCanvases(),
        listActionCommitments(),
        listAARReflections(),
      ]);

      setUserData(
        user ?? {
          id: authUser.id,
          name:
            authUser.user_metadata?.full_name ??
            authUser.user_metadata?.name ??
            'FA-OS Member',
          email: authUser.email ?? '',
        }
      );
      setSubscription(sub);
      setActivities(logs ?? []);
      setProgressByTrack({ communication: commProg, facilitator: facProg });
      setCanvases(savedCanvases);
      setCommitments(savedCommitments);
      setAars(savedAars);
      setLoading(false);
    }

    fetchDashboardData();
  }, []);

  const activeLevels =
    activeTrack === 'communication' ? COMMUNICATION_LEVELS_DATA : FACILITATOR_LEVELS_DATA;
  const levelProgress = progressByTrack[activeTrack];

  const overallProgress = useMemo(() => {
    if (activeLevels.length === 0) return 0;
    const total = activeLevels.reduce((sum, lvl) => {
      const found = levelProgress.find((p) => p.level_key === lvl.id);
      return sum + (found?.progress_pct ?? 0);
    }, 0);
    return Math.round(total / activeLevels.length);
  }, [activeLevels, levelProgress]);

  const handleCycleLevelStatus = async (levelKey: LevelKey) => {
    const current = levelProgress.find((p) => p.level_key === levelKey);
    const nextMap: Record<LevelProgressStatus, { status: LevelProgressStatus; pct: number }> = {
      not_started: { status: 'in_progress', pct: 50 },
      in_progress: { status: 'completed', pct: 100 },
      completed: { status: 'not_started', pct: 0 },
    };
    const next = nextMap[current?.status ?? 'not_started'];
    const updated = await upsertLevelProgress({
      program_track: activeTrack,
      level_key: levelKey,
      status: next.status,
      progress_pct: next.pct,
    });
    setProgressByTrack((prev) => {
      const list = prev[activeTrack];
      const exists = list.some((p) => p.level_key === levelKey);
      return {
        ...prev,
        [activeTrack]: exists
          ? list.map((p) => (p.level_key === levelKey ? updated : p))
          : [...list, updated],
      };
    });
  };

  const handleToggleDay = async (commitmentId: string, dayIndex: number) => {
    const updated = await toggleCommitmentDay(commitmentId, dayIndex);
    if (!updated) return;
    setCommitments((prev) => prev.map((c) => (c.id === commitmentId ? updated : c)));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="animate-pulse text-[#0F2347] font-serif font-bold text-xl">
          Loading FA-OS Dashboard...
        </div>
      </div>
    );
  }

  const isVIP = Boolean(subscription);
  const expiryDate = subscription?.expiry_date
    ? new Date(subscription.expiry_date).toLocaleDateString('th-TH')
    : 'Free Sanctuary Tier';
  const userName = userData?.name ?? 'Sanctum Member';
  const memberCode = userData?.member_code || `FA-${userData?.id?.slice(0, 6).toUpperCase() || 'SANCTUM'}`;

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <div className="pt-28 pb-20 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[#C59B38] font-bold tracking-[0.2em] uppercase text-xs mb-2 block">
                Welcome back, {userName}
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2347] leading-tight">
                Your <span className="text-[#C59B38]">FA-OS</span> Sanctuary Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-[#0F2347]/10 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#C59B38]/15 rounded-xl flex items-center justify-center text-[#C59B38]">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#0F2347]/45 uppercase tracking-widest font-bold">
                    Membership Status
                  </p>
                  <p className="text-sm font-bold text-[#0F2347]">{expiryDate}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Left 2 Columns */}
            <div className="lg:col-span-2 space-y-8">
              {/* 1. 5-Level Progress Tracker */}
              <div className="bg-[#0B1D3A] rounded-[28px] p-6 sm:p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#C59B38]/15 blur-[80px] rounded-full -mr-20 -mt-20"></div>
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#C59B38] border border-white/10">
                        <Trophy className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-xl font-serif font-bold">5-Level Mastery Track</h2>
                        <p className="text-white/60 text-xs">
                          คลิกที่แต่ละระดับเพื่ออัปเดตสถานะการเรียนรู้ของคุณ
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-serif font-bold text-[#C59B38]">
                        {overallProgress}%
                      </span>
                      <p className="text-white/45 text-[10px] uppercase tracking-widest">
                        Overall Progress
                      </p>
                    </div>
                  </div>

                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#C59B38] transition-all duration-700"
                      style={{ width: `${overallProgress}%` }}
                    ></div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTrack('communication')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                        activeTrack === 'communication'
                          ? 'bg-[#C59B38] text-[#0B1D3A]'
                          : 'bg-white/10 text-white/75 hover:bg-white/20'
                      }`}
                    >
                      โปรแกรมการสื่อสาร 5 ระดับ
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTrack('facilitator')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                        activeTrack === 'facilitator'
                          ? 'bg-[#C59B38] text-[#0B1D3A]'
                          : 'bg-white/10 text-white/75 hover:bg-white/20'
                      }`}
                    >
                      โปรแกรมวิทยากร 5 ระดับ
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                    {activeLevels.map((lvl) => {
                      const prog = levelProgress.find((p) => p.level_key === lvl.id);
                      const status = prog?.status ?? 'not_started';
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => handleCycleLevelStatus(lvl.id)}
                          className={`p-3 rounded-2xl border text-left transition ${
                            status === 'completed'
                              ? 'bg-[#C59B38]/20 border-[#C59B38] text-white'
                              : status === 'in_progress'
                                ? 'bg-white/10 border-white/30 text-white'
                                : 'bg-white/5 border-white/10 text-white/65 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-bold text-[#C59B38]">
                            <span>{lvl.id}</span>
                            {status === 'completed' ? (
                              <CheckCircle2 size={13} />
                            ) : (
                              <Circle size={13} />
                            )}
                          </div>
                          <div className="text-xs font-bold mt-1 line-clamp-1">{lvl.title}</div>
                          <div className="text-[10px] opacity-70 mt-0.5">
                            {status === 'completed'
                              ? 'Completed'
                              : status === 'in_progress'
                                ? 'In Progress'
                                : 'Not Started'}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div className="text-center p-3.5 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-2xl font-serif font-bold text-[#C59B38]">
                        {canvases.length}
                      </p>
                      <p className="text-[10px] text-white/55 uppercase tracking-widest mt-1">
                        9-Box Canvases
                      </p>
                    </div>
                    <div className="text-center p-3.5 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-2xl font-serif font-bold text-[#C59B38]">
                        {commitments.length}
                      </p>
                      <p className="text-[10px] text-white/55 uppercase tracking-widest mt-1">
                        7-Day Commitments
                      </p>
                    </div>
                    <div className="text-center p-3.5 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-2xl font-serif font-bold text-[#C59B38]">
                        {aars.length}
                      </p>
                      <p className="text-[10px] text-white/55 uppercase tracking-widest mt-1">
                        AAR Reflections
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Saved Template 9 ช่อง Canvases */}
              <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#0F2347]/10 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <LayoutGrid className="text-[#C59B38]" size={20} />
                    <h3 className="font-serif font-bold text-xl text-[#0F2347]">
                      Saved Template 9 ช่อง Canvases
                    </h3>
                  </div>
                  <Link
                    href="/tools"
                    className="text-xs font-bold text-[#C59B38] hover:underline"
                  >
                    + สร้าง / แก้ไขใน Tools →
                  </Link>
                </div>

                {canvases.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {canvases.slice(0, 4).map((c) => (
                      <Link
                        key={c.id}
                        href="/tools"
                        className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/10 hover:border-[#C59B38] transition space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold text-[#C59B38]">
                          <span>{c.preset_key || 'Custom'}</span>
                          <span className="text-[#0F2347]/40">
                            {new Date(c.updated_at).toLocaleDateString('th-TH')}
                          </span>
                        </div>
                        <div className="font-serif font-bold text-sm text-[#0F2347] line-clamp-1">
                          {c.title}
                        </div>
                        <p className="text-xs text-[#0F2347]/60 line-clamp-2">
                          {c.canvas_data?.what || c.canvas_data?.who || 'คลิกเพื่อเปิดแก้ไข'}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-[#F8FAFC] text-center text-xs text-[#0F2347]/55">
                    ยังไม่มี Canvas ที่บันทึกไว้ — เริ่มออกแบบได้ที่{' '}
                    <Link href="/tools" className="text-[#C59B38] font-bold underline">
                      Template 9 ช่อง Builder
                    </Link>
                  </div>
                )}
              </div>

              {/* 3. 7-Day Action Commitment Checklist & AAR History */}
              <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#0F2347]/10 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Target className="text-[#C59B38]" size={20} />
                    <h3 className="font-serif font-bold text-xl text-[#0F2347]">
                      7-Day Action Commitments &amp; AAR History
                    </h3>
                  </div>
                  <Link href="/tools" className="text-xs font-bold text-[#C59B38] hover:underline">
                    + บันทึก AAR ใหม่ →
                  </Link>
                </div>

                {commitments.length > 0 ? (
                  <div className="space-y-4">
                    {commitments.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/10 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-sm text-[#0F2347]">{item.title}</span>
                          <span className="text-[11px] font-bold text-[#C59B38]">
                            {(item.days_completed || []).filter(Boolean).length}/7 วัน
                          </span>
                        </div>
                        <div className="grid grid-cols-7 gap-1.5">
                          {(item.days_completed || Array(7).fill(false)).map((done, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleToggleDay(item.id, idx)}
                              className={`py-2 rounded-xl text-[11px] font-bold transition ${
                                done
                                  ? 'bg-[#C59B38] text-[#0B1D3A]'
                                  : 'bg-white border border-[#0F2347]/15 text-[#0F2347]/60 hover:border-[#C59B38]'
                              }`}
                            >
                              D{idx + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#0F2347]/50 italic">
                    ยังไม่มี 7-Day Action Commitment — สร้างได้จาก Digital AAR Card ในหน้า Tools
                  </p>
                )}

                {aars.length > 0 && (
                  <div className="pt-4 border-t border-[#0F2347]/10 space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2347]/50">
                      Recent AAR Reflections
                    </h4>
                    {aars.slice(0, 3).map((aar) => (
                      <div
                        key={aar.id}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#0F2347]">
                            {aar.session_title}
                          </div>
                          <div className="text-[11px] text-[#0F2347]/50">{aar.framework}</div>
                        </div>
                        <span className="text-[11px] text-[#0F2347]/45">
                          {new Date(aar.created_at).toLocaleDateString('th-TH')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-8">
              {/* 4. VIP Sanctuary Digital Member Pass */}
              <div className="bg-gradient-to-br from-[#0B1D3A] via-[#0F2347] to-[#0B1D3A] text-white rounded-[28px] p-6 border-2 border-[#C59B38]/60 shadow-2xl space-y-5 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#C59B38]/20 blur-2xl"></div>
                <div className="flex items-center justify-between relative z-10">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#C59B38] bg-[#C59B38]/15 px-3 py-1 rounded-full">
                    <Crown size={12} /> Digital Member Pass
                  </span>
                  <ShieldCheck
                    size={20}
                    className={isVIP ? 'text-emerald-400' : 'text-white/40'}
                  />
                </div>
                <div className="relative z-10 space-y-1">
                  <div className="text-xs text-white/60">THE FACILITORIUM • FA-OS</div>
                  <div className="text-xl font-serif font-bold">{userName}</div>
                  <div className="text-xs font-mono text-[#C59B38] tracking-widest pt-1">
                    ID: {memberCode}
                  </div>
                </div>
                <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-white/65">
                    {isVIP ? 'VIP Sanctuary Active' : 'Standard Member'}
                  </span>
                  {!isVIP && (
                    <Link
                      href="/membership"
                      className="text-[#C59B38] font-bold hover:underline"
                    >
                      อัปเกรด VIP →
                    </Link>
                  )}
                </div>
              </div>

              {/* Quick Access */}
              <div className="grid grid-cols-1 gap-4">
                <Link href="/lms" className="group">
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#0F2347]/10 hover:border-[#C59B38] transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 bg-[#0F2347] rounded-xl flex items-center justify-center text-[#C59B38]">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-[#0F2347]">5-Level Academy</h4>
                        <p className="text-xs text-[#0F2347]/55">คอร์สเรียนและแผน 5 ขั้น</p>
                      </div>
                    </div>
                    <ArrowUpRight className="text-[#0F2347]/30 group-hover:text-[#C59B38]" />
                  </div>
                </Link>

                <Link href="/community" className="group">
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#0F2347]/10 hover:border-[#C59B38] transition-all flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 bg-[#C59B38]/15 rounded-xl flex items-center justify-center text-[#C59B38]">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-[#0F2347]">PLC Sanctuary</h4>
                        <p className="text-xs text-[#0F2347]/55">แชร์ AAR &amp; พูดคุยกับเพื่อน</p>
                      </div>
                    </div>
                    <ArrowUpRight className="text-[#0F2347]/30 group-hover:text-[#C59B38]" />
                  </div>
                </Link>
              </div>

              {/* Recent Activity */}
              <div className="bg-white p-6 rounded-[28px] shadow-sm border border-[#0F2347]/10 space-y-5">
                <div className="flex items-center gap-2.5">
                  <Clock className="text-[#C59B38] w-5 h-5" />
                  <h4 className="font-serif font-bold text-[#0F2347]">Recent Activity</h4>
                </div>
                <div className="space-y-4">
                  {activities.length > 0 ? (
                    activities.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#C59B38] mt-1.5 shrink-0"></div>
                        <div>
                          <p className="text-sm font-bold text-[#0F2347] leading-tight">
                            {activity.action}
                          </p>
                          <p className="text-[10px] text-[#0F2347]/45 mt-0.5">
                            {new Date(activity.created_at).toLocaleString('th-TH')}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-[#0F2347]/45 italic">
                      <Sparkles size={14} className="text-[#C59B38]" />
                      <span>พร้อมเริ่มต้นบันทึกการเติบโตของคุณแล้ว!</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
