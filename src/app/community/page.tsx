'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FacilitatorChat } from '@/components/ai/FacilitatorChat';
import {
  createCommunityPost,
  createPostComment,
  formatAARForCommunityPost,
  listAARReflections,
  listCommunityCategories,
  listCommunityPosts,
  listPostComments,
  togglePostReaction,
} from '@/lib/sanctuary-storage';
import { CONTACT_INFO, MASTER_FA_PHILOSOPHY } from '@/constants/levels';
import { AARReflection, ForumCategory, ForumComment, ForumPost } from '@/types';
import {
  Users,
  MessageSquare,
  Lightbulb,
  BookOpen,
  Sparkles,
  MessageCircle,
  Plus,
  Loader2,
  Award,
  Mic,
  Building2,
  X,
  Heart,
  Send,
  Crown,
  ArrowRight,
  FileText,
  ExternalLink,
} from 'lucide-react';

const FILTER_PILLS = [
  { slug: 'all', label: 'ทั้งหมด' },
  { slug: 'aar-reflections', label: 'AAR สะท้อนคิด' },
  { slug: 'speaking-pitch', label: 'เทคนิคการพูด & Pitch' },
  { slug: 'mc-stage', label: 'งานพิธีกร & เวที' },
  { slug: 'leadership', label: 'ภาวะผู้นำ' },
];

export default function CommunityPage() {
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [activeCategorySlug, setActiveCategorySlug] = useState('all');
  const [sortBy, setSortBy] = useState<'latest' | 'trending'>('latest');

  // Post Composer Modal
  const [composerOpen, setComposerOpen] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postCategoryId, setPostCategoryId] = useState('');
  const [selectedAarId, setSelectedAarId] = useState<string>('');
  const [myAars, setMyAars] = useState<AARReflection[]>([]);
  const [submittingPost, setSubmittingPost] = useState(false);
  const [composerError, setComposerError] = useState<string | null>(null);

  // Post Detail & Comments Modal
  const [activePost, setActivePost] = useState<ForumPost | null>(null);
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  const loadFeed = useCallback(async () => {
    setLoading(true);
    const [cats, feed] = await Promise.all([
      listCommunityCategories(),
      listCommunityPosts({ categorySlug: activeCategorySlug, sortBy }),
    ]);
    setCategories(cats);
    if (cats.length > 0 && !postCategoryId) {
      setPostCategoryId(cats[0].id);
    }
    setPosts(feed);
    setLoading(false);
  }, [activeCategorySlug, sortBy, postCategoryId]);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  const openComposer = async () => {
    setComposerError(null);
    setComposerOpen(true);
    const aars = await listAARReflections();
    setMyAars(aars);
  };

  const handleImportAar = (aarId: string) => {
    setSelectedAarId(aarId);
    const found = myAars.find((a) => a.id === aarId);
    if (!found) return;
    const formatted = formatAARForCommunityPost(found);
    setPostTitle(formatted.title);
    setPostContent(formatted.content);
    const aarCat = categories.find((c) => c.slug === 'aar-reflections');
    if (aarCat) setPostCategoryId(aarCat.id);
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setComposerError(null);
    if (!postTitle.trim() || !postContent.trim()) return;
    setSubmittingPost(true);
    try {
      const targetCatId = postCategoryId || categories[0]?.id;
      if (!targetCatId) {
        throw new Error('ยังไม่มีหมวดหมู่ในระบบ กรุณาติดต่อผู้ดูแลระบบ');
      }
      await createCommunityPost({
        category_id: targetCatId,
        title: postTitle.trim(),
        content: postContent.trim(),
        aar_id: selectedAarId || undefined,
      });
      setPostTitle('');
      setPostContent('');
      setSelectedAarId('');
      setComposerOpen(false);
      await loadFeed();
    } catch (err) {
      setComposerError(
        err instanceof Error ? err.message : 'กรุณาเข้าสู่ระบบก่อนโพสต์ข้อความครับ'
      );
    } finally {
      setSubmittingPost(false);
    }
  };

  const handleToggleReaction = async (postId: string) => {
    try {
      const result = await togglePostReaction(postId);
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                has_reacted: result.reacted,
                sparks_count: Math.max(0, (p.sparks_count ?? 0) + (result.reacted ? 1 : -1)),
              }
            : p
        )
      );
      if (activePost?.id === postId) {
        setActivePost((prev) =>
          prev
            ? {
                ...prev,
                has_reacted: result.reacted,
                sparks_count: Math.max(0, (prev.sparks_count ?? 0) + (result.reacted ? 1 : -1)),
              }
            : null
        );
      }
    } catch {
      // User not signed in — prompt via login or ignore silently
    }
  };

  const openPostDetail = async (post: ForumPost) => {
    setActivePost(post);
    setLoadingComments(true);
    const data = await listPostComments(post.id);
    setComments(data);
    setLoadingComments(false);
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePost || !newComment.trim()) return;
    setSubmittingComment(true);
    try {
      const created = await createPostComment(activePost.id, newComment.trim());
      setComments((prev) => [...prev, created]);
      setNewComment('');
    } catch {
      // Ignore if unauthenticated
    } finally {
      setSubmittingComment(false);
    }
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Lightbulb':
        return <Lightbulb className="w-7 h-7" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      default:
        return <MessageSquare className="w-6 h-6" />;
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] relative selection:bg-gold/30">
      <div className="fixed inset-0 sanctuary-grain z-0 opacity-[0.03] pointer-events-none"></div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 pb-14 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C59B38]/10 border border-[#C59B38]/25 text-[#C59B38] text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
            <Sparkles size={14} />
            The PLC Sanctuary • Facilitator for Thailand
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black text-[#0F2347] leading-tight mb-5">
            พื้นที่แบ่งปัน <br />
            <span className="gold-text-gradient">ทางปัญญาของวิทยากร</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#0F2347]/65 max-w-2xl mx-auto font-light leading-relaxed">
            เชื่อมต่อกับกัลยาณมิตรวิทยากร แลกเปลี่ยนบทเรียน AAR และสร้างสังคมแห่งการเรียนรู้ (PLC)
            เพื่อผลกระทบที่ยั่งยืน
          </p>
        </div>
      </section>

      {/* Kru Den Masterfa Profile + VIP Sanctuary Banner */}
      <section className="px-4 pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Kru Den Profile Card */}
          <div className="lg:col-span-7 bg-[#0B1D3A] text-white rounded-[28px] p-6 sm:p-8 border border-[#C59B38]/30 shadow-xl flex flex-col justify-between gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <img
                src="/images/kru-den-masterfa.jpg"
                alt="ครูเด่น มาสเตอร์ฟา (อนุสรณ์ หนองนา)"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border-2 border-gold/60 shadow-lg shrink-0"
              />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#C59B38]">
                  Master Facilitator &amp; Founder • {MASTER_FA_PHILOSOPHY.role}
                </span>
                <h2 className="text-2xl font-serif font-bold mt-0.5">
                  {MASTER_FA_PHILOSOPHY.title}
                </h2>
                <p className="text-xs sm:text-sm text-white/75 mt-1">
                  ผู้ก่อตั้ง CAP Vision Institute &amp; โรงเรียนวิทยากร The FACILITORIUM
                </p>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white/5 rounded-2xl p-4 border border-white/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C59B38] block mb-1">
                  Vision
                </span>
                <p className="text-white/85 leading-relaxed">{MASTER_FA_PHILOSOPHY.vision}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C59B38] block mb-1">
                  Mission
                </span>
                <p className="text-white/85 leading-relaxed">{MASTER_FA_PHILOSOPHY.mission}</p>
              </div>
            </div>

            {/* 6 Core Disciplines */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/55 block">
                6 Core Disciplines
              </span>
              <div className="flex flex-wrap gap-1.5">
                {MASTER_FA_PHILOSOPHY.disciplines.map((d) => (
                  <span
                    key={d}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-[#C59B38] border border-white/10"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Social & Profile Links */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Facebook', href: CONTACT_INFO.facebook },
                { label: 'Instagram', href: CONTACT_INFO.instagram },
                { label: 'TikTok', href: CONTACT_INFO.tiktok },
                { label: 'YouTube', href: CONTACT_INFO.youtube },
                { label: 'CAP Vision Partner', href: CONTACT_INFO.speakerProfile },
                { label: `LINE ${CONTACT_INFO.lineOA}`, href: CONTACT_INFO.lineShortUrl },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-[#C59B38] hover:text-[#0B1D3A] text-xs font-bold text-white/90 transition"
                >
                  {s.label} <ExternalLink size={11} />
                </a>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div className="bg-white/5 rounded-2xl p-3.5 text-center">
                <Award className="w-5 h-5 text-[#C59B38] mx-auto mb-1" />
                <div className="font-serif font-bold text-lg">18+ ปี</div>
                <div className="text-[10px] text-white/60">ประสบการณ์วิทยากร</div>
              </div>
              <div className="bg-white/5 rounded-2xl p-3.5 text-center">
                <Mic className="w-5 h-5 text-[#C59B38] mx-auto mb-1" />
                <div className="font-serif font-bold text-lg">1,000+</div>
                <div className="text-[10px] text-white/60">เวทีระดับประเทศ</div>
              </div>
              <div className="bg-white/5 rounded-2xl p-3.5 text-center">
                <Building2 className="w-5 h-5 text-[#C59B38] mx-auto mb-1" />
                <div className="font-serif font-bold text-lg">100+</div>
                <div className="text-[10px] text-white/60">องค์กรพันธมิตร</div>
              </div>
            </div>
          </div>

          {/* VIP Sanctuary Banner */}
          <div className="lg:col-span-5 bg-white rounded-[28px] p-6 sm:p-8 border border-[#0F2347]/10 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#C59B38]/15 text-[#C59B38] px-3 py-1 rounded-full">
                <Crown size={13} /> VIP Sanctuary Access
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#0F2347]">
                เข้าร่วมวง PLC Mastermind &amp; Case Study Vault
              </h3>
              <p className="text-xs sm:text-sm text-[#0F2347]/65 leading-relaxed">
                สมาชิก VIP (฿590/เดือน) เข้าถึง AI Coach &quot;Wise Brother&quot; 24 ชม., คลังกรณีศึกษาจริง,
                และการดูแลใกล้ชิดผ่าน LINE
              </p>
            </div>
            <Link
              href="/membership"
              className="w-full py-3.5 px-5 rounded-2xl bg-[#0F2347] text-[#C59B38] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#0B1D3A] transition"
            >
              ดูสิทธิพิเศษ VIP Membership <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Bento Grid (if present in DB) */}
      {categories.length > 0 && (
        <section className="py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategorySlug(cat.slug)}
                  className={`text-left group p-6 rounded-[24px] border transition-all duration-300 flex flex-col justify-between ${
                    activeCategorySlug === cat.slug
                      ? 'bg-[#0F2347] text-white border-[#C59B38] shadow-lg'
                      : 'bg-white text-[#0F2347] border-[#0F2347]/10 hover:border-[#C59B38]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl ${
                        activeCategorySlug === cat.slug
                          ? 'bg-[#C59B38]/20 text-[#C59B38]'
                          : 'bg-[#0F2347]/5 text-[#0F2347]'
                      }`}
                    >
                      {getIcon(cat.icon_name)}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                      PLC Space
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg">{cat.title}</h3>
                    <p
                      className={`text-xs mt-1 line-clamp-2 ${
                        activeCategorySlug === cat.slug ? 'text-white/70' : 'text-[#0F2347]/60'
                      }`}
                    >
                      {cat.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Collaboration CTA */}
      <div className="max-w-7xl mx-auto px-4 pt-6 relative z-10">
        <div className="bg-[#0F2347] rounded-[28px] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C59B38]/10 blur-[100px] rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-1.5">
              มีไอเดีย บทเรียน AAR หรือเคสการสอนที่น่าสนใจ?
            </h2>
            <p className="text-white/70 text-sm">
              แบ่งปันเข้าสู่วงสุนทรียสนทนา หรือดึงข้อมูลจาก AAR Card ของคุณได้ทันที
            </p>
          </div>
          <button
            type="button"
            onClick={openComposer}
            className="relative z-10 px-7 py-4 bg-[#C59B38] text-[#0B1D3A] font-bold rounded-2xl shadow-xl hover:brightness-105 transition-all flex items-center gap-2.5 shrink-0"
          >
            <Plus size={20} />
            แบ่งปันเรื่องราวของคุณ
          </button>
        </div>
      </div>

      {/* Discussion Feed */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Filter Pills & Sort */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_PILLS.map((pill) => (
                <button
                  key={pill.slug}
                  type="button"
                  onClick={() => setActiveCategorySlug(pill.slug)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                    activeCategorySlug === pill.slug
                      ? 'bg-[#0F2347] text-[#C59B38] shadow-sm'
                      : 'bg-white text-[#0F2347]/70 border border-[#0F2347]/10 hover:bg-[#0F2347]/5'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-bold text-[#0F2347]/45 uppercase tracking-widest flex gap-5 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setSortBy('latest')}
                className={
                  sortBy === 'latest'
                    ? 'text-[#C59B38] border-b-2 border-[#C59B38] pb-1 font-black'
                    : 'hover:text-[#0F2347] transition-colors'
                }
              >
                Latest
              </button>
              <button
                type="button"
                onClick={() => setSortBy('trending')}
                className={
                  sortBy === 'trending'
                    ? 'text-[#C59B38] border-b-2 border-[#C59B38] pb-1 font-black'
                    : 'hover:text-[#0F2347] transition-colors'
                }
              >
                Trending
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {loading ? (
              <div className="py-20 text-center">
                <Loader2 className="animate-spin text-[#C59B38] mx-auto mb-4" size={40} />
                <p className="text-[#0F2347]/50 font-serif">กำลังรวมพลังความคิด...</p>
              </div>
            ) : posts.length > 0 ? (
              posts.map((post) => {
                const authorName = post.author_name || post.author?.name || 'Sanctuary Member';
                const authorAvatar = post.author_avatar || post.author?.avatar_url;
                return (
                  <div
                    key={post.id}
                    className="group p-6 sm:p-8 rounded-[28px] bg-white border border-[#0F2347]/10 hover:border-[#C59B38]/40 hover:shadow-premium transition-all duration-300"
                  >
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-full border-2 border-[#C59B38]/30 bg-[#0F2347]/5 flex items-center justify-center text-[#0F2347] font-bold overflow-hidden">
                          {authorAvatar ? (
                            <img
                              src={authorAvatar}
                              alt={authorName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            authorName.charAt(0)
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-[#0F2347]">{authorName}</div>
                          <div className="text-[11px] text-[#0F2347]/45">
                            {new Date(post.created_at).toLocaleDateString('th-TH', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </div>
                        </div>
                      </div>
                      {post.category?.title && (
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#C59B38]/10 text-[#C59B38]">
                          {post.category.title}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif font-bold text-xl text-[#0F2347] mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#0F2347]/75 whitespace-pre-line leading-relaxed line-clamp-4">
                      {post.content}
                    </p>

                    <div className="mt-6 pt-4 border-t border-[#0F2347]/10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => handleToggleReaction(post.id)}
                          className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition ${
                            post.has_reacted
                              ? 'bg-[#C59B38]/20 text-[#C59B38]'
                              : 'bg-[#F8FAFC] text-[#0F2347]/60 hover:text-[#C59B38]'
                          }`}
                        >
                          <Heart
                            size={15}
                            className={post.has_reacted ? 'fill-[#C59B38]' : ''}
                          />
                          <span>Resonance ({post.sparks_count ?? 0})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openPostDetail(post)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2347]/65 hover:text-[#0F2347] transition"
                        >
                          <MessageCircle size={15} />
                          <span>แสดงความคิดเห็น</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => openPostDetail(post)}
                        className="text-xs font-bold text-[#C59B38] hover:underline"
                      >
                        อ่านฉบับเต็ม →
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-white rounded-[28px] p-12 text-center border border-[#0F2347]/10">
                <MessageSquare size={40} className="mx-auto text-[#0F2347]/20 mb-3" />
                <p className="font-serif font-bold text-[#0F2347]">
                  ยังไม่มีโพสต์ในหมวดหมู่นี้ มาเริ่มต้นแบ่งปันกันเถอะ!
                </p>
                <button
                  type="button"
                  onClick={openComposer}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-[#0F2347] text-[#C59B38] text-xs font-bold"
                >
                  เขียนโพสต์แรก
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Post Composer Modal */}
      {composerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D3A]/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-[28px] max-w-xl w-full overflow-hidden shadow-2xl border border-[#0F2347]/10 my-8">
            <div className="bg-[#0F2347] text-white p-6 relative">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                aria-label="ปิดหน้าต่าง"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X size={16} />
              </button>
              <span className="text-xs font-bold text-[#C59B38] uppercase tracking-wider">
                The PLC Sanctuary
              </span>
              <h3 className="font-serif text-xl font-bold mt-1">แบ่งปันเข้าสู่วงสุนทรียสนทนา</h3>
            </div>

            <form onSubmit={handleCreatePost} className="p-6 space-y-4">
              {myAars.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-[#C59B38]/10 border border-[#C59B38]/30 space-y-2">
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F2347]">
                    <FileText size={14} className="text-[#C59B38]" /> นำเข้าจาก AAR Card ของคุณ
                  </label>
                  <select
                    value={selectedAarId}
                    onChange={(e) => handleImportAar(e.target.value)}
                    className="w-full bg-white border border-[#0F2347]/15 rounded-xl px-3 py-2 text-xs text-[#0F2347]"
                  >
                    <option value="">-- เลือก AAR ที่ต้องการแชร์ (ไม่บังคับ) --</option>
                    {myAars.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.session_title} ({a.framework})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#0F2347] mb-1">หมวดหมู่</label>
                <select
                  value={postCategoryId}
                  onChange={(e) => setPostCategoryId(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm text-[#0F2347]"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F2347] mb-1">หัวข้อ *</label>
                <input
                  type="text"
                  required
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="สรุปประเด็นสำคัญหรือชื่อบทเรียน..."
                  className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F2347] mb-1">เนื้อหา *</label>
                <textarea
                  rows={5}
                  required
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="แบ่งปันสิ่งที่ได้เรียนรู้ เทคนิคที่ทดลองใช้ หรือคำถามชวนคิด..."
                  className="w-full bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#C59B38]"
                />
              </div>

              {composerError && (
                <p className="text-xs text-red-600 font-medium">{composerError}</p>
              )}

              <button
                type="submit"
                disabled={submittingPost}
                className="w-full py-3 rounded-xl bg-[#0F2347] text-[#C59B38] font-bold text-sm hover:bg-[#0B1D3A] transition disabled:opacity-50"
              >
                {submittingPost ? 'กำลังเผยแพร่...' : 'เผยแพร่เข้าสู่ Community'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Post Detail & Comments Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D3A]/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-[28px] max-w-2xl w-full overflow-hidden shadow-2xl border border-[#0F2347]/10 my-8">
            <div className="bg-[#0F2347] text-white p-6 relative">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="ปิดหน้าต่าง"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X size={16} />
              </button>
              <span className="text-xs font-bold text-[#C59B38]">
                {activePost.category?.title || 'PLC Dialogue'}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold mt-1 pr-8">
                {activePost.title}
              </h3>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              <p className="text-sm text-[#0F2347]/85 whitespace-pre-line leading-relaxed">
                {activePost.content}
              </p>

              <div className="pt-4 border-t border-[#0F2347]/10 space-y-4">
                <h4 className="font-serif font-bold text-base text-[#0F2347]">
                  ความคิดเห็น ({comments.length})
                </h4>

                {loadingComments ? (
                  <div className="py-4 text-center text-xs text-[#0F2347]/50">กำลังโหลด...</div>
                ) : comments.length > 0 ? (
                  <div className="space-y-3">
                    {comments.map((c) => (
                      <div
                        key={c.id}
                        className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#0F2347]/5 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#0F2347]">
                            {c.author_name || c.author?.name || 'Sanctuary Member'}
                          </span>
                          <span className="text-[10px] text-[#0F2347]/45">
                            {new Date(c.created_at).toLocaleDateString('th-TH')}
                          </span>
                        </div>
                        <p className="text-xs text-[#0F2347]/80 whitespace-pre-line">{c.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#0F2347]/45 italic">ยังไม่มีความคิดเห็น</p>
                )}

                <form onSubmit={handleAddComment} className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="ร่วมแลกเปลี่ยนมุมมองของคุณ..."
                    className="flex-1 bg-[#F8FAFC] border border-[#0F2347]/15 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C59B38]"
                  />
                  <button
                    type="submit"
                    disabled={submittingComment || !newComment.trim()}
                    className="px-4 py-2.5 rounded-xl bg-[#0F2347] text-[#C59B38] font-bold text-xs inline-flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <Send size={14} /> ส่ง
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      <FacilitatorChat />
      <Footer />
    </main>
  );
}
