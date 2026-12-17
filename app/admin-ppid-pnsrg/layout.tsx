'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FiSettings, FiFileText, FiMenu as FiMenuIcon, FiLink,
  FiLogOut, FiExternalLink, FiX, FiMenu
} from 'react-icons/fi';

const NAV = [
  { label: 'Identitas Website', href: '/admin-ppid-pnsrg/global', icon: FiSettings },
  { label: 'Menu Navbar',      href: '/admin-ppid-pnsrg/navbar', icon: FiMenuIcon },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-100 relative">
      
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-40 h-screen w-64 shrink-0
          bg-slate-900 text-slate-200
          flex flex-col transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="p-5 border-b border-slate-700 flex justify-between items-center shrink-0">
          <div>
            <h1 className="text-lg font-bold text-white">Admin PPID</h1>
            <p className="text-xs text-slate-400">Panel Manajemen</p>
          </div>
          <button
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu"
          >
            <FiX size={22} />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition
                  ${active
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'hover:bg-slate-800 text-slate-300'}`}
              >
                <Icon size={18} /> {label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-700 space-y-1 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
          >
            <FiExternalLink size={18} /> Lihat Website
          </Link>
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-slate-800"
          >
            <FiLogOut size={18} /> Keluar
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden sticky top-0 z-20 flex items-center justify-between bg-slate-900 text-white px-4 py-3 shadow">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu"
              className="p-1 rounded hover:bg-slate-800"
            >
              <FiMenu size={22} />
            </button>
            <span className="font-bold text-sm">Admin PPID</span>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}