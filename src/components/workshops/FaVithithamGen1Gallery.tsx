'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, ZoomIn, MapPin, Play, ExternalLink } from 'lucide-react';

interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  featured?: boolean;
  objectPosition?: string;
}

const GEN1_PHOTOS: GalleryPhoto[] = [
  {
    src: '/images/fa-vithitham-gen1/gen1-13-group-baan-mithuna.jpg',
    alt: 'ภาพหมู่ผู้เข้าร่วม Fa วิถีธรรม รุ่นที่ 1 หน้าบ้านมิถุนา',
    caption: 'ภาพหมู่ปิดรุ่นที่ 1 ณ บ้านมิถุนา — บรรยากาศอบอุ่น เต็มไปด้วยพลังบวกและมิตรภาพ',
    tag: 'ภาพหมู่รุ่นที่ 1',
    featured: true,
    objectPosition: 'object-center',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-06-group-dialogue.jpg',
    alt: 'วงสนทนากระบวนการใต้ร่มไม้ บ้านมิถุนา',
    caption: 'วงสนทนาเรียนรู้ร่วมกันใต้ร่มเงาธรรมชาติ เปิดพื้นที่ปลอดภัยในการรับฟังอย่างลึกซึ้ง',
    tag: 'วงสนทนากระบวนการ',
    featured: true,
    objectPosition: 'object-center',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-01-opening-circle.jpg',
    alt: 'ครูเด่น มาสเตอร์ฟา นำเปิดวงกระบวนการรุ่นที่ 1',
    caption: 'ครูเด่น มาสเตอร์ฟา นำเปิดวงและปรับสภาวะภายในก่อนเริ่มต้นกระบวนการ',
    tag: 'เปิดพื้นที่ปลอดภัย',
    objectPosition: 'object-center',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-02-singing-bowl-cards.jpg',
    alt: 'ขันทิเบตและไพ่กระบวนการสีเขียวมรกต',
    caption: 'ขันทิเบตและไพ่กระบวนการ เครื่องมือชวนกลับมาอยู่กับสติและปัจจุบันขณะ',
    tag: 'เครื่องมือสติ',
    objectPosition: 'object-center',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-03-deep-listening-pair.jpg',
    alt: 'ฝึกจับคู่รับฟังอย่างลึกซึ้งด้วยไพ่สะท้อนตน',
    caption: 'ฝึกจับคู่รับฟังอย่างลึกซึ้ง (Deep Listening) ผ่านไพ่สะท้อนตน',
    tag: 'Deep Listening',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-04-sharing-reflection.jpg',
    alt: 'แลกเปลี่ยนมุมมองและสภาวะภายในอย่างปลอดภัย',
    caption: 'แลกเปลี่ยนมุมมองและสภาวะภายในอย่างเปิดใจในบรรยากาศที่เป็นกันเอง',
    tag: 'สะท้อนเรียนรู้',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-05-joyful-connection.jpg',
    alt: 'รอยยิ้มและเสียงหัวเราะในวงสนทนากระบวนการ',
    caption: 'รอยยิ้มและเสียงหัวเราะที่เกิดขึ้นอย่างเป็นธรรมชาติเมื่อใจผ่อนคลาย',
    tag: 'ความเบิกบาน',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-07-card-safe-to-shine.jpg',
    alt: 'ผู้เข้าร่วมถือไพ่ It is Safe for You to Shine',
    caption: 'ช่วงเวลาแห่งการค้นพบข้อความสะท้อนใจ “It is Safe for You to Shine”',
    tag: 'Insight Card',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-08-mindful-sharing.jpg',
    alt: 'แบ่งปันประสบการณ์จากสภาวะปัจจุบัน',
    caption: 'แบ่งปันประสบการณ์และพลังบวกจากการฝึกสังเกตสภาวะภายใน',
    tag: 'แบ่งปันสภาวะ',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-09-card-healing-lineage.jpg',
    alt: 'ผู้เข้าร่วมถือไพ่ Healing Myself Heals My Lineage',
    caption: 'เชื่อมโยงการเยียวยาภายใน “Healing Myself Heals My Lineage”',
    tag: 'Inner Healing',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-10-card-relationships.jpg',
    alt: 'ความเบิกบานใจจากการตกผลึกเรื่องความสัมพันธ์',
    caption: 'ความสุขและรอยยิ้มจากการตกผลึกมุมมองใหม่ด้านความสัมพันธ์',
    tag: 'ตกผลึก',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-11-kruden-divine-card.jpg',
    alt: 'ครูเด่น มาสเตอร์ฟา กับไพ่กระบวนการ',
    caption: 'ครูเด่น มาสเตอร์ฟา กับบรรยากาศการนำกระบวนการที่อบอุ่นและเป็นกันเอง',
    tag: 'ครูเด่น มาสเตอร์ฟา',
    objectPosition: 'object-top',
  },
  {
    src: '/images/fa-vithitham-gen1/gen1-12-group-selfie.jpg',
    alt: 'ภาพเซลฟี่ครอบครัว Fa วิถีธรรม รุ่นที่ 1',
    caption: 'ภาพความประทับใจและมิตรภาพอันงดงามของครอบครัว Fa วิถีธรรม รุ่นที่ 1',
    tag: 'มิตรภาพรุ่นที่ 1',
    objectPosition: 'object-top',
  },
];

export const FaVithithamGen1Gallery: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GEN1_PHOTOS.length) % GEN1_PHOTOS.length
    );
  }, []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GEN1_PHOTOS.length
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

  const featuredPhotos = GEN1_PHOTOS.slice(0, 2);
  const gridPhotos = GEN1_PHOTOS.slice(2);

  return (
    <section
      id="gen1-gallery"
      className="rounded-[28px] bg-white border border-[#0F2347]/10 p-6 sm:p-8 md:p-10 shadow-sm space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold uppercase tracking-widest">
              <Camera className="w-3.5 h-3.5" />
              Cohort 1 Highlights • 1 Video &amp; {GEN1_PHOTOS.length} Photos
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0B1D3A]/5 text-[#0B1D3A]/75 text-[11px] font-semibold">
              <MapPin className="w-3 h-3 text-[#C59B38]" />
              ณ บ้านมิถุนา
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1D3A]">
            ภาพบรรยากาศจริงจาก Fa วิถีธรรม รุ่นที่ 1
          </h2>
          <p className="text-sm text-[#0B1D3A]/70 max-w-2xl">
            ความสงบเย็น รอยยิ้ม และพื้นที่ปลอดภัยที่เกิดขึ้นจริงจากการฝึกปฏิบัติร่วมกัน คลิกที่ภาพเพื่อขยายดูรายละเอียดได้ทุกภาพ
          </p>
        </div>
      </div>

      {/* Featured Showcase: Vertical Shorts Video + 2 Highlight Photos */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* YouTube Shorts Video Card (9:16) */}
        <div className="lg:col-span-4 rounded-2xl bg-[#0B1D3A] border border-[#C59B38]/40 p-3.5 shadow-md flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F3D078] uppercase tracking-wider">
              <Play className="w-3.5 h-3.5 fill-[#F3D078]" />
              คลิปรีวิวบรรยากาศ รุ่นที่ 1
            </span>
            <span className="text-[10px] text-white/60 font-semibold">Shorts</span>
          </div>

          <div className="w-full max-w-[280px] lg:max-w-none mx-auto aspect-[9/16] rounded-xl overflow-hidden bg-black border border-white/10 shadow-inner">
            <iframe
              src="https://www.youtube.com/embed/4P46kWJDsuU?rel=0"
              title="คลิปบรรยากาศจริง Fa วิถีธรรม รุ่นที่ 1"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="w-full h-full"
            />
          </div>

          <a
            href="https://youtube.com/shorts/4P46kWJDsuU"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] text-white/90 text-xs font-bold transition"
          >
            เปิดดูบน YouTube <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Featured 2 Highlight Photos Stacked to Match Video Height */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {featuredPhotos.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`เปิดดูภาพ: ${photo.alt}`}
              className="group relative aspect-[16/10] lg:aspect-auto lg:min-h-[240px] w-full h-full overflow-hidden rounded-2xl bg-[#0B1D3A]/10 border border-[#C59B38]/30 text-left focus:outline-none focus:ring-2 focus:ring-[#C59B38]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/85 via-[#0B1D3A]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full bg-[#0B1D3A]/80 backdrop-blur-sm border border-[#C59B38]/40 text-[#F3D078] text-[10px] font-bold">
                  {photo.tag}
                </span>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-xs sm:text-sm font-medium text-white leading-snug line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Remaining 11 Photos Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {gridPhotos.map((photo, idx) => {
          const actualIndex = idx + 2;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedIndex(actualIndex)}
              aria-label={`เปิดดูภาพ: ${photo.alt}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0B1D3A]/10 border border-slate-200/80 hover:border-[#C59B38]/60 text-left transition focus:outline-none focus:ring-2 focus:ring-[#C59B38]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#0B1D3A]/70 text-[#F3D078] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="inline-block text-[10px] font-bold text-[#F3D078] mb-0.5">
                  {photo.tag}
                </span>
                <p className="text-[11px] text-white/95 leading-snug line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="แสดงภาพบรรยากาศ Fa วิถีธรรม รุ่นที่ 1 แบบเต็มจอ"
          className="fixed inset-0 z-[200] bg-[#0B1D3A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={handleClose}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="ปิดหน้าต่างแสดงภาพ"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-20"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="ภาพก่อนหน้า"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] text-white flex items-center justify-center transition z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="ภาพถัดไป"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] text-white flex items-center justify-center transition z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image & Caption Container */}
          <div
            className="max-w-5xl w-full flex flex-col items-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center justify-center w-full">
              <img
                src={GEN1_PHOTOS[selectedIndex].src}
                alt={GEN1_PHOTOS[selectedIndex].alt}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-2xl border border-[#C59B38]/40 shadow-2xl"
              />
            </div>
            <div className="text-center space-y-1.5 max-w-2xl px-4">
              <div className="flex items-center justify-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C59B38]/20 text-[#F3D078] font-bold">
                  {GEN1_PHOTOS[selectedIndex].tag}
                </span>
                <span className="text-white/60 font-mono">
                  {selectedIndex + 1} / {GEN1_PHOTOS.length}
                </span>
              </div>
              <p className="text-sm sm:text-base text-white/95 font-medium">
                {GEN1_PHOTOS[selectedIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
