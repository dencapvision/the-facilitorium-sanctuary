import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CONTACT_INFO } from '@/constants/levels';
import { ShieldCheck, Cookie, ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] relative overflow-hidden">
      <div className="fixed inset-0 sanctuary-grain z-0 opacity-[0.03] pointer-events-none"></div>

      <Navbar />

      <section className="relative pt-28 pb-20 px-4 z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2347]/65 hover:text-[#C59B38] transition"
          >
            <ArrowLeft size={14} /> กลับสู่หน้าหลัก
          </Link>

          <div className="bg-[#0B1D3A] text-white rounded-[28px] p-8 sm:p-10 border border-[#C59B38]/30 shadow-xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C59B38]/15 border border-[#C59B38]/30 text-[#C59B38] text-[10px] font-bold tracking-[0.2em] uppercase">
              <ShieldCheck size={12} /> Privacy Policy &amp; Cookies
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold">
              นโยบายความเป็นส่วนตัวและคุกกี้
            </h1>
            <p className="text-sm text-white/75">
              THE FACILITORIUM (FA-OS) × CAP Vision Institute • มาตรฐานการคุ้มครองข้อมูลส่วนบุคคล (PDPA)
            </p>
          </div>

          <div className="bg-white rounded-[28px] border border-[#0F2347]/10 shadow-sm p-6 sm:p-10 space-y-8 text-sm text-[#0F2347]/80 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-[#0F2347]">
                1. ข้อมูลที่เราจัดเก็บ (Information We Collect)
              </h2>
              <p>
                เราจัดเก็บข้อมูลเท่าที่จำเป็นต่อการให้บริการระบบ FA-OS ได้แก่ ชื่อ-นามสกุล อีเมล รหัสสมาชิก (Member Code)
                ข้อมูลการเข้าสู่ระบบผ่าน LINE OAuth / อีเมล ประวัติการเรียน ความก้าวหน้าในหลักสูตร 5 ระดับ
                และผลงานที่คุณบันทึกไว้ในระบบ (เช่น Template 9 ช่อง, AAR Card และ 7-Day Action Commitments)
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-[#0F2347]">
                2. วัตถุประสงค์การใช้ข้อมูลและการรักษาความปลอดภัย
              </h2>
              <p>
                ข้อมูลของคุณถูกใช้เพื่อยืนยันตัวตน จัดการสิทธิ์สมาชิก VIP ออกใบรับรอง (Certificate)
                และปรับปรุงประสบการณ์การเรียนรู้ ข้อมูลทั้งหมดจัดเก็บอย่างปลอดภัยบนระบบฐานข้อมูลที่มีการควบคุมสิทธิ์ (RLS)
                และไม่ถูกนำไปขายหรือเปิดเผยต่อบุคคลภายนอกโดยไม่ได้รับความยินยอม
              </p>
            </section>

            <section id="cookies" className="scroll-mt-28 space-y-3 pt-4 border-t border-[#0F2347]/10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C59B38]">
                <Cookie size={15} /> Cookie Policy
              </div>
              <h2 className="text-lg font-serif font-bold text-[#0F2347]">
                3. นโยบายการใช้คุกกี้ (Cookies &amp; Local Storage)
              </h2>
              <p>
                The Facilitorium ใช้คุกกี้ที่จำเป็น (Essential Cookies) สำหรับการรักษาสถานะการเข้าสู่ระบบ (Session)
                ความปลอดภัยในการยืนยันตัวตน และใช้ Local Storage เพื่อช่วยให้ผู้ใช้งานทั่วไปสามารถทดลองร่าง
                Template 9 ช่อง และ AAR Card ได้อย่างต่อเนื่องก่อนเข้าสู่ระบบ
              </p>
            </section>

            <section className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs space-y-1">
                <div className="font-bold text-[#0F2347]">
                  สอบถามหรือใช้สิทธิ์เกี่ยวกับข้อมูลส่วนบุคคล (PDPA)
                </div>
                <div className="text-[#0F2347]/65">
                  ติดต่อ LINE OA: {CONTACT_INFO.lineOA} • โทร: {CONTACT_INFO.tel} • อีเมล: {CONTACT_INFO.email}
                </div>
              </div>
              <Link
                href="/terms"
                className="text-xs font-bold text-[#C59B38] hover:underline shrink-0"
              >
                อ่านข้อกำหนดการใช้งาน →
              </Link>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
