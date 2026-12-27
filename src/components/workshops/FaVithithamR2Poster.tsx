'use client';

import React from 'react';
import { ExternalLink, MapPin, Phone, Globe } from 'lucide-react';

const POSTER_IMAGES = {
  logoFacilitorium:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1796829539/Logo_The_Facilitorium_dpnbrh.png',
  logoCapVision:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1784901492/cap_vision_logo_rjidzq.png',
  kruDenPortrait:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1784901480/den-master-fa_diwgcx.png',
  workshopMain:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1798373622/LINE_ALBUM_Fa_%E0%B8%A7%E0%B8%B4%E0%B8%96%E0%B8%B5%E0%B8%98%E0%B8%A3%E0%B8%A3%E0%B8%A1_%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99%E0%B9%81%E0%B8%A3%E0%B8%81_261227_1_rho5i2.jpg',
  workshopSub1:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1798373622/LINE_ALBUM_Fa_%E0%B8%A7%E0%B8%B4%E0%B8%96%E0%B8%B5%E0%B8%98%E0%B8%A3%E0%B8%A3%E0%B8%A1_%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99%E0%B9%81%E0%B8%A3%E0%B8%81_261227_32_nuhhyh.jpg',
  workshopSub2:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1798373621/LINE_ALBUM_Fa_%E0%B8%A7%E0%B8%B4%E0%B8%96%E0%B8%B5%E0%B8%98%E0%B8%A3%E0%B8%A3%E0%B8%A1_%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99%E0%B9%81%E0%B8%A3%E0%B8%81_261227_7_npmwqv.jpg',
  workshopSub3:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1798373622/LINE_ALBUM_Fa_%E0%B8%A7%E0%B8%B4%E0%B8%96%E0%B8%B5%E0%B8%98%E0%B8%A3%E0%B8%A3%E0%B8%A1_%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99%E0%B9%81%E0%B8%A3%E0%B8%81_261227_17_obpwps.jpg',
  workshopSub4:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1798373622/LINE_ALBUM_Fa_%E0%B8%A7%E0%B8%B4%E0%B8%96%E0%B8%B5%E0%B8%98%E0%B8%A3%E0%B8%A3%E0%B8%A1_%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99%E0%B9%81%E0%B8%A3%E0%B8%81_261227_14_d8onv3.jpg',
  qrRegister:
    'https://res.cloudinary.com/dmo4kq7ej/image/upload/v1798373902/qrcode_facilitorium.denmasterfa.com_lepwde.png',
};

export const FaVithithamR2Poster: React.FC = () => {
  return (
    <div className="w-full max-w-[460px] mx-auto space-y-3">
      {/* 3:4 Poster Card */}
      <div className="relative w-full bg-[#FAF7F0] text-[#0B1D3A] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C59B38]/70 flex flex-col">
        {/* Inner Architectural Gold Border */}
        <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#C59B38]/40 z-30" />

        {/* 1 & 2. Hero Banner + Co-Branding Pill */}
        <div className="relative bg-[#0B1D3A] px-5 pb-6 text-center">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, rgba(243, 208, 120, 0.16) 0%, rgba(11, 29, 58, 0) 68%)',
            }}
          />

          {/* Centered White Co-Branding Pill */}
          <div className="relative z-20 mx-auto w-fit bg-white rounded-b-xl px-4 py-1.5 shadow-md flex items-center justify-center gap-2.5 mb-3 border-x border-b border-[#C59B38]/30">
            <img
              src={POSTER_IMAGES.logoFacilitorium}
              alt="The Facilitorium Logo"
              className="h-6 w-auto object-contain"
            />
            <span className="text-slate-400 font-light text-sm select-none">×</span>
            <img
              src={POSTER_IMAGES.logoCapVision}
              alt="CAP Vision Institute Logo"
              className="h-5 w-auto object-contain"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="flex items-center justify-center gap-2 w-full max-w-[300px] mb-2">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#F3D078]/70" />
              <span className="font-heading text-[9px] font-semibold tracking-[0.14em] text-[#F3D078] uppercase whitespace-nowrap">
                THE ART OF MINDFUL SPACE HOLDING
              </span>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#F3D078]/70" />
            </div>

            <div
              className="px-4 py-0.5 rounded-full shadow-sm mb-2"
              style={{
                background: 'linear-gradient(90deg, #B88B28 0%, #DFBA5A 50%, #B88B28 100%)',
              }}
            >
              <p className="font-heading text-[10px] font-bold text-[#0B1D3A] tracking-wide">
                ผ่านพ้นอย่างงดงามจากรุ่นที่ 1 • เตรียมพบกับ
              </p>
            </div>

            <h2 className="font-heading font-extrabold text-4xl leading-tight tracking-tight text-white mb-1">
              Fa วิถีธรรม
            </h2>
            <p className="font-heading font-semibold text-xs text-white/95">
              ศิลปะการนำพาผู้คนด้วยสติ ความสงบ และพื้นที่ปลอดภัย
            </p>
          </div>

          {/* Overlapping Gold Ribbon Badge */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 z-20">
            <div
              className="px-5 py-1 rounded-full shadow-md"
              style={{
                background: 'linear-gradient(90deg, #B88B28 0%, #DFBA5A 50%, #B88B28 100%)',
              }}
            >
              <span className="font-heading font-bold text-xs text-[#0B1D3A] tracking-wide whitespace-nowrap">
                เปิดรับสมัคร รุ่นที่ 2
              </span>
            </div>
          </div>
        </div>

        {/* 3. Date & Scarcity Strip */}
        <div className="bg-[#FAF7F0] pt-5 pb-2.5 px-4 text-center">
          <p className="font-heading font-bold text-xs sm:text-sm text-[#0B1D3A]">
            วันเสาร์ที่ 27 กุมภาพันธ์ 2570 <span className="text-[#C59B38] mx-1">|</span> เวลา 09.00 – 16.00 น.
          </p>
          <p className="font-heading font-medium text-[11px] text-[#0B1D3A]/85 mt-0.5">
            รับจำนวนจำกัดเพียง 20 ท่าน
          </p>
        </div>

        {/* 4. Photo Collage */}
        <div className="relative">
          <div className="grid grid-cols-12 h-[150px] border-y-2 border-[#C59B38]/80 bg-[#C59B38]/80 gap-[2px]">
            <div className="col-span-6 overflow-hidden bg-[#0B1D3A]/10">
              <img
                src={POSTER_IMAGES.workshopMain}
                alt="บรรยากาศวงสนทนาใต้ร่มไม้ รุ่นที่ 1"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="col-span-6 grid grid-cols-2 grid-rows-2 gap-[2px] bg-[#C59B38]/80 h-full">
              {[
                POSTER_IMAGES.workshopSub1,
                POSTER_IMAGES.workshopSub2,
                POSTER_IMAGES.workshopSub3,
                POSTER_IMAGES.workshopSub4,
              ].map((src, i) => (
                <div key={i} className="overflow-hidden bg-[#0B1D3A]/10">
                  <img
                    src={src}
                    alt={`ภาพบรรยากาศ Fa วิถีธรรม รุ่นที่ 1 (${i + 1})`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 -bottom-2.5 z-20">
            <div className="bg-[#0B1D3A] px-3.5 py-0.5 rounded-full border border-[#C59B38]/60 shadow">
              <p className="font-heading text-[10px] font-medium text-[#F3D078] whitespace-nowrap">
                ภาพบรรยากาศจริงจาก รุ่นที่ 1 ณ บ้านมิถุนา
              </p>
            </div>
          </div>
        </div>

        {/* 5. Core Philosophy & ADIDS Ribbon */}
        <div className="bg-[#FAF7F0] px-5 pt-5 pb-4">
          <div className="relative rounded-xl border border-[#C59B38]/70 bg-[#F5EFE2]/60 px-4 pt-3 pb-5 text-center shadow-sm">
            <p className="font-heading font-bold text-xs sm:text-sm text-[#0B1D3A] mb-1">
              “สภาวะสำคัญกว่าความรู้ แค่นิ่งดูก็รู้เอง”
            </p>
            <p className="text-[10.5px] text-[#0B1D3A]/90 leading-relaxed">
              อีกหนึ่งมิติของการนำพาการเรียนรู้ ที่ช่วยให้วิทยากร ผู้ช่วยวิทยากร และทีมงานสนับสนุน
              ได้ร่วมกันสร้าง <strong>‘พื้นที่ บรรยากาศ และประสบการณ์ที่ดี’</strong> ให้กับผู้คนได้อย่างมีอารยะ
            </p>

            <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 z-20 w-[88%]">
              <div
                className="py-1 px-3 rounded-full shadow-md flex items-center justify-center gap-1.5 text-[9.5px] font-heading font-bold text-[#0B1D3A]"
                style={{
                  background: 'linear-gradient(90deg, #B88B28 0%, #DFBA5A 50%, #B88B28 100%)',
                }}
              >
                <span>ลองทำ</span>
                <span>→</span>
                <span>ลองคุย</span>
                <span>→</span>
                <span>เติมของ</span>
                <span>→</span>
                <span>ลองเชื่อม</span>
                <span>→</span>
                <span>สรุปใช้</span>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Instructor Profile Strip */}
        <div className="bg-[#FAF7F0] px-5 pt-2 pb-3 flex items-center justify-center">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full p-[1.5px] bg-gradient-to-br from-[#F3D078] to-[#C59B38] shrink-0 shadow">
              <img
                src={POSTER_IMAGES.kruDenPortrait}
                alt="ครูเด่น มาสเตอร์ฟา (อนุสรณ์ หนองนา)"
                className="w-full h-full rounded-full object-cover object-top bg-[#0B1D3A]"
              />
            </div>
            <div>
              <h3 className="font-heading font-bold text-[11.5px] text-[#0B1D3A] leading-snug">
                นำกระบวนการโดย: ครูเด่น มาสเตอร์ฟา (อนุสรณ์ หนองนา)
              </h3>
              <p className="text-[10px] text-[#0B1D3A]/80 mt-0.5">
                ผู้อำนวยการสถาบัน CAP Vision Institute &amp; The Facilitorium | 18+ ปี | 1,000+ เวที
              </p>
            </div>
          </div>
        </div>

        {/* 7. Footer Bar */}
        <div className="bg-[#0B1D3A] text-white px-5 py-3.5 relative z-20">
          <div className="grid grid-cols-12 gap-2 items-center">
            <div className="col-span-5 pr-2 border-r border-white/15">
              <p className="font-heading text-[9px] font-semibold text-[#F3D078] mb-0.5">สถานที่จัดเวิร์คช็อป:</p>
              <div className="flex items-start gap-1">
                <MapPin className="w-3 h-3 text-[#F3D078] shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-bold text-[10px] text-white leading-tight">
                    HOW - House Of Wisdom
                  </p>
                  <p className="text-[9px] text-[#E8D5A3] leading-tight mt-0.5">
                    ม.ธรรมศาสตร์ ศูนย์รังสิต
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-5 pl-1 space-y-0.5 text-[9.5px]">
              <p className="font-heading text-[9px] font-semibold text-[#F3D078]">สำรองที่นั่ง:</p>
              <p className="flex items-center gap-1">
                <Phone className="w-2.5 h-2.5 text-[#F3D078] shrink-0" />
                <span>093-223-5919</span>
              </p>
              <p className="flex items-center gap-1">
                <span className="px-1 rounded bg-[#F3D078] text-[#0B1D3A] font-heading font-bold text-[8px]">
                  LINE
                </span>
                <span>@denmasterfa</span>
              </p>
              <p className="flex items-center gap-1 text-[8.5px] text-slate-300 truncate">
                <Globe className="w-2.5 h-2.5 text-[#F3D078] shrink-0" />
                <span className="truncate">facilitorium.denmasterfa.com</span>
              </p>
            </div>

            <div className="col-span-2 flex flex-col items-center justify-center">
              <div className="bg-white p-1 rounded">
                <img
                  src={POSTER_IMAGES.qrRegister}
                  alt="QR Code สมัครหลักสูตร Fa วิถีธรรม"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span
                className="px-1.5 py-0.5 rounded font-heading font-bold text-[7.5px] text-[#0B1D3A] mt-1 whitespace-nowrap"
                style={{
                  background: 'linear-gradient(90deg, #B88B28 0%, #DFBA5A 50%, #B88B28 100%)',
                }}
              >
                สแกนเพื่อสมัคร
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-size / Printable Poster Link */}
      <div className="flex justify-center">
        <a
          href="/downloads/fa-vithitham-r2-poster.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-[#C59B38]/40 text-[#F3D078] text-xs font-medium transition"
        >
          <ExternalLink size={13} />
          <span>เปิดโปสเตอร์ฉบับเต็ม / พิมพ์ PDF (A4)</span>
        </a>
      </div>
    </div>
  );
};
