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
  Mic,
  Presentation,
} from 'lucide-react';
import {
  AcademyLevel,
  COMMUNICATION_LEVELS_DATA,
  FACILITATOR_LEVELS_DATA,
  PROGRAM_TRACKS_META,
} from '@/constants/levels';
import { LevelKey, ProgramTrack } from '@/types';

interface QuizOption {
  label: string;
  sublabel: string;
  scores: Record<LevelKey, number>;
}

interface QuizStep {
  question: string;
  subtitle: string;
  options: QuizOption[];
}

const TRACK_QUIZ_STEPS: Record<ProgramTrack, QuizStep[]> = {
  communication: [
    {
      question: 'ปัจจุบันบทบาทและเวทีที่คุณต้องสื่อสารบ่อยที่สุดคือแบบไหน?',
      subtitle: 'เลือกข้อที่ตรงกับตัวคุณในตอนนี้มากที่สุด (โปรแกรมการสื่อสาร 5 ระดับ)',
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
      question: 'ผลลัพธ์ที่คุณอยากเห็นในตัวเองภายใน 30 วันข้างหน้า?',
      subtitle: 'เข็มทิศจะจับคู่ระดับที่ให้ผลลัพธ์ตรงจุดที่สุดจาก 5 Levels',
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
  ],
  facilitator: [
    {
      question: 'บทบาทด้านการสอน / การจัดกระบวนการของคุณในตอนนี้คือข้อใด?',
      subtitle: 'เลือกข้อที่ตรงกับประสบการณ์ของคุณ (โปรแกรมวิทยากรและกระบวนกร 5 ระดับ)',
      options: [
        {
          label: 'วิทยากรใหม่ / พนักงานที่ต้องสอนงาน OJT หน้าห้อง',
          sublabel: 'อยากวางโครงสร้างการสอนสั้นๆ คุมน้ำเสียง และลดความประหม่าหน้าคลาส',
          scores: { L1: 3, L2: 1, L3: 0, L4: 0, L5: 0 },
        },
        {
          label: 'Internal Trainer / HR / หัวหน้าทีมที่สอนบ่อยแต่อยากให้ห้องมีส่วนร่วม',
          sublabel: 'อยากใช้ Active Learning, ADIDS 5 ขั้น และ Ice Breaking + Debriefing',
          scores: { L1: 1, L2: 3, L3: 1, L4: 0, L5: 0 },
        },
        {
          label: 'วิทยากรอิสระ / HRD / L&D ที่ต้องออกแบบหลักสูตรองค์กรเต็มรูปแบบ',
          sublabel: 'ต้องการทำ TNA, 4D Model, Template 9 ช่อง และวัดผล Kirkpatrick',
          scores: { L1: 0, L2: 1, L3: 3, L4: 1, L5: 0 },
        },
        {
          label: 'กระบวนกร / โค้ช / OD ที่ต้องการนำ Circle Dialogue และสร้าง Psychological Safety',
          sublabel: 'มุ่งสู่ระดับ Master Facilitator พร้อม Live Showcase & 360° Rubric',
          scores: { L1: 0, L2: 0, L3: 1, L4: 3, L5: 1 },
        },
        {
          label: 'ผู้บริหาร / CEO / ผู้นำการเปลี่ยนแปลงระดับองค์กร',
          sublabel: 'ใช้ Systems Thinking, GROW และ 60-Day Strategic Impact Project',
          scores: { L1: 0, L2: 0, L3: 0, L4: 1, L5: 3 },
        },
      ],
    },
    {
      question: 'เป้าหมายหรือใบรับรอง (Certification) ที่คุณต้องการจาก CAP Vision Academy?',
      subtitle: 'เข็มทิศจะแนะนำระดับที่ตอบโจทย์เส้นทางวิทยากรของคุณที่สุด',
      options: [
        {
          label: 'ฝึก Micro-Teaching 3–10 นาทีให้ผ่านเกณฑ์ + Certificate of Basic Training',
          sublabel: 'เหมาะกับ Level 1: Basic Trainer',
          scores: { L1: 3, L2: 1, L3: 0, L4: 0, L5: 0 },
        },
        {
          label: 'จัด Demo Class ด้วย ADIDS 5 ขั้นอย่างคล่องตัว + Certificate of Tactical Trainer',
          sublabel: 'เหมาะกับ Level 2: Tactical Trainer',
          scores: { L1: 0, L2: 3, L3: 0, L4: 0, L5: 0 },
        },
        {
          label: 'ทำ Teaching Simulation 15 นาที + Portfolio + Professional Trainer Certification',
          sublabel: 'เหมาะกับ Level 3: Professional Trainer',
          scores: { L1: 0, L2: 0, L3: 3, L4: 0, L5: 0 },
        },
        {
          label: 'สร้างการเปลี่ยนแปลงเชิงลึกในห้อง + Master Facilitator License',
          sublabel: 'เหมาะกับ Level 4: Master Facilitator',
          scores: { L1: 0, L2: 0, L3: 0, L4: 3, L5: 0 },
        },
        {
          label: 'ขับเคลื่อนองค์กรด้วย 60-Day Impact Project + Certified Master Leader',
          sublabel: 'เหมาะกับ Level 5: Master Leader',
          scores: { L1: 0, L2: 0, L3: 0, L4: 0, L5: 3 },
        },
      ],
    },
  ],
};

interface DiagnosticCompassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLevel?: (levelId: LevelKey, track?: ProgramTrack) => void;
}

export const DiagnosticCompassModal: React.FC<DiagnosticCompassModalProps> = ({
  isOpen,
  onClose,
  onSelectLevel,
}) => {
  const [stepIndex, setStepIndex] = useState(0); // 0 = Track Selection, 1..2 = Track Questions
  const [selectedTrack, setSelectedTrack] = useState<ProgramTrack>('communication');
  const [answers, setAnswers] = useState<(number | null)[]>([null, null]);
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

  const trackSteps = TRACK_QUIZ_STEPS[selectedTrack];

  const handleSelectTrack = (track: ProgramTrack) => {
    setSelectedTrack(track);
    setAnswers([null, null]);
    setStepIndex(1);
  };

  const handleSelectOption = (optionIndex: number) => {
    const qIdx = stepIndex - 1;
    const nextAnswers = [...answers];
    nextAnswers[qIdx] = optionIndex;
    setAnswers(nextAnswers);

    if (qIdx < trackSteps.length - 1) {
      setStepIndex((s) => s + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setStepIndex(0);
    setAnswers([null, null]);
    setShowResult(false);
  };

  const computeRecommendation = (): {
    primary: AcademyLevel;
    nextLevel: AcademyLevel | null;
  } => {
    const dataset =
      selectedTrack === 'facilitator'
        ? FACILITATOR_LEVELS_DATA
        : COMMUNICATION_LEVELS_DATA;
    const totals: Record<LevelKey, number> = { L1: 0, L2: 0, L3: 0, L4: 0, L5: 0 };

    answers.forEach((ansIdx, qIdx) => {
      if (ansIdx === null) return;
      const opt = trackSteps[qIdx]?.options[ansIdx];
      if (!opt) return;
      (Object.keys(totals) as LevelKey[]).forEach((k) => {
        totals[k] += opt.scores[k] || 0;
      });
    });

    const sorted = (Object.keys(totals) as LevelKey[]).sort(
      (a, b) => totals[b] - totals[a]
    );
    const primaryKey = sorted[0] || 'L1';
    const primary = dataset.find((l) => l.id === primaryKey) || dataset[0];
    const nextLevel =
      dataset.find((l) => l.levelNumber === primary.levelNumber + 1) || null;
    return { primary, nextLevel };
  };

  const { primary, nextLevel } = computeRecommendation();
  const trackMeta = PROGRAM_TRACKS_META[selectedTrack];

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
              Dual-Track 5-Level Compass
            </div>
            <h2
              id="compass-modal-title"
              className="text-xl md:text-2xl font-serif font-bold tracking-tight"
            >
              เข็มทิศค้นหาเส้นทางและระดับที่ใช่ (5 Levels)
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
              {/* Progress Bar (3 steps total: Track + 2 Questions) */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {[0, 1, 2].map((idx) => (
                    <span
                      key={idx}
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
                  ขั้นตอน {stepIndex + 1} / 3
                </span>
              </div>

              {stepIndex === 0 ? (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-[#0B1D3A] mb-1">
                      คุณต้องการพัฒนาเส้นทางใดเป็นหลักในตอนนี้?
                    </h3>
                    <p className="text-sm text-[#0B1D3A]/65 font-sans">
                      The Facilitorium มี 2 โปรแกรมคู่ขนาน (โปรแกรมละ 5 ระดับ) ที่ออกแบบแยกตามเป้าหมายชัดเจน
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleSelectTrack('communication')}
                      className="text-left p-6 rounded-[24px] bg-white border-2 border-slate-200 hover:border-[#C59B38] hover:shadow-lg transition-all space-y-3 group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="p-3 rounded-2xl bg-[#0B1D3A] text-[#C59B38]">
                          <Mic className="w-5 h-5" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[10px] font-bold uppercase tracking-wider">
                          Track A · 5 Levels
                        </span>
                      </div>
                      <h4 className="text-lg font-serif font-bold text-[#0B1D3A] group-hover:text-[#9A7520] transition-colors">
                        {PROGRAM_TRACKS_META.communication.thaiTitle}
                      </h4>
                      <p className="text-xs text-[#0B1D3A]/70 leading-relaxed">
                        {PROGRAM_TRACKS_META.communication.subtitle}
                      </p>
                      <div className="pt-2 text-xs font-bold text-[#0B1D3A] flex items-center gap-1.5">
                        เลือกเส้นทางการสื่อสาร <ArrowRight className="w-3.5 h-3.5 text-[#C59B38]" />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectTrack('facilitator')}
                      className="text-left p-6 rounded-[24px] bg-[#0B1D3A] text-white border-2 border-[#C59B38]/40 hover:border-[#C59B38] hover:shadow-lg transition-all space-y-3 group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="p-3 rounded-2xl bg-[#C59B38] text-[#0B1D3A]">
                          <Presentation className="w-5 h-5" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white/10 text-[#C59B38] text-[10px] font-bold uppercase tracking-wider">
                          Track B · 5 Levels
                        </span>
                      </div>
                      <h4 className="text-lg font-serif font-bold text-white group-hover:text-[#C59B38] transition-colors">
                        {PROGRAM_TRACKS_META.facilitator.thaiTitle}
                      </h4>
                      <p className="text-xs text-white/75 leading-relaxed">
                        {PROGRAM_TRACKS_META.facilitator.subtitle}
                      </p>
                      <div className="pt-2 text-xs font-bold text-[#C59B38] flex items-center gap-1.5">
                        เลือกเส้นทางวิทยากรและกระบวนกร <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold mb-2">
                      {trackMeta.thaiTitle}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-[#0B1D3A] mb-1">
                      {trackSteps[stepIndex - 1].question}
                    </h3>
                    <p className="text-sm text-[#0B1D3A]/65 font-sans">
                      {trackSteps[stepIndex - 1].subtitle}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {trackSteps[stepIndex - 1].options.map((opt, idx) => {
                      const isSelected = answers[stepIndex - 1] === idx;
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
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-[24px] bg-[#0B1D3A] text-white p-6 md:p-8 border border-[#C59B38]/40 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold">
                    <Award className="w-3.5 h-3.5" />
                    {trackMeta.thaiTitle} · {primary.badge}
                  </span>
                  <span className="text-xs text-white/70">
                    {primary.capStage || primary.dmf}
                  </span>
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

                {(primary.assessment || primary.certificate) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {primary.assessment && (
                      <div className="rounded-xl bg-white/5 p-3 border border-white/10 text-xs">
                        <span className="text-[#C59B38] font-bold block mb-0.5">
                          การประเมินผล:
                        </span>
                        <span className="text-white/85">{primary.assessment}</span>
                      </div>
                    )}
                    {primary.certificate && (
                      <div className="rounded-xl bg-white/5 p-3 border border-white/10 text-xs">
                        <span className="text-[#C59B38] font-bold block mb-0.5">
                          ใบรับรอง:
                        </span>
                        <span className="text-white/85">{primary.certificate}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 text-xs">
                  <div className="flex flex-wrap items-center gap-3">
                    {primary.priceELearning && (
                      <span className="text-white/80">
                        E-Learning:{' '}
                        <strong className="text-white">{primary.priceELearning}</strong>
                      </span>
                    )}
                    <span>
                      <span className="text-white/60">Early Bird: </span>
                      <span className="font-bold text-[#C59B38] text-sm">
                        {primary.priceEarly}
                      </span>
                      <span className="text-white/50 ml-2 line-through">
                        {primary.priceStd}
                      </span>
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
                        Next Pathway Step ({trackMeta.thaiTitle})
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
                    href={`/tools?track=${selectedTrack}&preset=${primary.id}`}
                    onClick={() => {
                      if (onSelectLevel) onSelectLevel(primary.id, selectedTrack);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0B1D3A] text-[#0B1D3A] text-xs font-bold hover:bg-[#0B1D3A]/5 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B38]" />
                    เปิด Template 9 ช่อง ({primary.id})
                  </Link>
                  <Link
                    href={`/lms?track=${selectedTrack}&level=${primary.id}`}
                    onClick={() => {
                      if (onSelectLevel) onSelectLevel(primary.id, selectedTrack);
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
