'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Clock,
  Users,
  HeartHandshake,
  MessageSquareQuote,
  Compass,
  Award,
  ExternalLink,
  GraduationCap,
  Layers,
  FileText,
  Download,
  Eye,
} from 'lucide-react';
import { FA_VITHITHAM_DATA, LearningPillar } from '@/data/faVithithamData';

interface FaVithithamDetailsProps {
  onRegisterClick?: () => void;
  className?: string;
}

export const FaVithithamDetails: React.FC<FaVithithamDetailsProps> = ({
  onRegisterClick,
  className = '',
}) => {
  const [activePillar, setActivePillar] = useState<LearningPillar['key']>('learn');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    FA_VITHITHAM_DATA.scriptScenarios[0].id
  );

  const currentPillar =
    FA_VITHITHAM_DATA.learningPillars.find((p) => p.key === activePillar) ||
    FA_VITHITHAM_DATA.learningPillars[0];

  const currentScenario =
    FA_VITHITHAM_DATA.scriptScenarios.find((s) => s.id === selectedScenarioId) ||
    FA_VITHITHAM_DATA.scriptScenarios[0];

  return (
    <div className={`space-y-12 ${className}`}>
      {/* 1. Philosophy Banner & Target Audience Pills */}
      <section className="rounded-[28px] bg-[#0B1D3A] text-white p-8 md:p-10 border border-[#C59B38]/30 shadow-sm relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#C59B38]/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B38]/20 text-[#C59B38] text-xs font-bold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            {FA_VITHITHAM_DATA.ideologyBadge} • {FA_VITHITHAM_DATA.cohort}
          </div>

          <blockquote className="text-xl md:text-2xl font-serif font-bold leading-relaxed text-[#FAF7F0]">
            {FA_VITHITHAM_DATA.philosophy.quote}
          </blockquote>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-3xl font-sans">
            {FA_VITHITHAM_DATA.ideologyCopy}
          </p>
          <p className="text-xs md:text-sm text-white/65 leading-relaxed max-w-3xl font-sans">
            {FA_VITHITHAM_DATA.philosophy.subQuote}
          </p>

          <div className="pt-2 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[#C59B38]">
              เหมาะสำหรับผู้ที่ต้องการยกระดับสภาวะภายใน:
            </div>
            <div className="flex flex-wrap gap-2">
              {FA_VITHITHAM_DATA.targetAudience.map((audience) => (
                <span
                  key={audience}
                  className="px-4 py-1.5 rounded-full bg-[#0F2347] border border-white/15 text-xs font-medium text-white/90"
                >
                  {audience}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Join This Class (3 Transformation Cards) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            Why Join This Class
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1D3A]">
            3 การเปลี่ยนแปลงที่คุณจะสัมผัสได้จริง
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FA_VITHITHAM_DATA.whyJoin.map((item) => (
            <div
              key={item.id}
              className="rounded-[28px] bg-white border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between space-y-4 hover:border-[#C59B38]/60 transition"
            >
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#0B1D3A] text-[#C59B38] text-[11px] font-bold tracking-wider uppercase">
                  {item.badge}
                </span>
                <h3 className="text-lg font-serif font-bold text-[#0B1D3A]">
                  {item.title}
                </h3>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div className="rounded-2xl bg-[#F8FAFC] p-3.5 border border-slate-200/70">
                  <span className="font-bold text-slate-500 block mb-1">
                    เดิมที:
                  </span>
                  <span className="text-[#0B1D3A]/75">{item.before}</span>
                </div>
                <div className="rounded-2xl bg-[#FAF7F0] p-3.5 border border-[#C59B38]/30">
                  <span className="font-bold text-[#9A7520] block mb-1">
                    หลังจบ Fa วิถีธรรม:
                  </span>
                  <span className="text-[#0B1D3A] font-medium">{item.after}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Learn • Understand • Practice Interactive Tabs */}
      <section className="rounded-[28px] bg-white border border-slate-200/90 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#0B1D3A]">
              Learn · Understand · Practice
            </h2>
            <p className="text-sm text-[#0B1D3A]/65">
              โครงสร้างการเรียนรู้ 3 มิติที่ผสานสติและศาสตร์แห่ง Facilitation
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full bg-[#F8FAFC] border border-slate-200 self-start">
            {FA_VITHITHAM_DATA.learningPillars.map((pillar) => (
              <button
                key={pillar.key}
                type="button"
                onClick={() => setActivePillar(pillar.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  activePillar === pillar.key
                    ? 'bg-[#0B1D3A] text-[#C59B38] shadow-sm'
                    : 'text-[#0B1D3A]/70 hover:text-[#0B1D3A]'
                }`}
              >
                {pillar.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAF7F0] border border-[#C59B38]/30 p-6 space-y-4">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#0B1D3A]">
              {currentPillar.thaiTitle}
            </h3>
            <p className="text-sm text-[#0B1D3A]/75 mt-1">
              {currentPillar.subtitle}
            </p>
          </div>

          <div className="space-y-2.5">
            {currentPillar.points.map((pt, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-white rounded-xl p-3.5 border border-slate-200/70"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
                <span className="text-sm text-[#0B1D3A]/90">{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Mindful Script Switcher */}
      <section className="rounded-[28px] bg-[#0B1D3A] text-white p-6 md:p-8 border border-[#C59B38]/30 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/20 text-[#C59B38] text-[11px] font-bold uppercase tracking-widest">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            Mindful Script Switcher
          </div>
          <h2 className="text-2xl font-serif font-bold">
            เปรียบเทียบ: การตอบสนองแบบเดิม vs วิถี Fa วิถีธรรม
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FA_VITHITHAM_DATA.scriptScenarios.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setSelectedScenarioId(sc.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                selectedScenarioId === sc.id
                  ? 'bg-[#C59B38] text-[#0B1D3A] shadow-sm'
                  : 'bg-[#0F2347] text-white/80 border border-white/10 hover:border-[#C59B38]/50'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#0F2347] border border-white/10 p-6 space-y-5">
          <div className="text-sm font-medium text-[#C59B38]">
            สถานการณ์: <span className="text-white">{currentScenario.situation}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-widest text-rose-300">
                Old Way (ตอบสนองด้วย Ego / ความกังวล)
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                {currentScenario.oldWay}
              </p>
            </div>
            <div className="rounded-2xl bg-[#C59B38]/15 border border-[#C59B38]/40 p-4 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#C59B38]">
                Fa Way (ตอบสนองด้วยสติ &amp; เมตตา)
              </div>
              <p className="text-sm text-white leading-relaxed font-medium">
                {currentScenario.faWay}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0B1D3A] p-4 border border-white/10 text-xs text-white/85 leading-relaxed">
            <strong className="text-[#C59B38]">กลไกภายใน (Mechanism): </strong>
            {currentScenario.mechanism}
          </div>
        </div>
      </section>

      {/* 5. 5-Step Learning Journey (09.00-16.00) */}
      <section className="rounded-[28px] bg-white border border-slate-200/90 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#0B1D3A]">
              5-Step Learning Journey (09.00–16.00 น.)
            </h2>
            <p className="text-sm text-[#0B1D3A]/65">
              กำหนดการฝึกปฏิบัติตลอด 1 วันเต็มอย่างเป็นลำดับขั้น
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF7F0] border border-[#C59B38]/30 text-xs font-bold text-[#9A7520] self-start">
            <Clock className="w-3.5 h-3.5" />
            {FA_VITHITHAM_DATA.pricing.date}
          </span>
        </div>

        <div className="space-y-3">
          {FA_VITHITHAM_DATA.schedule.map((slot) => (
            <div
              key={slot.step}
              className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-3 md:gap-6"
            >
              <div className="shrink-0 flex items-center gap-3 min-w-[160px]">
                <span className="w-8 h-8 rounded-full bg-[#0B1D3A] text-[#C59B38] text-xs font-bold flex items-center justify-center">
                  {slot.step}
                </span>
                <span className="text-xs font-bold text-[#9A7520]">
                  {slot.time}
                </span>
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[#0B1D3A]">
                  {slot.title} — <span className="text-[#0F2347]/80">{slot.subtitle}</span>
                </div>
                <p className="text-xs text-[#0B1D3A]/70 leading-relaxed">
                  {slot.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Pathway Connection: Fa วิถีธรรม -> Fa 5 ระดับ */}
      <section className="rounded-[28px] bg-white border border-slate-200/90 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold uppercase tracking-widest">
              <Layers className="w-3.5 h-3.5" />
              Pathway Integration · The Facilitorium / FA-OS
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#0B1D3A]">
              โครงสร้างการเชื่อมโยง: “Fa วิถีธรรม” → สู่โปรแกรม Fa 5 ระดับ
            </h2>
            <p className="text-sm text-[#0B1D3A]/65">
              วางรากฐานสภาวะและพื้นที่ปลอดภัยก่อนต่อยอดสู่ความเป็นวิทยากรและกระบวนกร 5 ระดับอย่างสมบูรณ์
            </p>
          </div>
          <Link
            href="/lms?track=facilitator"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1D3A] text-[#C59B38] text-xs font-bold hover:bg-[#0F2347] transition shrink-0 self-start"
          >
            ดูหลักสูตร Fa 5 ระดับทั้งหมด
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FA_VITHITHAM_DATA.pathwayConnection.map((row) => (
            <div
              key={row.stage}
              className={`rounded-2xl p-5 border flex flex-col justify-between space-y-3 ${
                row.isGateway
                  ? 'bg-[#0B1D3A] text-white border-[#C59B38]/60 shadow-sm'
                  : 'bg-[#F8FAFC] text-[#0B1D3A] border-slate-200/80'
              }`}
            >
              <div className="space-y-2">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                    row.isGateway
                      ? 'bg-[#C59B38] text-[#0B1D3A]'
                      : 'bg-[#0B1D3A]/10 text-[#0B1D3A]'
                  }`}
                >
                  {row.stage}
                </span>
                <h3
                  className={`text-base font-serif font-bold ${
                    row.isGateway ? 'text-[#C59B38]' : 'text-[#0B1D3A]'
                  }`}
                >
                  {row.title}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    row.isGateway ? 'text-white/85' : 'text-[#0B1D3A]/75'
                  }`}
                >
                  {row.description}
                </p>
              </div>
              <Link
                href="/lms?track=facilitator"
                className={`inline-flex items-center gap-1.5 text-xs font-bold pt-1 ${
                  row.isGateway
                    ? 'text-[#FAF7F0] hover:text-[#C59B38]'
                    : 'text-[#9A7520] hover:text-[#0B1D3A]'
                } transition`}
              >
                สำรวจเส้นทาง <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Downloadable Learning Materials (2 Sets) */}
      <section className="rounded-[28px] bg-[#FAF7F0] border border-[#C59B38]/40 p-6 md:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1D3A] text-[#C59B38] text-[11px] font-bold uppercase tracking-widest">
            <FileText className="w-3.5 h-3.5" />
            Learning Resources · Free Materials
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#0B1D3A]">
            เอกสารประกอบการเรียนรู้สำหรับดาวน์โหลด (2 ชุด)
          </h2>
          <p className="text-sm text-[#0B1D3A]/70">
            เปิดดูผ่านเบราว์เซอร์เพื่อสั่งพิมพ์เป็น PDF หรือดาวน์โหลดเก็บไว้ใช้ประกอบการฝึกปฏิบัติได้ทันที
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FA_VITHITHAM_DATA.downloadMaterials.map((mat) => (
            <div
              key={mat.filename}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold">
                  {mat.badge}
                </span>
                <h3 className="text-lg font-serif font-bold text-[#0B1D3A]">
                  {mat.title}
                </h3>
                <p className="text-xs text-[#0B1D3A]/75 leading-relaxed">
                  {mat.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={mat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0B1D3A] text-[#C59B38] text-xs font-bold hover:bg-[#0F2347] transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  เปิดดู / พิมพ์ PDF
                </a>
                <a
                  href={mat.href}
                  download={mat.filename}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#0B1D3A] text-[#0B1D3A] text-xs font-bold hover:bg-[#0B1D3A]/5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  ดาวน์โหลดไฟล์
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Lead Master Facilitator Profile */}
      <section className="rounded-[28px] bg-[#0B1D3A] text-white p-6 md:p-8 border border-[#C59B38]/30 shadow-sm">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
          <img
            src={FA_VITHITHAM_DATA.instructor.photoUrl}
            alt={FA_VITHITHAM_DATA.instructor.name}
            className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover object-top border-2 border-[#C59B38]/70 shadow-sm shrink-0"
          />

          <div className="space-y-4 flex-grow">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/20 text-[#C59B38] text-[11px] font-bold uppercase tracking-widest mb-2">
                <Award className="w-3.5 h-3.5" />
                ประวัติวิทยากรผู้นำกระบวนการ · Lead Master Facilitator
              </div>
              <h2 className="text-2xl font-serif font-bold text-white">
                {FA_VITHITHAM_DATA.instructor.name}
              </h2>
              <p className="text-sm text-[#C59B38] font-medium mt-0.5">
                {FA_VITHITHAM_DATA.instructor.role}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FA_VITHITHAM_DATA.instructor.stats.map((stat) => (
                <span
                  key={stat}
                  className="px-3.5 py-1 rounded-full bg-[#0F2347] border border-[#C59B38]/30 text-xs font-bold text-[#FAF7F0]"
                >
                  {stat}
                </span>
              ))}
            </div>

            <div className="flex items-start gap-2.5 text-xs text-white/80 bg-white/5 rounded-xl p-3 border border-white/10">
              <GraduationCap className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
              <span>{FA_VITHITHAM_DATA.instructor.education}</span>
            </div>

            <ul className="space-y-2">
              {FA_VITHITHAM_DATA.instructor.credentials.map((cred, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C59B38] shrink-0 mt-1" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <a
                href={FA_VITHITHAM_DATA.instructor.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-110 transition shadow-sm"
              >
                ดูประวัติและผลงานฉบับเต็ม (CAP Vision Partner)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Limited 20 Seats Registration Callout */}
      <section className="rounded-[28px] bg-[#FAF7F0] border-2 border-[#C59B38]/50 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1D3A] text-[#C59B38] text-xs font-bold">
            <Users className="w-3.5 h-3.5" />
            รับจำนวนจำกัดเพียง {FA_VITHITHAM_DATA.pricing.maxSeats} ท่าน
          </div>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-[#0B1D3A]">
            พร้อมมาสัมผัสความสงบเย็นที่ทรงพลังไปด้วยกันหรือยัง?
          </h3>
          <p className="text-sm text-[#0B1D3A]/75">
            {FA_VITHITHAM_DATA.pricing.date} ({FA_VITHITHAM_DATA.pricing.time}) · ค่าลงทะเบียน{' '}
            <strong className="text-[#9A7520]">{FA_VITHITHAM_DATA.pricing.fee}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={onRegisterClick}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B1D3A] text-[#C59B38] text-sm font-bold hover:bg-[#0F2347] transition shadow-sm shrink-0"
        >
          <HeartHandshake className="w-4 h-4" />
          ลงทะเบียนจองที่นั่งตอนนี้
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
