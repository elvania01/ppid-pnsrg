"use client";

import { useState, useEffect, Fragment } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useWebsite } from "@/context/WebsiteContext";

type ItemKeberatan = { no: string; nama: string; deskripsi?: string; };
type GrupKeberatan = { kode: string; judul: string; items: ItemKeberatan[]; };

const DEFAULT_KEBERATAN: GrupKeberatan[] = [
  {
    kode: "A.",
    judul: "Ketentuan Pengajuan Keberatan",
    items: [
      { no: "1.", nama: "Alasan Pengajuan Keberatan", deskripsi: "Permohonan informasi ditolak, tidak dijawab dalam waktu 10 hari kerja, atau jawaban tidak sesuai permohonan." },
      { no: "2.", nama: "Batas Waktu Pengajuan", deskripsi: "Keberatan diajukan paling lambat 30 hari kerja sejak tanggal jawaban penolakan atau berakhirnya batas waktu permohonan." },
      { no: "3.", nama: "Pihak yang Berhak Mengajukan", deskripsi: "Pemohon informasi publik atau kuasanya yang sah berdasarkan surat kuasa." },
    ],
  },
  {
    kode: "B.",
    judul: "Persyaratan Dokumen Keberatan",
    items: [
      { no: "1.", nama: "Formulir Keberatan Informasi", deskripsi: "Diisi lengkap dan ditandatangani pemohon." },
      { no: "2.", nama: "Fotokopi Identitas (KTP/SIM/Paspor)", deskripsi: "Identitas pemohon yang masih berlaku." },
      { no: "3.", nama: "Bukti Permohonan Informasi Awal", deskripsi: "Tanda terima atau bukti pengajuan permohonan sebelumnya." },
      { no: "4.", nama: "Bukti Jawaban Penolakan", deskripsi: "Surat jawaban penolakan dari Badan Publik, apabila ada." },
      { no: "5.", nama: "Surat Kuasa", deskripsi: "Wajib dilampirkan apabila dikuasakan kepada pihak lain." },
    ],
  },
  {
    kode: "C.",
    judul: "Tahapan Proses Keberatan",
    items: [
      { no: "1.", nama: "Penerimaan Berkas", deskripsi: "Berkas diterima dan diperiksa kelengkapannya di Loket PTSP bagian Hukum." },
      { no: "2.", nama: "Registrasi Keberatan", deskripsi: "Berkas yang lengkap dicatat dan diberi nomor registrasi keberatan." },
      { no: "3.", nama: "Pemeriksaan dan Mediasi", deskripsi: "Atasan PPID memeriksa keberatan dan dapat melakukan mediasi dengan pemohon." },
      { no: "4.", nama: "Penerbitan Keputusan", deskripsi: "Keputusan atas keberatan diberikan paling lambat 30 hari kerja sejak keberatan diterima." },
    ],
  },
  {
    kode: "D.",
    judul: "Hak dan Kewajiban Para Pihak",
    items: [
      { no: "1.", nama: "Hak Pemohon", deskripsi: "Memperoleh jawaban tertulis atas keberatan yang diajukan." },
      { no: "2.", nama: "Hak Terlapor", deskripsi: "Memberikan klarifikasi dan sanggahan atas keberatan." },
      { no: "3.", nama: "Kewajiban Pemohon", deskripsi: "Memberikan data dan dokumen yang benar serta lengkap." },
      { no: "4.", nama: "Kewajiban Terlapor", deskripsi: "Menanggapi keberatan sesuai ketentuan yang berlaku." },
    ],
  },
];

export default function KeberatanPage() {
  const { data } = useWebsite();
  const pageData = data?.pages?.find((p) => p.slug === "/informasi-publik/keberatan-informasi");
  const tanggalSekarang = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

  if (!pageData) return <div className="p-10 text-center">Memuat...</div>;

  const DATA_KEBERATAN = (pageData.customData && pageData.customData.length > 0) ? pageData.customData : DEFAULT_KEBERATAN;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <section className="bg-white py-10 text-center">
        <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-snug tracking-tight text-slate-900 md:text-4xl">
          {pageData.heroTitle || "Keberatan Informasi"}
        </h1>
      </section>
      <div className="border-y border-gray-200 bg-[#F5F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-blue-600 hover:underline">Beranda</Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-600">Permohonan Keberatan Informasi</span>
          </div>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-gray-100 pb-4 text-sm text-slate-600">
            <div className="flex items-center gap-1.5"><span>📅</span><span>{tanggalSekarang}</span></div>
          </div>

          <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <p className="text-[15px] font-medium leading-relaxed text-amber-900">
              <span className="mr-1">ℹ️</span>
              Pengajuan keberatan informasi dapat dilakukan secara <strong>offline</strong> melalui <strong>Loket PTSP bagian Hukum</strong> pada hari kerja (Senin - Kamis : 08:00 - 16:30 WIB | Istirahat 12:00 - 13:00 WIB), (Jum'at : 07:30 - 16:30 WIB | Istirahat 11:30 - 13:00 WIB). Silakan datang langsung ke kantor Pengadilan Negeri Sragen dengan membawa dokumen persyaratan yang diperlukan.
            </p>
          </div>

          <p className="mb-6 text-[15px] font-medium text-slate-700">Berikut informasi pengajuan keberatan informasi publik pada Pengadilan Negeri Sragen :</p>

          <div className="overflow-x-auto">
            <table className="mx-auto w-full max-w-5xl border-collapse border border-black text-sm">
              <thead>
                <tr>
                  <th className="w-16 border border-black bg-gray-50 px-4 py-2 text-center font-bold text-slate-900">No</th>
                  <th className="border border-black bg-gray-50 px-4 py-2 text-left font-bold text-slate-900">Uraian</th>
                  <th className="w-32 border border-black bg-gray-50 px-4 py-2 text-center font-bold text-slate-900">Keterangan</th>
                </tr>
              </thead>
              <tbody>
                {DATA_KEBERATAN.map((grup: any, idx: number) => (
                  <Fragment key={idx}>
                    <tr className="bg-gray-50">
                      <td className="border border-black px-4 py-2 text-center font-bold text-slate-900">{grup.kode}</td>
                      <td className="border border-black px-4 py-2 font-bold text-slate-900">{grup.judul}</td>
                      <td className="border border-black px-4 py-2 text-center text-xs font-medium text-slate-600">Offline</td>
                    </tr>
                    {grup.items?.map((item: any, index: number) => (
                      <tr key={index}>
                        <td className="border border-black px-4 py-2 text-center text-slate-700">{item.no}</td>
                        <td className="border border-black px-4 py-2 text-slate-700">
                          <span className="font-medium">{item.nama}</span>
                          {item.deskripsi && <span className="block text-xs text-slate-500">{item.deskripsi}</span>}
                        </td>
                        <td className="border border-black px-4 py-2 text-center">
                          <span className="inline-block rounded bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">Loket PTSP</span>
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-lg border border-blue-200 bg-blue-50 p-5">
            <h2 className="mb-2 text-base font-bold text-blue-900">Lokasi &amp; Jam Layanan</h2>
            <ul className="space-y-1 text-sm text-blue-900">
              <li><strong>Loket:</strong> PTSP Bagian Hukum, Pengadilan Negeri Sragen</li>
              <li><strong>Alamat:</strong> Jl. Raya Sragen - Solo, Sragen, Jawa Tengah</li>
              <li><strong>Jam Layanan:</strong> Senin - Kamis : 08:00 - 16:30 WIB (Istirahat 12:00 - 13:00 WIB), Jum'at : 07:30 - 16:30 WIB (Istirahat 11:30 - 13:00 WIB)</li>
              <li><strong>Kontak:</strong> (0271) 891098</li>
            </ul>
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-slate-50 py-6"><p className="text-center text-sm text-slate-500">© Pengadilan Negeri Sragen - 2026</p></footer>
    </main>
  );
}