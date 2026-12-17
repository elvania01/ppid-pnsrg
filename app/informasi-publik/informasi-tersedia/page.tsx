"use client";
import { useWebsite } from "@/context/WebsiteContext";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function TersediaPage() {
  const { data } = useWebsite();
  const pageData = data?.pages?.find((p) => p.slug === "/informasi-publik/informasi-tersedia");
  const tanggalSekarang = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

  if (!pageData) return <div className="p-10 text-center">Memuat...</div>;

  const defaultText = `<p class="mb-4 font-bold text-slate-900">Berikut adalah informasi yang wajib tersedia setiap saat :</p><ol class="list-[upper-alpha] space-y-2 pl-6"><li>Seluruh informasi lengkap yang wajib diumumkan secara berkala</li><li>Daftar Informasi Publik dan Daftar Informasi Dikecualikan</li><li>Informasi tentang Perkara</li><li>Informasi tentang Pengawasan dan Pendisiplinan</li><li>Informasi tentang Peraturan, Kebijakan dan Hasil Penelitian</li><li>Informasi dan kebijakan yang disampaikan pejabat dalam pertemuan terbuka untuk umum</li><li>Pengumuman</li><li>Alasan Pengajuan Keberatan atas Informasi</li></ol>`;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <section className="bg-white py-10 text-center">
        <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-snug tracking-tight text-slate-900 md:text-4xl">{pageData.heroTitle || "Informasi Wajib Tersedia Setiap Saat"}</h1>
      </section>
      <div className="border-y border-gray-200 bg-[#F5F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-blue-600 hover:underline">Beranda</Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-600">Informasi Tersedia</span>
          </div>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-gray-100 pb-4 text-sm text-slate-600">
            <div className="flex items-center gap-1.5"><span>📅</span><span>{tanggalSekarang}</span></div>
          </div>
          <div className="text-[15px] leading-relaxed text-slate-700" dangerouslySetInnerHTML={{ __html: pageData.customText || defaultText }} />
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-slate-50 py-6"><p className="text-center text-sm text-slate-500">© Pengadilan Negeri Sragen - 2026</p></footer>
    </main>
  );
}