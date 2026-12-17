"use client";
import { useWebsite } from "@/context/WebsiteContext";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Fragment } from "react";

const DEFAULT_FORMULIR = [
  { kode: "A.", judul: "Formulir Permohonan Informasi Publik", items: [{ no: "1.", nama: "Formulir Permohonan Informasi", deskripsi: "Diisi oleh pemohon informasi publik" }, { no: "2.", nama: "Formulir Keberatan Informasi", deskripsi: "Diisi apabila permohonan informasi ditolak" }] },
  { kode: "B.", judul: "Formulir Pengaduan", items: [{ no: "1.", nama: "Formulir Pengaduan Masyarakat", deskripsi: "Untuk menyampaikan pengaduan atas pelayanan" }, { no: "2.", nama: "Formulir Pengaduan Whistleblowing System", deskripsi: "Untuk melaporkan dugaan pelanggaran" }] },
  { kode: "C.", judul: "Formulir Layanan Hukum", items: [{ no: "1.", nama: "Formulir Permohonan Prodeo", deskripsi: "Untuk masyarakat tidak mampu" }, { no: "2.", nama: "Formulir Permohonan Salinan Putusan", deskripsi: "Untuk memperoleh salinan putusan perkara" }, { no: "3.", nama: "Formulir Permohonan Legalisasi", deskripsi: "Untuk legalisasi dokumen" }] },
  { kode: "D.", judul: "Formulir Layanan Perkara", items: [{ no: "1.", nama: "Formulir Pendaftaran Gugatan", deskripsi: "Untuk pendaftaran perkara gugatan" }, { no: "2.", nama: "Formulir Pendaftaran Permohonan", deskripsi: "Untuk pendaftaran perkara permohonan" }] },
];

export default function FormulirPermohonanPage() {
  const { data } = useWebsite();
  const pageData = data?.pages?.find((p) => p.slug === "/informasi-publik/formulir-permohonan");
  const tanggalSekarang = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

  if (!pageData) return <div className="p-10 text-center">Memuat...</div>;

  const DATA_FORMULIR = (pageData.customData && pageData.customData.length > 0) ? pageData.customData : DEFAULT_FORMULIR;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <section className="bg-white py-10 text-center">
        <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-snug tracking-tight text-slate-900 md:text-4xl">{pageData.heroTitle || "Permohonan Informasi"}</h1>
      </section>
      <div className="border-y border-gray-200 bg-[#F5F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-blue-600 hover:underline">Beranda</Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-600">Formulir Pengajuan</span>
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
              Pengajuan formulir dapat dilakukan secara <strong>offline</strong> melalui <strong>Loket PTSP bagian Hukum</strong> pada hari kerja (Senin - Kamis : 08:00 - 16:30 WIB | Istirahat 12:00 - 13:00 WIB), (Jum'at : 07:30 - 16:30 WIB | Istirahat 11:30 - 13:00 WIB). Silakan datang langsung ke kantor Pengadilan Negeri Sragen dengan membawa dokumen persyaratan yang diperlukan.
            </p>
          </div>

          <p className="mb-6 text-[15px] font-medium text-slate-700">Berikut daftar formulir yang tersedia pada Pengadilan Negeri Sragen :</p>

          <div className="overflow-x-auto">
            <table className="mx-auto w-full max-w-5xl border-collapse border border-black text-sm">
              <thead>
                <tr>
                  <th className="w-16 border border-black bg-gray-50 px-4 py-2 text-center font-bold text-slate-900">No</th>
                  <th className="border border-black bg-gray-50 px-4 py-2 text-left font-bold text-slate-900">Nama Formulir</th>
                  <th className="w-32 border border-black bg-gray-50 px-4 py-2 text-center font-bold text-slate-900">Keterangan</th>
                </tr>
              </thead>
              <tbody>
                {DATA_FORMULIR.map((grup: any, idx: number) => (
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
              <li><strong>Hari / Jam Layanan:</strong> Senin - Kamis : 08:00 - 16:30 WIB (Istirahat 12:00 - 13:00 WIB), Jum'at : 07:30 - 16:30 WIB (Istirahat 11:30 - 13:00 WIB)</li>
              <li><strong>Kontak:</strong> (0271) 891098</li>
            </ul>
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-slate-50 py-6"><p className="text-center text-sm text-slate-500">© Pengadilan Negeri Sragen - 2026</p></footer>
    </main>
  );
}