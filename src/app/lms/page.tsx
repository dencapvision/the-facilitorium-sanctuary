'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { LMSNavbar } from '@/components/lms/LMSNavbar';
import { CourseCard } from '@/components/lms/CourseCard';
import { Footer } from '@/components/layout/Footer';
import { FacilitatorChat } from '@/components/ai/FacilitatorChat';
import { COURSES } from '@/constants/courses';
import {
  AcademyLevel,
  CONTACT_INFO,
  DMF_CAP_FIVE_STEP,
  LEVELS_DATA,
} from '@/constants/levels';
import {
  Search,
  GraduationCap,
  Award,
  Zap,
  Trophy,
  TrendingUp,
  Sparkles,
  Clock,
  Layers,
  CheckCircle2,
  X,
  ArrowRight,
  Phone,
  MessageCircle,
  BookOpen,
} from 'lucide-react';

export default function LMSCatalog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Courses');
  const [activeLevelFilter, setActiveLevelFilter] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<AcademyLevel | null>(null);

  const courseCategories = useMemo(() => {
    const unique = Array.from(new Set(COURSES.map((c) => c.category)));
    return ['All Courses', ...unique];
  }, []);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCat =
        activeCategory === 'All Courses' || course.category === activeCategory;
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.instructor.name.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const filteredLevels = useMemo(() => {
    if (activeLevelFilter === 'all') return LEVELS_DATA;
    return LEVELS_DATA.filter((l) => l.id === activeLevelFilter);
  }, [activeLevelFilter]);

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <LMSNavbar />

      {/* Header / Hero Area */}
      <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://nheppvjayzxlblkeanxs.supabase.co/storage/v1/object/public/The%20Facilitorium/cover%20the%20facilitorium.png"
            className="w-full h-full object-cover"
            alt="Sanctuary Cover"
          />
          <div className="absolute inset-0 bg-[#0B1D3A]/70 backdrop-blur-[2px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C59B38]/15 border border-[#C59B38]/30 text-[#C59B38] text-[10px] font-bold tracking-widest uppercase mb-6">
            <GraduationCap size={12} />
            Knowledge Sanctuary • 5-Level Academy
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-black mb-4 leading-tight">
            ปลุกจิตวิญญาณ <span className="gold-text-gradient">การเรียนรู้</span> <br className="hidden md:block" />
            สู่การเป็นวิทยากรระดับสากล
          </h1>
          <p className="text-white/75 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            ยกระดับกระบวนยุทธ์และเทคนิคการ Facilitation ผ่านหลักสูตร 5 ระดับและคอร์สออนไลน์
            พร้อมโครงสร้าง DMF / CAP และแผนการสอน 5 ขั้นฉบับเต็ม
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 pb-24 space-y-16">
        {/* Statistics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active Learners', value: '4.2k+', icon: <Zap className="text-[#C59B38]" size={20} /> },
            { label: 'Pathway Levels', value: '5 Levels', icon: <Award className="text-[#C59B38]" size={20} /> },
            { label: 'Avg. Course Rating', value: '4.95', icon: <Trophy className="text-[#C59B38]" size={20} /> },
            { label: 'Completion Rate', value: '82%', icon: <TrendingUp className="text-[#C59B38]" size={20} /> },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/90 backdrop-blur-md p-6 rounded-[28px] border border-[#0F2347]/5 shadow-xl flex items-center gap-4"
            >
              <div className="p-3 bg-[#0F2347]/5 rounded-2xl">{stat.icon}</div>
              <div>
                <p className="text-[10px] font-bold text-[#0F2347]/40 uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="text-xl font-serif font-black text-[#0F2347] leading-none">
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section 1: 5 Levels Pathway Showcase */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C59B38] bg-[#C59B38]/10 px-3.5 py-1 rounded-full border border-[#C59B38]/25">
                <Sparkles size={13} /> CAP Communication Mastery Pathway
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2347] mt-3">
                หลักสูตรพัฒนาทักษะการสื่อสารและวิทยากร 5 ระดับ
              </h2>
              <p className="text-[#0F2347]/60 mt-2 text-sm sm:text-base max-w-3xl">
                ออกแบบจากประสบการณ์ 18 ปี กว่า 1,000 เวทีของ <strong>ครูเด่น มาสเตอร์ฟา</strong> ผสาน DMF &amp; CAP Framework
                คลิกที่แต่ละระดับเพื่อดูแผนการสอน 5 ขั้นฉบับเต็ม (09.00–16.00 น.)
              </p>
            </div>
            <Link
              href="/membership"
              className="self-start lg:self-auto px-5 py-3 rounded-2xl bg-[#0F2347] text-[#C59B38] font-bold text-xs sm:text-sm hover:bg-[#0B1D3A] transition inline-flex items-center gap-2 shrink-0"
            >
              ดูอัตราค่าบริการ B2C / B2B <ArrowRight size={16} />
            </Link>
          </div>

          {/* 5-Level Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveLevelFilter('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                activeLevelFilter === 'all'
                  ? 'bg-[#0F2347] text-white shadow-sm'
                  : 'bg-white text-[#0F2347]/70 border border-[#0F2347]/10 hover:bg-[#0F2347]/5'
              }`}
            >
              ทั้งหมด (5 ระดับ)
            </button>
            {LEVELS_DATA.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setActiveLevelFilter(lvl.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                  activeLevelFilter === lvl.id
                    ? 'bg-[#0F2347] text-[#C59B38] shadow-sm'
                    : 'bg-white text-[#0F2347]/70 border border-[#0F2347]/10 hover:bg-[#0F2347]/5'
                }`}
              >
                Level {lvl.levelNumber}
              </button>
            ))}
          </div>

          {/* 5 Levels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLevels.map((lvl) => {
              const isExecutive = lvl.id === 'L5';
              return (
                <div
                  key={lvl.id}
                  className={`rounded-[28px] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl ${
                    isExecutive
                      ? 'bg-[#0B1D3A] text-white border border-[#C59B38]/40'
                      : 'bg-white text-[#0F2347] border border-[#0F2347]/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                          isExecutive
                            ? 'bg-[#C59B38]/20 text-[#C59B38]'
                            : 'bg-[#0F2347]/5 text-[#0F2347]'
                        }`}
                      >
                        {lvl.badge}
                      </span>
                      <span
                        className={`text-[11px] font-semibold ${
                          isExecutive ? 'text-[#C59B38]' : 'text-[#C59B38]'
                        }`}
                      >
                        {lvl.dmf}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-xl leading-snug">{lvl.title}</h3>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        isExecutive ? 'text-white/75' : 'text-[#0F2347]/65'
                      }`}
                    >
                      {lvl.thaiTitle}
                    </p>

                    <div
                      className={`mt-4 flex items-center gap-3 text-[11px] font-semibold ${
                        isExecutive ? 'text-white/70' : 'text-[#0F2347]/60'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} className="text-[#C59B38]" /> {lvl.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers size={13} className="text-[#C59B38]" /> {lvl.modules.length} Modules
                      </span>
                    </div>

                    <ul className="mt-4 space-y-1.5 text-xs">
                      {lvl.b2cHighlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2
                            size={14}
                            className="text-[#C59B38] shrink-0 mt-0.5"
                          />
                          <span className={isExecutive ? 'text-white/80' : 'text-[#0F2347]/75'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-6 pt-4 border-t flex items-center justify-between gap-3 ${
                      isExecutive ? 'border-white/10' : 'border-[#0F2347]/10'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-wider opacity-60 block">
                        Early Bird
                      </span>
                      <span className="font-serif font-bold text-lg text-[#C59B38]">
                        {lvl.priceEarly}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedLevel(lvl)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                        isExecutive
                          ? 'bg-[#C59B38] text-[#0B1D3A] hover:brightness-105'
                          : 'bg-[#0F2347] text-white hover:bg-[#0B1D3A]'
                      }`}
                    >
                      ดูแผน 5 ขั้น &amp; Syllabus
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* DMF / CAP / 5-Step Methodology Strip */}
          <div className="bg-white rounded-[28px] border border-[#0F2347]/10 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-serif font-bold text-xl text-[#0F2347]">
                  โครงสร้างการเรียนรู้ DMF × CAP × 5-Step Flow
                </h3>
                <p className="text-xs text-[#0F2347]/60">
                  มาตรฐานการออกแบบห้องเรียน 1 วันเต็ม (09.00–16.00 น.) ที่สร้างการเปลี่ยนแปลงจริง
                </p>
              </div>
              <span className="text-xs font-bold text-[#C59B38] bg-[#C59B38]/10 px-3 py-1 rounded-full self-start">
                09.00–16.00 น.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C59B38]">
                  DMF Psychology
                </h4>
                {DMF_CAP_FIVE_STEP.dmf.map((item) => (
                  <div key={item.key} className="text-xs">
                    <span className="font-bold text-[#0F2347]">{item.label}: </span>
                    <span className="text-[#0F2347]/70">{item.desc}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C59B38]">
                  CAP Design Architecture
                </h4>
                {DMF_CAP_FIVE_STEP.cap.map((item) => (
                  <div key={item.key} className="text-xs">
                    <span className="font-bold text-[#0F2347]">{item.label}: </span>
                    <span className="text-[#0F2347]/70">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {DMF_CAP_FIVE_STEP.fiveStep.map((s) => (
                <div
                  key={s.step}
                  className="p-4 rounded-2xl bg-[#0F2347] text-white space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#C59B38]">
                    <span>STEP {s.step}</span>
                    <span>{s.time}</span>
                  </div>
                  <div className="font-serif font-bold text-sm">{s.name}</div>
                  <p className="text-[11px] text-white/70 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Online LMS Courses Catalog */}
        <section className="space-y-8">
          {/* Search & Filter Component */}
          <div className="bg-white rounded-[28px] shadow-xl p-6 lg:p-8 border border-[#0F2347]/5">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              <div className="relative w-full lg:w-[55%] group">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาคอร์สออนไลน์, ทักษะ หรือผู้สอน..."
                  className="w-full pl-14 pr-6 py-4 bg-[#F8FAFC] rounded-2xl border-2 border-transparent focus:border-[#C59B38] transition-all outline-none text-[#0F2347] font-medium"
                />
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0F2347]/30 group-focus-within:text-[#C59B38] transition-colors"
                  size={20}
                />
              </div>

              <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                {courseCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                      activeCategory === cat
                        ? 'bg-[#0F2347] text-[#C59B38] shadow-lg shadow-[#0F2347]/20'
                        : 'bg-[#F8FAFC] text-[#0F2347]/60 hover:bg-[#0F2347]/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Course Catalog Grid */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F2347]">
                  FA-OS Online Courses (LMS)
                </h2>
                <p className="text-xs sm:text-sm text-[#0F2347]/55 mt-1">
                  เรียนออนไลน์ผ่านระบบ FA-OS ได้ทุกที่ทุกเวลา พร้อมรับใบ Certificate
                </p>
              </div>
              <span className="text-xs font-bold text-[#0F2347]/50">
                พบ {filteredCourses.length} หลักสูตร
              </span>
            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[28px] p-12 text-center border border-[#0F2347]/10">
                <BookOpen size={40} className="mx-auto text-[#0F2347]/20 mb-3" />
                <p className="font-serif font-bold text-[#0F2347]">
                  ไม่พบหลักสูตรที่ตรงกับคำค้นหา
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All Courses');
                  }}
                  className="mt-4 text-xs font-bold text-[#C59B38] underline"
                >
                  ล้างตัวกรองทั้งหมด
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Direct Consultation Strip */}
        <section className="bg-[#0B1D3A] text-white rounded-[28px] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C59B38]">
              CAP Vision Institute • Direct Line
            </span>
            <h3 className="text-2xl font-serif font-bold">
              ต้องการปรึกษาเส้นทางการเรียน 5 ระดับ หรือจัดอบรมองค์กร?
            </h3>
            <p className="text-sm text-white/70">
              ติดต่อทีมงานครูเด่นได้โดยตรงผ่าน LINE OA {CONTACT_INFO.lineOA} หรือโทร {CONTACT_INFO.tel}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={CONTACT_INFO.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#C59B38] text-[#0B1D3A] font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-105 transition"
            >
              <MessageCircle size={16} /> LINE {CONTACT_INFO.lineOA}
            </a>
            <a
              href={`tel:${CONTACT_INFO.tel.replace(/-/g, '')}`}
              className="px-5 py-3 rounded-xl bg-white/10 border border-white/15 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-white/20 transition"
            >
              <Phone size={16} /> {CONTACT_INFO.tel}
            </a>
          </div>
        </section>
      </div>

      {/* Interactive Syllabus Modal */}
      {selectedLevel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D3A]/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-[28px] max-w-3xl w-full overflow-hidden shadow-2xl border border-[#0F2347]/10 my-8">
            <div className="bg-[#0F2347] text-white p-6 sm:p-8 relative">
              <button
                type="button"
                onClick={() => setSelectedLevel(null)}
                aria-label="ปิดหน้าต่าง"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
              >
                <X size={18} />
              </button>
              <span className="text-xs font-bold text-[#C59B38] uppercase tracking-wider">
                {selectedLevel.badge} • {selectedLevel.dmf}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold mt-1">
                {selectedLevel.title}
              </h3>
              <p className="text-sm text-white/75 mt-1">{selectedLevel.thaiTitle}</p>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/10 space-y-2">
                <div className="text-xs font-bold text-[#C59B38] uppercase tracking-wider">
                  Course Learning Outcome (CLO)
                </div>
                <p className="text-sm text-[#0F2347] leading-relaxed">{selectedLevel.clo}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-serif font-bold text-base text-[#0F2347]">
                    โครงสร้างบทเรียน (Modules)
                  </h4>
                  <div className="space-y-2.5">
                    {selectedLevel.modules.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#0F2347]/5"
                      >
                        <div className="text-xs font-bold text-[#0F2347]">{m.name}</div>
                        <div className="text-xs text-[#0F2347]/65 mt-0.5">{m.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-serif font-bold text-base text-[#0F2347]">
                    ตารางเรียน 5 ขั้น (09.00–16.00 น.)
                  </h4>
                  <div className="space-y-2.5">
                    {selectedLevel.schedule.map((slot, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#0F2347]/5 border border-[#0F2347]/10"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#C59B38]">
                          <span>{slot.step}</span>
                          <span>{slot.time}</span>
                        </div>
                        <div className="text-xs text-[#0F2347]/80 mt-0.5">{slot.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#0F2347]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#0F2347]/50 block">อัตราค่าอบรม (Early Bird)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-serif font-bold text-[#C59B38]">
                      {selectedLevel.priceEarly}
                    </span>
                    <span className="text-xs text-[#0F2347]/40 line-through">
                      {selectedLevel.priceStd}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href={`/tools?tab=canvas&preset=${selectedLevel.id}`}
                    className="px-4 py-3 rounded-xl border border-[#0F2347]/20 text-[#0F2347] text-xs font-bold hover:bg-[#0F2347]/5 transition"
                  >
                    โหลดเข้า Template 9 ช่อง
                  </Link>
                  <Link
                    href={`/membership?program=${encodeURIComponent(
                      `${selectedLevel.badge}: ${selectedLevel.title}`
                    )}`}
                    className="px-5 py-3 rounded-xl bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-105 transition"
                  >
                    สมัครเรียน / ขอใบเสนอราคา
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <FacilitatorChat />
      <Footer />
    </main>
  );
}
