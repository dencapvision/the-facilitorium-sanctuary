'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FacilitatorChat } from '@/components/ai/FacilitatorChat';
import { DiagnosticCompassModal } from '@/components/ai/DiagnosticCompassModal';
import { QuickStartModal } from '@/components/exploration/QuickStartModal';
import { PremiumCard } from '@/components/ui/PremiumCard';
import {
  Play,
  PenTool,
  Users,
  Sparkles,
  Globe,
  ShieldCheck,
  Zap,
  Compass,
  ArrowRight,
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [isCompassOpen, setIsCompassOpen] = useState(false);
  const [isQuickStartOpen, setIsQuickStartOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F8FAFC] relative overflow-hidden selection:bg-gold/30">
      {/* Background Texture Overlay */}
      <div className="fixed inset-0 sanctuary-grain z-0 opacity-[0.03] pointer-events-none"></div>

      <Navbar />

      {/* Hero Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Left Content */}
          <div className="lg:col-span-8 space-y-16 relative z-10">
            {/* Elegant Hero Header & Banner */}
            <section className="space-y-8 animate-fade-in text-center lg:text-left">
              <div className="group relative w-full h-[400px] rounded-[2.5rem] overflow-hidden shadow-premium mb-10 border-4 border-white">
                <img
                  src="https://nheppvjayzxlblkeanxs.supabase.co/storage/v1/object/public/The%20Facilitorium/Bradner%20The%20facilitorium1.png"
                  alt="The Facilitorium — โรงเรียนวิทยากรผู้สร้างการเปลี่ยนแปลง"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/90 via-[#0F2347]/30 to-transparent"></div>
                <div className="absolute bottom-10 left-8 right-8 sm:left-10 sm:right-10 flex flex-col items-start text-white">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C59B38]/20 backdrop-blur-md border border-[#C59B38]/40 text-[#C59B38] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
                    <Sparkles size={14} />
                    Established 2024 • FA-OS Ecosystem
                  </div>
                  <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
                    The <span className="text-[#C59B38]">Facilitorium</span> <br />
                    <span className="text-[0.4em] tracking-[0.4em] uppercase font-sans text-[#C59B38]/80 block mt-2">
                      Facilitation Operating System
                    </span>
                  </h1>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#0F2347] leading-[1.1]">
                  ปลุกพลังวิทยากร <br />
                  <span className="gold-text-gradient">ผู้สร้างการเปลี่ยนแปลง</span>
                </h2>
                <p className="text-xl text-[#0F2347]/65 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                  พื้นที่ศักดิ์สิทธิ์สำหรับการบ่มเพาะวิทยากรผู้สร้างผลกระทบ <br className="hidden md:block" />
                  รวม <strong className="font-semibold text-[#0F2347]">โปรแกรมการสื่อสาร 5 ระดับ</strong> และ{' '}
                  <strong className="font-semibold text-[#0F2347]">โปรแกรมวิทยากร 5 ระดับ</strong> พร้อมเครื่องมือระดับสากลไว้ในที่เดียว
                </p>
                <div className="flex flex-wrap gap-3.5 pt-4 justify-center lg:justify-start">
                  <Link
                    href="/join"
                    className="px-7 py-4 bg-[#0F2347] text-[#C59B38] font-bold rounded-2xl shadow-xl hover:bg-[#0B1D3A] transition-all hover:-translate-y-1"
                  >
                    สมัครเข้าสู่ระบบ FA-OS
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsCompassOpen(true)}
                    className="px-7 py-4 bg-[#C59B38] text-[#0B1D3A] font-bold rounded-2xl shadow-lg hover:brightness-105 transition-all hover:-translate-y-1 inline-flex items-center gap-2"
                  >
                    <Compass size={18} />
                    เข็มทิศค้นหาระดับ (30 วินาที)
                  </button>
                  <Link
                    href="/lms"
                    className="px-7 py-4 bg-white border border-[#0F2347]/15 text-[#0F2347] font-bold rounded-2xl hover:bg-[#0F2347]/5 transition-all"
                  >
                    สำรวจ 2 เส้นทาง 5 ระดับ
                  </Link>
                </div>
              </div>
            </section>

            {/* Platform Narrative / About */}
            <section className="relative rounded-[28px] overflow-hidden bg-[#0F2347] p-8 md:p-12 text-white shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C59B38]/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
              <div className="relative z-10 space-y-6">
                <h2 className="text-3xl font-serif font-bold">Why The Facilitorium?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl h-fit">
                      <Zap size={20} className="text-[#C59B38]" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Knowledge Library</h4>
                      <p className="text-sm text-white/70">เข้าถึงคลังวิดีโอและบทความเชิงลึกที่หาไม่ได้จากที่อื่น</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl h-fit">
                      <PenTool size={20} className="text-[#C59B38]" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Advanced Tools</h4>
                      <p className="text-sm text-white/70">เครื่องมือ Template 9 ช่อง, AAR Card และระบบออกแบบการเรียนรู้ที่ช่วยคุณประหยัดเวลา</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl h-fit">
                      <Users size={20} className="text-[#C59B38]" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Vibrant Community</h4>
                      <p className="text-sm text-white/70">เครือข่ายวิทยากรแถวหน้าเพื่อการแลกเปลี่ยนและเติบโตไปด้วยกัน</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl h-fit">
                      <ShieldCheck size={20} className="text-[#C59B38]" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">2 Parallel 5-Level Tracks</h4>
                      <p className="text-sm text-white/70">แยกเส้นทางชัดเจน: โปรแกรมการสื่อสาร 5 ระดับ และโปรแกรมวิทยากร 5 ระดับ</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Free Exploration Section */}
            <section id="exploration" className="scroll-mt-24 space-y-10">
              <div className="flex items-end justify-between border-b border-[#0F2347]/10 pb-6">
                <div>
                  <h2 className="text-4xl font-serif font-bold text-[#0F2347]">สัมผัสประสบการณ์ฟรี</h2>
                  <p className="text-[#0F2347]/50 mt-2">สำรวจคลังความรู้พื้นฐานและเครื่องมือช่วยสอนเบื้องต้น</p>
                </div>
                <Link href="/lms" className="text-[#C59B38] font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                  ดูทั้งหมด <Zap size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bento-grid-custom">
                <button
                  type="button"
                  onClick={() => setIsQuickStartOpen(true)}
                  className="md:col-span-2 group text-left w-full"
                >
                  <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1D3A] p-10 text-white min-h-[300px] flex flex-col justify-end shadow-premium hover:-translate-y-2 transition-all duration-500">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-[#C59B38]/15 blur-[100px] -mr-20 -mt-20 group-hover:bg-[#C59B38]/25 transition-colors"></div>
                    <div className="relative z-10 max-w-lg space-y-4">
                      <span className="inline-block px-4 py-1.5 bg-[#C59B38]/20 backdrop-blur-md rounded-full text-[#C59B38] text-[10px] font-bold tracking-widest uppercase">
                        Featured Content • Interactive
                      </span>
                      <h3 className="text-3xl sm:text-4xl font-serif font-bold">Facilitation Quick Starts</h3>
                      <p className="text-white/75 leading-relaxed text-base sm:text-lg">
                        5 เทคนิคลับการเปิดวงคุยเพื่อสร้างความไว้เนื้อเชื่อใจ (Safety) ในห้องเรียนยุคใหม่
                        ที่วิทยากรมืออาชีพเลือกใช้เพื่อให้ผู้เรียนเปิดใจตั้งแต่นาทีแรก
                      </p>
                      <div className="pt-2 flex items-center gap-3 text-[#C59B38] font-bold">
                        เริ่มเรียน 5 เทคนิคเลย <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                  </div>
                </button>

                <PremiumCard
                  title="Transformative Session Designer"
                  tag="FREE TOOL"
                  isFree={true}
                  href="/tools"
                  description="ทดลองใช้งาน Template 9 ช่อง และระบบช่วยร่างโครงสร้างหลักสูตรเพื่อการเปลี่ยนแปลงภายใน 3 นาที"
                  icon={<Zap size={24} />}
                  className="h-full"
                />
                <PremiumCard
                  title="Community Access"
                  tag="FREE GUEST"
                  isFree={true}
                  href="/community"
                  description="เข้ามาร่วมรับชมกระทู้ยอดนิยม บทเรียน AAR และพูดคุยในฐานะผู้มาเยือน Sanctuary"
                  icon={<Users size={24} />}
                  className="h-full"
                />
              </div>
            </section>
          </div>

          {/* Sidebar Area (Skool-style) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-24 space-y-6">
              {/* Main Join Card */}
              <div className="bg-white rounded-[2.5rem] shadow-premium border border-[#0F2347]/5 overflow-hidden group">
                <div className="h-56 bg-[#0F2347] relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-20 multiply"></div>
                  <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                    <Globe className="text-[#C59B38]/15" size={160} />
                  </div>
                  <div className="absolute bottom-6 left-6">
                    <h4 className="text-[#C59B38] font-serif font-bold bg-[#0B1D3A]/60 backdrop-blur-xl border border-[#C59B38]/30 px-4 py-2 rounded-2xl text-sm">
                      Elite Community
                    </h4>
                  </div>
                </div>
                <div className="p-8 space-y-8">
                  <div className="space-y-3">
                    <h3 className="text-3xl font-serif font-bold text-[#0F2347] leading-tight">
                      โรงเรียนวิทยากร The FACILITORIUM
                    </h3>
                    <p className="text-sm text-[#0F2347]/50 font-medium tracking-wide">By Den Masterfa</p>
                  </div>
                  <p className="text-md leading-relaxed text-[#0F2347]/70 font-light">
                    ร่วมเป็นส่วนหนึ่งของสถาบันที่รวบรวมวิทยากรแถวหน้าของประเทศไทย เพื่อยกระดับทักษะและการเรียนรู้ร่วมกัน
                  </p>
                  <div className="flex justify-between items-center py-6 border-y border-[#0F2347]/5">
                    <div className="text-left">
                      <p className="text-2xl font-serif font-bold text-[#0F2347]">1.2k+</p>
                      <p className="text-[10px] text-[#C59B38] font-bold uppercase tracking-wider">Followers</p>
                    </div>
                    <div className="h-8 w-[1px] bg-[#0F2347]/10"></div>
                    <div className="text-left">
                      <p className="text-2xl font-serif font-bold text-emerald-600">Active</p>
                      <p className="text-[10px] text-[#0F2347]/40 font-bold uppercase tracking-wider">Community</p>
                    </div>
                  </div>
                  <Link
                    href="/membership"
                    className="w-full py-5 bg-[#0F2347] text-[#C59B38] font-bold rounded-[1.5rem] shadow-premium hover:bg-[#0B1D3A] transition-all hover:-translate-y-1 text-lg flex items-center justify-center"
                  >
                    Apply for Sanctuary Access
                  </Link>
                  <div className="flex items-center justify-center gap-2">
                    <ShieldCheck size={14} className="text-[#C59B38]" />
                    <p className="text-[10px] text-[#0F2347]/40 font-medium italic">
                      Exclusive for Certified Facilitators
                    </p>
                  </div>
                </div>
              </div>

              {/* Diagnostic Compass Sidebar Card */}
              <div className="bg-[#0B1D3A] text-white p-6 rounded-3xl border border-[#C59B38]/30 shadow-lg space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#C59B38]/20 text-[#C59B38]">
                    <Compass size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base">Diagnostic Compass</h4>
                    <p className="text-[11px] text-white/60">ค้นหาระดับที่ใช่ใน 5 Levels</p>
                  </div>
                </div>
                <p className="text-xs text-white/75 leading-relaxed">
                  ไม่แน่ใจว่าควรเริ่มที่ Level 1–5 ระดับไหน? ตอบคำถามสั้นๆ 3 ข้อเพื่อรับคำแนะนำเฉพาะคุณ
                </p>
                <button
                  type="button"
                  onClick={() => setIsCompassOpen(true)}
                  className="w-full py-3 bg-[#C59B38] text-[#0B1D3A] font-bold text-xs rounded-xl hover:brightness-105 transition-all flex items-center justify-center gap-2"
                >
                  เริ่มทำแบบประเมินเข็มทิศ <ArrowRight size={14} />
                </button>
              </div>

              {/* Secondary Info Card */}
              <div className="glass-morphism p-6 rounded-3xl border border-[#0F2347]/10">
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck className="text-[#0F2347]" size={20} />
                  <h4 className="font-bold text-[#0F2347]">ระบบสมาชิก VIP</h4>
                </div>
                <p className="text-xs text-[#0F2347]/70 mb-4">
                  สมาชิกจะได้รับสิทธิ์เข้าถึงเครื่องมือออกแบบกระบวนการสอน และคอร์สออนไลน์ระดับ Advanced ทั้งหมด
                </p>
                <Link
                  href="/membership"
                  className="w-full py-2.5 border border-[#0F2347]/20 text-[#0F2347] text-sm font-bold rounded-xl hover:bg-[#0F2347]/5 transition-colors flex items-center justify-center"
                >
                  ดูแผนสมาชิก &amp; อัตราค่าบริการ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DiagnosticCompassModal
        isOpen={isCompassOpen}
        onClose={() => setIsCompassOpen(false)}
        onSelectLevel={(levelId, track) =>
          router.push(`/lms?track=${track || 'communication'}&level=${levelId}`)
        }
      />

      <QuickStartModal
        isOpen={isQuickStartOpen}
        onClose={() => setIsQuickStartOpen(false)}
        onOpenCompass={() => {
          setIsQuickStartOpen(false);
          setIsCompassOpen(true);
        }}
      />

      <FacilitatorChat />
      <Footer />
    </main>
  );
}
