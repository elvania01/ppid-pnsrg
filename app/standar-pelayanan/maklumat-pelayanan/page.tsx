"use client";

import { useWebsite } from "@/context/WebsiteContext";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";

export default function MaklumatPelayananPage() {
  const { data } = useWebsite();
  const tanggalSekarang = new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: "long", year: "numeric",
  }).format(new Date());

  const pageData = data?.pages?.find((p) => p.slug === "/standar-pelayanan/maklumat-pelayanan");
  if (!pageData) return <div className="p-10 text-center">Memuat data...</div>;
  const imageUrl = pageData.customImage || "/maklumat.png";

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <section className="bg-white py-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          {pageData.heroTitle || "Maklumat Pelayanan"}
        </h1>
      </section>

      <div className="border-y border-gray-200 bg-[#F5F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-blue-600 hover:underline"> Beranda </Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-600">{pageData.heroTitle || "Maklumat Pelayanan"}</span>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-gray-100 pb-4 text-sm text-slate-600">
            <div className="flex items-center gap-1.5">
              <span>📅</span>
              <span>{tanggalSekarang}</span>
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src={imageUrl}
              alt={pageData.heroTitle || "Maklumat Pelayanan"}
              width={800}
              height={600}
              className="rounded border border-gray-200"
              unoptimized 
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 py-6">
        <p className="text-center text-sm text-slate-500">
          © Pengadilan Negeri Sragen - 2026
        </p>
      </footer>
    </main>
  );
}