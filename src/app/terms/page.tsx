import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CONTACT_INFO } from '@/constants/levels';
import { FileText, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function TermsPage() {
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
              <FileText size={12} /> Terms of Service
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold">
              ข้อกำหนดและเงื่อนไขการใช้งาน
            </h1>
            <p className="text-sm text-white/75">
              THE FACILITORIUM (FA-OS) × CAP Vision Institute • อัปเดตล่าสุด: 2026
            </p>
          </div>

          <div className="bg-white rounded-[28px] border border-[#0F2347]/10 shadow-sm p-6 sm:p-10 space-y-8 text-sm text-[#0F2347]/80 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-[#0F2347]">
                1. ขอบเขตการให้บริการ (Scope of Service)
              </h2>
              <p>
                แพลตฟอร์ม The Facilitorium (FA-OS) ให้บริการระบบการเรียนรู้ หลักสูตรพัฒนาทักษะการสื่อสาร 5 ระดับ
                โปรแกรมวิทยากรและกระบวนกร 5 ระดับ เครื่องมือออกแบบการสอน (Template 9 ช่อง, Digital AAR Card)
                และพื้นที่ชุมชนการเรียนรู้ (PLC Sanctuary) ภายใต้การดูแลของ CAP Vision Institute
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-[#0F2347]">
                2. สิทธิ์การใช้งานและทรัพย์สินทางปัญญา (Intellectual Property)
              </h2>
              <p>
                เนื้อหาวิดีโอ บทเรียน เอกสารประกอบ เฟรมเวิร์ก DMF / CAP / Template 9 ช่อง และชุดเครื่องมือทั้งหมดบนเว็บไซต์
                เป็นลิขสิทธิ์ของ CAP Vision Institute และครูเด่น มาสเตอร์ฟา อนุญาตให้ผู้เรียนและสมาชิกนำไปใช้เพื่อการพัฒนาตนเอง
                หรือการสอนภายในขอบเขตที่ได้รับอนุญาต ห้ามทำซ้ำ ดัดแปลง หรือจำหน่ายต่อโดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-[#0F2347]">
                3. การสมัครสมาชิก VIP และการยกเลิก (Membership &amp; Billing)
              </h2>
              <p>
                สมาชิก VIP (฿590/เดือน) จะได้รับสิทธิ์เข้าถึงคอร์สเรียนออนไลน์ เครื่องมือระดับ Pro และ Community
                ตลอดระยะเวลาที่เป็นสมาชิก ชำระเงินผ่านระบบ Stripe และสามารถยกเลิกการต่ออายุอัตโนมัติได้ทุกเมื่อก่อนรอบบิลถัดไป
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-[#0F2347]">
                4. แนวปฏิบัติในพื้นที่ปลอดภัย (Sanctuary Community Guidelines)
              </h2>
              <p>
                สมาชิกตกลงที่จะสื่อสารด้วยความเคารพ สร้างพื้นที่ปลอดภัยทางจิตใจ (Psychological Safety)
                ไม่เผยแพร่ข้อมูลส่วนบุคคลของผู้อื่น หรือเนื้อหาที่ละเมิดกฎหมายและความสงบเรียบร้อย
              </p>
            </section>

            <section className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="text-[#C59B38] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-bold text-[#0F2347]">ติดต่อสอบถามเกี่ยวกับข้อกำหนดการใช้งาน</div>
                  <div className="text-[#0F2347]/65">
                    LINE OA: {CONTACT_INFO.lineOA} • โทร: {CONTACT_INFO.tel} • อีเมล: {CONTACT_INFO.email}
                  </div>
                </div>
              </div>
              <Link
                href="/privacy"
                className="text-xs font-bold text-[#C59B38] hover:underline shrink-0"
              >
                อ่านนโยบายความเป็นส่วนตัว →
              </Link>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
