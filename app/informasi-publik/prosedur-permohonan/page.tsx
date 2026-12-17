"use client";
import { useWebsite } from "@/context/WebsiteContext";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";

export default function ProsedurPermohonanPage() {
  const { data } = useWebsite();
  const pageData = data?.pages?.find((p) => p.slug === "/informasi-publik/prosedur-permohonan");
  const tanggalSekarang = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  if (!pageData) return <div className="p-10 text-center">Memuat...</div>;

  const img1 = pageData.customImage || "/prosedur-utama.png";
  const img2 = pageData.customImage2 || "/prosedur-biasa.png";

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <section className="bg-white py-10 text-center">
        <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-snug tracking-tight text-slate-900 md:text-4xl">{pageData.heroTitle || "Prosedur Permohonan Informasi"}</h1>
      </section>
      <div className="border-y border-gray-200 bg-[#F5F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-blue-600 hover:underline">Beranda</Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-600">Prosedur Permohonan Informasi</span>
          </div>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-gray-100 pb-4 text-sm text-slate-600">
            <div className="flex items-center gap-1.5"><span>📅</span><span>{tanggalSekarang}</span></div>
          </div>
          <div className="text-[15px] leading-relaxed text-slate-700">
            <div className="mb-10 flex justify-center">
              <Image src={img1} alt="Prosedur Utama" width={800} height={600} className="rounded border border-gray-200" unoptimized />
            </div>

            {/* Render Teks dari Database (customText) atau Teks Default */}
            {pageData.customText ? (
              <div dangerouslySetInnerHTML={{ __html: pageData.customText }} />
            ) : (
              <p className="text-slate-500 italic">Penjelasan prosedur belum diisi di Admin.</p>
            )}

            <div className="mb-6 mt-10 flex justify-center">
              <Image src={img2} alt="Prosedur Biasa" width={800} height={600} className="rounded border border-gray-200" unoptimized />
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-slate-50 py-6"><p className="text-center text-sm text-slate-500">© Pengadilan Negeri Sragen - 2026</p></footer>
    </main>
  );
}