'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useVIPStatus } from '@/hooks/useVIPStatus';
import {
  B2B_PACKAGES,
  B2B_RATE_CARD,
  B2C_BUNDLES,
  COMMUNICATION_LEVELS_DATA,
  CONTACT_INFO,
  FACILITATOR_B2B_PACKAGES,
  FACILITATOR_B2C_BUNDLES,
  FACILITATOR_LEVELS_DATA,
  FACILITATOR_SUBSCRIPTIONS,
  MASTER_FA_PHILOSOPHY,
  PHYSICAL_TOOLS,
} from '@/constants/levels';
import { ProgramTrack } from '@/types';
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Infinity,
  Gem,
  Building2,
  UserCheck,
  Copy,
  Check,
  Phone,
  MessageCircle,
  X,
  Mic,
  Users,
  Package,
} from 'lucide-react';

export default function MembershipPage() {
  const { isVIP } = useVIPStatus();
  const [pricingTab, setPricingTab] = useState<'b2c' | 'b2b'>('b2c');
  const [activeTrack, setActiveTrack] = useState<ProgramTrack>('communication');

  // Instant Quotation / Enrollment Ticket Modal
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactChannel, setContactChannel] = useState('');
  const [learnerType, setLearnerType] = useState('บุคคลทั่วไป (Public Workshop / 1:1)');
  const [note, setNote] = useState('');
  const [generatedTicket, setGeneratedTicket] = useState<{
    id: string;
    summary: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const trackParam = params.get('track');
    const progParam = params.get('program');
    if (trackParam === 'communication' || trackParam === 'facilitator') {
      setActiveTrack(trackParam);
    }
    if (progParam) {
      setSelectedProgram(progParam);
      setTicketModalOpen(true);
    }
  }, []);

  const openTicketModal = (programLabel: string, defaultType?: string) => {
    setSelectedProgram(programLabel);
    if (defaultType) setLearnerType(defaultType);
    setGeneratedTicket(null);
    setCopied(false);
    setTicketModalOpen(true);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const ticketId = 'FAOS-' + Math.floor(100000 + Math.random() * 900000);
    const summary = [
      `[${ticketId}] THE FACILITORIUM × CAP Vision Institute`,
      `เส้นทาง: ${activeTrack === 'communication' ? 'โปรแกรมการสื่อสาร 5 ระดับ' : 'โปรแกรมวิทยากรและกระบวนกร 5 ระดับ'}`,
      `รายการ/หลักสูตร: ${selectedProgram}`,
      `ชื่อผู้ติดต่อ: ${contactName}`,
      `เบอร์โทร / LINE ID: ${contactChannel}`,
      `ประเภท: ${learnerType}`,
      `รายละเอียดเพิ่มเติม: ${note.trim() || '-'}`,
    ].join('\n');
    setGeneratedTicket({ id: ticketId, summary });
  };

  const handleCopyTicket = async () => {
    if (!generatedTicket) return;
    try {
      await navigator.clipboard.writeText(generatedTicket.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const currentLevels =
    activeTrack === 'communication' ? COMMUNICATION_LEVELS_DATA : FACILITATOR_LEVELS_DATA;
  const currentB2BPackages =
    activeTrack === 'communication' ? B2B_PACKAGES : FACILITATOR_B2B_PACKAGES;

  return (
    <main className="min-h-screen bg-[#F8FAFC] relative overflow-hidden">
      <div className="fixed inset-0 sanctuary-grain z-0 opacity-[0.03] pointer-events-none"></div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C59B38]/10 border border-[#C59B38]/25 text-[#C59B38] text-[10px] font-bold tracking-[0.2em] uppercase animate-fade-in">
            <Gem size={14} />
            The Sanctuary Access &amp; Dual-Track Rate Card
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black text-[#0F2347] leading-tight">
            ยกระดับสู่ <br />
            <span className="gold-text-gradient">วิทยากรระดับพรีเมียม</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#0F2347]/65 max-w-2xl mx-auto font-light leading-relaxed">
            เลือกแพ็กเกจที่ตอบโจทย์ ทั้งระบบสมาชิก VIP (฿590/เดือน),{' '}
            <strong>โปรแกรมการสื่อสาร 5 ระดับ</strong>,{' '}
            <strong>โปรแกรมวิทยากร 5 ระดับ</strong> และ Corporate B2B
          </p>
        </div>
      </section>

      {/* VIP Membership Comparison Section */}
      <section className="py-16 px-4 bg-[#0F2347]/[0.03]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2347] leading-tight">
                ทำไมต้องเป็น <br />
                <span className="text-[#C59B38]">FA-OS VIP Member?</span>
              </h2>
              <div className="space-y-5">
                {[
                  {
                    title: 'Transformative Session Designer & 9-Box Pro',
                    desc: 'ปลดล็อกระบบช่วยออกแบบหลักสูตรเพื่อการเปลี่ยนแปลงแบบละเอียด พร้อมบันทึก Canvas ไม่จำกัด',
                  },
                  {
                    title: 'Advanced Course Library',
                    desc: 'เข้าถึงคอร์สออนไลน์ระดับ Advanced ทั้งหมดที่กลั่นกรองจากประสบการณ์จริง',
                  },
                  {
                    title: 'AI Coach "Wise Brother" (24/7)',
                    desc: 'ผู้ช่วยอัจฉริยะช่วยออกแบบ Workshop กิจกรรม และ Script การสื่อสาร',
                  },
                  {
                    title: 'Exclusive PLC Community & Certification',
                    desc: 'เข้าร่วมวงสนทนา PLC Sanctuary, Case Study Vault และรับใบ Certificate รับรอง',
                  },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-[#C59B38] group-hover:bg-[#C59B38] group-hover:text-white transition-all h-fit">
                      <CheckCircle2 size={22} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0F2347]">{feature.title}</h4>
                      <p className="text-sm text-[#0F2347]/60 font-light">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-[#C59B38]/10 blur-[100px] rounded-full"></div>
              <div className="relative bg-white p-8 sm:p-10 rounded-[28px] shadow-premium border border-[#0F2347]/10 space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif font-black text-[#0F2347]">VIP Membership</h3>
                    <p className="text-sm text-[#C59B38] font-bold uppercase tracking-widest mt-1">
                      Full Sanctuary Access
                    </p>
                  </div>
                  <div className="bg-[#0F2347]/5 p-4 rounded-3xl">
                    <Infinity size={32} className="text-[#0F2347]" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl sm:text-6xl font-serif font-black text-[#0F2347]">฿590</span>
                    <span className="text-[#0F2347]/45 font-bold uppercase tracking-widest text-sm">
                      / เดือน (30 วัน)
                    </span>
                  </div>
                  <p className="text-sm text-[#0F2347]/60 font-medium">
                    รวมภาษีและค่าธรรมเนียมทั้งหมดแล้ว ยกเลิกได้ตลอดเวลา
                  </p>
                </div>

                <div className="space-y-4 pt-6 border-t border-[#0F2347]/10">
                  {isVIP ? (
                    <div className="w-full py-5 bg-emerald-600 text-white font-bold rounded-2xl shadow-xl flex items-center justify-center gap-2">
                      <ShieldCheck size={20} /> คุณเป็นสมาชิก VIP แล้ว
                    </div>
                  ) : (
                    <Link
                      href="/join"
                      className="w-full py-5 bg-[#0F2347] text-[#C59B38] font-bold rounded-2xl shadow-xl hover:bg-[#0B1D3A] transition-all hover:scale-[1.01] flex items-center justify-center gap-2 group"
                    >
                      สมัครสมาชิก VIP{' '}
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                  <p className="text-center text-[10px] text-[#0F2347]/40 font-bold tracking-widest uppercase">
                    Secure Payment via Stripe Security
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2C vs Corporate B2B Rate Card Section with Dual-Track Switcher */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-white rounded-[28px] border border-[#0F2347]/10 shadow-sm p-6 sm:p-10 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C59B38] bg-[#C59B38]/10 px-3.5 py-1 rounded-full border border-[#C59B38]/25">
              Investment &amp; Rate Card
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2347]">
              แพ็กเกจการเรียนรู้และอัตราค่าบริการ
            </h2>
            <p className="text-sm sm:text-base text-[#0F2347]/65">
              เลือกดูอัตราค่าบริการตามเส้นทางหลักสูตรและรูปแบบการอบรม (B2C / Corporate B2B)
            </p>

            {/* Dual Track Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveTrack('communication')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                  activeTrack === 'communication'
                    ? 'bg-[#C59B38] text-[#0B1D3A] shadow-sm'
                    : 'bg-[#F8FAFC] text-[#0F2347]/70 border border-[#0F2347]/10 hover:bg-[#0F2347]/5'
                }`}
              >
                <Mic size={15} /> โปรแกรมการสื่อสาร 5 ระดับ
              </button>
              <button
                type="button"
                onClick={() => setActiveTrack('facilitator')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                  activeTrack === 'facilitator'
                    ? 'bg-[#C59B38] text-[#0B1D3A] shadow-sm'
                    : 'bg-[#F8FAFC] text-[#0F2347]/70 border border-[#0F2347]/10 hover:bg-[#0F2347]/5'
                }`}
              >
                <Users size={15} /> โปรแกรมวิทยากร 5 ระดับ
              </button>
            </div>

            {/* B2C vs B2B Toggle */}
            <div className="inline-flex bg-[#F8FAFC] p-1.5 rounded-2xl border border-[#0F2347]/10">
              <button
                type="button"
                onClick={() => setPricingTab('b2c')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  pricingTab === 'b2c'
                    ? 'bg-[#0F2347] text-white shadow-sm'
                    : 'text-[#0F2347]/60 hover:text-[#0F2347]'
                }`}
              >
                <UserCheck size={16} /> บุคคลทั่วไป (B2C &amp; Bundles)
              </button>
              <button
                type="button"
                onClick={() => setPricingTab('b2b')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  pricingTab === 'b2b'
                    ? 'bg-[#0F2347] text-[#C59B38] shadow-sm'
                    : 'text-[#0F2347]/60 hover:text-[#0F2347]'
                }`}
              >
                <Building2 size={16} /> องค์กร &amp; หน่วยงาน (Corporate B2B)
              </button>
            </div>
          </div>

          {pricingTab === 'b2c' ? (
            <div className="space-y-8">
              {/* 5 Levels Individual Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {currentLevels.map((lvl) => {
                  const isL4 = lvl.id === 'L4';
                  const isL5 = lvl.id === 'L5';
                  return (
                    <div
                      key={`${activeTrack}-${lvl.id}`}
                      className={`rounded-2xl p-5 flex flex-col justify-between relative ${
                        isL5
                          ? 'bg-[#0B1D3A] text-white border border-[#C59B38]/40 shadow-md'
                          : isL4
                            ? 'bg-[#C59B38]/10 border-2 border-[#C59B38] shadow-md'
                            : 'bg-[#F8FAFC] border border-[#0F2347]/10'
                      }`}
                    >
                      {isL4 && (
                        <span className="absolute -top-3 right-4 bg-[#C59B38] text-[#0B1D3A] text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                          ยอดนิยม
                        </span>
                      )}
                      <div>
                        <span
                          className={`text-[11px] font-bold ${
                            isL5 ? 'text-[#C59B38]' : 'text-[#0F2347]/55'
                          }`}
                        >
                          Level {lvl.levelNumber} {lvl.capStage ? `• ${lvl.capStage}` : ''}
                        </span>
                        <h3 className="font-serif font-bold text-base mt-1 leading-snug">
                          {lvl.title}
                        </h3>
                        {lvl.priceELearning ? (
                          <div className="mt-3 space-y-0.5">
                            <div className="text-[11px] opacity-75">
                              E-Learning: <strong>{lvl.priceELearning}</strong>
                            </div>
                            <div className="flex items-baseline gap-2">
                              <span className="font-serif text-xl font-bold text-[#C59B38]">
                                {lvl.priceEarly}
                              </span>
                              <span className="text-[11px] opacity-50 line-through">
                                {lvl.priceStd}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="font-serif text-xl font-bold text-[#C59B38]">
                              {lvl.priceEarly}
                            </span>
                            <span className="text-[11px] opacity-50 line-through">
                              {lvl.priceStd}
                            </span>
                          </div>
                        )}
                        <ul className="mt-4 space-y-2 text-xs">
                          {lvl.b2cHighlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <CheckCircle2
                                size={14}
                                className="text-[#C59B38] shrink-0 mt-0.5"
                              />
                              <span className={isL5 ? 'text-white/80' : 'text-[#0F2347]/75'}>
                                {h}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openTicketModal(
                            `สมัครเรียน ${lvl.badge}: ${lvl.title} (${lvl.priceEarly})`,
                            'บุคคลทั่วไป (Public Workshop / 1:1)'
                          )
                        }
                        className={`mt-6 w-full py-2.5 rounded-xl text-xs font-bold transition ${
                          isL4 || isL5
                            ? 'bg-[#C59B38] text-[#0B1D3A] hover:brightness-105'
                            : 'bg-white border border-[#0F2347] text-[#0F2347] hover:bg-[#0F2347] hover:text-white'
                        }`}
                      >
                        สมัคร Level {lvl.levelNumber}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Track-Specific Bundles, Subscriptions & Physical Tools */}
              {activeTrack === 'communication' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {B2C_BUNDLES.map((b) => {
                    const isVip = b.id === 'vip-1on1';
                    return (
                      <div
                        key={b.id}
                        className={`rounded-2xl p-6 flex flex-col justify-between ${
                          isVip
                            ? 'bg-[#0F2347] text-white border border-[#C59B38]/30'
                            : 'bg-[#F8FAFC] border border-[#0F2347]/10'
                        }`}
                      >
                        <div>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                              isVip
                                ? 'bg-[#C59B38]/20 text-[#C59B38]'
                                : 'bg-white border border-[#0F2347]/10 text-[#0F2347]'
                            }`}
                          >
                            {b.badge}
                          </span>
                          <h4 className="font-serif font-bold text-lg mt-2.5">{b.title}</h4>
                          <p className={`text-xs mt-1.5 ${isVip ? 'text-white/75' : 'text-[#0F2347]/65'}`}>
                            {b.desc}
                          </p>
                        </div>
                        <div
                          className={`mt-5 pt-4 border-t flex items-center justify-between gap-3 ${
                            isVip ? 'border-white/10' : 'border-[#0F2347]/10'
                          }`}
                        >
                          <div>
                            <span
                              className={`font-serif text-lg font-bold ${
                                isVip ? 'text-[#C59B38]' : 'text-[#0F2347]'
                              }`}
                            >
                              {b.price}
                            </span>
                            {'originalPrice' in b && b.originalPrice && (
                              <span className="text-xs opacity-50 line-through ml-1.5">
                                {b.originalPrice}
                              </span>
                            )}
                            {'subNote' in b && b.subNote && (
                              <span className="block text-[10px] text-white/60">{b.subNote}</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              openTicketModal(b.bookingLabel, 'บุคคลทั่วไป (Public Workshop / 1:1)')
                            }
                            className={`text-xs font-bold px-3.5 py-2 rounded-xl transition ${
                              isVip
                                ? 'bg-[#C59B38] text-[#0B1D3A] hover:brightness-105'
                                : 'text-[#C59B38] hover:underline'
                            }`}
                          >
                            {isVip ? 'นัดหมาย 1:1' : 'จองแพ็กเกจ →'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Facilitator All-Access Bundle + Web App Subscriptions */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {FACILITATOR_B2C_BUNDLES.map((b) => (
                      <div
                        key={b.id}
                        className="rounded-2xl p-6 bg-[#0F2347] text-white border-2 border-[#C59B38] flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#C59B38]/20 text-[#C59B38]">
                            {b.badge}
                          </span>
                          <h4 className="font-serif font-bold text-lg mt-2.5">{b.title}</h4>
                          <p className="text-xs text-white/75 mt-1.5">{b.desc}</p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                          <div>
                            <span className="font-serif text-xl font-bold text-[#C59B38]">
                              {b.price}
                            </span>
                            <span className="text-xs text-white/50 line-through ml-1.5">
                              {b.originalPrice}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => openTicketModal(b.bookingLabel)}
                            className="text-xs font-bold px-3.5 py-2 rounded-xl bg-[#C59B38] text-[#0B1D3A] hover:brightness-105 transition"
                          >
                            จอง Bundle
                          </button>
                        </div>
                      </div>
                    ))}
                    {FACILITATOR_SUBSCRIPTIONS.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-2xl p-6 bg-[#F8FAFC] border border-[#0F2347]/10 flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-white border border-[#0F2347]/10 text-[#0F2347]">
                            Web App Subscription
                          </span>
                          <h4 className="font-serif font-bold text-lg text-[#0F2347] mt-2.5">
                            {sub.name}
                          </h4>
                          <p className="text-xs text-[#0F2347]/65 mt-1.5">{sub.desc}</p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-[#0F2347]/10 flex items-center justify-between">
                          <span className="font-serif text-lg font-bold text-[#C59B38]">
                            {sub.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => openTicketModal(sub.bookingLabel)}
                            className="text-xs font-bold text-[#0F2347] hover:text-[#C59B38]"
                          >
                            สมัครใช้งาน →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Physical Tools */}
                  <div className="rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/10 p-5 space-y-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0F2347]">
                      <Package size={16} className="text-[#C59B38]" />
                      อุปกรณ์เครื่องมือวิทยากร (Physical Tools)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {PHYSICAL_TOOLS.map((tool) => (
                        <div
                          key={tool.id}
                          className="bg-white rounded-xl p-4 border border-[#0F2347]/10 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-sm text-[#0F2347]">{tool.name}</span>
                              <span className="font-serif font-bold text-sm text-[#C59B38]">
                                {tool.price}
                              </span>
                            </div>
                            <p className="text-xs text-[#0F2347]/65 mt-1">{tool.desc}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => openTicketModal(tool.bookingLabel)}
                            className="w-full py-2 rounded-lg bg-[#0F2347]/5 hover:bg-[#0F2347] hover:text-white text-xs font-bold text-[#0F2347] transition"
                          >
                            สั่งซื้ออุปกรณ์
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {/* Kru Den Philosophy: 5 Pillars + HRD Checklist + Consultation-First CTA */}
              <div className="rounded-[28px] bg-[#0B1D3A] text-white p-6 sm:p-8 border border-[#C59B38]/30 space-y-6">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#C59B38]">
                    ปรัชญาและหลักการทำงาน • {MASTER_FA_PHILOSOPHY.title}
                  </span>
                  <h3 className="font-serif font-bold text-2xl sm:text-3xl">
                    5 Pillars: จากการเข้าใจปัญหา สู่การเปลี่ยนผ่านองค์กร
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {MASTER_FA_PHILOSOPHY.coreBelief}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {MASTER_FA_PHILOSOPHY.pillars.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5"
                    >
                      <div className="text-[10px] font-bold text-[#C59B38] tracking-wider">
                        {pillar.code}
                      </div>
                      <div className="font-serif font-bold text-sm">{pillar.title}</div>
                      <div className="text-[11px] text-[#C59B38]/90 font-medium">
                        {pillar.tagline}
                      </div>
                      <p className="text-[11px] text-white/70 leading-relaxed">{pillar.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-white/10 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <h4 className="font-serif font-bold text-base text-[#C59B38]">
                      สำหรับ HRD / HR / CEO / L&amp;D / OD — องค์กรของคุณกำลังเจอสิ่งเหล่านี้อยู่หรือไม่?
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/85">
                      {MASTER_FA_PHILOSOPHY.hrdChecklist.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-[#C59B38] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 bg-white/5 border border-[#C59B38]/40 rounded-2xl p-5 space-y-4">
                    <p className="text-xs italic text-white/85 leading-relaxed">
                      {MASTER_FA_PHILOSOPHY.consultationQuote}
                    </p>
                    <p className="text-xs font-bold text-[#C59B38]">
                      ไม่จำเป็นต้องเริ่มจากการซื้อหลักสูตร — เริ่มจากการคุยกันว่าองค์กรของคุณกำลังเจออะไร?
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          openTicketModal(
                            'ปรึกษาออกแบบการเรียนรู้ระดับองค์กร (Consultation-First)',
                            'องค์กรเอกชน (In-house Training)'
                          )
                        }
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#C59B38] text-[#0B1D3A] font-bold text-xs hover:brightness-105 transition"
                      >
                        นัดคุยโจทย์องค์กร
                      </button>
                      <a
                        href={CONTACT_INFO.lineShortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition"
                      >
                        <MessageCircle size={14} /> LINE OA
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* B2B Rate Card Table */}
              <div className="rounded-2xl border border-[#0F2347]/10 overflow-hidden">
                <div className="bg-[#0F2347] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif font-bold text-lg">
                      Corporate In-house Training Rate Card
                    </h3>
                    <p className="text-xs text-white/70">
                      สำหรับผู้เข้าอบรมมาตรฐาน 25–35 ท่าน / รุ่น (ปรับเนื้อหาตามบริบทองค์กรฟรี)
                    </p>
                  </div>
                  <span className="text-xs font-bold bg-[#C59B38]/20 text-[#C59B38] border border-[#C59B38]/30 px-3 py-1 rounded-full self-start">
                    ฟรีค่าเดินทางใน กทม. และปริมณฑล
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#F8FAFC] text-[#0F2347] border-b border-[#0F2347]/10">
                      <tr>
                        <th className="py-3.5 px-5 font-bold">กลุ่มเป้าหมาย / ระดับ</th>
                        <th className="py-3.5 px-5 font-bold">ครึ่งวัน (3 ชม.)</th>
                        <th className="py-3.5 px-5 font-bold">เต็มวัน (6 ชม.)</th>
                        <th className="py-3.5 px-5 font-bold">สิ่งที่รวมในแพ็กเกจ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0F2347]/10">
                      {B2B_RATE_CARD.map((row, idx) => (
                        <tr
                          key={idx}
                          className={row.highlight ? 'bg-[#C59B38]/10 font-medium' : 'bg-white'}
                        >
                          <td className="py-4 px-5 font-bold text-[#0F2347]">{row.type}</td>
                          <td className="py-4 px-5 text-[#0F2347]/80">{row.halfDay}</td>
                          <td className="py-4 px-5 font-bold text-[#C59B38]">{row.fullDay}</td>
                          <td className="py-4 px-5 text-[#0F2347]/70">{row.included}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* B2B Packages for activeTrack */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {currentB2BPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`rounded-2xl p-6 flex flex-col justify-between ${
                      pkg.featured
                        ? 'bg-[#0B1D3A] text-white border-2 border-[#C59B38] shadow-lg'
                        : 'bg-[#F8FAFC] border border-[#0F2347]/10'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                          pkg.featured
                            ? 'bg-[#C59B38]/20 text-[#C59B38]'
                            : 'bg-white border border-[#0F2347]/10 text-[#0F2347]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <h4 className="font-serif font-bold text-lg mt-2.5">{pkg.title}</h4>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed ${
                          pkg.featured ? 'text-white/75' : 'text-[#0F2347]/65'
                        }`}
                      >
                        {pkg.desc}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-current/10 space-y-3">
                      <div className="font-serif text-lg font-bold text-[#C59B38]">{pkg.price}</div>
                      <button
                        type="button"
                        onClick={() =>
                          openTicketModal(pkg.bookingLabel, 'องค์กรเอกชน (In-house Training)')
                        }
                        className={`w-full py-2.5 rounded-xl text-xs font-bold transition ${
                          pkg.featured
                            ? 'bg-[#C59B38] text-[#0B1D3A] hover:brightness-105'
                            : 'bg-[#0F2347] text-white hover:bg-[#0B1D3A]'
                        }`}
                      >
                        ขอใบเสนอราคา
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Direct Contact Bar */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#0F2347]">
              <strong>สอบถามตารางอบรม / ขอใบเสนอราคาด่วน:</strong> LINE OA{' '}
              <span className="font-bold text-[#C59B38]">{CONTACT_INFO.lineOA}</span> • โทร{' '}
              <span className="font-bold">{CONTACT_INFO.tel}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={CONTACT_INFO.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-emerald-700 transition"
              >
                <MessageCircle size={14} /> แชท LINE {CONTACT_INFO.lineOA}
              </a>
              <a
                href={`tel:${CONTACT_INFO.tel.replace(/-/g, '')}`}
                className="px-4 py-2 rounded-xl bg-[#0F2347] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#0B1D3A] transition"
              >
                <Phone size={14} /> โทร {CONTACT_INFO.tel}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <h3 className="text-[#0F2347]/40 font-bold uppercase tracking-[0.3em] text-xs">
            Trusted By 100+ Organizations &amp; Professional Facilitators
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            {[
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/Thai_Red_Cross_Society_Logo_(2022).svg',
                alt: 'Thai Red Cross Society',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/Universal_Robina-Logo.wine.png',
                alt: 'Universal Robina Corporation',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/SWU.png',
                alt: 'Srinakharinwirot University',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/sook.png',
                alt: 'Sook',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/obec.go.th.png',
                alt: 'สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน (OBEC)',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/oncb.go.th.png',
                alt: 'สำนักงาน ป.ป.ส. (ONCB)',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/central%20food%20retail%20(CFR).png',
                alt: 'Central Food Retail',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/Airports_of_Thailand_Logo.svg.png',
                alt: 'Airports of Thailand (AOT)',
              },
              {
                src: 'https://assets.capvisionpartner.com/media/clients%20logo/tistr.or.th.svg',
                alt: 'สถาบันวิจัยวิทยาศาสตร์และเทคโนโลยีแห่งประเทศไทย (TISTR)',
              },
            ].map((logo, i) => (
              <div key={i} className="h-10 md:h-12 w-auto flex items-center justify-center">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-full w-auto object-contain max-w-[120px]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instant Quotation / Enrollment Ticket Modal */}
      {ticketModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D3A]/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-[28px] max-w-lg w-full overflow-hidden shadow-2xl border border-[#0F2347]/10 my-8">
            <div className="bg-[#0F2347] text-white p-6 relative">
              <button
                type="button"
                onClick={() => setTicketModalOpen(false)}
                aria-label="ปิดหน้าต่าง"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
              >
                <X size={16} />
              </button>
              <span className="text-xs font-bold text-[#C59B38] uppercase tracking-wider">
                FA-OS Portal • CAP Vision Institute
              </span>
              <h3 className="font-serif text-xl font-bold mt-1">
                สร้างใบสรุปคำขอ / ขอใบเสนอราคา
              </h3>
            </div>

            {!generatedTicket ? (
              <form onSubmit={handleCreateTicket} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#0F2347] mb-1">
                    รายการ / หลักสูตรที่สนใจ
                  </label>
                  <input
                    type="text"
                    required
                    value={selectedProgram}
                    onChange={(e) => setSelectedProgram(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm text-[#0F2347] font-medium focus:outline-none focus:border-[#C59B38]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#0F2347] mb-1">
                      ชื่อ - นามสกุล *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="ระบุชื่อของคุณ"
                      className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0F2347] mb-1">
                      เบอร์โทร / LINE ID *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactChannel}
                      onChange={(e) => setContactChannel(e.target.value)}
                      placeholder="08X-XXX-XXXX"
                      className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F2347] mb-1">ประเภทผู้เรียน</label>
                  <select
                    value={learnerType}
                    onChange={(e) => setLearnerType(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                  >
                    <option value="บุคคลทั่วไป (Public Workshop / 1:1)">
                      บุคคลทั่วไป (Public Workshop / 1:1 Coaching)
                    </option>
                    <option value="องค์กรเอกชน (In-house Training)">
                      องค์กรเอกชน (ขอใบเสนอราคา In-house Training)
                    </option>
                    <option value="หน่วยงานภาครัฐ / สถาบันการศึกษา">
                      หน่วยงานภาครัฐ / สถาบันการศึกษา
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F2347] mb-1">
                    เป้าหมายหรือจำนวนผู้เข้าอบรมเพิ่มเติม
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="เช่น จำนวนผู้เข้าอบรม ช่วงเวลาที่สะดวก..."
                    className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#C59B38] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#C59B38] hover:brightness-105 text-[#0B1D3A] font-bold py-3 rounded-xl shadow-md transition"
                >
                  ยืนยันข้อมูล &amp; สร้างใบสรุปคำขอ
                </button>
              </form>
            ) : (
              <div className="p-6 space-y-4 bg-[#F8FAFC]">
                <div className="bg-white border-2 border-[#C59B38] rounded-2xl p-5 space-y-2 shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#0F2347]/10 pb-2">
                    <span className="text-xs font-bold text-[#C59B38]">FA-OS REGISTRATION TICKET</span>
                    <span className="text-xs font-mono text-[#0F2347]/50">{generatedTicket.id}</span>
                  </div>
                  <p className="text-sm text-[#0F2347] whitespace-pre-line leading-relaxed">
                    {generatedTicket.summary}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyTicket}
                    className="flex-1 bg-[#0F2347] hover:bg-[#0B1D3A] text-white text-xs font-bold py-3 rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} className="text-[#C59B38]" />}
                    {copied ? 'คัดลอกแล้ว!' : `คัดลอกส่ง LINE ${CONTACT_INFO.lineOA}`}
                  </button>
                  <a
                    href={CONTACT_INFO.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle size={14} /> เปิด LINE {CONTACT_INFO.lineOA}
                  </a>
                </div>
                <a
                  href={`tel:${CONTACT_INFO.tel.replace(/-/g, '')}`}
                  className="w-full bg-white border border-[#0F2347]/15 text-[#0F2347] text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#0F2347]/5 transition"
                >
                  <Phone size={14} /> โทรปรึกษาทีมงาน {CONTACT_INFO.tel}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
