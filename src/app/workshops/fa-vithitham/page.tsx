'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FaVithithamDetails } from '@/components/workshops/FaVithithamDetails';
import { FaVithithamR2Poster } from '@/components/workshops/FaVithithamR2Poster';
import { FaVithithamGen1Gallery } from '@/components/workshops/FaVithithamGen1Gallery';
import { FaVithithamGen1Reviews } from '@/components/workshops/FaVithithamGen1Reviews';
import {
  Sparkles,
  Calendar,
  Users,
  CheckCircle2,
  QrCode,
  Copy,
  Check,
  MessageCircle,
  Phone,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';

const SOURCE_OPTIONS = [
  'Facebook',
  'LINE OA',
  'TikTok',
  'เพื่อน/คนรู้จักแนะนำ',
  'เว็บไซต์ The Facilitorium',
  'อื่นๆ',
];

export default function FaVithithamWorkshopPage() {
  const [remainingSeats, setRemainingSeats] = useState<number | null>(null);
  const [registeredCount, setRegisteredCount] = useState<number>(0);
  const [maxSeats, setMaxSeats] = useState<number>(20);

  // Form fields (7 required)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nickname, setNickname] = useState('');
  const [lineId, setLineId] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('');
  const [source, setSource] = useState('Facebook');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Payment step state
  const [step, setStep] = useState<'form' | 'payment'>('form');
  const [registrationCode, setRegistrationCode] = useState<string | null>(null);
  const [seatNumber, setSeatNumber] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchSeats = async () => {
    try {
      const res = await fetch('/api/workshops/register?slug=fa-vithitham-r2');
      if (!res.ok) return;
      const data = await res.json();
      setRemainingSeats(data.remainingSeats ?? 20);
      setRegisteredCount(data.registeredCount ?? 0);
      setMaxSeats(data.maxSeats ?? 20);
    } catch {
      // Non-blocking fallback
    }
  };

  useEffect(() => {
    fetchSeats();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/workshops/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workshopSlug: 'fa-vithitham-r2',
          workshopTitle: 'Fa วิถีธรรม รุ่น 2 (27 ก.พ. 2570)',
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          nickname: nickname.trim(),
          lineId: lineId.trim(),
          phone: phone.trim(),
          goal: goal.trim(),
          source,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'ไม่สามารถส่งใบสมัครได้ กรุณาลองใหม่อีกครั้ง');
      }
      setRegistrationCode(data.registrationCode);
      setSeatNumber(data.seatNumber);
      setRemainingSeats(data.remainingSeats);
      setStep('payment');
      const el = document.getElementById('workshop-register-form');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการลงทะเบียน');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyPaymentDetails = async () => {
    const code = registrationCode || 'FA-VT-PREVIEW';
    const text = [
      `แจ้งโอนค่าลงทะเบียน Workshop "Fa วิถีธรรม" (รุ่น 2 • 27 ก.พ. 2570)`,
      `รหัสใบสมัคร: ${code}`,
      firstName ? `ชื่อ-สกุล: ${firstName} ${lastName} (${nickname})` : '',
      phone ? `เบอร์โทร: ${phone} | LINE: ${lineId}` : '',
      `ยอดชำระ: 999 บาท (บัญชี: อนุสรณ์ หนองนา)`,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore
    }
  };

  const isFull = remainingSeats !== null && remainingSeats <= 0;

  return (
    <main className="min-h-screen bg-[#F8FAFC] relative overflow-hidden">
      <div className="fixed inset-0 sanctuary-grain z-0 opacity-[0.03] pointer-events-none"></div>

      <Navbar />

      <div className="pt-24 pb-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto space-y-12">
          <Link
            href="/lms"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2347]/65 hover:text-[#C59B38] transition"
          >
            <ArrowLeft size={14} /> กลับไปหน้าหลักสูตรทั้งหมด (Academy)
          </Link>

          {/* Hero Section: Poster + Key Details */}
          <section className="bg-[#0B1D3A] text-white rounded-[28px] border border-[#C59B38]/30 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Official Poster */}
              <div className="lg:col-span-5 bg-[#0F2347] flex items-center justify-center p-6 sm:p-8">
                <FaVithithamR2Poster />
              </div>

              {/* Hero Copy */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C59B38]/20 border border-[#C59B38]/40 text-[#C59B38] text-[11px] font-bold uppercase tracking-wider">
                      <Sparkles size={13} /> THE ART OF MINDFUL SPACE HOLDING • รุ่น 2
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                      <Users size={13} />
                      {remainingSeats !== null
                        ? `เหลือ ${remainingSeats} / ${maxSeats} ที่นั่ง`
                        : 'จำกัดเพียง 20 ท่าน'}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-serif font-black leading-tight">
                    <span className="text-[#C59B38]">Fa วิถีธรรม</span> <br />
                    <span className="text-xl sm:text-2xl font-bold text-white/95 block mt-1">
                      ศิลปะการนำพาผู้คนด้วยสติ ความสงบ และพื้นที่ปลอดภัย
                    </span>
                  </h1>

                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    อีกหนึ่งมิติของการออกแบบและนำพาการเรียนรู้ ที่ช่วยให้ทั้ง วิทยากร ผู้ช่วยวิทยากร และทีมงานสนับสนุน ได้ร่วมกันสร้าง “พื้นที่ บรรยากาศ และประสบการณ์ที่ดี” ให้กับผู้คนได้อย่างมี อารยะ ทันสมัย และเป็นสากล — เป็นรากฐานแนวคิดสำคัญของ The Facilitorium (โรงเรียนวิทยากร) ก่อนต่อยอดสู่เส้นทาง Fa 5 ระดับ อย่างสมบูรณ์
                  </p>

                  <blockquote className="p-4 rounded-2xl bg-white/5 border-l-4 border-[#C59B38] text-sm italic text-white/90 leading-relaxed">
                    &ldquo;สภาวะสำคัญกว่าความรู้ แค่นิ่งดูก็รู้เอง — ผู้นำกระบวนการที่สงบเย็น
                    คือพื้นที่ปฏิบัติธรรมที่ดีที่สุดของผู้ร่วมงาน&rdquo;
                  </blockquote>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                      <Calendar className="text-[#C59B38] shrink-0" size={20} />
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-white/55">
                          วันจัดอบรม &amp; สถานที่
                        </div>
                        <div className="text-sm font-bold">รุ่น 2 • วันเสาร์ที่ 27 กุมภาพันธ์ 2570 (09.00–16.00 น.)</div>
                        <div className="text-[11px] text-white/75 mt-0.5">
                          HOW - House Of Wisdom ม.ธรรมศาสตร์ ศูนย์รังสิต
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                      <HeartHandshake className="text-[#C59B38] shrink-0" size={20} />
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-white/55">
                          ค่าลงทะเบียน (รับจำนวนจำกัด 20 ท่าน)
                        </div>
                        <div className="text-xl font-serif font-bold text-[#C59B38]">999 บาท</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-white/80">
                    <span className="text-[#C59B38] font-bold block">วิทยากรผู้นำกระบวนการ</span>
                    ครูเด่น มาสเตอร์ฟา (อนุสรณ์ หนองนา) ผู้อำนวยการสถาบัน CAP Vision Institute
                  </div>
                  <a
                    href="#workshop-register-form"
                    className="px-6 py-3.5 rounded-2xl bg-[#C59B38] text-[#0B1D3A] font-bold text-sm hover:brightness-105 transition text-center shrink-0"
                  >
                    ลงทะเบียนสำรองที่นั่งเลย
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Details + Registration / QR Payment */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 6 Cols: Audience & Practices */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-[28px] border border-[#0F2347]/10 p-6 sm:p-8 shadow-sm space-y-4">
                <h2 className="font-serif font-bold text-2xl text-[#0F2347]">
                  หลักสูตรนี้เหมาะสำหรับ
                </h2>
                <ul className="space-y-3 text-sm text-[#0F2347]/80">
                  {[
                    'วิทยากร กระบวนกร โค้ช และผู้สอนที่ต้องการยกระดับ "สภาวะภายใน" ให้สงบเย็นและทรงพลัง',
                    'ผู้นำองค์กร ผู้บริหาร และหัวหน้าทีมที่ต้องการสื่อสารและนำการประชุมด้วยความนิ่งและสติ',
                    'นักสื่อสารและผู้ทำงานด้านการพัฒนาคน ที่อยากเชื่อมโยงจิตวิทยาการเรียนรู้เข้ากับวิถีธรรม',
                    'ผู้ที่ต้องการพื้นที่ฝึกปฏิบัติจริง (Experiential Practice) เพื่อความมั่นคงทางใจในการอยู่ต่อหน้าผู้คน',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={18} className="text-[#C59B38] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-[28px] border border-[#0F2347]/10 p-6 sm:p-8 shadow-sm space-y-4">
                <h2 className="font-serif font-bold text-2xl text-[#0F2347]">
                  สิ่งที่จะได้ฝึกปฏิบัติจริงในคลาส
                </h2>
                <ul className="space-y-3 text-sm text-[#0F2347]/80">
                  {[
                    'ฝึกปรับสภาวะภายใน (Inner State & Brainwave Reset) ก่อนจับไมค์และระหว่างนำกระบวนการ',
                    'ศิลปะการ "นิ่งดู" และรับฟังอย่างลึกซึ้ง (Deep Listening & Noble Silence) เพื่ออ่านจังหวะผู้เรียน',
                    'การใช้สติและเมตตาเปลี่ยนสถานการณ์ตึงเครียดหรือผู้เรียนที่ท้าทายให้เป็นพื้นที่ปลอดภัย',
                    'ตกผลึกแนวทาง "Fa วิถีธรรม" เพื่อนำไปใช้ในห้องอบรม การโค้ช และชีวิตประจำวัน',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0F2347] text-white rounded-[28px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs space-y-1">
                  <div className="font-bold text-[#C59B38]">สอบถามรายละเอียดเพิ่มเติม</div>
                  <div className="text-white/80">LINE OA: @denmasterfa • โทร: 093-223-5919</div>
                </div>
                <div className="flex gap-2.5">
                  <a
                    href="https://lin.ee/XX4vjyZ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
                  >
                    <MessageCircle size={14} /> LINE OA
                  </a>
                  <a
                    href="tel:0932235919"
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
                  >
                    <Phone size={14} /> 093-223-5919
                  </a>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Registration Form & QR Payment */}
            <div
              id="workshop-register-form"
              className="lg:col-span-6 scroll-mt-24 bg-white rounded-[28px] border-2 border-[#C59B38]/40 shadow-xl overflow-hidden"
            >
              {/* Step Switcher Header */}
              <div className="bg-[#0F2347] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C59B38]">
                    Fa วิถีธรรม รุ่น 2 • 27 ก.พ. 2570 • {registeredCount}/{maxSeats} ท่าน
                  </span>
                  <h2 className="font-serif text-xl font-bold mt-0.5">
                    {step === 'form'
                      ? 'กรอกข้อมูลลงทะเบียนเข้าร่วมอบรม'
                      : 'ชำระค่าลงทะเบียนผ่าน PromptPay QR'}
                  </h2>
                </div>
                <div className="inline-flex bg-white/10 p-1 rounded-xl text-xs font-bold self-start">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      step === 'form' ? 'bg-[#C59B38] text-[#0B1D3A]' : 'text-white/75'
                    }`}
                  >
                    1. ลงทะเบียน
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('payment')}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      step === 'payment' ? 'bg-[#C59B38] text-[#0B1D3A]' : 'text-white/75'
                    }`}
                  >
                    2. ชำระเงิน QR
                  </button>
                </div>
              </div>

              {step === 'form' ? (
                <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0F2347] mb-1">
                        1. ชื่อ *
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="ระบุชื่อจริง"
                        className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F2347] mb-1">
                        2. สกุล *
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="ระบุนามสกุล"
                        className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0F2347] mb-1">
                        3. ชื่อเล่น *
                      </label>
                      <input
                        type="text"
                        required
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="ชื่อเล่น"
                        className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F2347] mb-1">
                        4. ID Line *
                      </label>
                      <input
                        type="text"
                        required
                        value={lineId}
                        onChange={(e) => setLineId(e.target.value)}
                        placeholder="เช่น @denmasterfa"
                        className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F2347] mb-1">
                        5. เบอร์โทร *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="08X-XXX-XXXX"
                        className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F2347] mb-1">
                      6. เป้าหมายในการเข้าร่วมอบรมครั้งนี้ *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="สิ่งที่อยากพัฒนาหรือคาดหวังจากการเข้าร่วมรุ่นพิเศษนี้..."
                      className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#C59B38] resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F2347] mb-1">
                      7. ท่านทราบข่าวการอบรมจากที่ใด *
                    </label>
                    <select
                      required
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                    >
                      {SOURCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || isFull}
                    className="w-full py-4 rounded-2xl bg-[#C59B38] hover:brightness-105 text-[#0B1D3A] font-bold text-sm shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> กำลังบันทึกข้อมูลและแจ้งทีมงาน...
                      </>
                    ) : isFull ? (
                      'ขออภัย ที่นั่งเต็มแล้ว (20/20)'
                    ) : (
                      <>
                        <ShieldCheck size={18} /> ยืนยันลงทะเบียน &amp; รับ QR ชำระเงิน (999 บาท)
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="p-6 sm:p-8 space-y-6">
                  {registrationCode ? (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>ลงทะเบียนสำเร็จ! กรุณาชำระเงินเพื่อยืนยันสิทธิ์</span>
                        <span className="font-mono bg-white px-2.5 py-0.5 rounded-md border border-emerald-200">
                          {registrationCode}
                        </span>
                      </div>
                      {seatNumber && (
                        <p className="text-xs text-emerald-700">
                          ลำดับที่นั่งของคุณ: #{seatNumber} / {maxSeats} ท่าน
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-[#C59B38]/10 border border-[#C59B38]/30 text-xs text-[#0F2347]">
                      กรุณากรอกฟอร์มในแท็บ <strong>1. ลงทะเบียน</strong> ก่อนหรือหลังสแกน QR เพื่อให้ระบบออกรหัสใบสมัครให้คุณ
                    </div>
                  )}

                  <div className="bg-[#F8FAFC] border border-[#0F2347]/10 rounded-3xl p-6 text-center space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2347]">
                      <QrCode size={16} className="text-[#C59B38]" /> PromptPay QR Code (999 บาท)
                    </div>
                    <div className="flex justify-center">
                      <img
                        src="/images/promptpay-qr-den.jpg"
                        alt="PromptPay QR Code อนุสรณ์ หนองนา 999 บาท"
                        className="w-60 h-auto rounded-2xl border-2 border-[#C59B38]/40 shadow-md bg-white p-2"
                      />
                    </div>
                    <div className="space-y-1 text-sm text-[#0F2347]">
                      <div className="font-bold">ชื่อบัญชี: อนุสรณ์ หนองนา</div>
                      <div className="text-xl font-serif font-black text-[#C59B38]">
                        ยอดชำระ: 999 บาท
                      </div>
                      {registrationCode && (
                        <div className="text-xs font-mono text-[#0F2347]/65">
                          รหัสใบสมัคร: {registrationCode}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href="https://lin.ee/XX4vjyZ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={18} />
                      จ่ายเงินแล้ว ส่งหลักฐานการชำระค่าบริการ (LINE OA)
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyPaymentDetails}
                      className="w-full py-3 px-4 rounded-xl bg-[#0F2347]/5 hover:bg-[#0F2347]/10 text-[#0F2347] font-bold text-xs transition flex items-center justify-center gap-1.5"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? 'คัดลอกรายละเอียดแล้ว!' : 'คัดลอกรหัสใบสมัครและข้อมูลแจ้งโอน'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cohort 1 Real Photo Gallery (13 Photos) */}
          <FaVithithamGen1Gallery />

          {/* Cohort 1 Participant Reviews (6 Voices) */}
          <FaVithithamGen1Reviews />

          {/* Interactive 6-Section Workshop Details */}
          <FaVithithamDetails
            onRegisterClick={() => {
              document
                .getElementById('workshop-register-form')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />
        </div>
      </div>

      <Footer />
    </main>
  );
}
