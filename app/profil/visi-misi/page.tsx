"use client";
import { useWebsite } from "@/context/WebsiteContext";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function VisiMisiPage() {
  const { data } = useWebsite();
  const pageData = data?.pages?.find((p) => p.slug === "/profil/visi-misi");
  const tanggalSekarang = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

  if (!pageData) return <div className="p-10 text-center">Memuat...</div>;

  const defaultText = `
    <div>
      <h2 class="text-lg font-bold mb-3">Visi:</h2>
      <ol class="list-decimal pl-6 space-y-2">
        <li>Terwujudnya keterbukaan informasi publik secara modern menuju Pengadilan Negeri Sragen</li>
      </ol>
    </div>
    <div>
      <h2 class="text-lg font-bold mb-3">Misi:</h2>
      <ol class="list-decimal pl-6 space-y-2">
        <li>Menyediakan informasi publik yang akurat dan dapat dipertanggungjawabkan</li>
        <li>Memberikan layanan informasi publik yang cepat, tepat, dan sederhana</li>
        <li>Memastikan pengelolaan layanan informasi publik didukung oleh sumber daya manusia yang profesional dan berintegritas</li>
        <li>Memanfaatkan teknologi informasi dan komunikasi yang mutakhir untuk mendukung pengelolaan keterbukaan informasi publik</li>
      </ol>
    </div>
  `;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <section className="bg-white py-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">{pageData.heroTitle || "Visi dan Misi"}</h1>
      </section>
      <div className="border-y border-gray-200 bg-[#F5F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-4"><div className="flex items-center gap-2 text-sm"><Link href="/" className="text-blue-600 hover:underline">Beranda</Link><span className="text-slate-400">/</span><span className="text-slate-600">Visi dan Misi</span></div></div>
      </div>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded border border-gray-200 bg-white p-8 shadow-sm">
          <div className="space-y-6 text-justify text-[15px] leading-relaxed text-slate-700">
             <div dangerouslySetInnerHTML={{ __html: pageData.customText || defaultText }} />
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-slate-50 py-6"><p className="text-center text-sm text-slate-500">© Pengadilan Negeri Sragen - 2026</p></footer>
    </main>
  );
}