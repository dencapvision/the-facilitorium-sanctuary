'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  Zap,
  Target,
  PauseCircle,
  Wind,
  Filter,
  Play,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export interface QuickStartTechnique {
  id: string;
  title: string;
  thaiTitle: string;
  badge: string;
  durationSeconds?: number;
  summary: string;
  steps: string[];
  scriptExample: string;
  proTip: string;
}

export const QUICK_START_TECHNIQUES: QuickStartTechnique[] = [
  {
    id: '10-second-hook',
    title: '10-Second Hook',
    thaiTitle: 'ตรึงสายตาและใจผู้ฟังใน 10 วินาทีแรก',
    badge: 'Stage Opener',
    durationSeconds: 10,
    summary:
      'อย่าเริ่มด้วยการแนะนำตัวแบบเดิมๆ ให้เปิดด้วยคำถามที่แทงใจ ตัวเลขที่น่าตกใจ หรือภาพเหตุการณ์จริง เพื่อหยุดความวอกแวกและดึงคลื่นความสนใจทั้งห้องมาที่จุดเดียว',
    steps: [
      'สบตาผู้ฟัง 3 โซน (ซ้าย-กลาง-ขวา) นิ่งๆ 2 วินาทีก่อนเปล่งเสียงคำแรก',
      'ยิง Hook 1 ประโยคสั้นๆ ที่เชื่อมโยงกับ Pain Point ของห้องทันที (ไม่เกิน 10 วินาที)',
      'เว้นจังหวะเงียบ 2 วินาทีให้คำถามทำงานในหัวผู้ฟัง แล้วค่อยเชื่อมเข้าสู่ตัวตนและเป้าหมายของคุณ',
    ],
    scriptExample:
      '“เคยไหมครับ… เตรียมสไลด์มาอย่างดี 30 หน้า แต่พอพูดไป 3 นาที คนฟังกลับก้มหน้าดูมือถือ?”',
    proTip:
      'ใช้โทนเสียงต่ำลงเล็กน้อยและชัดถ้อยชัดคำใน 10 วินาทีแรก จะสร้าง Aura ของความน่าเชื่อถือได้ทันที',
  },
  {
    id: 'shift-focus-rule',
    title: 'Shift Focus Rule',
    thaiTitle: 'กฎเปลี่ยนโฟกัส: จาก “ฉันจะพูดอะไร” สู่ “เขาจะได้อะไร”',
    badge: 'Mindset Shift',
    summary:
      'ความประหม่าเกิดจากการโฟกัสที่ภาพลักษณ์ของตัวเองมากเกินไป เมื่อย้ายเข็มทิศความคิดไปที่ความสุขและการเติบโตของผู้ฟัง ความกลัวจะแปรเปลี่ยนเป็นพลังแห่งการให้',
    steps: [
      'สังเกตสัญญาณประหม่า (ใจเต้นเร็ว มือเย็น) แล้วรับรู้อย่างอ่อนโยนว่า “ร่างกายกำลังเตรียมพลังงานให้ฉัน”',
      'ถามตัวเอง 1 คำถามก่อนก้าวขึ้นเวที: “วันนี้คนในห้องนี้กำลังแบกปัญหาอะไรอยู่?”',
      'เปลี่ยนคำพูดในใจจาก “ฉันต้องทำให้ดี” เป็น “ฉันมาเพื่อช่วยส่งมอบเครื่องมือนี้ให้พวกเขา”',
    ],
    scriptExample:
      'Self-Talk ก่อนขึ้นเวที: “ฉันไม่ใช่ศูนย์กลางของเวทีนี้ แต่การเปลี่ยนแปลงของผู้ฟังคือเหตุผลที่ฉันยืนอยู่ตรงนี้”',
    proTip:
      'เลือกใบหน้าผู้ฟังที่พยักหน้าหรือยิ้มให้คุณ 2–3 คนในห้องเป็น “สมอพลังงาน” ในช่วง 2 นาทีแรก',
  },
  {
    id: 'noble-silence',
    title: '3-Step Noble Silence',
    thaiTitle: 'ศิลปะแห่งความเงียบอันทรงพลัง 3 จังหวะ',
    badge: 'Stage Presence',
    durationSeconds: 6,
    summary:
      'ความเงียบไม่ใช่ความผิดพลาด แต่คือเครื่องหมายวรรคตอนที่แพงที่สุดของวิทยากรระดับ Master ใช้หยุดห้องที่วุ่นวายหรือเน้นประโยคสำคัญให้ก้องในใจผู้ฟัง',
    steps: [
      'จังหวะที่ 1 (Pause): หยุดพูดทันทีหลังจบประโยคสำคัญ หรือเมื่อห้องเริ่มมีเสียงคุยแทรก',
      'จังหวะที่ 2 (Hold & Scan): นับ 1-2-3 ในใจช้าๆ พร้อมสบตาผู้ฟังอย่างสงบและอบอุ่น (ห้ามก้มหน้าหรือดูสคริปต์)',
      'จังหวะที่ 3 (Drop): ลดระดับเสียงลง 15% แล้วพูดประโยคสรุปสั้นๆ ห้องทั้งห้องจะเงียบฟังคุณโดยอัตโนมัติ',
    ],
    scriptExample:
      '“เครื่องมือที่ดีที่สุด… [เงียบ 3 วินาที + สบตา] …ไม่ใช่สไลด์ที่สวยที่สุด แต่คือคำถามที่ทำให้เขาตอบตัวเองได้”',
    proTip:
      'ฝึกนับ 1,001 - 1,002 - 1,003 ในใจ เพื่อให้ความเงียบพอดี ไม่สั้นเกินไปจนดูรีบ และไม่นานจนอึดอัด',
  },
  {
    id: 'brainwave-reset',
    title: 'Brainwave Reset 3-Breath',
    thaiTitle: 'รีเซ็ตคลื่นสมองด้วยลมหายใจ 3 รอบ (Alpha State)',
    badge: 'State Mastery',
    durationSeconds: 18,
    summary:
      'ปรับคลื่นสมองจาก Beta ที่ตึงเครียดให้เข้าสู่ Alpha State ที่นิ่ง ลื่นไหล และมีสติรู้ตัวใน 18 วินาที เหมาะสำหรับทั้งก่อนขึ้นเวทีและนำผู้เรียนเข้าสู่สมาธิ',
    steps: [
      'หายใจเข้าลึก 4 วินาที: รับรู้ลมหายใจขยายหน้าท้อง ปล่อยไหล่ทั้งสองข้างลง',
      'กลั้นเบาๆ 2 วินาที: ยิ้มมุมปากเล็กน้อย เพื่อส่งสัญญาณปลอดภัยให้ระบบประสาท',
      'หายใจออกยาว 6 วินาที: ปล่อยความคาดหวังและความกังวลทั้งหมดออกไป (ทำซ้ำ 3 รอบ)',
    ],
    scriptExample:
      'นำห้อง: “ขอเชิญทุกท่านวางปากกา… หายใจเข้าลึกๆ 4 วินาที… ค้างไว้สักครู่… แล้วค่อยๆ ผ่อนออกยาวๆ ครับ”',
    proTip:
      'การหายใจออกยาวกว่าหายใจเข้าจะกระตุ้นเส้นประสาท Vagus Nerve ทำให้ชีพจรช้าลงและเสียงนิ่งกังวานขึ้นทันตา',
  },
  {
    id: 'funnel-questioning',
    title: 'Funnel Questioning',
    thaiTitle: 'ศิลปะการตั้งคำถามแบบกรวย 3 ระดับ',
    badge: 'Facilitation Core',
    summary:
      'ดึง Insight จากผู้ฟังโดยไม่ต้องยัดเยียดคำตอบ เริ่มจากคำถามเปิดกว้างที่ทุกคนตอบได้ ค่อยๆ บีบสู่ประสบการณ์ตรง และปิดด้วยคำถามสร้าง Action ส่วนบุคคล',
    steps: [
      'ปากกรวย (Open - Broad): ถามภาพรวมที่ปลอดภัย เช่น “เมื่อนึกถึงคำว่าผู้นำ คุณนึกถึงภาพอะไร?”',
      'กลางกรวย (Explore - Specific): เจาะเหตุการณ์จริง เช่น “มีเหตุการณ์ไหนในทีมที่ทำให้คุณเห็นภาพนั้นชัดที่สุด?”',
      'ปลายกรวย (Commit - Action): ปิดด้วยพันธสัญญา เช่น “พรุ่งนี้เช้า สิ่งแรกที่คุณจะลองทำต่างออกไปคืออะไร?”',
    ],
    scriptExample:
      '“อะไรคือความท้าทายที่สุดของการสื่อสารในทีมคุณตอนนี้? → แล้วเหตุการณ์ล่าสุดเกิดขึ้นเมื่อไหร่? → ถ้าแก้ได้ 1 อย่างสัปดาห์นี้ คุณจะเริ่มที่จุดไหน?”',
    proTip:
      'เมื่อถามแล้ว “รอ” อย่างน้อย 5 วินาที อย่าเพิ่งรีบตอบแทนผู้เรียน เพราะคำตอบที่ดีที่สุดมักมาหลังความเงียบ',
  },
];

interface QuickStartModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTechniqueId?: string;
  onOpenCompass?: () => void;
}

export const QuickStartModal: React.FC<QuickStartModalProps> = ({
  isOpen,
  onClose,
  initialTechniqueId,
  onOpenCompass,
}) => {
  const [activeId, setActiveId] = useState<string>(
    initialTechniqueId || QUICK_START_TECHNIQUES[0].id
  );
  const [completedSteps, setCompletedSteps] = useState<Record<string, number[]>>({});
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(10);

  const activeTech =
    QUICK_START_TECHNIQUES.find((t) => t.id === activeId) || QUICK_START_TECHNIQUES[0];

  useEffect(() => {
    if (initialTechniqueId) {
      setActiveId(initialTechniqueId);
    }
  }, [initialTechniqueId]);

  useEffect(() => {
    setTimerRunning(false);
    setSecondsLeft(activeTech.durationSeconds || 10);
  }, [activeTech.id, activeTech.durationSeconds]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  if (!isOpen) return null;

  const toggleStep = (techId: string, stepIndex: number) => {
    setCompletedSteps((prev) => {
      const current = prev[techId] || [];
      const exists = current.includes(stepIndex);
      return {
        ...prev,
        [techId]: exists
          ? current.filter((i) => i !== stepIndex)
          : [...current, stepIndex],
      };
    });
  };

  const getIcon = (id: string) => {
    switch (id) {
      case '10-second-hook':
        return <Zap className="w-4 h-4" />;
      case 'shift-focus-rule':
        return <Target className="w-4 h-4" />;
      case 'noble-silence':
        return <PauseCircle className="w-4 h-4" />;
      case 'brainwave-reset':
        return <Wind className="w-4 h-4" />;
      case 'funnel-questioning':
      default:
        return <Filter className="w-4 h-4" />;
    }
  };

  const checkedList = completedSteps[activeTech.id] || [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1D3A]/75 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickstart-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#F8FAFC] text-[#0B1D3A] shadow-2xl border border-[#C59B38]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-8 py-5 bg-[#0B1D3A] text-white rounded-t-[28px] border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/20 text-[#C59B38] text-[11px] font-bold tracking-widest uppercase mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Free Experience · 5 Actionable Techniques
            </div>
            <h2
              id="quickstart-modal-title"
              className="text-xl md:text-2xl font-serif font-bold tracking-tight"
            >
              Quick-Start Facilitation Lab
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quick-Start Modal"
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* 5 Technique Pills */}
          <div className="flex flex-wrap gap-2">
            {QUICK_START_TECHNIQUES.map((tech, idx) => {
              const isActive = tech.id === activeTech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => setActiveId(tech.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#0B1D3A] text-[#C59B38] shadow-md ring-2 ring-[#C59B38]/50'
                      : 'bg-white text-[#0B1D3A]/75 border border-slate-200 hover:border-[#C59B38]/60 hover:text-[#0B1D3A]'
                  }`}
                >
                  <span className="opacity-70">{idx + 1}.</span>
                  {getIcon(tech.id)}
                  <span>{tech.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Technique Card */}
          <div className="rounded-[28px] bg-white p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold uppercase tracking-wider">
                  {activeTech.badge}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1D3A]">
                  {activeTech.title}
                </h3>
                <p className="text-base font-medium text-[#0F2347]/80">
                  {activeTech.thaiTitle}
                </p>
              </div>

              {activeTech.durationSeconds && (
                <div className="shrink-0 rounded-2xl bg-[#0B1D3A] text-white p-4 flex items-center gap-4 border border-[#C59B38]/30">
                  <div className="text-center min-w-[60px]">
                    <div className="text-2xl font-serif font-bold text-[#C59B38] tabular-nums">
                      {secondsLeft}s
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-white/60">
                      Practice
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (secondsLeft === 0) {
                          setSecondsLeft(activeTech.durationSeconds || 10);
                        }
                        setTimerRunning((r) => !r);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-110 transition"
                    >
                      <Play className="w-3.5 h-3.5" />
                      {timerRunning ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Start'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setSecondsLeft(activeTech.durationSeconds || 10);
                      }}
                      aria-label="Reset timer"
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <p className="text-sm md:text-base text-[#0B1D3A]/80 leading-relaxed font-sans">
              {activeTech.summary}
            </p>

            {/* Interactive Steps Checklist */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#0B1D3A]/60">
                  3 ขั้นตอนลงมือทำทันที (คลิกเพื่อเช็กความพร้อม)
                </h4>
                <span className="text-xs font-bold text-[#C59B38]">
                  {checkedList.length}/{activeTech.steps.length} พร้อมใช้
                </span>
              </div>
              <div className="space-y-2.5">
                {activeTech.steps.map((step, i) => {
                  const isDone = checkedList.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleStep(activeTech.id, i)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                        isDone
                          ? 'bg-emerald-50/70 border-emerald-200 text-[#0B1D3A]'
                          : 'bg-[#F8FAFC] border-slate-200 hover:border-[#C59B38]/60 text-[#0B1D3A]/85'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 mt-0.5 transition-colors ${
                          isDone ? 'text-emerald-600' : 'text-slate-300'
                        }`}
                      />
                      <span className="text-sm leading-relaxed">{step}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Script & Pro Tip */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#0F2347] text-white p-5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#C59B38]">
                  ตัวอย่างประโยคใช้จริง (Script)
                </div>
                <p className="text-sm leading-relaxed text-white/90">
                  {activeTech.scriptExample}
                </p>
              </div>
              <div className="rounded-2xl bg-[#C59B38]/10 border border-[#C59B38]/30 p-5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#9A7520]">
                  Kru Den Master Tip
                </div>
                <p className="text-sm leading-relaxed text-[#0B1D3A]/85">
                  {activeTech.proTip}
                </p>
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#0B1D3A]/60">
              อยากรู้ว่าทักษะของคุณเหมาะกับ Academy ระดับไหนใน 5 Levels?
            </p>
            <div className="flex items-center gap-3">
              {onOpenCompass && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCompass();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-105 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  ทำแบบประเมินเข็มทิศ 5 Levels
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-[#0B1D3A] text-white text-xs font-bold hover:bg-[#0F2347] transition"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
