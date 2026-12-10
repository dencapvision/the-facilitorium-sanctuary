'use client';

import React, { useEffect, useState } from 'react';
import {
  Save,
  Copy,
  Check,
  Download,
  Trash2,
  FolderOpen,
  Sparkles,
  RotateCcw,
  Cloud,
  HardDrive,
} from 'lucide-react';
import {
  CANVAS_9_BOX_FIELDS,
  CANVAS_PRESETS,
  COMMUNICATION_LEVELS_DATA,
  FACILITATOR_CANVAS_PRESETS,
  FACILITATOR_LEVELS_DATA,
} from '@/constants/levels';
import {
  deleteCanvas,
  listCanvases,
  saveCanvas,
} from '@/lib/sanctuary-storage';
import {
  Canvas9BoxData,
  LevelKey,
  ProgramTrack,
  TemplateCanvas,
} from '@/types';

const EMPTY_CANVAS: Canvas9BoxData = {
  who: '',
  why: '',
  what: '',
  obstacle: '',
  content: '',
  activity: '',
  example: '',
  method: '',
  evaluation: '',
};

interface Template9BoxBuilderProps {
  initialPreset?: LevelKey;
  initialTrack?: ProgramTrack;
  className?: string;
}

export const Template9BoxBuilder: React.FC<Template9BoxBuilderProps> = ({
  initialPreset,
  initialTrack = 'communication',
  className = '',
}) => {
  const [presetTrack, setPresetTrack] = useState<ProgramTrack>(initialTrack);
  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState<string>(
    initialPreset
      ? `แผนออกแบบการสอน (${initialPreset})`
      : 'แผนออกแบบ Session ใหม่ของฉัน'
  );
  const [presetKey, setPresetKey] = useState<LevelKey | null>(
    initialPreset || null
  );

  const initialPresetMap =
    initialTrack === 'facilitator' ? FACILITATOR_CANVAS_PRESETS : CANVAS_PRESETS;

  const [canvasData, setCanvasData] = useState<Canvas9BoxData>(
    initialPreset && initialPresetMap[initialPreset]
      ? { ...initialPresetMap[initialPreset] }
      : { ...EMPTY_CANVAS }
  );
  const [savedCanvases, setSavedCanvases] = useState<TemplateCanvas[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showSavedList, setShowSavedList] = useState(false);

  const refreshSaved = async () => {
    const items = await listCanvases();
    setSavedCanvases(items);
  };

  useEffect(() => {
    void refreshSaved();
  }, []);

  useEffect(() => {
    setPresetTrack(initialTrack);
  }, [initialTrack]);

  useEffect(() => {
    const map =
      initialTrack === 'facilitator' ? FACILITATOR_CANVAS_PRESETS : CANVAS_PRESETS;
    if (initialPreset && map[initialPreset]) {
      setPresetKey(initialPreset);
      setCanvasData({ ...map[initialPreset] });
      setTitle(
        `แผนออกแบบการสอน (${initialTrack === 'facilitator' ? 'Facilitator' : 'Comm'} ${initialPreset})`
      );
    }
  }, [initialPreset, initialTrack]);

  const handleLoadPreset = (level: LevelKey) => {
    const presetsMap =
      presetTrack === 'facilitator' ? FACILITATOR_CANVAS_PRESETS : CANVAS_PRESETS;
    const levelsList =
      presetTrack === 'facilitator'
        ? FACILITATOR_LEVELS_DATA
        : COMMUNICATION_LEVELS_DATA;
    const trackLabel = presetTrack === 'facilitator' ? 'Facilitator' : 'Comm';

    setActiveId(undefined);
    setPresetKey(level);
    setCanvasData({ ...presetsMap[level] });
    const levelInfo = levelsList.find((l) => l.id === level);
    setTitle(
      levelInfo
        ? `${trackLabel} ${level}: ${levelInfo.title}`
        : `${trackLabel} ${level}`
    );
    setSaveMessage(null);
  };

  const handleFieldChange = (key: keyof Canvas9BoxData, value: string) => {
    setCanvasData((prev) => ({ ...prev, [key]: value }));
  };

  const formatThaiExportText = (): string => {
    const lines = [
      `==================================================`,
      `THE FACILITORIUM — TEMPLATE 9 ช่อง (FA-OS)`,
      `ชื่อแผน: ${title || 'Untitled Canvas'}`,
      presetKey ? `ระดับอ้างอิง: ${presetTrack.toUpperCase()} · ${presetKey}` : '',
      `==================================================`,
      ``,
      `[PART 1: วิเคราะห์ผู้ฟังและบริบท (Boxes 1-4)]`,
      ...CANVAS_9_BOX_FIELDS.filter((f) => f.part === 1).map(
        (f) => `${f.label} (${f.thaiLabel}):\n${canvasData[f.key] || '-'}\n`
      ),
      `[PART 2: ออกแบบเนื้อหาและกระบวนการ (Boxes 5-9)]`,
      ...CANVAS_9_BOX_FIELDS.filter((f) => f.part === 2).map(
        (f) => `${f.label} (${f.thaiLabel}):\n${canvasData[f.key] || '-'}\n`
      ),
    ];
    return lines.filter((l) => l !== undefined).join('\n');
  };

  const handleCopyThai = async () => {
    try {
      await navigator.clipboard.writeText(formatThaiExportText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleExportTxt = () => {
    const blob = new Blob(['\uFEFF' + formatThaiExportText()], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(title || 'template-9-box').replace(/\s+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage(null);
    try {
      const saved = await saveCanvas({
        id: activeId,
        title: title.trim() || 'แผนออกแบบ Session ใหม่',
        preset_key: presetKey,
        canvas_data: canvasData,
      });
      setActiveId(saved.id);
      setSaveMessage(
        saved.is_guest
          ? 'บันทึกลงเครื่อง (Guest Mode) เรียบร้อยแล้ว'
          : 'บันทึกลง Sanctuary Cloud สำเร็จ!'
      );
      await refreshSaved();
    } catch (err) {
      setSaveMessage(
        err instanceof Error ? err.message : 'ไม่สามารถบันทึกได้ในขณะนี้'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleLoadSaved = (item: TemplateCanvas) => {
    setActiveId(item.id);
    setTitle(item.title);
    setPresetKey((item.preset_key as LevelKey) || null);
    setCanvasData({ ...EMPTY_CANVAS, ...item.canvas_data });
    setShowSavedList(false);
    setSaveMessage(null);
  };

  const handleDeleteSaved = async (id: string) => {
    await deleteCanvas(id);
    if (activeId === id) {
      setActiveId(undefined);
    }
    await refreshSaved();
  };

  const part1Fields = CANVAS_9_BOX_FIELDS.filter((f) => f.part === 1);
  const part2Fields = CANVAS_9_BOX_FIELDS.filter((f) => f.part === 2);

  return (
    <section
      className={`rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-6 md:p-8 space-y-6 ${className}`}
    >
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B38]/15 text-[#9A7520] text-[11px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            Kru Den Signature Architecture
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1D3A]">
            Template 9 ช่อง Builder
          </h2>
          <p className="text-sm text-[#0B1D3A]/65">
            ออกแบบหลักสูตร ทอล์ก หรือเวิร์กชอปให้จบครบในหน้าเดียว พร้อม Preset ทั้งโปรแกรมการสื่อสารและโปรแกรมวิทยากร 5 ระดับ
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSavedList((s) => !s)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-[#0B1D3A] hover:border-[#C59B38] transition"
          >
            <FolderOpen className="w-3.5 h-3.5 text-[#C59B38]" />
            ที่บันทึกไว้ ({savedCanvases.length})
          </button>
          <button
            type="button"
            onClick={handleCopyThai}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-[#0B1D3A] hover:border-[#C59B38] transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                คัดลอกแล้ว
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                คัดลอกสรุปไทย
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleExportTxt}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-[#0B1D3A] hover:border-[#C59B38] transition"
          >
            <Download className="w-3.5 h-3.5" />
            Export .txt
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B1D3A] text-[#C59B38] text-xs font-bold hover:bg-[#0F2347] transition shadow disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            {isSaving ? 'กำลังบันทึก...' : 'บันทึก Canvas'}
          </button>
        </div>
      </div>

      {/* Saved List Drawer */}
      {showSavedList && (
        <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0B1D3A]/70">
              Saved Canvases
            </h3>
            <button
              type="button"
              onClick={() => setShowSavedList(false)}
              className="text-xs font-bold text-[#0B1D3A]/60 hover:text-[#0B1D3A]"
            >
              ปิด
            </button>
          </div>
          {savedCanvases.length === 0 ? (
            <p className="text-xs text-[#0B1D3A]/60">
              ยังไม่มี Canvas ที่บันทึกไว้ ลองโหลด Preset หรือกรอกแล้วกดบันทึกได้เลย
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {savedCanvases.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white border border-slate-200"
                >
                  <button
                    type="button"
                    onClick={() => handleLoadSaved(item)}
                    className="text-left flex-grow min-w-0"
                  >
                    <div className="text-sm font-bold text-[#0B1D3A] truncate">
                      {item.title}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#0B1D3A]/55">
                      {item.is_guest ? (
                        <span className="inline-flex items-center gap-1">
                          <HardDrive className="w-3 h-3" /> Local
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <Cloud className="w-3 h-3" /> Cloud
                        </span>
                      )}
                      {item.preset_key && <span>· {item.preset_key}</span>}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteSaved(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Title + Dual-Track Preset Switcher */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1D3A]/65 mb-1.5">
            ชื่อหลักสูตร / หัวข้อ Session
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="ระบุชื่อ Session หรือหลักสูตรของคุณ..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm font-medium text-[#0B1D3A] focus:outline-none focus:border-[#C59B38]"
          />
        </div>

        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0B1D3A]/65">
              โหลดตัวอย่าง 5 Levels Preset
            </div>
            <div className="inline-flex p-1 rounded-full bg-[#F8FAFC] border border-slate-200">
              <button
                type="button"
                onClick={() => setPresetTrack('communication')}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition ${
                  presetTrack === 'communication'
                    ? 'bg-[#0B1D3A] text-[#C59B38] shadow-sm'
                    : 'text-[#0B1D3A]/70 hover:text-[#0B1D3A]'
                }`}
              >
                โปรแกรมการสื่อสาร 5 ระดับ
              </button>
              <button
                type="button"
                onClick={() => setPresetTrack('facilitator')}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition ${
                  presetTrack === 'facilitator'
                    ? 'bg-[#0B1D3A] text-[#C59B38] shadow-sm'
                    : 'text-[#0B1D3A]/70 hover:text-[#0B1D3A]'
                }`}
              >
                โปรแกรมวิทยากร 5 ระดับ
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['L1', 'L2', 'L3', 'L4', 'L5'] as LevelKey[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleLoadPreset(lvl)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition ${
                  presetKey === lvl
                    ? 'bg-[#C59B38] text-[#0B1D3A] shadow'
                    : 'bg-[#F8FAFC] text-[#0B1D3A] border border-slate-200 hover:border-[#C59B38]'
                }`}
              >
                {lvl} Preset
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setActiveId(undefined);
                setPresetKey(null);
                setCanvasData({ ...EMPTY_CANVAS });
                setTitle('แผนออกแบบ Session ใหม่ของฉัน');
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-bold text-slate-500 hover:text-[#0B1D3A]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              ล้างช่อง
            </button>
          </div>
        </div>
      </div>

      {saveMessage && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          {saveMessage}
        </div>
      )}

      {/* Part 1: Boxes 1-4 */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#0B1D3A] text-[#C59B38] text-[11px] font-bold uppercase tracking-wider">
            Part 1 · Boxes 1–4
          </span>
          <h3 className="text-sm font-bold text-[#0B1D3A]">
            วิเคราะห์ผู้ฟังและบริบท (WHO · WHY · WHAT · OBSTACLE)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {part1Fields.map((field) => (
            <div
              key={field.key}
              className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2 focus-within:border-[#C59B38] transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B1D3A]">
                  {field.label}
                </span>
                <span className="text-[11px] font-medium text-[#9A7520]">
                  {field.thaiLabel}
                </span>
              </div>
              <textarea
                rows={3}
                value={canvasData[field.key]}
                onChange={(e) => handleFieldChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="w-full bg-white rounded-xl border border-slate-200/80 p-3 text-sm text-[#0B1D3A] placeholder:text-slate-400 focus:outline-none focus:border-[#C59B38] resize-y"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Boxes 5-9 */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#0F2347] text-[#C59B38] text-[11px] font-bold uppercase tracking-wider">
            Part 2 · Boxes 5–9
          </span>
          <h3 className="text-sm font-bold text-[#0B1D3A]">
            ออกแบบเนื้อหาและกระบวนการ (CONTENT · ACTIVITY · EXAMPLE · METHOD · EVALUATION)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {part2Fields.map((field, idx) => (
            <div
              key={field.key}
              className={`rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2 focus-within:border-[#C59B38] transition ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B1D3A]">
                  {field.label}
                </span>
                <span className="text-[11px] font-medium text-[#9A7520]">
                  {field.thaiLabel}
                </span>
              </div>
              <textarea
                rows={3}
                value={canvasData[field.key]}
                onChange={(e) => handleFieldChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="w-full bg-white rounded-xl border border-slate-200/80 p-3 text-sm text-[#0B1D3A] placeholder:text-slate-400 focus:outline-none focus:border-[#C59B38] resize-y"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
