'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Shuffle,
  Copy,
  Check,
  Heart,
  Compass,
  MessageSquareQuote,
} from 'lucide-react';

export type CardDeckType = 'self-talk' | 'oracle';

export interface SanctuaryCard {
  id: string;
  deck: CardDeckType;
  number: string;
  title: string;
  thaiTitle: string;
  affirmation: string;
  checkInPrompt: string;
  microAction: string;
}

export const SELF_TALK_CARDS: SanctuaryCard[] = [
  {
    id: 'st-01',
    deck: 'self-talk',
    number: 'ST-01',
    title: 'Anchor of Service',
    thaiTitle: 'ผู้ให้ที่มั่นคง',
    affirmation:
      'ฉันไม่ได้ยืนอยู่ตรงนี้เพื่อพิสูจน์ว่าฉันเก่งที่สุด แต่ฉันยืนอยู่ตรงนี้เพื่อช่วยให้ผู้ฟังเห็นศักยภาพของตัวเขาเอง',
    checkInPrompt: 'วันนี้ความตั้งใจบริสุทธิ์ข้อเดียวที่ฉันอยากส่งมอบให้ห้องนี้คืออะไร?',
    microAction: 'หายใจเข้าลึก 4 วินาที ยิ้มเบาๆ และสบตาผู้ฟังคู่แรกด้วยความปรารถนาดี',
  },
  {
    id: 'st-02',
    deck: 'self-talk',
    number: 'ST-02',
    title: 'Calm in the Storm',
    thaiTitle: 'ความนิ่งกลางพายุ',
    affirmation:
      'ความเงียบและจังหวะที่ช้าลงไม่ใช่ความอ่อนแอ แต่คือพื้นที่ปลอดภัยที่ทำให้ปัญญาของผู้ฟังได้ทำงาน',
    checkInPrompt: 'ตอนนี้ใจของฉันกำลังเร่งรีบเรื่องอะไร และฉันจะวางมันลงได้อย่างไร?',
    microAction: 'ใช้กฎ Noble Silence 3 วินาที ก่อนพูดประโยคสำคัญถัดไป',
  },
  {
    id: 'st-03',
    deck: 'self-talk',
    number: 'ST-03',
    title: 'Enough & Ready',
    thaiTitle: 'ฉันพร้อมและเพียงพอแล้ว',
    affirmation:
      'ประสบการณ์ 100% ที่ฉันผ่านมาหล่อหลอมให้ฉันเป็นวิทยากรที่สมบูรณ์ในแบบของฉันในวินาทีนี้',
    checkInPrompt: 'บทเรียนจริงจากชีวิตฉันเรื่องไหน ที่จะกลายเป็นแสงสว่างให้คนฟังวันนี้?',
    microAction: 'วางสคริปต์ลง 10 วินาที แล้วเล่าเรื่องจริงจากใจด้วยภาษาธรรมชาติ',
  },
  {
    id: 'st-04',
    deck: 'self-talk',
    number: 'ST-04',
    title: 'Curiosity Over Judgment',
    thaiTitle: 'เปิดใจอยากรู้ มากกว่าตัดสิน',
    affirmation:
      'ทุกคำถามที่ท้าทายจากผู้ฟัง คือประตูสู่การเรียนรู้ที่ลึกซึ้งยิ่งขึ้นของทั้งห้อง',
    checkInPrompt: 'หากเจอผู้ฟังที่ไม่เห็นด้วย ฉันจะฟังเขาด้วยความอยากเข้าใจได้อย่างไร?',
    microAction: 'ตอบรับคำถามยากด้วยประโยค “ขอบคุณสำหรับมุมมองที่สำคัญมากครับ…”',
  },
  {
    id: 'st-05',
    deck: 'self-talk',
    number: 'ST-05',
    title: 'Voice of Presence',
    thaiTitle: 'เสียงที่มีตัวตน',
    affirmation:
      'เสียงของฉันมีน้ำหนัก อบอุ่น และชัดเจน เมื่อฉันเชื่อมโยงลมหายใจเข้ากับหัวใจของเรื่องที่เล่า',
    checkInPrompt: 'ฉันกำลังพูดจากลำคอ หรือพูดจากความรู้สึกจริงข้างใน?',
    microAction: 'ผ่อนไหล่ลง 1 เซนติเมตร และพูดช้าลง 15% ใน 2 นาทีข้างหน้า',
  },
];

export const ORACLE_CARDS: SanctuaryCard[] = [
  {
    id: 'or-01',
    deck: 'oracle',
    number: 'OR-01',
    title: 'The Mirror of Growth',
    thaiTitle: 'กระจกแห่งการเติบโต',
    affirmation:
      'สิ่งที่ทำให้คุณรู้สึกท้าทายที่สุดในสัปดาห์นี้ อาจเป็นพื้นที่ที่กำลังเรียกร้องให้คุณก้าวข้ามขีดจำกัดเดิม',
    checkInPrompt: 'ถ้าเปรียบสภาพใจของคุณตอนนี้เป็นสภาพอากาศ มันคือแบบไหน และเพราะอะไร?',
    microAction: 'ชวนคนในห้องแชร์ “1 คำ” แทนสภาพอากาศในใจก่อนเริ่ม Session',
  },
  {
    id: 'or-02',
    deck: 'oracle',
    number: 'OR-02',
    title: 'The Quiet Seed',
    thaiTitle: 'เมล็ดพันธุ์แห่งความเงียบ',
    affirmation:
      'การเปลี่ยนแปลงที่ยั่งยืนไม่ได้เกิดจากการพูดมากที่สุด แต่เกิดจากการตั้งคำถามที่แม่นยำที่สุด 1 ข้อ',
    checkInPrompt: 'คำถามใดที่คุณยังไม่กล้าถามตัวเองในช่วงเดือนที่ผ่านมา?',
    microAction: 'เขียนคำถามนั้นลงสมุดโดยไม่ต้องรีบหาคำตอบทันที',
  },
  {
    id: 'or-03',
    deck: 'oracle',
    number: 'OR-03',
    title: 'Bridge of Trust',
    thaiTitle: 'สะพานแห่งความไว้วางใจ',
    affirmation:
      'ผู้คนไม่ได้เปิดใจเพราะข้อมูลที่แม่นยำ แต่เปิดใจเพราะเขารู้สึกว่า “คุณอยู่ข้างเขาอย่างแท้จริง”',
    checkInPrompt: 'วันนี้มีใครในทีมหรือในห้องที่คุณอยากขอบคุณหรือรับฟังเขาให้มากขึ้น?',
    microAction: 'ใช้เวลา 60 วินาทีแรกของคลาสในการรับฟังผู้เรียน 2 คนแบบไม่ขัดจังหวะ',
  },
  {
    id: 'or-04',
    deck: 'oracle',
    number: 'OR-04',
    title: 'The Lighthouse',
    thaiTitle: 'ประภาคารนำทาง',
    affirmation:
      'ผู้นำที่แท้จริงไม่ต้องวิ่งตามทุกคลื่นลม เพียงส่องแสงให้ชัดและยืนหยัดในคุณค่าของตัวเอง',
    checkInPrompt: 'คุณค่าหลัก (Core Value) ข้อไหนที่คุณจะยึดไว้เป็นเข็มทิศในวันนี้?',
    microAction: 'ระบุ Core Value 1 คำลงในหัวกระดาษ Template 9 ช่องของคุณ',
  },
  {
    id: 'or-05',
    deck: 'oracle',
    number: 'OR-05',
    title: 'Beginner’s Mind',
    thaiTitle: 'หัวใจของผู้เริ่มต้น',
    affirmation:
      'ความเชี่ยวชาญที่งดงามที่สุด คือการยังคงมองเห็นความมหัศจรรย์ในทุกห้องเรียนราวกับเป็นครั้งแรก',
    checkInPrompt: 'อะไรคือสิ่งเล็กๆ ที่คุณเพิ่งค้นพบใหม่เกี่ยวกับตัวเองในวันนี้?',
    microAction: 'ตั้งคำถาม Check-in ห้องเรียนด้วย “วันนี้คุณอยากมาค้นพบอะไร?”',
  },
];

interface SelfTalkOracleDrawerProps {
  className?: string;
  onUsePrompt?: (prompt: string) => void;
}

export const SelfTalkOracleDrawer: React.FC<SelfTalkOracleDrawerProps> = ({
  className = '',
  onUsePrompt,
}) => {
  const [deck, setDeck] = useState<CardDeckType>('self-talk');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [copied, setCopied] = useState(false);

  const cards = deck === 'self-talk' ? SELF_TALK_CARDS : ORACLE_CARDS;
  const activeCard = cards[currentIndex % cards.length];

  const handleDrawCard = () => {
    setIsFlipping(true);
    window.setTimeout(() => {
      setCurrentIndex((prev) => {
        if (cards.length <= 1) return 0;
        let next = Math.floor(Math.random() * cards.length);
        if (next === prev) next = (prev + 1) % cards.length;
        return next;
      });
      setIsFlipping(false);
    }, 220);
  };

  const handleSwitchDeck = (nextDeck: CardDeckType) => {
    setDeck(nextDeck);
    setCurrentIndex(0);
    setCopied(false);
  };

  const handleCopyPrompt = async () => {
    const text = `[${activeCard.title} - ${activeCard.thaiTitle}]\nAffirmation: ${activeCard.affirmation}\nCheck-in: ${activeCard.checkInPrompt}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <section
      className={`rounded-[28px] bg-[#0B1D3A] text-white p-6 md:p-8 border border-[#C59B38]/30 shadow-xl relative overflow-hidden ${className}`}
    >
      {/* Subtle gold glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#C59B38]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/20 text-[#C59B38] text-[11px] font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Kru Den Sanctuary Deck
          </div>
          <h3 className="text-2xl font-serif font-bold tracking-tight">
            Self-Talk &amp; Oracle Cards
          </h3>
          <p className="text-sm text-white/70 font-sans">
            สุ่มเปิดการ์ดปรับคลื่นความคิดก่อนขึ้นเวที หรือใช้เป็นคำถาม Check-in เปิดใจผู้เรียน
          </p>
        </div>

        {/* Deck Switcher */}
        <div className="inline-flex p-1 rounded-full bg-[#0F2347] border border-white/10 self-start">
          <button
            type="button"
            onClick={() => handleSwitchDeck('self-talk')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
              deck === 'self-talk'
                ? 'bg-[#C59B38] text-[#0B1D3A] shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            Self-Talk Cards
          </button>
          <button
            type="button"
            onClick={() => handleSwitchDeck('oracle')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
              deck === 'oracle'
                ? 'bg-[#C59B38] text-[#0B1D3A] shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Oracle Check-in
          </button>
        </div>
      </div>

      {/* Card Display */}
      <div
        className={`relative z-10 rounded-[24px] bg-[#0F2347] border border-[#C59B38]/40 p-6 md:p-8 transition-all duration-300 ${
          isFlipping ? 'opacity-40 scale-[0.98]' : 'opacity-100 scale-100'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="px-3 py-1 rounded-full bg-white/10 text-[#C59B38] text-[11px] font-bold tracking-widest uppercase">
            {activeCard.number} ·{' '}
            {activeCard.deck === 'self-talk' ? 'Mindset Shift' : 'Room Check-in'}
          </span>
          <span className="text-xs text-white/50">
            Card {(currentIndex % cards.length) + 1} / {cards.length}
          </span>
        </div>

        <h4 className="text-2xl font-serif font-bold text-[#C59B38] mb-1">
          {activeCard.title}
        </h4>
        <p className="text-sm font-medium text-white/80 mb-5">
          {activeCard.thaiTitle}
        </p>

        <blockquote className="text-base md:text-lg font-serif leading-relaxed text-white bg-white/5 rounded-2xl p-5 border-l-4 border-[#C59B38] mb-5">
          “{activeCard.affirmation}”
        </blockquote>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl bg-[#0B1D3A]/80 p-4 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C59B38] mb-1.5">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              คำถาม Check-in
            </div>
            <p className="text-sm text-white/85 leading-relaxed">
              {activeCard.checkInPrompt}
            </p>
          </div>
          <div className="rounded-2xl bg-[#0B1D3A]/80 p-4 border border-white/10">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-1.5">
              Micro-Practice ทันที
            </div>
            <p className="text-sm text-white/85 leading-relaxed">
              {activeCard.microAction}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleDrawCard}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-110 transition shadow-lg"
          >
            <Shuffle className="w-4 h-4" />
            สุ่มเปิดการ์ดใบใหม่
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  คัดลอกแล้ว
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  คัดลอกคำถาม
                </>
              )}
            </button>
            {onUsePrompt && (
              <button
                type="button"
                onClick={() => onUsePrompt(activeCard.checkInPrompt)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#C59B38]/60 text-[#C59B38] hover:bg-[#C59B38] hover:text-[#0B1D3A] text-xs font-bold transition"
              >
                นำไปใช้ใน Canvas
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
