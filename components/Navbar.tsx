"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useWebsite, NavbarItem } from "@/context/WebsiteContext";

export default function Navbar() {
  const [openMobile, setOpenMobile] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLUListElement>(null);
  const { data } = useWebsite();
  const MENU: NavbarItem[] = data?.navbar || [];
  const logoUrl = data?.global?.logoUrl || "/logo-pn.png"; 
  const siteName = data?.global?.siteName || "PPID";
  const siteSubName = data?.global?.siteSubName || "Pengadilan Negeri SRAGEN";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-[#EEF0FC]/90 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        
        <Link href="/" className="flex shrink-0 items-center gap-3">
          {logoUrl.startsWith('/uploads') || logoUrl.startsWith('http') ? (
            <img
              src={logoUrl}
              alt="Logo PPID"
              className="h-11 w-11 object-contain"
            />
          ) : (
            <Image
              src={logoUrl}
              alt="Logo PPID Pengadilan Negeri Sragen"
              width={55}
              height={55}
              className="h-11 w-11 object-contain"
            />
          )}
          
          <span className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-slate-900">
              {siteName}
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              {siteSubName}
            </span>
          </span>
        </Link>

        <ul className="hidden flex-1 items-center justify-center gap-8 md:flex" ref={dropdownRef}>
          {MENU.map((item, index) => (
            <li
              key={item.id || index}
              className="relative py-6"
              onMouseEnter={() => item.children && item.children.length > 0 && setOpenDropdown(item.label)}
              onMouseLeave={() => item.children && item.children.length > 0 && setOpenDropdown(null)} 
            >
              <div
                className="flex cursor-pointer items-center gap-1"
                onClick={() => item.children && item.children.length > 0 && setOpenDropdown(openDropdown === item.label ? null : item.label)} 
              >
                <Link
                  href={item.href}
                  className="whitespace-nowrap text-[15px] font-medium text-slate-700 transition-colors hover:text-slate-950" 
                >
                  {item.label}
                </Link>
                {item.children && item.children.length > 0 && (
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} 
                  />
                )}
              </div>

              {item.children && item.children.length > 0 && openDropdown === item.label && (
                <ul className="absolute left-0 top-full z-50 max-h-[70vh] w-72 overflow-y-auto rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                  {item.children.map((child, childIndex) => (
                    <li key={child.id || childIndex}>
                      <Link
                        href={child.href}
                        className="block px-4 py-2.5 text-sm leading-5 text-slate-600 transition hover:bg-[#EEF0FC] hover:text-slate-900"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/login"
            className="hidden items-center gap-2 rounded-full bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-md transition-colors hover:bg-blue-800 md:flex" 
          >
            <span>Login</span>
          </Link>

          <button
            className="md:hidden"
            aria-label="Buka menu"
            onClick={() => setOpenMobile((v) => !v)} 
          >
            {openMobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {openMobile && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          {MENU.map((item, index) => (
            <div key={item.id || index} className="border-b border-slate-100 py-2 last:border-none">
              <div
                className="flex cursor-pointer items-center justify-between"
                onClick={() => item.children && item.children.length > 0 && setOpenDropdown(openDropdown === item.label ? null : item.label)} 
              >
                <Link href={item.href} className="block font-medium text-slate-800">
                  {item.label}
                </Link>
                {item.children && item.children.length > 0 && (
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} 
                  />
                )}
              </div>

              {item.children && item.children.length > 0 && openDropdown === item.label && (
                <div className="ml-3 mt-2 flex flex-col gap-2 pb-2">
                  {item.children.map((child, childIndex) => (
                    <Link
                      key={child.id || childIndex}
                      href={child.href}
                      className="text-sm text-slate-500 hover:text-slate-800"
                      onClick={() => setOpenMobile(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link
            href="/login"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-md transition-colors hover:bg-blue-800"
            onClick={() => setOpenMobile(false)} 
          >
            <span>Login</span>
          </Link>
        </div>
      )}
    </header>
  );
}