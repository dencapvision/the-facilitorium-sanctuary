'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  X,
  Compass,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Award,
  Layers,
} from 'lucide-react';
import { LEVELS_DATA, AcademyLevel } from '@/constants/levels';
import { LevelKey } from '@/types';

interface QuizOption {
  label: string;
  sublabel: string;
  scores: Record<LevelKey, number>;
}

interface QuizStep {
  stepNumber: number;
  question: string;
  subtitle: string;
  options: QuizOption[];
}

const QUIZ_STEPS: QuizStep[] = [
  {
    stepNumber: 1,
    question: 'ปัจจุบันบทบาทและเวทีที่คุณต้องสื่อสารบ่อยที่สุดคือแบบไหน?',
    subtitle: 'เลือกข้อที่ตรงกับตัวคุณในตอนนี้มากที่สุด',
    options: [
      {
        label: 'ผู้เริ่มต้น / คนทำงานที่มักประหม่าเมื่อต้องพูดหน้าห้อง',
        sublabel: 'อยากพูดให้มั่นใจ เรียบเรียงความคิดเป็นระบบ และไม่ตื่นเวที',
        scores: { L1: 3, L2: 1, L3: 0, L4: 0, L5: 0 },
      },
      {
        label: 'พนักงานขาย / เจ้าของธุรกิจ / หัวหน้าโครงการที่ต้อง Pitch งาน',
        sublabel: 'ต้องนำเสนองาน ขายไอเดีย ปิดดีล และสร้างเครือข่ายทางธุรกิจ',
        scores: { L1: 1, L2: 3, L3: 1, L4: 0, L5: 0 },
      },
      {
        label: 'พิธีกรอีเวนต์ / ผู้ดำเนินรายการเสวนา / วิทยากรในองค์กร',
        sublabel: 'ต้องคุมจังหวะเวที ดำเนินรายการ และเชื่อมโยงผู้พูดกับผู้ฟัง',
        scores: { L1: 0, L2: 1, L3: 3, L4: 1, L5: 0 },
      },
      {
        label: 'โค้ช / ที่ปรึกษา / วิทยากรอาชีพ / KOL ที่อยากปั้นแบรนด์',
        sublabel: 'มีองค์ความรู้แล้ว แต่อยากมี Signature Talk, หลักสูตร และ Rate Card',
        scores: { L1: 0, L2: 0, L3: 1, L4: 3, L5: 1 },
      },
      {
        label: 'ผู้บริหารระดับสูง (C-Level) / ผู้อำนวยการฝ่าย',
        sublabel: 'ต้องสื่อสารวิสัยทัศน์ นำการเปลี่ยนแปลง และไกล่เกลี่ยความขัดแย้ง',
        scores: { L1: 0, L2: 0, L3: 0, L4: 1, L5: 3 },
      },
    ],
  },
  {
    stepNumber: 2,
    question: 'อุปสรรคหรือจุดติดขัดที่อยากปลดล็อกมากที่สุดในตอนนี้คืออะไร?',
    subtitle: 'เลือก 1 ข้อที่รู้สึกว่าเป็นกำแพงสำคัญที่สุดของคุณ',
    options: [
      {
        label: 'ใจสั่น กลัวพูดผิด เริ่มต้น 10 วินาทีแรกไม่ถูก',
        sublabel: 'อยากหายประหม่าและคุมสติ-ลมหายใจได้ทันที',
        scores: { L1: 3, L2: 0, L3: 0, L4: 0, L5: 0 },
      },
      {
        label: 'พูดเก่งแต่คนฟังไม่อิน ปิดดีลหรือขออนุมัติไม่ผ่าน',
        sublabel: 'อยากได้โครงสร้าง Pitch และ StorySelling ที่โน้มน้าวใจ',
        scores: { L1: 0, L2: 3, L3: 0, L4: 1, L5: 0 },
      },
      {
        label: 'กลัวเดดแอร์ แก้ปัญหาเฉพาะหน้าไม่ทันเวลาคิวรวน',
        sublabel: 'อยากฝึก Deep Listening จับประเด็นคมและคุมสถานการณ์สด',
        scores: { L1: 0, L2: 0, L3: 3, L4: 0, L5: 0 },
      },
      {
        label: 'ยังไม่เจอเอกลักษณ์ของตัวเอง ไม่รู้จะตั้งค่าตัวหรือขายหลักสูตรยังไง',
        sublabel: 'อยากถอดรหัส Speaker DNA และแปลงความรู้เป็น Template 9 ช่อง',
        scores: { L1: 0, L2: 1, L3: 0, L4: 3, L5: 0 },
      },
      {
        label: 'สื่อสารนโยบายแล้วทีมไม่ขยับ เกิดไซโลข้ามฝ่าย',
        sublabel: 'อยากใช้ภาษาผู้นำ 3P Vision และ Meaningful Dialogue',
        scores: { L1: 0, L2: 0, L3: 0, L4: 0, L5: 3 },
      },
    ],
  },
  {
    stepNumber: 3,
    question: 'ผลลัพธ์ที่คุณอยากเห็นในตัวเองภายใน 30 วันข้างหน้า?',
    subtitle: 'เข็มทิศจะจับคู่ระดับที่ให้ผลลัพธ์ตรงจุดที่สุดจากทั้งหมด 5 Levels',
    options: [
      {
        label: 'กล้ายืนหน้าเวที พูดเปิดใจคนฟังได้ภายใน 10 วินาทีอย่างเป็นธรรมชาติ',
        sublabel: 'เหมาะกับ Level 1: Foundation',
        scores: { L1: 3, L2: 1, L3: 0, L4: 0, L5: 0 },
      },
      {
        label: 'Pitch งานได้คมชัดใน 2 นาที และมีเรื่องเล่าที่ทำให้ลูกค้าตัดสินใจได้เร็วขึ้น',
        sublabel: 'เหมาะกับ Level 2: Professional Pitch',
        scores: { L1: 0, L2: 3, L3: 0, L4: 0, L5: 0 },
      },
      {
        label: 'เป็นพิธีกรและผู้ดำเนินรายการเสวนาที่คุมจังหวะและสร้างพลังบวกได้ทั้งห้อง',
        sublabel: 'เหมาะกับ Level 3: Mastery MC & Stage',
        scores: { L1: 0, L2: 0, L3: 3, L4: 0, L5: 0 },
      },
      {
        label: 'มีหลักสูตร Signature, Portfolio 1 หน้า และ Rate Card พร้อมรับงานองค์กร',
        sublabel: 'เหมาะกับ Level 4: Signature & Branding',
        scores: { L1: 0, L2: 0, L3: 0, L4: 3, L5: 0 },
      },
      {
        label: 'นำองค์กรด้วย Executive Presence และเปลี่ยนวัฒนธรรมการสื่อสารของทีม',
        sublabel: 'เหมาะกับ Level 5: Executive Leadership Speaking',
        scores: { L1: 0, L2: 0, L3: 0, L4: 0, L5: 3 },
      },
    ],
  },
];

interface DiagnosticCompassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLevel?: (levelId: LevelKey) => void;
}

export const DiagnosticCompassModal: React.FC<DiagnosticCompassModalProps> = ({
  isOpen,
  onClose,
  onSelectLevel,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentStep = QUIZ_STEPS[stepIndex];

  const handleSelectOption = (optionIndex: number) => {
    const nextAnswers = [...answers];
    nextAnswers[stepIndex] = optionIndex;
    setAnswers(nextAnswers);

    if (stepIndex < QUIZ_STEPS.length - 1) {
      setStepIndex((s) => s + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setStepIndex(0);
    setAnswers([null, null, null]);
    setShowResult(false);
  };

  const computeRecommendation = (): {
    primary: AcademyLevel;
    nextLevel: AcademyLevel | null;
  } => {
    const totals: Record<LevelKey, number> = { L1: 0, L2: 0, L3: 0, L4: 0, L5: 0 };
    answers.forEach((ansIdx, sIdx) => {
      if (ansIdx === null) return;
      const opt = QUIZ_STEPS[sIdx].options[ansIdx];
      (Object.keys(totals) as LevelKey[]).forEach((k) => {
        totals[k] += opt.scores[k] || 0;
      });
    });

    const sorted = (Object.keys(totals) as LevelKey[]).sort(
      (a, b) => totals[b] - totals[a]
    );
    const primaryKey = sorted[0] || 'L1';
    const primary =
      LEVELS_DATA.find((l) => l.id === primaryKey) || LEVELS_DATA[0];
    const nextLevel =
      LEVELS_DATA.find((l) => l.levelNumber === primary.levelNumber + 1) || null;
    return { primary, nextLevel };
  };

  const { primary, nextLevel } = computeRecommendation();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1D3A]/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compass-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#F8FAFC] text-[#0B1D3A] shadow-2xl border border-[#C59B38]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-8 py-5 bg-[#0B1D3A] text-white rounded-t-[28px] border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/20 text-[#C59B38] text-[11px] font-bold uppercase tracking-widest mb-1">
              <Compass className="w-3.5 h-3.5" />
              5-Level Diagnostic Compass
            </div>
            <h2
              id="compass-modal-title"
              className="text-xl md:text-2xl font-serif font-bold tracking-tight"
            >
              เข็มทิศค้นหาระดับที่ใช่ใน 5 Levels
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Diagnostic Compass"
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          {!showResult ? (
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {QUIZ_STEPS.map((st, idx) => (
                    <span
                      key={st.stepNumber}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === stepIndex
                          ? 'w-10 bg-[#C59B38]'
                          : idx < stepIndex
                          ? 'w-6 bg-[#0B1D3A]'
                          : 'w-6 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#0B1D3A]/60">
                  ขั้นตอน {stepIndex + 1} / {QUIZ_STEPS.length}
                </span>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-[#0B1D3A] mb-1">
                  {currentStep.question}
                </h3>
                <p className="text-sm text-[#0B1D3A]/65 font-sans">
                  {currentStep.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                {currentStep.options.map((opt, idx) => {
                  const isSelected = answers[stepIndex] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 md:p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                        isSelected
                          ? 'bg-[#0B1D3A] text-white border-[#C59B38] shadow-lg'
                          : 'bg-white text-[#0B1D3A] border-slate-200 hover:border-[#C59B38] hover:shadow-sm'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-sm md:text-base">
                          {opt.label}
                        </div>
                        <div
                          className={`text-xs leading-relaxed ${
                            isSelected ? 'text-white/75' : 'text-[#0B1D3A]/60'
                          }`}
                        >
                          {opt.sublabel}
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-1 ${
                          isSelected ? 'text-[#C59B38]' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStepIndex((s) => Math.max(0, s - 1))}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1D3A]/70 hover:text-[#0B1D3A]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    ย้อนกลับขั้นตอนก่อนหน้า
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-[24px] bg-[#0B1D3A] text-white p-6 md:p-8 border border-[#C59B38]/40 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold">
                    <Award className="w-3.5 h-3.5" />
                    แนะนำสำหรับคุณ: {primary.badge}
                  </span>
                  <span className="text-xs text-white/70">{primary.dmf}</span>
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#C59B38]">
                    {primary.title}
                  </h3>
                  <p className="text-sm md:text-base text-white/90 mt-1">
                    {primary.thaiTitle}
                  </p>
                </div>

                <p className="text-sm text-white/80 leading-relaxed bg-white/5 rounded-2xl p-4 border border-white/10">
                  <strong className="text-[#C59B38]">ผลลัพธ์ที่จะได้:</strong>{' '}
                  {primary.outcome}
                </p>

                <div className="space-y-2">
                  {primary.b2cHighlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-white/60">Early Bird: </span>
                    <span className="font-bold text-[#C59B38] text-sm">
                      {primary.priceEarly}
                    </span>
                    <span className="text-white/50 ml-2 line-through">
                      {primary.priceStd}
                    </span>
                  </div>
                  <span className="text-white/70">{primary.duration}</span>
                </div>
              </div>

              {nextLevel && (
                <div className="rounded-2xl bg-white p-4 border border-slate-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#0B1D3A]/5 text-[#0B1D3A]">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A7520]">
                        Next Pathway Step
                      </div>
                      <div className="text-sm font-bold text-[#0B1D3A]">
                        {nextLevel.badge} — {nextLevel.title}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-[#0B1D3A] hover:bg-slate-100 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  ประเมินใหม่อีกครั้ง
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/tools?preset=${primary.id}`}
                    onClick={() => {
                      if (onSelectLevel) onSelectLevel(primary.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0B1D3A] text-[#0B1D3A] text-xs font-bold hover:bg-[#0B1D3A]/5 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B38]" />
                    เปิด Template 9 ช่อง ({primary.id})
                  </Link>
                  <Link
                    href={`/lms?level=${primary.id}`}
                    onClick={() => {
                      if (onSelectLevel) onSelectLevel(primary.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-105 transition shadow"
                  >
                    ดูหลักสูตร {primary.id}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
