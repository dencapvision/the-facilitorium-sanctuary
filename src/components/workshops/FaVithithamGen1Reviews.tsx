'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { MessageSquareQuote, ZoomIn, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface ParticipantReview {
  id: string;
  name: string;
  headline: string;
  src: string;
  alt: string;
}

const GEN1_REVIEWS: ParticipantReview[] = [
  {
    id: 'tonliew',
    name: 'ต้นหลิว',
    headline: 'ได้ความรู้ ได้เห็นการเคลื่อนของกระบวนการ ได้เห็นหลักการในการทำกระบวนการของครูเด่น',
    src: '/images/fa-vithitham-reviews/review-01-tonliew.jpg',
    alt: 'รีวิวจาก ต้นหลิว ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1: ได้ความรู้ ได้เห็นการเคลื่อนของกระบวนการ ได้เห็นหลักการในการทำกระบวนการของครูเด่น',
  },
  {
    id: 'miwmon',
    name: 'น้องมิวม่อน',
    headline: 'รู้สึกได้ทบทวนตัวเองก่อนขึ้นปีใหม่ และได้เรียนรู้วิธีการเป็นวิทยากร + วิธีการสร้างบรรยากาศต่าง ๆ',
    src: '/images/fa-vithitham-reviews/review-02-miwmon.jpg',
    alt: 'รีวิวจาก น้องมิวม่อน ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1: รู้สึกได้ทบทวนตัวเองก่อนขึ้นปีใหม่ และได้เรียนรู้วิธีการเป็นวิทยากรและสร้างบรรยากาศ',
  },
  {
    id: 'eve',
    name: 'อีฟ',
    headline: 'การได้กลับมาอยู่กับตัวเองสงบมาก ได้เห็นตัวเราในแบบที่ไม่เคยเห็นมาก่อน ลงตัวกับบรรยากาศที่สนุกสนาน',
    src: '/images/fa-vithitham-reviews/review-03-eve.jpg',
    alt: 'รีวิวจาก อีฟ ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1: การได้กลับมาอยู่กับตัวเองสงบมาก ได้เห็นตัวเราในแบบที่ไม่เคยเห็นมาก่อน',
  },
  {
    id: 'nung',
    name: 'น้องหนึ่ง',
    headline: 'การดูแลสภาวะใจของตัวเองให้พร้อมอยู่กับผู้คน รับฟังอย่างเปิดใจ และเข้าใจความแตกต่าง',
    src: '/images/fa-vithitham-reviews/review-04-nung.jpg',
    alt: 'รีวิวจาก น้องหนึ่ง ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1: การดูแลสภาวะใจของตัวเองให้พร้อมอยู่กับผู้คน รับฟังอย่างเปิดใจ และเข้าใจความแตกต่าง',
  },
  {
    id: 'looktan',
    name: 'ลูกตาล',
    headline: 'เป็นหนึ่งวันที่รู้สึกเปิดโลกมากกกกกับการจัดกระบวนการ ได้กลับมา connect กับตัวเองด้วยหัวใจที่เปิดกว้าง',
    src: '/images/fa-vithitham-reviews/review-05-looktan.jpg',
    alt: 'รีวิวจาก ลูกตาล ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1: เป็นหนึ่งวันที่รู้สึกเปิดโลกมากกับการจัดกระบวนการ ได้กลับมา connect กับตัวเอง',
  },
  {
    id: 'nurse',
    name: 'เนอส',
    headline: 'ได้เรียนรู้ ได้ประสบการณ์ ได้ลองคิดและลงมือทำจริง ผ่านวันนี้ไปสามารถนำไปจัดกิจกรรมได้เลย',
    src: '/images/fa-vithitham-reviews/review-06-nurse.jpg',
    alt: 'รีวิวจาก เนอส ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1: ได้เรียนรู้ ได้ประสบการณ์ ได้ลองคิดและลงมือทำจริง สามารถนำไปจัดกิจกรรมได้เลย',
  },
  {
    id: 'sai',
    name: 'ทราย',
    headline: 'หลังจากจบ session รู้สึกได้ว่าตัวเองยอมรับสิ่งที่เกิดขึ้นและยอมรับสิ่งที่ตัวเองเป็นอยู่ได้อย่างแท้จริง การก้าวครั้งถัดไปเลยมีความมั่นคงมากขึ้น',
    src: '/images/fa-vithitham-reviews/review-07-sai.jpg',
    alt: 'รีวิวจาก ทราย ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1: หลังจากจบ session รู้สึกได้ว่าตัวเองยอมรับสิ่งที่เกิดขึ้นและยอมรับสิ่งที่ตัวเองเป็นอยู่ได้อย่างแท้จริง การก้าวครั้งถัดไปเลยมีความมั่นคงมากขึ้น',
  },
];

export const FaVithithamGen1Reviews: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GEN1_REVIEWS.length) % GEN1_REVIEWS.length
    );
  }, []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GEN1_REVIEWS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section
      id="gen1-reviews"
      className="rounded-[28px] bg-[#FAF7F0] border border-[#C59B38]/35 p-6 sm:p-8 md:p-10 shadow-sm space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1D3A] text-[#F3D078] text-[11px] font-bold uppercase tracking-widest">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            Participant Voice • รีวิวจริงจากรุ่นที่ 1 ({GEN1_REVIEWS.length} ท่าน)
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1D3A]">
            เสียงสะท้อนจากผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1
          </h2>
          <p className="text-sm text-[#0B1D3A]/75 max-w-2xl">
            ความรู้สึกจริงและสิ่งที่ผู้เข้าร่วมรุ่นแรกได้รับกลับไปประยุกต์ใช้ ทั้งด้านการดูแลสภาวะใจและการนำกระบวนการ (คลิกที่การ์ดเพื่อขยายอ่านแบบเต็มจอ)
          </p>
        </div>

        {/* Quick Reviewer Pills */}
        <div className="flex flex-wrap gap-1.5">
          {GEN1_REVIEWS.map((rev, idx) => (
            <button
              key={rev.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="px-3 py-1.5 rounded-full bg-white hover:bg-[#0B1D3A] hover:text-[#F3D078] border border-[#C59B38]/35 text-xs font-bold text-[#0B1D3A] transition shadow-xs"
            >
              {rev.name}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Uncropped Testimonial Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {GEN1_REVIEWS.map((review, idx) => (
          <button
            key={review.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`ขยายอ่านรีวิวของ ${review.name}`}
            className="group relative w-full rounded-2xl overflow-hidden bg-white border-2 border-[#C59B38]/35 hover:border-[#C59B38] shadow-sm hover:shadow-xl transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-[#C59B38]"
          >
            <img
              src={review.src}
              alt={review.alt}
              loading="lazy"
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0B1D3A]/85 backdrop-blur-sm border border-[#C59B38]/50 text-[#F3D078] text-[10px] font-bold inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-3 h-3" /> ขยายอ่าน
            </div>
          </button>
        ))}
      </div>

      {/* Subtle Footer Summary */}
      <div className="pt-2 flex items-center justify-center gap-2 text-xs text-[#0B1D3A]/70 font-medium">
        <Sparkles className="w-4 h-4 text-[#C59B38] shrink-0" />
        <span>บันทึกจากผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1 ณ บ้านมิถุนา • เปิดรับสมัครรุ่นที่ 2 แล้ววันนี้</span>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`รีวิวจาก ${GEN1_REVIEWS[selectedIndex].name}`}
          className="fixed inset-0 z-[200] bg-[#0B1D3A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={handleClose}
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="ปิดหน้าต่างรีวิว"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-20"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="รีวิวก่อนหน้า"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] text-white flex items-center justify-center transition z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="รีวิวถัดไป"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] text-white flex items-center justify-center transition z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[82vh] overflow-y-auto rounded-2xl border-2 border-[#C59B38]/50 shadow-2xl">
              <img
                src={GEN1_REVIEWS[selectedIndex].src}
                alt={GEN1_REVIEWS[selectedIndex].alt}
                className="w-full h-auto max-w-[920px] block"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-white/85">
              <span className="px-3 py-0.5 rounded-full bg-[#C59B38]/25 text-[#F3D078] font-bold">
                {GEN1_REVIEWS[selectedIndex].name}
              </span>
              <span className="font-mono text-white/60">
                {selectedIndex + 1} / {GEN1_REVIEWS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
