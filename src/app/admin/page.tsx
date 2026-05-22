'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Users, CreditCard, BookOpen, Activity, Search, Plus,
  MoreHorizontal, Mail, Calendar, Crown, X, Check,
  Loader2, Trash2, Edit3, Eye, EyeOff, ChevronDown,
  GraduationCap, AlertCircle, TrendingUp
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
type Member = {
  id: string; name: string; email: string; role: string;
  line_user_id: string | null; created_at: string;
  subscriptions: { id: string; status: string; expiry_date: string; start_date: string }[];
};

type Course = {
  id: string; slug: string; title: string; category: string;
  description: string; image: string; duration: string;
  lessons: number; price: number; level: string;
  instructor_name: string; is_published: boolean; created_at: string;
};

type Tab = 'overview' | 'members' | 'courses' | 'subscriptions';

const COURSE_CATEGORIES = ['Facilitation', 'AI & Education', 'Leadership', 'Communication', 'Design Thinking', 'Team Building'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

// ─── Course Form Default ──────────────────────────────────────────────────────
const emptyCourse: Partial<Course> = {
  title: '', category: 'Facilitation', description: '', image: '',
  duration: '', lessons: 0, price: 0, level: 'Intermediate',
  instructor_name: 'ครูเด่น DenMasterFa', is_published: false,
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminPage() {
  const [userId, setUserId] = useState('');
  const [tab, setTab] = useState<Tab>('overview');
  const [stats, setStats] = useState({ totalMembers: 0, activeVip: 0, revenue: 0, courses: 0 });

  // Members
  const [members, setMembers] = useState<Member[]>([]);
  const [memberSearch, setMemberSearch] = useState('');
  const [memberLoading, setMemberLoading] = useState(false);
  const [memberTotal, setMemberTotal] = useState(0);
  const [memberPage, setMemberPage] = useState(1);
  const [vipLoading, setVipLoading] = useState<string | null>(null);

  // Courses
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseLoading, setCourseLoading] = useState(false);
  const [courseModal, setCourseModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Partial<Course> | null>(null);
  const [courseForm, setCourseForm] = useState<Partial<Course>>(emptyCourse);
  const [courseSaving, setCourseSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // ─── Init ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUserId(user.id);
    });
  }, []);

  useEffect(() => {
    if (!userId) return;
    fetchStats();
    fetchMembers(1, '');
    fetchCourses();
  }, [userId]);

  const headers = useCallback(() => ({
    'Content-Type': 'application/json',
    'x-user-id': userId,
  }), [userId]);

  // ─── Stats ─────────────────────────────────────────────────────────────────
  async function fetchStats() {
    const [mRes, sRes, cRes] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('status', 'active').gt('expiry_date', new Date().toISOString()),
      supabase.from('online_courses').select('*', { count: 'exact', head: true }),
    ]);
    setStats({
      totalMembers: mRes.count ?? 0,
      activeVip: sRes.count ?? 0,
      revenue: (sRes.count ?? 0) * 590,
      courses: cRes.count ?? 0,
    });
  }

  // ─── Members ───────────────────────────────────────────────────────────────
  async function fetchMembers(page: number, search: string) {
    setMemberLoading(true);
    const params = new URLSearchParams({ page: String(page), ...(search ? { search } : {}) });
    const res = await fetch(`/api/admin/members?${params}`, { headers: headers() });
    const json = await res.json();
    setMembers(json.members ?? []);
    setMemberTotal(json.total ?? 0);
    setMemberPage(page);
    setMemberLoading(false);
  }

  async function grantVip(memberId: string) {
    setVipLoading(memberId);
    await fetch('/api/admin/subscription', {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ user_id: memberId, months: 1 }),
    });
    await fetchMembers(memberPage, memberSearch);
    await fetchStats();
    setVipLoading(null);
  }

  async function revokeVip(memberId: string) {
    setVipLoading(memberId);
    await fetch('/api/admin/subscription', {
      method: 'DELETE',
      headers: headers(),
      body: JSON.stringify({ user_id: memberId }),
    });
    await fetchMembers(memberPage, memberSearch);
    await fetchStats();
    setVipLoading(null);
  }

  // ─── Courses ───────────────────────────────────────────────────────────────
  async function fetchCourses() {
    setCourseLoading(true);
    const res = await fetch('/api/admin/courses', { headers: headers() });
    const json = await res.json();
    setCourses(json.courses ?? []);
    setCourseLoading(false);
  }

  function openNewCourse() {
    setEditingCourse(null);
    setCourseForm(emptyCourse);
    setCourseModal(true);
  }

  function openEditCourse(course: Course) {
    setEditingCourse(course);
    setCourseForm(course);
    setCourseModal(true);
  }

  async function saveCourse() {
    setCourseSaving(true);
    const method = editingCourse?.id ? 'PATCH' : 'POST';
    const body = editingCourse?.id ? { id: editingCourse.id, ...courseForm } : courseForm;
    await fetch('/api/admin/courses', { method, headers: headers(), body: JSON.stringify(body) });
    await fetchCourses();
    await fetchStats();
    setCourseModal(false);
    setCourseSaving(false);
  }

  async function deleteCourse(id: string) {
    await fetch('/api/admin/courses', {
      method: 'DELETE', headers: headers(), body: JSON.stringify({ id }),
    });
    await fetchCourses();
    await fetchStats();
    setDeleteConfirm(null);
  }

  async function togglePublish(course: Course) {
    await fetch('/api/admin/courses', {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify({ id: course.id, is_published: !course.is_published }),
    });
    await fetchCourses();
  }

  // ─── UI Helpers ────────────────────────────────────────────────────────────
  const TAB_DEFS: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Overview', icon: <TrendingUp size={15} /> },
    { key: 'members', label: `Members (${stats.totalMembers})`, icon: <Users size={15} /> },
    { key: 'courses', label: `Courses (${stats.courses})`, icon: <BookOpen size={15} /> },
    { key: 'subscriptions', label: `VIP Active (${stats.activeVip})`, icon: <Crown size={15} /> },
  ];

  const activeVipMembers = members.filter(m =>
    m.subscriptions?.some(s => s.status === 'active' && new Date(s.expiry_date) > new Date())
  );

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="p-8 space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-gold font-bold uppercase tracking-widest mb-1">Central Command</p>
          <h1 className="text-3xl font-serif font-black text-royal-blue">FA-OS <span className="text-gold">Admin</span> Portal</h1>
        </div>
        {tab === 'courses' && (
          <button onClick={openNewCourse}
            className="flex items-center gap-2 px-5 py-2.5 bg-royal-blue text-gold font-black text-xs uppercase tracking-widest rounded-xl hover:bg-gold hover:text-royal-blue transition-all shadow-lg">
            <Plus size={14} /> เพิ่มหลักสูตร
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'สมาชิกทั้งหมด', value: stats.totalMembers, icon: <Users size={20} className="text-white" />, bg: 'bg-royal-blue' },
          { label: 'VIP Active', value: stats.activeVip, icon: <Crown size={20} className="text-white" />, bg: 'bg-emerald-600' },
          { label: 'Revenue MTD', value: `฿${stats.revenue.toLocaleString()}`, icon: <CreditCard size={20} className="text-white" />, bg: 'bg-gold' },
          { label: 'หลักสูตรในระบบ', value: stats.courses, icon: <BookOpen size={20} className="text-white" />, bg: 'bg-purple-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-royal-blue/5 shadow-md flex items-center gap-4">
            <div className={`w-12 h-12 ${s.bg} rounded-xl flex items-center justify-center shrink-0`}>{s.icon}</div>
            <div>
              <p className="text-2xl font-serif font-black text-royal-blue">{s.value}</p>
              <p className="text-[10px] font-bold text-royal-blue/40 uppercase tracking-wider">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tab Nav */}
      <div className="flex items-center gap-1 border-b border-charcoal/10 overflow-x-auto">
        {TAB_DEFS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all border-b-2 -mb-px ${
              tab === t.key ? 'border-gold text-royal-blue' : 'border-transparent text-charcoal/40 hover:text-royal-blue'
            }`}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* ── TAB: OVERVIEW ─────────────────────────────────────────────────── */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 border border-royal-blue/5 shadow-md space-y-4">
            <h3 className="font-serif font-black text-royal-blue flex items-center gap-2">
              <Users size={16} className="text-gold" /> สมาชิกล่าสุด
            </h3>
            <div className="space-y-3">
              {members.slice(0, 5).map(m => {
                const hasVip = m.subscriptions?.some(s => s.status === 'active' && new Date(s.expiry_date) > new Date());
                return (
                  <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA]">
                    <div className="w-8 h-8 rounded-full bg-royal-blue/10 flex items-center justify-center text-royal-blue font-bold text-xs shrink-0">
                      {m.name?.[0] ?? '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-royal-blue truncate">{m.name}</p>
                      <p className="text-[10px] text-charcoal/40 truncate">{m.email}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase shrink-0 ${
                      hasVip ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                    }`}>{hasVip ? 'VIP' : 'Free'}</span>
                  </div>
                );
              })}
            </div>
            <button onClick={() => setTab('members')} className="text-xs font-bold text-gold hover:text-royal-blue transition-colors">
              ดูสมาชิกทั้งหมด →
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-royal-blue/5 shadow-md space-y-4">
            <h3 className="font-serif font-black text-royal-blue flex items-center gap-2">
              <BookOpen size={16} className="text-gold" /> หลักสูตรในระบบ
            </h3>
            <div className="space-y-3">
              {courses.slice(0, 5).map(c => (
                <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA]">
                  {c.image ? (
                    <img src={c.image} alt={c.title} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-royal-blue/10 flex items-center justify-center shrink-0">
                      <GraduationCap size={16} className="text-royal-blue/40" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-royal-blue truncate">{c.title}</p>
                    <p className="text-[10px] text-charcoal/40">{c.category} • {c.duration}</p>
                  </div>
                  <span className={`w-2 h-2 rounded-full shrink-0 ${c.is_published ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                </div>
              ))}
            </div>
            <button onClick={() => setTab('courses')} className="text-xs font-bold text-gold hover:text-royal-blue transition-colors">
              จัดการหลักสูตรทั้งหมด →
            </button>
          </div>
        </div>
      )}

      {/* ── TAB: MEMBERS ──────────────────────────────────────────────────── */}
      {tab === 'members' && (
        <div className="space-y-4">
          {/* Search */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/30" />
              <input
                type="text"
                placeholder="ค้นหาชื่อ หรือ email..."
                value={memberSearch}
                onChange={e => setMemberSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && fetchMembers(1, memberSearch)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none"
              />
            </div>
            <button onClick={() => fetchMembers(1, memberSearch)}
              className="px-4 py-2.5 bg-royal-blue text-white rounded-xl text-xs font-bold hover:bg-gold hover:text-royal-blue transition-all">
              ค้นหา
            </button>
          </div>

          {memberLoading ? (
            <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-gold w-8 h-8" /></div>
          ) : (
            <div className="bg-white rounded-2xl border border-royal-blue/5 shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#F8F9FA] text-[10px] uppercase tracking-widest font-bold text-charcoal/40 border-b border-charcoal/5">
                      <th className="px-5 py-4">สมาชิก</th>
                      <th className="px-5 py-4">LINE</th>
                      <th className="px-5 py-4">สถานะ VIP</th>
                      <th className="px-5 py-4">หมดอายุ</th>
                      <th className="px-5 py-4">สมัครเมื่อ</th>
                      <th className="px-5 py-4 text-right">จัดการ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal/5">
                    {members.map(m => {
                      const activeSub = m.subscriptions?.find(s => s.status === 'active' && new Date(s.expiry_date) > new Date());
                      const isVip = !!activeSub;
                      return (
                        <tr key={m.id} className="hover:bg-[#F8F9FA] transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-royal-blue/10 flex items-center justify-center text-royal-blue font-black text-sm shrink-0">
                                {m.name?.[0] ?? '?'}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-royal-blue">{m.name}</p>
                                <p className="text-[10px] text-charcoal/40 flex items-center gap-1">
                                  <Mail size={9} /> {m.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            {m.line_user_id ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#06C755]/10 text-[#06C755] text-[9px] font-black">
                                <Check size={8} /> Connected
                              </span>
                            ) : (
                              <span className="text-[10px] text-charcoal/30">—</span>
                            )}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                              isVip ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {isVip ? '✓ VIP Active' : 'Free Member'}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs font-bold text-charcoal/50">
                            {activeSub?.expiry_date
                              ? new Date(activeSub.expiry_date).toLocaleDateString('th-TH')
                              : '—'}
                          </td>
                          <td className="px-5 py-4 text-xs text-charcoal/40">
                            {new Date(m.created_at).toLocaleDateString('th-TH')}
                          </td>
                          <td className="px-5 py-4 text-right">
                            {vipLoading === m.id ? (
                              <Loader2 size={16} className="animate-spin text-gold ml-auto" />
                            ) : isVip ? (
                              <button onClick={() => revokeVip(m.id)}
                                className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-[10px] font-black uppercase transition-all">
                                Revoke VIP
                              </button>
                            ) : (
                              <button onClick={() => grantVip(m.id)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[10px] font-black uppercase transition-all">
                                Grant VIP
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="px-5 py-4 border-t border-charcoal/5 flex items-center justify-between text-xs text-charcoal/40">
                <span>แสดง {Math.min((memberPage - 1) * 20 + 1, memberTotal)}–{Math.min(memberPage * 20, memberTotal)} จาก {memberTotal} คน</span>
                <div className="flex gap-2">
                  <button disabled={memberPage <= 1}
                    onClick={() => fetchMembers(memberPage - 1, memberSearch)}
                    className="px-3 py-1 rounded-lg bg-royal-blue/5 hover:bg-royal-blue/10 disabled:opacity-30 font-bold transition-all">← ก่อนหน้า</button>
                  <button disabled={memberPage * 20 >= memberTotal}
                    onClick={() => fetchMembers(memberPage + 1, memberSearch)}
                    className="px-3 py-1 rounded-lg bg-royal-blue/5 hover:bg-royal-blue/10 disabled:opacity-30 font-bold transition-all">ถัดไป →</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── TAB: COURSES ──────────────────────────────────────────────────── */}
      {tab === 'courses' && (
        <div className="space-y-4">
          {courseLoading ? (
            <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-gold w-8 h-8" /></div>
          ) : courses.length === 0 ? (
            <div className="bg-white rounded-2xl border-2 border-dashed border-royal-blue/10 p-16 text-center space-y-4">
              <GraduationCap size={40} className="text-royal-blue/20 mx-auto" />
              <p className="text-royal-blue/50 font-bold">ยังไม่มีหลักสูตรในระบบ</p>
              <button onClick={openNewCourse}
                className="inline-flex items-center gap-2 px-6 py-3 bg-royal-blue text-gold font-black text-xs uppercase tracking-widest rounded-xl hover:bg-gold hover:text-royal-blue transition-all">
                <Plus size={14} /> เพิ่มหลักสูตรแรก
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {courses.map(course => (
                <div key={course.id} className="bg-white rounded-2xl border border-royal-blue/5 shadow-md overflow-hidden group hover:shadow-xl transition-all">
                  <div className="relative h-40 bg-royal-blue/10 overflow-hidden">
                    {course.image ? (
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <GraduationCap size={40} className="text-royal-blue/20" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-white/90 rounded-full text-[9px] font-black text-royal-blue uppercase shadow">
                        {course.category}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <button onClick={() => togglePublish(course)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black shadow transition-all ${
                          course.is_published
                            ? 'bg-emerald-500 text-white hover:bg-red-500'
                            : 'bg-gray-400 text-white hover:bg-emerald-500'
                        }`}>
                        {course.is_published ? <><Eye size={9} /> Published</> : <><EyeOff size={9} /> Draft</>}
                      </button>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <div>
                      <p className="text-[10px] font-bold text-gold uppercase tracking-widest">{course.level} • {course.duration}</p>
                      <h3 className="font-serif font-black text-royal-blue leading-snug line-clamp-2 mt-1">{course.title}</h3>
                    </div>
                    {course.description && (
                      <p className="text-xs text-charcoal/50 line-clamp-2 leading-relaxed">{course.description}</p>
                    )}
                    <div className="flex items-center justify-between pt-3 border-t border-charcoal/5">
                      <div>
                        <p className="text-lg font-serif font-black text-royal-blue">
                          {course.price > 0 ? `฿${course.price.toLocaleString()}` : 'FREE'}
                        </p>
                        <p className="text-[10px] text-charcoal/40">{course.lessons} บทเรียน</p>
                      </div>
                      <div className="flex gap-2">
                        {deleteConfirm === course.id ? (
                          <div className="flex gap-1">
                            <button onClick={() => deleteCourse(course.id)}
                              className="p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all">
                              <Check size={12} />
                            </button>
                            <button onClick={() => setDeleteConfirm(null)}
                              className="p-1.5 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition-all">
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <>
                            <button onClick={() => openEditCourse(course)}
                              className="p-2 bg-royal-blue/5 hover:bg-gold/10 rounded-lg transition-all" title="แก้ไข">
                              <Edit3 size={13} className="text-royal-blue" />
                            </button>
                            <button onClick={() => setDeleteConfirm(course.id)}
                              className="p-2 bg-royal-blue/5 hover:bg-red-50 rounded-lg transition-all" title="ลบ">
                              <Trash2 size={13} className="text-red-400" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB: SUBSCRIPTIONS ────────────────────────────────────────────── */}
      {tab === 'subscriptions' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-royal-blue/5 shadow-md overflow-hidden">
            <div className="p-5 border-b border-charcoal/5 bg-[#F8F9FA]">
              <h3 className="font-serif font-black text-royal-blue flex items-center gap-2">
                <Crown size={16} className="text-gold" /> สมาชิก VIP ที่ Active
              </h3>
            </div>
            {memberLoading ? (
              <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-gold w-8 h-8" /></div>
            ) : activeVipMembers.length === 0 ? (
              <div className="p-12 text-center">
                <AlertCircle size={32} className="text-charcoal/20 mx-auto mb-3" />
                <p className="text-charcoal/50 text-sm">ยังไม่มีสมาชิก VIP ที่ active ในขณะนี้</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 border-b border-charcoal/5 bg-[#F8F9FA]">
                      <th className="px-5 py-4">สมาชิก</th>
                      <th className="px-5 py-4">เริ่มต้น</th>
                      <th className="px-5 py-4">หมดอายุ</th>
                      <th className="px-5 py-4">คงเหลือ</th>
                      <th className="px-5 py-4 text-right">จัดการ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal/5">
                    {activeVipMembers.map(m => {
                      const sub = m.subscriptions.find(s => s.status === 'active' && new Date(s.expiry_date) > new Date())!;
                      const daysLeft = Math.ceil((new Date(sub.expiry_date).getTime() - Date.now()) / 86400000);
                      return (
                        <tr key={m.id} className="hover:bg-[#F8F9FA] transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-black text-xs shrink-0">
                                {m.name?.[0]}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-royal-blue">{m.name}</p>
                                <p className="text-[10px] text-charcoal/40">{m.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-xs text-charcoal/60">
                            {new Date(sub.start_date).toLocaleDateString('th-TH')}
                          </td>
                          <td className="px-5 py-4 text-xs font-bold text-charcoal/60">
                            {new Date(sub.expiry_date).toLocaleDateString('th-TH')}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`text-xs font-black ${daysLeft <= 7 ? 'text-red-500' : 'text-emerald-600'}`}>
                              {daysLeft} วัน
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button onClick={() => grantVip(m.id)}
                                disabled={vipLoading === m.id}
                                className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[10px] font-black uppercase transition-all disabled:opacity-50">
                                {vipLoading === m.id ? <Loader2 size={10} className="animate-spin" /> : '+30 วัน'}
                              </button>
                              <button onClick={() => revokeVip(m.id)}
                                disabled={vipLoading === m.id}
                                className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-[10px] font-black uppercase transition-all disabled:opacity-50">
                                Revoke
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── COURSE MODAL ──────────────────────────────────────────────────── */}
      {courseModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-5 border-b border-charcoal/10 flex items-center justify-between rounded-t-3xl">
              <h2 className="font-serif font-black text-royal-blue text-lg">
                {editingCourse?.id ? 'แก้ไขหลักสูตร' : 'เพิ่มหลักสูตรใหม่'}
              </h2>
              <button onClick={() => setCourseModal(false)} className="p-2 hover:bg-charcoal/5 rounded-xl transition-all">
                <X size={18} className="text-charcoal/40" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">ชื่อหลักสูตร *</label>
                  <input type="text" value={courseForm.title ?? ''} onChange={e => setCourseForm(p => ({...p, title: e.target.value}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none"
                    placeholder="เช่น Facilitation Mastery Level 1" />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">หมวดหมู่</label>
                  <select value={courseForm.category ?? ''} onChange={e => setCourseForm(p => ({...p, category: e.target.value}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none bg-white">
                    {COURSE_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">ระดับ</label>
                  <select value={courseForm.level ?? 'Intermediate'} onChange={e => setCourseForm(p => ({...p, level: e.target.value}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none bg-white">
                    {LEVELS.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">คำอธิบาย</label>
                  <textarea value={courseForm.description ?? ''} onChange={e => setCourseForm(p => ({...p, description: e.target.value}))}
                    rows={3} className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none resize-none"
                    placeholder="อธิบายเนื้อหาและประโยชน์ที่ผู้เรียนจะได้รับ..." />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">URL รูปภาพปก</label>
                  <input type="text" value={courseForm.image ?? ''} onChange={e => setCourseForm(p => ({...p, image: e.target.value}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none"
                    placeholder="https://..." />
                  {courseForm.image && (
                    <img src={courseForm.image} alt="" className="mt-2 h-24 rounded-xl object-cover w-full" />
                  )}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">ระยะเวลา</label>
                  <input type="text" value={courseForm.duration ?? ''} onChange={e => setCourseForm(p => ({...p, duration: e.target.value}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none"
                    placeholder="เช่น 6h 30m" />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">จำนวนบทเรียน</label>
                  <input type="number" value={courseForm.lessons ?? 0} onChange={e => setCourseForm(p => ({...p, lessons: parseInt(e.target.value)}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none" />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">ราคา (฿)</label>
                  <input type="number" value={courseForm.price ?? 0} onChange={e => setCourseForm(p => ({...p, price: parseFloat(e.target.value)}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none" />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/50 mb-1.5">ผู้สอน</label>
                  <input type="text" value={courseForm.instructor_name ?? ''} onChange={e => setCourseForm(p => ({...p, instructor_name: e.target.value}))}
                    className="w-full px-4 py-3 border border-charcoal/10 rounded-xl text-sm focus:ring-1 focus:ring-gold outline-none" />
                </div>

                <div className="col-span-2 flex items-center gap-3 p-4 rounded-xl bg-[#F8F9FA] border border-charcoal/5">
                  <input type="checkbox" id="published" checked={courseForm.is_published ?? false}
                    onChange={e => setCourseForm(p => ({...p, is_published: e.target.checked}))}
                    className="w-4 h-4 accent-gold" />
                  <label htmlFor="published" className="text-sm font-bold text-royal-blue cursor-pointer">
                    เผยแพร่หลักสูตรนี้ทันที (Publish)
                  </label>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-charcoal/5 flex items-center justify-end gap-3 rounded-b-3xl">
              <button onClick={() => setCourseModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-charcoal/50 hover:text-charcoal transition-colors">
                ยกเลิก
              </button>
              <button onClick={saveCourse} disabled={courseSaving || !courseForm.title}
                className="flex items-center gap-2 px-6 py-2.5 bg-royal-blue text-gold font-black text-sm rounded-xl hover:bg-gold hover:text-royal-blue transition-all shadow-md disabled:opacity-50">
                {courseSaving ? <><Loader2 size={14} className="animate-spin" /> กำลังบันทึก...</> : <><Check size={14} /> บันทึกหลักสูตร</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
