'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { LevelKey, ProgramTrack } from '@/types';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FacilitatorChat } from '@/components/ai/FacilitatorChat';
import { SessionDesigner } from '@/components/tools/SessionDesigner';
import { Template9BoxBuilder } from '@/components/tools/Template9BoxBuilder';
import { AARCardTool } from '@/components/tools/AARCardTool';
import { SelfTalkOracleDrawer } from '@/components/tools/SelfTalkOracleDrawer';
import {
  Wrench,
  Cpu,
  Layout,
  Search,
  CheckCircle2,
  Zap,
  Layers,
  Lock,
  LayoutGrid,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';

type WorkbenchTab = 'canvas' | 'aar' | 'oracle' | 'designer';

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('canvas');
  const [urlTrack, setUrlTrack] = useState<ProgramTrack>('communication');
  const [urlPreset, setUrlPreset] = useState<LevelKey>('L1');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    const trackParam = params.get('track');
    const presetParam = params.get('preset');

    if (
      tabParam === 'canvas' ||
      tabParam === 'aar' ||
      tabParam === 'oracle' ||
      tabParam === 'designer'
    ) {
      setActiveTab(tabParam);
    }
    if (trackParam === 'communication' || trackParam === 'facilitator') {
      setUrlTrack(trackParam);
    }
    if (presetParam && ['L1', 'L2', 'L3', 'L4', 'L5'].includes(presetParam)) {
      setUrlPreset(presetParam as LevelKey);
    }
  }, []);

  const categories = ['All', 'Process Engine', 'Workshop Deck', 'Digital Resource', 'Template'];

  const tools = [
    {
      id: 1,
      title: 'The Wise Companion',
      category: 'Process Engine',
      desc: 'ผู้ช่วยอัจฉริยะที่จะร่วมเดินทางเพื่อออกแบบ Workshop, กิจกรรม และ Script การสื่อสารระดับมาสเตอร์ฟากับคุณ',
      icon: <Cpu className="w-6 h-6" />,
      tag: 'Member Exclusive',
      isPremium: true,
      targetTab: 'designer' as WorkbenchTab,
      image:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 2,
      title: 'Facilitation Activity Cards',
      category: 'Workshop Deck',
      desc: 'สำรับไพ่ Self-Talk & Oracle Cards สำหรับ Ice Breaking, Mindset Shift และ Reflection ที่ได้ผลจริง',
      icon: <Layers className="w-6 h-6" />,
      tag: 'Digital Deck',
      isPremium: false,
      targetTab: 'oracle' as WorkbenchTab,
      image:
        'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 3,
      title: 'Session Architect Pro (9-Box)',
      category: 'Template',
      desc: 'เทมเพลต Template 9 ช่องสำหรับออกแบบหลักสูตรและบทพูดพร้อม 5 Presets (Level 1–5)',
      icon: <Layout className="w-6 h-6" />,
      tag: 'Framework',
      isPremium: false,
      targetTab: 'canvas' as WorkbenchTab,
      image:
        'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 4,
      title: 'Visual Facilitation Kit',
      category: 'Digital Resource',
      desc: 'รวมภาพ Vector และ Icon สำหรับใช้ในงาน Graphic Recording และสไลด์การสอน',
      icon: <Layers className="w-6 h-6" />,
      tag: 'Assets',
      isPremium: false,
      targetTab: 'canvas' as WorkbenchTab,
      image:
        'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 5,
      title: 'Digital AAR & 7-Day Checklist',
      category: 'Template',
      desc: 'การ์ดสะท้อนคิด (What-So What-Now What / Start-Stay-Stop) และพันธสัญญา 7 วัน',
      icon: <CheckCircle2 className="w-6 h-6" />,
      tag: 'Free Tool',
      isPremium: false,
      targetTab: 'aar' as WorkbenchTab,
      image:
        'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 6,
      title: 'Feedback Loop Generator',
      category: 'Process Engine',
      desc: 'เครื่องมืออำนวยกระบวนการเพื่อสร้างแบบสอบถามประเมินผล Workshop ที่สะท้อนผลลัพธ์ได้จริง',
      icon: <Zap className="w-6 h-6" />,
      tag: 'Beta',
      isPremium: true,
      targetTab: 'aar' as WorkbenchTab,
      image:
        'https://images.unsplash.com/photo-1664575196412-ed801e8333a1?q=80&w=600&auto=format&fit=crop',
    },
  ];

  const filteredTools = tools.filter((tool) => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q || tool.title.toLowerCase().includes(q) || tool.desc.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleOpenTool = (tab: WorkbenchTab) => {
    setActiveTab(tab);
    const el = document.getElementById('faos-workbench');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] relative selection:bg-gold/30">
      <div className="fixed inset-0 sanctuary-grain z-0 opacity-[0.03] pointer-events-none"></div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 pb-12 px-4 sm:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F2347]/10 border border-[#0F2347]/20 text-[#0F2347] text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
            <Wrench size={14} className="text-[#C59B38]" />
            The Toolkit Sanctuary • FA-OS Workbench
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black text-[#0F2347] leading-tight mb-5">
            ยกระดับการสอนด้วย <br />
            <span className="gold-text-gradient">ชุดเครื่องมือระดับโปร</span>
          </h1>
          <p className="text-lg text-[#0F2347]/65 max-w-2xl mx-auto font-light leading-relaxed">
            ใช้งานจริงได้ทันที: Template 9 ช่อง, Digital AAR &amp; 7-Day Action Card,
            Self-Talk &amp; Oracle Cards และ AI Session Designer
          </p>
        </div>
      </section>

      {/* Interactive FA-OS Workbench */}
      <section id="faos-workbench" className="py-6 px-4 relative z-10">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Workbench Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 bg-white p-2 rounded-[22px] border border-[#0F2347]/10 shadow-sm max-w-4xl mx-auto">
            <button
              type="button"
              onClick={() => setActiveTab('canvas')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'canvas'
                  ? 'bg-[#0F2347] text-[#C59B38] shadow-sm'
                  : 'text-[#0F2347]/65 hover:bg-[#0F2347]/5'
              }`}
            >
              <LayoutGrid size={16} /> Template 9 ช่อง
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('aar')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'aar'
                  ? 'bg-[#0F2347] text-[#C59B38] shadow-sm'
                  : 'text-[#0F2347]/65 hover:bg-[#0F2347]/5'
              }`}
            >
              <ClipboardCheck size={16} /> Digital AAR &amp; 7-Day Card
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('oracle')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'oracle'
                  ? 'bg-[#0F2347] text-[#C59B38] shadow-sm'
                  : 'text-[#0F2347]/65 hover:bg-[#0F2347]/5'
              }`}
            >
              <Sparkles size={16} /> Self-Talk &amp; Oracle Cards
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('designer')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'designer'
                  ? 'bg-[#0F2347] text-[#C59B38] shadow-sm'
                  : 'text-[#0F2347]/65 hover:bg-[#0F2347]/5'
              }`}
            >
              <Cpu size={16} /> AI Session Designer
            </button>
          </div>

          {/* Active Workbench Tool */}
          <div>
            {activeTab === 'canvas' && (
              <Template9BoxBuilder
                key={`${urlTrack}-${urlPreset}`}
                initialTrack={urlTrack}
                initialPreset={urlPreset}
              />
            )}
            {activeTab === 'aar' && <AARCardTool />}
            {activeTab === 'oracle' && <SelfTalkOracleDrawer />}
            {activeTab === 'designer' && (
              <div className="max-w-4xl mx-auto">
                <SessionDesigner />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Library Filter & Search */}
      <section className="py-6 px-4 mt-12 border-y border-[#0F2347]/10 bg-white/70 backdrop-blur-sm sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#0F2347] text-[#C59B38] shadow-lg shadow-[#0F2347]/20'
                    : 'text-[#0F2347]/50 hover:text-[#0F2347] hover:bg-[#0F2347]/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80 group">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F2347]/30 group-focus-within:text-[#C59B38] transition-colors"
              size={18}
            />
            <input
              type="text"
              placeholder="ค้นหาเครื่องมือ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-[#0F2347]/5 border-transparent border-2 focus:border-[#C59B38] focus:bg-white outline-none transition-all text-sm font-medium"
            />
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className="group relative bg-white rounded-[28px] border border-[#0F2347]/10 overflow-hidden transition-all duration-500 hover:shadow-premium hover:-translate-y-2 flex flex-col h-full"
              >
                {/* Tool Image Header */}
                <div className="relative h-52 overflow-hidden">
                  <div className="absolute inset-0 bg-[#0F2347]/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img
                    src={tool.image}
                    alt={tool.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-5 right-5 z-20">
                    <span className="px-3.5 py-1.5 rounded-full glass-morphism text-[10px] font-black uppercase tracking-widest text-[#0F2347]">
                      {tool.tag}
                    </span>
                  </div>
                  {tool.isPremium && (
                    <div className="absolute top-5 left-5 z-20">
                      <div className="w-9 h-9 rounded-full bg-[#C59B38]/90 backdrop-blur shadow-lg flex items-center justify-center text-[#0B1D3A]">
                        <Lock size={16} strokeWidth={3} />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-7 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-3 text-[#C59B38]">
                    <div className="p-2 rounded-lg bg-[#C59B38]/10 group-hover:bg-[#C59B38] group-hover:text-white transition-colors duration-500">
                      {tool.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                      {tool.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-[#0F2347] mb-2 group-hover:text-[#C59B38] transition-colors">
                    {tool.title}
                  </h3>

                  <p className="text-sm text-[#0F2347]/60 leading-relaxed font-light mb-6">
                    {tool.desc}
                  </p>

                  <div className="mt-auto pt-5 border-t border-[#0F2347]/10 flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest text-[#0F2347]/40 font-bold mb-0.5">
                        Access Type
                      </span>
                      <span className="text-xs font-black text-[#0F2347]">
                        {tool.isPremium ? 'FA-OS Membership' : 'Public Access'}
                      </span>
                    </div>
                    {tool.isPremium ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenTool(tool.targetTab)}
                          className="px-3.5 py-2.5 rounded-xl border border-[#0F2347]/15 text-[#0F2347] text-xs font-bold hover:bg-[#0F2347]/5 transition"
                        >
                          ทดลองใช้
                        </button>
                        <Link
                          href="/membership"
                          className="px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#C59B38] text-[#0B1D3A] hover:bg-[#0F2347] hover:text-[#C59B38] transition-all"
                        >
                          VIP
                        </Link>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenTool(tool.targetTab)}
                        className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider border border-[#0F2347]/15 text-[#0F2347] hover:bg-[#0F2347] hover:text-white transition-all"
                      >
                        Open Tool
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredTools.length === 0 && (
            <div className="py-24 text-center">
              <div className="inline-block p-6 rounded-3xl bg-[#0F2347]/5 text-[#0F2347]/20 mb-4">
                <Search size={44} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#0F2347]">
                ยังไม่พบเครื่องมือในหมวดหมู่นี้
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-6 text-[#C59B38] font-bold underline decoration-2 underline-offset-4"
              >
                แสดงผลทั้งหมด
              </button>
            </div>
          )}
        </div>
      </section>

      <FacilitatorChat />
      <Footer />
    </main>
  );
}
