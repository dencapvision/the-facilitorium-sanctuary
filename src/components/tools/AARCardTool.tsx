'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Save,
  Share2,
  CheckCircle2,
  Plus,
  Trash2,
  Calendar,
  BookOpen,
} from 'lucide-react';
import {
  createActionCommitment,
  createCommunityPost,
  deleteAARReflection,
  deleteActionCommitment,
  formatAARForCommunityPost,
  listAARReflections,
  listActionCommitments,
  listCommunityCategories,
  saveAARReflection,
  toggleCommitmentDay,
} from '@/lib/sanctuary-storage';
import {
  AARFramework,
  AARReflection,
  AARResponses,
  ActionCommitment,
} from '@/types';

const MOOD_TAGS = ['ตื่นรู้', 'ไฟลุก', 'สงบนิ่ง', 'ภูมิใจ', 'ท้าทาย'];

interface AARCardToolProps {
  className?: string;
}

export const AARCardTool: React.FC<AARCardToolProps> = ({ className = '' }) => {
  const [framework, setFramework] = useState<AARFramework>('what_so_what_now_what');
  const [sessionTitle, setSessionTitle] = useState<string>('');
  const [moodTag, setMoodTag] = useState<string>('ตื่นรู้');
  const [responses, setResponses] = useState<AARResponses>({
    what: '',
    so_what: '',
    now_what: '',
    start: '',
    stay: '',
    stop: '',
  });
  const [savedAARs, setSavedAARs] = useState<AARReflection[]>([]);
  const [activeAarId, setActiveAarId] = useState<string | undefined>(undefined);
  const [commitments, setCommitments] = useState<ActionCommitment[]>([]);
  const [newCommitmentTitle, setNewCommitmentTitle] = useState<string>('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const loadAll = async () => {
    const [aarList, commList] = await Promise.all([
      listAARReflections(),
      listActionCommitments(),
    ]);
    setSavedAARs(aarList);
    setCommitments(commList);
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const handleSaveAAR = async () => {
    setIsSaving(true);
    setStatusMsg(null);
    try {
      const saved = await saveAARReflection({
        id: activeAarId,
        framework,
        session_title: sessionTitle.trim() || 'บันทึก AAR ประจำวัน',
        responses,
        mood_tag: moodTag,
      });
      setActiveAarId(saved.id);
      setStatusMsg(
        saved.is_guest
          ? 'บันทึก AAR ลงเครื่อง (Guest Mode) เรียบร้อยแล้ว'
          : 'บันทึก AAR ลง Sanctuary Cloud สำเร็จ!'
      );
      await loadAll();
    } catch (err) {
      setStatusMsg(
        err instanceof Error ? err.message : 'ไม่สามารถบันทึก AAR ได้'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateCommitment = async () => {
    const trimmed = newCommitmentTitle.trim();
    if (!trimmed) return;
    try {
      await createActionCommitment({
        title: trimmed,
        aar_id: activeAarId || null,
      });
      setNewCommitmentTitle('');
      await loadAll();
    } catch (err) {
      setStatusMsg(
        err instanceof Error ? err.message : 'ไม่สามารถสร้าง Action 7 วันได้'
      );
    }
  };

  const handleToggleDay = async (commitmentId: string, dayIndex: number) => {
    const updated = await toggleCommitmentDay(commitmentId, dayIndex);
    if (!updated) return;
    setCommitments((prev) =>
      prev.map((c) => (c.id === commitmentId ? updated : c))
    );
  };

  const handleShareToCommunity = async () => {
    setIsSharing(true);
    setShareMsg(null);
    try {
      const aarSnapshot: AARReflection = {
        id: activeAarId || 'draft',
        framework,
        session_title: sessionTitle.trim() || 'บันทึก AAR จากห้องเรียน',
        responses,
        mood_tag: moodTag,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const formatted = formatAARForCommunityPost(aarSnapshot);
      const categories = await listCommunityCategories();
      const targetCat =
        categories.find((c) => c.slug === 'aar-reflections') || categories[0];

      if (!targetCat) {
        throw new Error('ไม่พบหมวดหมู่ Community สำหรับ AAR');
      }

      await createCommunityPost({
        category_id: targetCat.id,
        title: formatted.title,
        content: formatted.content,
        tag: formatted.tag,
        aar_id: activeAarId && !activeAarId.startsWith('guest_') ? activeAarId : null,
      });
      setShareMsg('แชร์ AAR เข้าสู่ Sanctuary Community สำเร็จแล้ว!');
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'กรุณาเข้าสู่ระบบเพื่อแชร์สู่ Community';
      setShareMsg(msg);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <section
      className={`rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-6 md:p-8 space-y-8 ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            Step 5 · After Action Review
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1D3A]">
            AAR Reflection &amp; 7-Day Action Commitment
          </h2>
          <p className="text-sm text-[#0B1D3A]/65">
            ถอดบทเรียนหลังขึ้นเวทีหรือหลังจบคลาส พร้อมตั้งพันธสัญญาฝึกฝน 7 วันและแชร์ให้เพื่อนใน Sanctuary
          </p>
        </div>

        {/* Framework Switcher */}
        <div className="inline-flex p-1 rounded-full bg-[#F8FAFC] border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setFramework('what_so_what_now_what')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${
              framework === 'what_so_what_now_what'
                ? 'bg-[#0B1D3A] text-[#C59B38] shadow'
                : 'text-[#0B1D3A]/70 hover:text-[#0B1D3A]'
            }`}
          >
            What · So What · Now What
          </button>
          <button
            type="button"
            onClick={() => setFramework('start_stay_stop')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${
              framework === 'start_stay_stop'
                ? 'bg-[#0B1D3A] text-[#C59B38] shadow'
                : 'text-[#0B1D3A]/70 hover:text-[#0B1D3A]'
            }`}
          >
            Start · Stay · Stop
          </button>
        </div>
      </div>

      {/* Session Title + Mood */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-7">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1D3A]/65 mb-1.5">
            ชื่อเหตุการณ์ / เวที / คลาสที่เพิ่งจบ
          </label>
          <input
            type="text"
            value={sessionTitle}
            onChange={(e) => setSessionTitle(e.target.value)}
            placeholder="เช่น ฝึกพูด 10-Second Hook รอบแรก หรือ Pitch งานลูกค้า..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
          />
        </div>
        <div className="lg:col-span-5">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0B1D3A]/65 mb-1.5">
            ความรู้สึกหลังจบ (Mood Tag)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MOOD_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setMoodTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                  moodTag === tag
                    ? 'bg-[#C59B38] text-[#0B1D3A]'
                    : 'bg-[#F8FAFC] text-[#0B1D3A]/70 border border-slate-200 hover:border-[#C59B38]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Reflection Boxes */}
      {framework === 'what_so_what_now_what' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2">
            <div className="text-xs font-bold text-[#0B1D3A]">
              1. WHAT <span className="text-[#9A7520]">· สิ่งที่เกิดขึ้น</span>
            </div>
            <textarea
              rows={4}
              value={responses.what || ''}
              onChange={(e) =>
                setResponses((r) => ({ ...r, what: e.target.value }))
              }
              placeholder="เกิดอะไรขึ้นบ้าง? จังหวะไหนที่ทำได้ดีหรือสะดุด?"
              className="w-full bg-white rounded-xl border border-slate-200 p-3 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
            />
          </div>
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2">
            <div className="text-xs font-bold text-[#0B1D3A]">
              2. SO WHAT <span className="text-[#9A7520]">· บทเรียนที่ได้</span>
            </div>
            <textarea
              rows={4}
              value={responses.so_what || ''}
              onChange={(e) =>
                setResponses((r) => ({ ...r, so_what: e.target.value }))
              }
              placeholder="เหตุการณ์นี้สอนอะไรเรา? ค้นพบ Insight อะไรเกี่ยวกับตัวเอง?"
              className="w-full bg-white rounded-xl border border-slate-200 p-3 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
            />
          </div>
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2">
            <div className="text-xs font-bold text-[#0B1D3A]">
              3. NOW WHAT <span className="text-[#9A7520]">· ก้าวต่อไป</span>
            </div>
            <textarea
              rows={4}
              value={responses.now_what || ''}
              onChange={(e) =>
                setResponses((r) => ({ ...r, now_what: e.target.value }))
              }
              placeholder="ใน 7 วันข้างหน้า ฉันจะลงมือทำอะไรทันที 1 อย่าง?"
              className="w-full bg-white rounded-xl border border-slate-200 p-3 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2">
            <div className="text-xs font-bold text-[#0B1D3A]">
              START <span className="text-emerald-700">· สิ่งที่จะเริ่มทำ</span>
            </div>
            <textarea
              rows={4}
              value={responses.start || ''}
              onChange={(e) =>
                setResponses((r) => ({ ...r, start: e.target.value }))
              }
              placeholder="เทคนิคหรือนิสัยใหม่ที่จะเริ่มนำมาใช้ทันที..."
              className="w-full bg-white rounded-xl border border-slate-200 p-3 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
            />
          </div>
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2">
            <div className="text-xs font-bold text-[#0B1D3A]">
              STAY <span className="text-[#9A7520]">· สิ่งที่ดีอยู่แล้ว</span>
            </div>
            <textarea
              rows={4}
              value={responses.stay || ''}
              onChange={(e) =>
                setResponses((r) => ({ ...r, stay: e.target.value }))
              }
              placeholder="จุดแข็งที่ทำได้ดีแล้วและควรรักษาไว้ต่อไป..."
              className="w-full bg-white rounded-xl border border-slate-200 p-3 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
            />
          </div>
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2">
            <div className="text-xs font-bold text-[#0B1D3A]">
              STOP <span className="text-rose-700">· สิ่งที่จะหยุด/ปรับลด</span>
            </div>
            <textarea
              rows={4}
              value={responses.stop || ''}
              onChange={(e) =>
                setResponses((r) => ({ ...r, stop: e.target.value }))
              }
              placeholder="พฤติกรรมหรือความกังวลที่ควรหยุดเพื่อเปิดทางให้ Flow..."
              className="w-full bg-white rounded-xl border border-slate-200 p-3 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
            />
          </div>
        </div>
      )}

      {/* Save & Share Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveAAR}
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1D3A] text-[#C59B38] text-xs font-bold hover:bg-[#0F2347] transition shadow disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'กำลังบันทึก...' : 'บันทึก AAR Card'}
          </button>
          <button
            type="button"
            onClick={handleShareToCommunity}
            disabled={isSharing}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-105 transition shadow disabled:opacity-60"
          >
            <Share2 className="w-4 h-4" />
            {isSharing ? 'กำลังแชร์...' : 'แชร์สู่ Community Feed'}
          </button>
        </div>

        <Link
          href="/community"
          className="text-xs font-bold text-[#0B1D3A]/70 hover:text-[#C59B38] transition"
        >
          ไปที่หน้า Sanctuary Community →
        </Link>
      </div>

      {statusMsg && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          {statusMsg}
        </div>
      )}
      {shareMsg && (
        <div className="px-4 py-2.5 rounded-xl bg-[#0B1D3A]/5 border border-[#C59B38]/40 text-[#0B1D3A] text-xs font-bold">
          {shareMsg}
        </div>
      )}

      {/* 7-Day Action Commitment Tracker */}
      <div className="rounded-[24px] bg-[#0B1D3A] text-white p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C59B38] mb-1">
              <Calendar className="w-3.5 h-3.5" />
              7-Day Action Commitment
            </div>
            <h3 className="text-lg font-serif font-bold">
              พันธสัญญาลงมือทำต่อเนื่อง 7 วัน
            </h3>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={newCommitmentTitle}
            onChange={(e) => setNewCommitmentTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void handleCreateCommitment();
            }}
            placeholder="ตั้งเป้าหมายเล็กๆ 7 วัน เช่น ฝึกหายใจ Brainwave Reset ก่อนประชุมทุกเช้า..."
            className="flex-grow px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#C59B38]"
          />
          <button
            type="button"
            onClick={handleCreateCommitment}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C59B38] text-[#0B1D3A] text-xs font-bold hover:brightness-110 transition shrink-0"
          >
            <Plus className="w-4 h-4" />
            เพิ่ม Commitment
          </button>
        </div>

        {commitments.length === 0 ? (
          <p className="text-xs text-white/60">
            ยังไม่มี 7-Day Action Commitment — ลองตั้งเป้าหมายเล็กๆ 1 อย่างที่ทำได้ทุกวัน
          </p>
        ) : (
          <div className="space-y-3">
            {commitments.map((item) => {
              const doneCount = item.days_completed.filter(Boolean).length;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#0F2347] border border-white/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-white flex items-center gap-2">
                      {item.is_completed && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      <span>{item.title}</span>
                    </div>
                    <div className="text-[11px] text-white/60">
                      ความคืบหน้า: {doneCount}/7 วัน
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    {item.days_completed.map((checked, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => void handleToggleDay(item.id, idx)}
                        className={`w-9 h-9 rounded-full text-xs font-bold transition ${
                          checked
                            ? 'bg-[#C59B38] text-[#0B1D3A] shadow'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      >
                        D{idx + 1}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteActionCommitment(item.id);
                        await loadAll();
                      }}
                      aria-label="Delete commitment"
                      className="p-2 rounded-full text-white/40 hover:text-rose-400 transition ml-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent AARs */}
      {savedAARs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B1D3A]/60">
            <BookOpen className="w-3.5 h-3.5 text-[#C59B38]" />
            ประวัติ AAR ที่บันทึกไว้ ({savedAARs.length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedAARs.slice(0, 4).map((aar) => (
              <div
                key={aar.id}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 flex items-start justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveAarId(aar.id);
                    setFramework(aar.framework);
                    setSessionTitle(aar.session_title);
                    setMoodTag(aar.mood_tag || 'ตื่นรู้');
                    setResponses(aar.responses);
                  }}
                  className="text-left flex-grow min-w-0"
                >
                  <div className="text-sm font-bold text-[#0B1D3A] truncate">
                    {aar.session_title}
                  </div>
                  <div className="text-[11px] text-[#0B1D3A]/60 mt-0.5">
                    {aar.mood_tag ? `#${aar.mood_tag} · ` : ''}
                    {aar.framework === 'what_so_what_now_what'
                      ? 'What / So What / Now What'
                      : 'Start / Stay / Stop'}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteAARReflection(aar.id);
                    await loadAll();
                  }}
                  aria-label="Delete AAR"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
