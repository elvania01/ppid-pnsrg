"use client";
import { useWebsite } from "@/context/WebsiteContext";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function TugasWewenangPage() {
  const { data } = useWebsite();
  const pageData = data?.pages?.find((p) => p.slug === "/profil/tugas-wewenang");

  if (!pageData) return <div className="p-10 text-center">Memuat...</div>;

  const defaultText = `
    <div>
      <h2 class="text-lg font-bold mb-3">Tugas, Tanggung Jawab dan Kewenangan Dewan Pertimbangan</h2>
      <ol class="list-decimal pl-6 space-y-2">
        <li>Memberikan pertimbangan kepada Atasan PPID dalam menetapkan standar biaya perolehan salinan Informasi di unit/satuan kerjanya dalam hal salinan Informasi Publik perlu digandakan dengan menggunakan sarana berbayar.</li>
        <li>Memberikan pertimbangan kepada Atasan PPID dalam menetapkan dan memutakhirkan secara berkala DIP di unit/satuan kerjanya.</li>
        <li>Memberikan pertimbangan kepada Atasan PPID dalam menyusun tanggapan atas keberatan yang diajukan oleh Pemohon Informasi yang mengajukan keberatan.</li>
        <li>Memberikan pertimbangan kepada PPID dalam pengujian tentang konsekuensi yang timbul sebagaimana diatur dalam Pasal 19 Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik sebelum menyatakan informasi publik tertentu dikecualikan.</li>
        <li>Memberikan pertimbangan kepada Atasan PPID dalam hal terjadi sengketa Informasi.</li>
        <li>Memberikan pertimbangan lain kepada Atasan PPID/PPID terkait pelaksanaan layanan Informasi Publik di Pengadilan.</li>
      </ol>
    </div>
    <div class="mt-6">
      <h2 class="text-lg font-bold mb-3">Tugas, Tanggung Jawab, dan Kewenangan Atasan PPID</h2>
      <ol class="list-decimal pl-6 space-y-2">
        <li>Membangun dan mengembangkan sistem pengelolaan informasi dan dokumentasi secara efektif dan efisien berbasis teknologi informasi di unit/satuan kerjanya.</li>
        <li>Mengangkat PPID, PPID Pelaksana, dan Petugas Layanan Informasi.</li>
        <li>Menganggarkan pembiayaan layanan Informasi.</li>
        <li>Menyediakan sarana dan prasarana layanan informasi, termasuk papan pengumuman dan meja informasi unit satuan kerjanya serta situs resmi.</li>
        <li>Menetapkan standar biaya perolehan salinan Informasi di unit/satuan kerjanya dalam hal salinan Informasi Publik perlu digandakan dengan menggunakan sarana berbayar.</li>
        <li>Menetapkan dan memutakhirkan secara berkala DIP di unit/satuan kerjanya.</li>
        <li>Memberikan tanggapan atas keberatan yang diajukan oleh Pemohon Informasi yang mengajukan keberatan.</li>
        <li>Membuat dan mengumumkan laporan tentang layanan informasi sesuai dengan Pedoman ini melalui media e-LID di unit/satuan kerjanya.</li>
        <li>Melakukan evaluasi dan pengawasan terhadap pelaksanaan layanan Informasi di unit/satuan kerjanya.</li>
        <li>Mewakili unit/satuan kerjanya di dalam proses penyelesaian sengketa di Komisi Informasi dan pengadilan atau mewakilkan kepada kuasanya.</li>
        <li>Memperhatikan pertimbangan yang disampaikan oleh Dewan Pertimbangan.</li>
      </ol>
    </div>
    <div class="mt-6">
      <h2 class="text-lg font-bold mb-3">Tugas, Tanggung Jawab, dan Kewenangan PPID</h2>
      <ol class="list-decimal pl-6 space-y-2">
        <li>Menetapkan kebijakan layanan Informasi Publik.</li>
        <li>Mengkoordinasikan pendokumentasian seluruh Informasi dalam bentuk cetak atau elektronik.</li>
        <li>Mengkoordinasikan pendataan Informasi di Pengadilan dalam rangka pembuatan dan pemutakhiran DIP paling kurang 2 (dua) kali dalam 1 (satu) tahun.</li>
        <li>Mengkoordinasikan pengumuman Informasi yang wajib diumumkan secara berkala melalui media e-LID atau media lainnya.</li>
        <li>Mengkoordinasikan pemberian Informasi yang dapat diakses oleh publik dengan Petugas Layanan Informasi.</li>
        <li>Melaksanakan rapat koordinasi dan rapat kerja secara berkala.</li>
        <li>Meminta klarifikasi kepada PPID Pelaksana dan/atau Petugas Layanan Informasi.</li>
        <li>Melakukan pengujian tentang konsekuensi yang timbul sebagaimana diatur dalam Pasal 19 Undang-Undang Nomor 14 Tahun 2008.</li>
        <li>Menyertakan alasan tertulis pengecualian Informasi secara jelas dan tegas dalam hal permohonan informasi ditolak.</li>
        <li>Mengkoordinasikan penghitaman atau pengaburan Informasi yang dikecualikan beserta alasannya kepada Petugas Layanan Informasi.</li>
        <li>Mengembangkan kapasitas pengelola layanan Informasi.</li>
        <li>Mengkoordinasikan dan memastikan agar pengajuan keberatan Informasi diproses berdasarkan prosedur yang berlaku.</li>
        <li>Melakukan koordinasi dengan kementerian/lembaga terkait.</li>
        <li>Memperhatikan pertimbangan yang disampaikan oleh Dewan Pertimbangan.</li>
        <li>Menetapkan laporan layanan Informasi Publik.</li>
        <li>PPID bertanggung jawab kepada Atasan PPID.</li>
      </ol>
    </div>
  `;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <section className="bg-white py-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">{pageData.heroTitle || "Tugas Fungsi dan Wewenang PPID"}</h1>
      </section>
      <div className="border-y border-gray-200 bg-[#F5F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-4"><div className="flex items-center gap-2 text-sm"><Link href="/" className="text-blue-600 hover:underline">Beranda</Link><span className="text-slate-400">/</span><span className="text-slate-600">Tugas Fungsi</span></div></div>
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