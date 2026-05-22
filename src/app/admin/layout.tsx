'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import {
  LayoutDashboard, Users, BookOpen, CreditCard,
  ShieldCheck, ChevronRight, LogOut, Loader2
} from 'lucide-react';

const NAV = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Members', href: '/admin#members', icon: Users },
  { label: 'Courses', href: '/admin#courses', icon: BookOpen },
  { label: 'Subscriptions', href: '/admin#subscriptions', icon: CreditCard },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [adminName, setAdminName] = useState('');
  const [adminAvatar, setAdminAvatar] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { window.location.href = '/login?next=/admin'; return; }

      const { data } = await supabase.from('users').select('name, role').eq('id', user.id).maybeSingle();
      if (data?.role !== 'admin') { window.location.href = '/'; return; }

      setAdminName(data.name ?? 'Admin');
      setAdminAvatar(user.user_metadata?.avatar_url ?? null);
      setChecking(false);
    });
  }, []);

  if (checking) return (
    <div className="min-h-screen bg-[#0D1B3E] flex items-center justify-center gap-3">
      <Loader2 className="w-6 h-6 text-gold animate-spin" />
      <p className="text-white/60 font-serif font-bold">Verifying admin access...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-[#0D1B3E] text-white flex flex-col sticky top-0 h-screen overflow-y-auto">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-gold" />
            <span className="text-xs font-bold text-gold uppercase tracking-widest">Admin Portal</span>
          </div>
          <p className="text-lg font-serif font-black text-white">FA-OS Control</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV.map(item => {
            const active = item.href === '/admin' ? pathname === '/admin' : false;
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  active ? 'bg-gold text-royal-blue' : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={16} />
                {item.label}
                {active && <ChevronRight size={12} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            {adminAvatar ? (
              <img src={adminAvatar} alt={adminName} className="w-8 h-8 rounded-full object-cover ring-2 ring-gold/30" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-xs">
                {adminName[0]}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{adminName}</p>
              <p className="text-[10px] text-gold uppercase tracking-widest">Administrator</p>
            </div>
          </div>
          <button
            onClick={async () => { await supabase.auth.signOut(); window.location.href = '/login'; }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
