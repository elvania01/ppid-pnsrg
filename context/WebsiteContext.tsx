'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface PageLinkItem {id: string; label: string; url: string;}
export interface NavbarChild { id: string; label: string; href: string;}
export interface NavbarItem { id: string; label: string; href: string; children?: NavbarChild[];}
export interface PageItem { id: string; slug: string; menuTitle: string; heroTitle?: string; heroSubtitle?: string; heroImage?: string; links?: PageLinkItem[]; customData?: any;  customImage?: string; customImage2?: string; customText?: string;}
export interface WebsiteData { global: { siteName: string; siteSubName: string; logoUrl: string; primaryColor: string }; pages: PageItem[]; navbar: NavbarItem[]; }

interface Ctx { data: WebsiteData; setData: (data: WebsiteData) => void; saveToServer: (newData?: WebsiteData) => Promise<void>; isSaving: boolean;}

const DEFAULT_NAVBAR: NavbarItem[] = [
  { id: 'beranda', label: 'Beranda', href: '/' },
  {
    id: 'profil',
    label: 'Profile',
    href: '/',
    children: [
      { id: 'profil-singkat', label: 'Profile Singkat', href: '/profil/profil-singkat' },
      { id: 'struktur-ppid', label: 'Struktur PPID', href: '/profil/struktur-ppid' },
      { id: 'tugas-wewenang', label: 'Tugas Fungsi & Wewenang PPID', href: '/profil/tugas-wewenang' },
      { id: 'visi-misi', label: 'Visi & Misi', href: '/profil/visi-misi' },
    ],
  },
  {
    id: 'regulasi',
    label: 'Regulasi',
    href: '/',
    children: [
      { id: 'penetapan-sk', label: 'Penetapan SK DIP', href: '/regulasi/penetapan-sk' },
      { id: 'daftar-rancangan', label: 'Daftar Rancangan Peraturan, keputusan dan/atau kebijakan yang akan dikeluarkan/ditetapkan', href: '/regulasi/daftar-rancangan' },
      { id: 'peraturan-kip', label: 'Peraturan Mengenai Keterbukaan Informasi Publik', href: 'https://jdih.mahkamahagung.go.id/legal-product/sk-kma-nomor-2-144kmaskviii2022/detail' },
      { id: 'sk-ppid', label: 'SK PPID', href: 'https://jdih.mahkamahagung.go.id/legal-product/sk-kptun-semarang-nomor-1694kptunw3-tun2skhm12viii2026/detail' },
      { id: 'regulasi-badan-publik', label: 'Regulasi Badan Publik', href: '/regulasi/regulasi-badan-publik' },
    ],
  },
  {
    id: 'informasi-publik',
    label: 'Informasi Publik',
    href: '/',
    children: [
      { id: 'dip', label: 'Daftar Informasi Publik', href: '/informasi-publik/daftar-informasi-publik' },
      { id: 'berkala', label: 'Informasi Berkala', href: '/informasi-publik/informasi-berkala' },
      { id: 'serta-merta', label: 'Informasi Serta Merta', href: '/informasi-publik/informasi-serta-merta' },
      { id: 'tersedia', label: 'Informasi Tersedia Setiap Saat', href: '/informasi-publik/informasi-tersedia' },
      { id: 'dikecualikan', label: 'Informasi yang Dikecualikan', href: '/informasi-publik/informasi-dikecualikan' },
      { id: 'prosedur-permohonan', label: 'Prosedur Permohonan Informasi', href: '/informasi-publik/prosedur-permohonan' },
      { id: 'keberatan', label: 'Prosedur Keberatan Informasi', href: '/informasi-publik/keberatan-informasi' },
      { id: 'sengketa', label: 'Prosedur Sengketa Informasi', href: '/informasi-publik/sengketa-informasi' },
      { id: 'formulir-permohonan', label: 'Formulir Permohonan Informasi', href: '/informasi-publik/formulir-permohonan' },
      { id: 'formulir-keberatan', label: 'Formulir Keberatan Informasi', href: '/informasi-publik/formulir-keberatan' },
    ],
  },
  {
    id: 'laporan',
    label: 'Laporan',
    href: '/',
    children: [
      { id: 'hasil', label: 'Laporan Hasil Penanganan Pengaduan', href: '/laporan/laporan-hasil' },
      { id: 'bulanan', label: 'Laporan Bulanan', href: '/laporan/laporan-bulanan' },
      { id: 'survei', label: 'Survei IKM dan IPAK', href: '/laporan/survei-IKM-IPAK' },
      { id: 'akses', label: 'Informasi mengenai Laporan Akses Informasi Badan Publik', href: '/laporan/informasi-akses' },
      { id: 'layanan', label: 'Laporan Layanan Informasi dan Dokumentasi', href: '/laporan/laporan-layanan' },
    ],
  },
  {
    id: 'standar-pelayanan',
    label: 'Standar Pelayanan',
    href: '/',
    children: [
      { id: 'sop-dini', label: 'SOP Peringatan Dini dan Evakuasi', href: '/standar-pelayanan/SOP-peringatan-dini' },
      { id: 'sop-disabilitas', label: 'SOP Pelayanan Informasi untuk Penyandang Disabilitas', href: '/standar-pelayanan/SOP-pelayanan-disabilitas' },
      { id: 'sop-ppid', label: 'SOP PPID', href: '/standar-pelayanan/SOP-PPID' },
      { id: 'jam-kerja', label: 'Jam Kerja dan Pelayanan', href: '/standar-pelayanan/jam-kerja-pelayanan' },
      { id: 'maklumat', label: 'Maklumat Pelayanan', href: '/standar-pelayanan/maklumat-pelayanan' },
    ],
  },
];

const DEFAULT_PAGES: PageItem[] = [
  {
    id: 'profil-singkat',
    slug: '/profil/profil-singkat',
    menuTitle: 'Profile Singkat',
    heroTitle: 'Profile Singkat',
    heroSubtitle: 'Profil singkat Pengadilan Negeri Sragen.',
    customText: '<p>Pengadilan Negeri Sragen berkomitmen untuk memberikan layanan kepada masyarakat guna memenuhi kebutuhan informasi publik. Hal ini ditunjukkan dengan adanya unit yang memiliki meja layanan informasi yang menjadi satu dengan meja PTSP.</p><p>Setelah itu, terbitlah <a href="#" class="text-blue-600 hover:underline">SK KMA nomor 144/KMA/SK/VIII/2007</a> tentang Keterbukaan Informasi di Pengadilan sebagai pedoman pelayanan informasi di Mahkamah Agung dan pengadilan. Di tahun 2007 ini, belum dikenal istilah PPID (Pejabat Pengelola Informasi dan Dokumentasi) dan Atasan PPID melainkan Petugas Informasi dan Dokumentasi dan Penanggung Jawab. Di dalam <a href="#" class="text-blue-600 hover:underline">SK KMA 144 tahun 2007</a> ini dijelaskan mengenai informasi yang harus diumumkan pengadilan, tata cara pengumumannya, informasi yang dapat diakses publik, dan tata cara mendapatkan informasi tersebut, biaya, prosedur keberatan, dan pemanfaatan informasi.</p><p>Kemudian, terbitlah <a href="#" class="text-blue-600 hover:underline">Undang-Undang Nomor 14 Tahun 2008</a> tentang Keterbukaan Informasi Publik (UU KIP) yang disahkan pada bulan April 2008 dan kemudian mulai berlaku pada bulan April 2010. UU tersebut menggunakan istilah-istilah yang sedikit berbeda dengan yang digunakan pada SK KMA 144 tahun 2007, sehingga Mahkamah Agung menindaklanjuti dengan menerbitkan <a href="#" class="text-blue-600 hover:underline">SK KMA nomor 1-144/KMA/SK/I/2011</a> tentang Pedoman Pelayanan Informasi di Pengadilan.</p><p><a href="#" class="text-blue-600 hover:underline">SK KMA 1-144 tahun 2011</a> menambahkan beberapa detail yang belum diatur pada <a href="#" class="text-blue-600 hover:underline">SK KMA 144 tahun 2007</a>, di antaranya informasi yang dikecualikan, prosedur pengaburan informasi yang disertai dengan contoh, dan formulir-formulir terkait pelayanan informasi. Selain itu, pelaksana pelayanan informasi menjadi empat, yaitu atasan PPID, PPID, penanggung jawab informasi, dan petugas informasi.</p><p>Kemudian Mahkamah Agung kembali menerbitkan SK KMA terbaru pada Tahun 2022 yaitu <a href="https://drive.google.com/file/d/1cgllbCMT9DwIcfl8RTcFmeoyZFCWXI3_/view" class="text-blue-600 hover:underline">Surat Keputusan Ketua Mahkamah Agung Republik Indonesia Nomor 2-144/KMA/SK/VIII/2022</a> tentang Standar Pelayanan Informasi Publik di Pengadilan, karena ketentuan dalam Keputusan Ketua Mahkamah Agung Nomor 1-144/KMA/SK/I/2011 tentang Pedoman Pelayanan Informasi di Pengadilan sudah tidak sesuai dengan perubahan regulasi serta kebutuhan agar sesuai dengan standar pelayanan informasi;</p><p>Pada tahun 2025, Pengadilan Negeri Sragen mengembangkan sistem permohonan informasi secara elektronik pada situs web <a href="#" class="text-blue-600 hover:underline">ppid.pn-sragen.go.id</a> yang terkoneksi dengan jaringan internet. Dengan fasilitas tersebut, pemohon informasi dapat mengajukan permohonan informasi atau keberatan dengan cepat, tanpa perlu menyampaikan surat ataupun datang ke meja layanan informasi. Situs tersebut juga dilengkapi dengan informasi mengenai pengelolaan keterbukaan informasi publik di Pengadilan Negeri Sragen.</p>',
  },
  {
    id: 'struktur-ppid',
    slug: '/profil/struktur-ppid',
    menuTitle: 'Struktur PPID',
    heroTitle: 'Struktur PPID',
    heroSubtitle: 'Struktur organisasi PPID Pengadilan Negeri Sragen.',
    customImage: '/struktur-ppid.png',
    customText: '<p>Sesuai SK KMA Nomor 2-144/KMA/SK/VIII/2022 dan SK KPTUN Semarang Nomor 48/KPTUN/ND.1/3/2025 tanggal 3 Maret 2025 tentang:</p><div class="space-y-3 pl-4"><div><p class="font-semibold text-slate-900">A. Pelaksana pada Pengadilan Tingkat Pertama dan Banding</p><ol class="list-decimal space-y-1 pl-6"><li>Petugas Informasi dan Dokumentasi pada Pengadilan.</li><li>Petugas Informasi dan Dokumentasi pada Pengadilan Tinggi.</li><li>PPID adalah jabatan yang tidak memiliki tugas dan fungsi koordinasi/teknis.</li><li>PPID hanya dapat berperan serta dalam proses dan/atau tata kelola tertentu yang bersifat koordinasi dan/atau memerlukan keputusan pimpinan serta membina/mengawasi PPID Pelaksana, Atasan PPID.</li></ol></div><div><p class="font-semibold text-slate-900 mt-4">B. Pelaksana pada Mahkamah Agung</p><ol class="list-decimal space-y-1 pl-6"><div>Atasan PPID adalah Sekretaris Mahkamah Agung.</div><div>PPID adalah Kepala Biro Hukum dan Hubungan Masyarakat.</div><div>PPID Pelaksana adalah Pejabat Eselon II pada Unit Kerja Eselon I di Mahkamah Agung.</div><div>PPID Pelaksana di Tingkat Banding dan Tingkat Pertama terdiri dari:<ul class="list-disc space-y-1 pl-6 mt-1"><li>PPID Pelaksana pada Pengadilan Tingkat Banding.</li><li>PPID Pelaksana pada Pengadilan Tingkat Pertama.</li><li>PPID Pelaksana pada Kepaniteraan Mahkamah Agung.</li><li>PPID Pelaksana pada Badan Litbang Diklat Kumdil Mahkamah Agung.</li></ul></div></ol></div></div>',
  },
  {
    id: 'tugas-wewenang',
    slug: '/profil/tugas-wewenang',
    menuTitle: 'Tugas Fungsi & Wewenang PPID',
    heroTitle: 'Tugas Fungsi dan Wewenang PPID',
    heroSubtitle: 'Tugas, fungsi, dan wewenang PPID.',
    customText: '<div><h2 class="text-lg font-bold mb-3">Tugas, Tanggung Jawab dan Kewenangan Dewan Pertimbangan</h2><ol class="list-decimal pl-6 space-y-2"><li>Memberikan pertimbangan kepada Atasan PPID dalam menetapkan standar biaya perolehan salinan Informasi di unit/satuan kerjanya dalam hal salinan Informasi Publik perlu digandakan dengan menggunakan sarana berbayar.</li><li>Memberikan pertimbangan kepada Atasan PPID dalam menetapkan dan memutakhirkan secara berkala DIP di unit/satuan kerjanya.</li><li>Memberikan pertimbangan kepada Atasan PPID dalam menyusun tanggapan atas keberatan yang diajukan oleh Pemohon Informasi yang mengajukan keberatan.</li><li>Memberikan pertimbangan kepada PPID dalam pengujian tentang konsekuensi yang timbul sebagaimana diatur dalam Pasal 19 Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik sebelum menyatakan informasi publik tertentu dikecualikan.</li><li>Memberikan pertimbangan kepada Atasan PPID dalam hal terjadi sengketa Informasi.</li><li>Memberikan pertimbangan lain kepada Atasan PPID/PPID terkait pelaksanaan layanan Informasi Publik di Pengadilan.</li></ol></div><div class="mt-6"><h2 class="text-lg font-bold mb-3">Tugas, Tanggung Jawab, dan Kewenangan Atasan PPID</h2><ol class="list-decimal pl-6 space-y-2"><li>Membangun dan mengembangkan sistem pengelolaan informasi dan dokumentasi secara efektif dan efisien berbasis teknologi informasi di unit/satuan kerjanya.</li><li>Mengangkat PPID, PPID Pelaksana, dan Petugas Layanan Informasi.</li><li>Menganggarkan pembiayaan layanan Informasi.</li><li>Menyediakan sarana dan prasarana layanan informasi, termasuk papan pengumuman dan meja informasi unit satuan kerjanya serta situs resmi.</li><li>Menetapkan standar biaya perolehan salinan Informasi di unit/satuan kerjanya dalam hal salinan Informasi Publik perlu digandakan dengan menggunakan sarana berbayar.</li><li>Menetapkan dan memutakhirkan secara berkala DIP di unit/satuan kerjanya.</li><li>Memberikan tanggapan atas keberatan yang diajukan oleh Pemohon Informasi yang mengajukan keberatan.</li><li>Membuat dan mengumumkan laporan tentang layanan informasi sesuai dengan Pedoman ini melalui media e-LID di unit/satuan kerjanya.</li><li>Melakukan evaluasi dan pengawasan terhadap pelaksanaan layanan Informasi di unit/satuan kerjanya.</li><li>Mewakili unit/satuan kerjanya di dalam proses penyelesaian sengketa di Komisi Informasi dan pengadilan atau mewakilkan kepada kuasanya.</li><li>Memperhatikan pertimbangan yang disampaikan oleh Dewan Pertimbangan.</li></ol></div><div class="mt-6"><h2 class="text-lg font-bold mb-3">Tugas, Tanggung Jawab, dan Kewenangan PPID</h2><ol class="list-decimal pl-6 space-y-2"><li>Menetapkan kebijakan layanan Informasi Publik.</li><li>Mengkoordinasikan pendokumentasian seluruh Informasi dalam bentuk cetak atau elektronik.</li><li>Mengkoordinasikan pendataan Informasi di Pengadilan dalam rangka pembuatan dan pemutakhiran DIP paling kurang 2 (dua) kali dalam 1 (satu) tahun.</li><li>Mengkoordinasikan pengumuman Informasi yang wajib diumumkan secara berkala melalui media e-LID atau media lainnya.</li><li>Mengkoordinasikan pemberian Informasi yang dapat diakses oleh publik dengan Petugas Layanan Informasi.</li><li>Melaksanakan rapat koordinasi dan rapat kerja secara berkala.</li><li>Meminta klarifikasi kepada PPID Pelaksana dan/atau Petugas Layanan Informasi.</li><li>Melakukan pengujian tentang konsekuensi yang timbul sebagaimana diatur dalam Pasal 19 Undang-Undang Nomor 14 Tahun 2008.</li><li>Menyertakan alasan tertulis pengecualian Informasi secara jelas dan tegas dalam hal permohonan informasi ditolak.</li><li>Mengkoordinasikan penghitaman atau pengaburan Informasi yang dikecualikan beserta alasannya kepada Petugas Layanan Informasi.</li><li>Mengembangkan kapasitas pengelola layanan Informasi.</li><li>Mengkoordinasikan dan memastikan agar pengajuan keberatan Informasi diproses berdasarkan prosedur yang berlaku.</li><li>Melakukan koordinasi dengan kementerian/lembaga terkait.</li><li>Memperhatikan pertimbangan yang disampaikan oleh Dewan Pertimbangan.</li><li>Menetapkan laporan layanan Informasi Publik.</li><li>PPID bertanggung jawab kepada Atasan PPID.</li></ol></div>',
  },
  {
    id: 'visi-misi',
    slug: '/profil/visi-misi',
    menuTitle: 'Visi & Misi',
    heroTitle: 'Visi dan Misi',
    heroSubtitle: 'Visi dan Misi Pengadilan Negeri Sragen.',
    customText: '<div><h2 class="text-lg font-bold mb-3">Visi:</h2><ol class="list-decimal pl-6 space-y-2"><li>Terwujudnya keterbukaan informasi publik secara modern menuju Pengadilan Negeri Sragen</li></ol></div><div><h2 class="text-lg font-bold mb-3 mt-6">Misi:</h2><ol class="list-decimal pl-6 space-y-2"><li>Menyediakan informasi publik yang akurat dan dapat dipertanggungjawabkan</li><li>Memberikan layanan informasi publik yang cepat, tepat, dan sederhana</li><li>Memastikan pengelolaan layanan informasi publik didukung oleh sumber daya manusia yang profesional dan berintegritas</li><li>Memanfaatkan teknologi informasi dan komunikasi yang mutakhir untuk mendukung pengelolaan keterbukaan informasi publik</li></ol></div>',
  },
  {
    id: 'penetapan-sk',
    slug: '/regulasi/penetapan-sk',
    menuTitle: 'Penetapan SK DIP',
    heroTitle: 'Penetapan SK DIP',
    heroSubtitle: 'Daftar Penetapan SK DIP.',
    customData: [
      { judul: "SK DIP Pengadilan Negeri Sragen 2026", embed: "https://drive.google.com/file/d/1XinaqI8QItRqqyQstTJ2WAoDhmKmYbKR/preview" },
      { judul: "SK DIP Pengadilan Negeri Sragen 2026 (Semester 2)", embed: "https://drive.google.com/file/d/1ytjhPBr_Rm13BMeomFSYqyfpD6WO8VrC/preview" },
    ],
  },
  {
    id: 'daftar-rancangan',
    slug: '/regulasi/daftar-rancangan',
    menuTitle: 'Daftar Rancangan Peraturan',
    heroTitle: 'Menyampaikan Daftar Rancangan Peraturan, keputusan dan/atau kebijakan yang akan dikeluarkan/ditetapkan',
    heroSubtitle: 'Menyampaikan Daftar Rancangan Peraturan, keputusan dan/atau kebijakan yang akan dikeluarkan/ditetapkan',
    customText: '<div class="mx-auto max-w-3xl text-justify font-serif text-[15px] leading-relaxed text-slate-800"><p class="mb-4 text-center font-bold">MEMUTUSKAN</p><div class="mb-6 grid grid-cols-[120px_1fr] gap-2"><span class="font-semibold">Menetapkan</span><span>: KEPUTUSAN ATASAN PEJABAT PENGELOLA INFORMASI DAN DOKUMENTASI (PPID) TENTANG PENETAPAN INFORMASI PUBLIK DI PENGADILAN NEGERI SRAGEN.</span></div><div class="grid grid-cols-[120px_1fr] gap-2"><span class="font-semibold">KESATU</span><span>: Menetapkan Daftar Informasi Publik di Pengadilan Negeri Sragen sebagaimana tercantum dalam lampiran keputusan ini.</span></div></div><div class="mx-auto mt-10 max-w-3xl rounded-lg border border-blue-200 bg-blue-50 p-5"><p class="mb-3 font-medium text-slate-800">Dasar Hukum:</p><ol class="list-decimal space-y-2 pl-6 text-sm text-slate-700"><li>Undang-Undang Nomor 48 Tahun 2009 tentang Kekuasaan Kehakiman;</li><li>Peraturan Pemerintah Nomor 61 Tahun 2010 tentang Pelaksanaan Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik;</li><li>Peraturan Komisi Informasi Publik Nomor 1 Tahun 2021 tentang Standar Layanan Informasi Publik;</li><li>Keputusan Ketua Mahkamah Agung Nomor: 2-144/KMA/SK/VIII/2022 tanggal 8 Agustus 2022 tentang Standar Pelayanan Informasi Publik di Pengadilan.</li></ol><a href="https://jdih.mahkamahagung.go.id/legal-product/sk-kma-nomor-2-144kmaskviii2022/detail" target="_blank" rel="noopener noreferrer" class="mt-4 inline-block rounded-md bg-[#1a5c3a] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#144a2e]">📄 Lihat SK KMA No. 2-144/KMA/SK/VIII/2022</a></div>',
  },
  {
    id: 'regulasi-badan-publik',
    slug: '/regulasi/regulasi-badan-publik',
    menuTitle: 'Regulasi Badan Publik',
    heroTitle: 'Regulasi Badan Publik',
    heroSubtitle: 'Kumpulan regulasi badan publik.',
  },
  {
    id: 'dip',
    slug: '/informasi-publik/daftar-informasi-publik',
    menuTitle: 'Daftar Informasi Publik',
    heroTitle: 'Daftar Informasi Publik',
    heroSubtitle: 'Daftar Informasi Publik pada Pengadilan Negeri Sragen.',
    customImage: 'https://drive.google.com/file/d/1e1FjDG491TuJ_Q1dFRgv1dHxPmE_XV6d/preview',
  },
  {
    id: 'berkala',
    slug: '/informasi-publik/informasi-berkala',
    menuTitle: 'Informasi Berkala',
    heroTitle: 'Informasi Berkala',
    heroSubtitle: 'Berikut Informasi Berkala pada Pengadilan Negeri Sragen :',
    customData: [
      {kode: "A.", judul: "Informasi Tentang Profil Pengadilan", items: [{ no: "1.", nama: "Sejarah Pengadilan", href: "https://pn-sragen.go.id/sejarah-pengadilan/" }, { no: "2.", nama: "Profil Ketua", href: "https://pn-sragen.go.id/profil-ketua/" }, { no: "3.", nama: "Profil Wakil Ketua", href: "https://pn-sragen.go.id/profil-wakil-ketua/" }, { no: "4.", nama: "Profil Hakim", href: "https://pn-sragen.go.id/profil-hakim/" }, { no: "5.", nama: "Profil Pejabat Struktural", href: "https://pn-sragen.go.id/profil-pejabat-struktural/" }, { no: "6.", nama: "Profil Pejabat Fungsional", href: "https://pn-sragen.go.id/profil-pejabat-fungsional/" }, { no: "7.", nama: "Profil Aparatur Kepaniteraan", href: "https://pn-sragen.go.id/kategori-pegawai/kepaniteraan/" }, { no: "8.", nama: "Profil Aparatur Kesekretariatan", href: "https://pn-sragen.go.id/kategori-pegawai/kesekretariatan/" }, { no: "9.", nama: "Profil PPPK", href: "https://pn-sragen.go.id/kategori-pegawai/pppk/" }, { no: "10.", nama: "Struktur Organisasi", href: "https://pn-sragen.go.id/struktur-organisasi/" }, { no: "11.", nama: "Statistik Pengadilan", href: "https://pn-sragen.go.id/statistik-pengadilan/" }, { no: "12.", nama: "Wilayah Yurisdiksi", href: "https://pn-sragen.go.id/wilayah-yurisdiksi/" }, { no: "13.", nama: "Visi dan Misi", href: "https://pn-sragen.go.id/visi-dan-misi/" }, { no: "14.", nama: "Tugas Pokok dan Fungsi", href: "https://pn-sragen.go.id/tugas-pokok-dan-fungsi/" }, { no: "15.", nama: "Kegiatan Pengadilan", href: "https://pn-sragen.go.id/kegiatan-pengadilan/" }, { no: "16.", nama: "Survei Pelayanan Publik", href: "https://pn-sragen.go.id/survei-pelayanan-publik/" }]},
      {kode: "B.", judul: "Pelayanan Dasar Pengadilan", items: [{ no: "1.", nama: "Standar Pelayanan Pengadilan", href: "https://pn-sragen.go.id/standar-pelayanan-pengadilan/" }, { no: "2.", nama: "Prosedur Penerimaan Gugatan", href: "https://pn-sragen.go.id/prosedur-penerimaan-gugatan/" }, { no: "3.", nama: "Biaya Perkara", href: "https://pn-sragen.go.id/biaya-perkara/" }, { no: "4.", nama: "Jam Kerja Pelayanan Publik", href: "https://pn-sragen.go.id/jam-kerja-pelayanan-publik/" }, { no: "5.", nama: "Tata Tertib Persidangan", href: "https://pn-sragen.go.id/tata-tertib-persidangan/" }, { no: "6.", nama: "Jadwal Persidangan", href: "https://pn-sragen.go.id/jadwal-persidangan/" }]},
      {kode: "C.", judul: "Informasi Terkait Hak Masyarakat", items: [{ no: "1.", nama: "Prosedur Pemberian Layanan Hukum", href: "https://pn-sragen.go.id/prosedur-pemberian-layanan-hukum/" }, { no: "2.", nama: "Prodeo", href: "https://pn-sragen.go.id/prodeo/" }, { no: "3.", nama: "Laporan Penyerapan Anggaran Posyankum", href: "https://pn-sragen.go.id/laporan-penyerapan-anggaran-posyankum/" }, { no: "4.", nama: "Laporan Permohonan Informasi Publik", href: "https://pn-sragen.go.id/laporan-permohonan-informasi-publik/" }, { no: "5.", nama: "Prosedur Permohonan Informasi", href: "https://pn-sragen.go.id/prosedur-permohonan-informasi/" }, { no: "6.", nama: "Prosedur Keberatan Informasi", href: "https://pn-sragen.go.id/prosedur-keberatan-informasi/" }, { no: "7.", nama: "Formulir Permohonan Informasi", href: "https://pn-sragen.go.id/formulir-permohonan-informasi/" }, { no: "8.", nama: "Formulir Keberatan Informasi", href: "https://pn-sragen.go.id/formulir-keberatan-informasi/" }, { no: "9.", nama: "Tim Pelaksana Penanganan Informasi", href: "https://pn-sragen.go.id/tim-pelaksana-penanganan-informasi/" }, { no: "10.", nama: "Pedoman Pengaduan", href: "https://pn-sragen.go.id/pedoman-pengaduan/" }, { no: "11.", nama: "Mekanisme Pengaduan", href: "https://pn-sragen.go.id/mekanisme-pengaduan/" }, { no: "12.", nama: "Hak Pelapor dan Terlapor", href: "https://pn-sragen.go.id/hak-pelapor-dan-terlapor/" }, { no: "13.", nama: "Formulir Pengaduan", href: "https://pn-sragen.go.id/formulir-pengaduan/" }]},
      {kode: "D.", judul: "Sistem Informasi Perkara", items: [{ no: "1.", nama: "Penelusuran Perkara", href: "https://pn-sragen.go.id/penelusuran-perkara/" }, { no: "2.", nama: "Direktori Putusan", href: "https://pn-sragen.go.id/direktori-putusan/" }, { no: "3.", nama: "Statistik Perkara", href: "https://pn-sragen.go.id/statistik-perkara/" }]},
      {kode: "E.", judul: "Pengumuman", items: [{ no: "1.", nama: "Lelang Barang dan Jasa Secara Elektronik", href: "https://pn-sragen.go.id/lelang-barang-dan-jasa-secara-elektronik/" }, { no: "2.", nama: "Tata Cara Lelang Barang dan Jasa Pemerintah", href: "https://pn-sragen.go.id/tata-cara-lelang-barang-dan-jasa-pemerintah/" }, { no: "3.", nama: "Rencana Umum Pengadaan Barang dan Jasa", href: "https://pn-sragen.go.id/rencana-umum-pengadaan-barang-dan-jasa/" }]},
      {kode: "F.", judul: "Laporan Kinerja Pengadilan", items: [{ no: "1.", nama: "Renstra", href: "https://pn-sragen.go.id/renstra/" }, { no: "2.", nama: "IKU", href: "https://pn-sragen.go.id/iku/" }, { no: "3.", nama: "RKT", href: "https://pn-sragen.go.id/rkt/" }, { no: "4.", nama: "PKT", href: "https://pn-sragen.go.id/pkt/" }, { no: "5.", nama: "Rencana Aksi Kinerja", href: "https://pn-sragen.go.id/rencana-aksi-kinerja/" }, { no: "6.", nama: "LKJIP", href: "https://pn-sragen.go.id/lkjip/" }, { no: "7.", nama: "Laporan Tahunan", href: "https://pn-sragen.go.id/laporan-tahunan/" }, { no: "8.", nama: "Laporan LAKIP", href: "https://pn-sragen.go.id/laporan-lakip/" }]},
      {kode: "G.", judul: "Laporan Bulanan", items: [{no: "1.", nama: "Laporan Bulanan Kepaniteraan dan Kesekretariatan (Capaian Kinerja)", href: "https://pn-sragen.go.id/laporan-bulanan-kepaniteraan-dan-kesekretariatan/"}]},
      {kode: "H.", judul: "Transparansi Keuangan", items: [{ no: "1.", nama: "Laporan Keuangan DIPA", href: "https://pn-sragen.go.id/dipa-petikan/" }, { no: "2.", nama: "Laporan Realisasi Anggaran", href: "https://pn-sragen.go.id/laporan-realisi-anggaran/" }, { no: "3.", nama: "Statistik Keuangan", href: "https://pn-sragen.go.id/statistik-keuangan/" }, { no: "4.", nama: "Informasi Keuangan Hasil Audit", href: "https://pn-sragen.go.id/informasi-keuangan-hasil-audit/" }, { no: "5.", nama: "RKA, RAB, dan sejenisnya", href: "https://pn-sragen.go.id/rka-rab-dan-sejenisnya/" }]},
      {kode: "I.", judul: "Transparansi Aset", items: [{ no: "1.", nama: "Laporan BMN", href: "https://pn-sragen.go.id/laporan-bmn/" }, { no: "2.", nama: "Sarana dan Prasarana", href: "https://pn-sragen.go.id/sarana-dan-prasarana/" }]},
      {kode: "J.", judul: "Transparansi Kepegawaian", items: [{ no: "1.", nama: "Persyaratan Usul Menjadi PNS", href: "https://pn-sragen.go.id/persyaratan-usul-menjadi-pns/" }, { no: "2.", nama: "Persyaratan Pengajuan Kartu Pegawai", href: "https://pn-sragen.go.id/persyaratan-pengajuan-kartu-pegawai/" }, { no: "3.", nama: "Persyaratan Pengajuan BPJS", href: "https://pn-sragen.go.id/persyaratan-pengajuan-bpjs/" }, { no: "4.", nama: "Persyaratan Pengajuan KARSU/KARIS", href: "https://pn-sragen.go.id/persyaratan-pengajuan-karsu-karis/" }, { no: "5.", nama: "Persyaratan Kenaikan Pangkat Regular", href: "https://pn-sragen.go.id/persyaratan-kenaikan-pangkat-regular/" }, { no: "6.", nama: "Persyaratan Kenaikan Pangkat Pilihan", href: "https://pn-sragen.go.id/persyaratan-kenaikan-pangkat-pilihan/" }, { no: "7.", nama: "Persyaratan Pengajuan Pensiun", href: "https://pn-sragen.go.id/persyaratan-pengajuan-pensiun/" }, { no: "8.", nama: "Statistik Kepegawaian", href: "https://pn-sragen.go.id/statistik-kepegawaian/" }, {no: "9.", nama: "Informasi tentang Penerimaan Calon Pegawai dan/atau Pejabat Badan Publik Negara (Internal Badan Publik)", href: "https://pn-sragen.go.id/informasi-tentang-penerimaan-calon-pegawai-dan-atau-pejabat-badan-publik-negara/"}]},
      {kode: "K.", judul: "LHKPN", items: [{ no: "1.", nama: "Data LHKPN Seluruh Pegawai", href: "https://pn-sragen.go.id/data-lhkpn-seluruh-pegawai/" }]},
      {kode: "L.", judul: "Informasi Mengenai Kegiatan dan Kinerja Badan Publik", href: "https://pn-sragen.go.id/informasi-mengenai-kegiatan-dan-kinerja-badan-publik/", items: []},
    ],
  },
  {
    id: 'serta-merta',
    slug: '/informasi-publik/informasi-serta-merta',
    menuTitle: 'Informasi Serta Merta',
    heroTitle: 'Informasi Serta Merta',
    customText: '<p>Pengadilan wajib mengumumkan secara serta merta Informasi yang mengganggu pelayanan publik di Pengadilan, meliputi namun tidak terbatas pada:</p><ol class="list-decimal pl-6"><li>Informasi rencana pemeliharaan dan/atau gangguan sarana dan prasarana utilitas publik;</li><li>Informasi gangguan keamanan yang sedang terjadi; dan</li><li>Informasi tentang persebaran dan sumber penyakit yang berpotensi menular.</li></ol>',
  },
  {
    id: 'tersedia',
    slug: '/informasi-publik/informasi-tersedia',
    menuTitle: 'Informasi Tersedia Setiap Saat',
    heroTitle: 'Informasi Wajib Tersedia Setiap Saat',
    customText: '<p class="font-bold mb-4">Berikut adalah informasi yang wajib tersedia setiap saat :</p><ol class="list-[upper-alpha] pl-6 space-y-2"><li>Seluruh informasi lengkap yang wajib diumumkan secara berkala</li><li>Daftar Informasi Publik dan Daftar Informasi Dikecualikan</li><li>Informasi tentang Perkara</li><li>Informasi tentang Pengawasan dan Pendisiplinan</li><li>Informasi tentang Peraturan, Kebijakan dan Hasil Penelitian</li><li>Informasi dan kebijakan yang disampaikan pejabat dalam pertemuan terbuka untuk umum</li><li>Pengumuman</li><li>Alasan Pengajuan Keberatan atas Informasi</li></ol>',
  },
  {
    id: 'dikecualikan',
    slug: '/informasi-publik/informasi-dikecualikan',
    menuTitle: 'Informasi yang Dikecualikan',
    heroTitle: 'Informasi yang Dikecualikan',
    customText: '<div class="space-y-4 text-justify text-[15px] leading-relaxed text-slate-700"><div><p class="mb-2"><span class="font-bold text-slate-900">I. Informasi yang Dikecualikan</span></p><ol class="list-decimal space-y-3 pl-6"><li>Informasi yang dikecualikan adalah seluruh atau bagian tertentu dari Informasi yang tidak disebutkan secara tegas dalam kelompok Informasi pada bagian IV.E, bagian IV.F, dan bagian IV.G yang menurut PPID atau Atasan PPID, setelah melalui proses uji konsekuensi, dianggap sebagai :<ol class="list-[lower-alpha] mt-2 space-y-2 pl-6"><li>Informasi yang apabila dibuka dan diberikan kepada Pemohon Informasi Publik dapat menghambat proses penegakan hukum;</li><li>Informasi yang apabila dibuka dan diberikan kepada Pemohon Informasi Publik dapat mengganggu kepentingan perlindungan hak atas kekayaan intelektual dan perlindungan dari persaingan usaha tidak sehat;</li><li>Informasi yang apabila dibuka dan diberikan kepada Pemohon Informasi Publik dapat membahayakan pertahanan dan keamanan negara;</li><li>Informasi yang apabila dibuka dan diberikan kepada Pemohon Informasi Publik dapat mengungkapkan kekayaan alam Indonesia;</li><li>Informasi yang apabila dibuka dan diberikan kepada Pemohon Informasi Publik dapat merugikan ketahanan ekonomi nasional;</li><li>Informasi yang apabila dibuka dan diberikan kepada Pemohon Informasi Publik dapat merugikan kepentingan hubungan luar negeri;</li><li>Informasi yang apabila diberikan kepada Pemohon Informasi Publik dapat mengungkapkan isi akta otentik yang bersifat pribadi dan kemauan terakhir ataupun wasiat seseorang;</li><li>Informasi yang apabila diberikan kepada Pemohon Informasi Publik dapat mengungkap rahasia pribadi;</li><li>Memorandum atau surat antara Pengadilan dengan badan publik lain atau intra Pengadilan, yang menurut sifatnya dirahasiakan yang apabila dibuka dapat secara serius merugikan proses penyusunan kebijakan; dan</li><li>Informasi yang tidak boleh diungkapkan berdasarkan undang-undang sesuai dengan perincian dan penjelasan sebagaimana dimaksud dalam Pasal 17 dan Pasal 18 Undang-Undang Nomor 14 tahun 2008 tentang Keterbukaan Informasi Publik.</li></ol></li><li>Informasi yang dikecualikan di Pengadilan adalah:<ol class="list-[lower-alpha] mt-2 space-y-2 pl-6"><li>Informasi dalam proses musyawarah hakim, termasuk advisblaad;</li><li>identitas lengkap hakim dan aparatur Pengadilan yang diberikan sanksi;</li><li>Sasaran Kinerja Pegawai (SKP) atau evaluasi kinerja individu hakim atau aparatur Pengadilan;</li><li>identitas pelapor yang meminta identitasnya dirahasiakan terkait laporan dugaan pelanggaran hakim dan aparatur Pengadilan;</li><li>identitas hakim dan aparatur Pengadilan yang dilaporkan yang belum diketahui publik;</li><li>catatan dan dokumen yang diperoleh dalam proses mediasi di pengadilan;</li><li>Informasi yang dapat mengungkap identitas pihak tertentu dalam putusan atau penetapan hakim dalam perkara tertentu sebagaimana dimaksud dalam bagian VIII huruf B Pedoman ini; dan</li><li>berita acara sidang dan alat bukti.</li></ol></li><li>Uji konsekuensi terhadap Informasi yang dikecualikan sebagaimana dimaksud pada angka 2 dilakukan oleh PPID di lingkungan Mahkamah Agung.</li><li>Pengecualian terhadap sebagian Informasi dalam suatu salinan Informasi tidak dapat dijadikan alasan untuk mengecualikan akses publik terhadap keseluruhan salinan Informasi tersebut.</li><li>Informasi yang dikecualikan dan dinyatakan terbuka oleh putusan Komisi Informasi atau pengadilan yang telah berkekuatan hukum tetap dimasukkan ke dalam DIP dan wajib disediakan untuk dapat diakses setiap Orang.</li><li>Jangka waktu pengecualian Informasi ditetapkan berdasarkan ketentuan peraturan perundang-undangan.</li><li>PPID menetapkan Informasi yang dikecualikan menjadi Informasi Publik paling lama 30 (tiga puluh) hari sebelum berakhirnya jangka waktu pengecualiannya.</li><li>Dalam hal PPID tidak melakukan penetapan sebagaimana dimaksud pada angka 7, Informasi tersebut menjadi Informasi Publik pada saat berakhirnya jangka waktu pengecualian.</li></ol></div><div class="border-t border-gray-100 pt-6 mt-6"><p class="mb-3 text-[15px] font-bold text-slate-900">Dokumen Terkait :</p><a href="https://drive.google.com/file/d/1-FCA5U6E8V8UWhHmgnwECyu8BljZ-HkA/view" target="_blank" rel="noopener noreferrer" class="inline-block rounded-md bg-[#1a5c3a] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#144a2e]">🔗 Buka Dokumen Informasi yang Dikecualikan</a></div></div>',
  },
  {
    id: 'prosedur-permohonan',
    slug: '/informasi-publik/prosedur-permohonan',
    menuTitle: 'Prosedur Permohonan Informasi',
    heroTitle: 'Prosedur Permohonan Informasi',
    customImage: '/prosedur-utama.png',
    customImage2: '/prosedur-biasa.png',
    customText: '<h2 class="mb-4 text-xl font-bold text-slate-900">Prosedur Biasa</h2><p class="mb-4">Prosedur Biasa digunakan dalam hal :</p><ol class="mb-6 list-decimal space-y-1 pl-6"><li>Pemohon Informasi disampaikan secara tidak langsung, baik melalui surat atau media elektronik;</li><li>Informasi yang diminta bersifat terbuka;</li><li>Informasi yang diminta belum tersedia; atau</li><li>Informasi yang diminta adalah informasi yang tidak secara tegas termasuk dalam kategori informasi yang harus diumumkan atau informasi yang secara tegas dinyatakan sebagai informasi yang rahasia sehingga harus mengadasi jangka waktu 10 hari kerja.</li></ol><p class="mb-6">Pelayanan informasi dengan menggunakan prosedur biasa dilakukan sesuai dengan skema alur dalam gambar berikut:</p><p class="mb-6 text-sm text-slate-500">* 2 s.d 6 hari kerja, tergantung informasi yang diminta (terbuka/tidak diikecualikan), dan kondisi pengadilan</p><p class="mb-4 font-bold text-slate-900">Penjelasan Prosedur Biasa:</p><ol class="mb-10 list-decimal space-y-2 pl-6"><li>Pemohon mengisi formulir permohonan informasi yang disediakan dan memberikan salinanannya kepada Pemohon (Formulir dapat didownload disini).</li><li>Petugas informasi mengisi Register Permohonan.</li><li>Petugas informasi langsung menukarkan formulir permohonan kepada penanggung jawab informasi di unit/satuan kerja terkait, apabila informasi yang diminta tidak termasuk informasi yang akan disampaikan melalui PPID.</li><li>Petugas informasi langsung menukarkan formulir permohonan kepada PPID apabila informasi yang diminta tidak termasuk informasi yang akan disampaikan melalui PPID.</li><li>PPID melakukan koordinasi kepada PPID di Lingkungan Kementerian/Lembaga terkait Perihal permohonan yang diajukan.</li><li>Dalam jangka waktu 5 (lima) hari kerja sejak menerima permohonan, PPID menyampaikan pemberitahuan tertulis kepada pemohon informasi, dalam hal permohonan ditolak.</li><li>Dalam jangka waktu 5 (lima) hari kerja sejak menerima permohonan, PPID meminta penanggung jawab informasi di unit/satuan kerja terkait untuk mencari dan mengumpulkan informasi yang dibutuhkan.</li><li>Setelah dokumen informasi ditemukan, PPID memeriksa apakah informasi tersebut mengandung informasi yang dikecualikan.</li><li>Jika informasi yang diminta bersifat terbuka, PPID memberikan informasi tersebut kepada pemohon.</li><li>Jika informasi yang diminta bersifat tertutup, PPID memberikan informasi tersebut kepada pemohon.</li><li>Dalam hal permohonan informasi ditolak, PPID memberikan alasan penolakan secara tertulis kepada pemohon.</li><li>Dalam hal informasi yang diminta terdapat dalam dokumen elektronik (softcopy), petugas informasi dapat memberikan salinan informasi tersebut dalam bentuk softcopy.</li><li>Dalam hal informasi yang diminta terdapat dalam dokumen elektronik (softcopy), petugas informasi dapat memberikan salinan informasi tersebut dalam bentuk softcopy.</li><li>Pemohon dapat mengajukan keberatan apabila permohonan informasi ditolak.</li><li>Dalam hal permohonan informasi yang diminta tidak tersedia dalam bentuk softcopy, petugas informasi dapat memberikan salinan informasi tersebut dalam bentuk hardcopy.</li></ol><h2 class="mb-4 text-xl font-bold text-slate-900">Prosedur Khusus</h2><p class="mb-4">Prosedur Khusus digunakan dalam hal permohonan diajukan secara langsung dan informasi yang diminta :</p><ol class="mb-6 list-decimal space-y-1 pl-6"><li>Termasuk dalam kategori yang wajib diumumkan;</li><li>Termasuk dalam kategori informasi yang dapat diakses publik dan sudah tercatat dalam Daftar Informasi Publik dan sudah tersedia (sudah dibuka atau sudah diterima dari pihak atau pihak ketiga);</li><li>Tidak berhubungan dengan (dalam bahasa hukum) dokumen yang belum selesai diproses; dan/atau</li><li>Permintaan jumlahnya banyak atau permintaan yang tidak membutuhkan waktu yang lama untuk menyediakannya.</li></ol><p class="mb-6">Pelayanan informasi dengan menggunakan prosedur khusus, mengikuti skema alur dalam gambar berikut:</p><p class="mb-6 text-sm text-slate-500">* 2 s.d 6 hari kerja, tergantung informasi yang diminta (terbuka/tidak diikecualikan), dan kondisi pengadilan (tersedia fasilitas penggandaan yang mudah diakses/tidak).</p><p class="mb-4 font-bold text-slate-900">Penjelasan Prosedur Khusus:</p><ol class="mb-10 list-decimal space-y-2 pl-6"><li>Pemohon mengisi formulir permohonan yang disediakan Pengadilan (Formulir dapat didownload disini).</li><li>Petugas informasi mengisi Register Permohonan.</li><li>Petugas informasi atau Penanggungjawab informasi di unit/satuan kerja terkait mencari informasi yang diminta oleh Pemohon dan memberikan biaya perolehan informasi dan waktu yang dibutuhkan untuk penggandaan.</li><li>Petugas informasi Apabila informasi yang diminta oleh Pemohon tidak termasuk dalam kategori informasi yang harus diumumkan atau informasi yang dikecualikan, maka permohonan informasi tersebut dilakukan dengan menggunakan prosedur biasa.</li><li>Proses untuk pembayaran, penyimpanan dan penyerahan salinan informasi kepada pemohon dalam Prosedur Khusus, sama dengan yang diatur untuk prosedur Biasa.</li><li>Petugas informasi memberikan kesempatan bagi Pemohon apabila ingin melihat lebih dahulu informasi yang diminta, sebelum memutuskan untuk menggandakan atau tidak informasi tersebut.</li></ol>',
  },
  {
    id: 'keberatan-informasi',
    slug: '/informasi-publik/keberatan-informasi',
    menuTitle: 'Prosedur Keberatan Informasi',
    heroTitle: 'Keberatan Informasi',
    customImage: '/Prosedur-Keberatan.png',
    customText: '<h2 class="mb-4 text-xl font-bold text-slate-900">Syarat dan Prosedur Pengajuan :</h2><p class="mb-4">1. Pemohon berhak mengajukan keberatan dalam hal ditemukannya alasan sebagai berikut:</p><ol class="mb-6 list-decimal space-y-1 pl-6"><li>a. Adanya penolakan atas permohonan informasi;</li><li>b. Tidak disediakannya informasi yang wajib diumumkan secara berkala;</li><li>c. Tidak ditanggapinya permohonan informasi;</li><li>d. Permohonan ditanggapi tidak sebagaimana yang diminta;</li><li>e. Tidak dipenuhinya permohonan informasi;</li><li>f. Pengenaan biaya yang tidak wajar; dan/atau;</li><li>g. Penyampaian informasi melebihi waktu yang diatur dalam pedoman ini.</li></ol><p class="mb-6">2. Keberatan ditujukan kepada Atasan Pejabat Pengelola Informasi dan Dokumentasi (PPID) melalui Petugas Informasi oleh Pemohon atau kuasanya.</p>',
  },
  {
    id: 'sengketa-informasi',
    slug: '/informasi-publik/sengketa-informasi',
    menuTitle: 'Prosedur Sengketa Informasi',
    heroTitle: 'Prosedur Sengketa Informasi',
    customImage: '/Prosedur-Sengketa.png',
  },
  {
    id: 'formulir-permohonan',
    slug: '/informasi-publik/formulir-permohonan',
    menuTitle: 'Formulir Permohonan Informasi',
    heroTitle: 'Permohonan Informasi',
    customData: [
      { kode: "A.", judul: "Formulir Permohonan Informasi Publik", items: [{ no: "1.", nama: "Formulir Permohonan Informasi", deskripsi: "Diisi oleh pemohon informasi publik" }, { no: "2.", nama: "Formulir Keberatan Informasi", deskripsi: "Diisi apabila permohonan informasi ditolak" }] },
      { kode: "B.", judul: "Formulir Pengaduan", items: [{ no: "1.", nama: "Formulir Pengaduan Masyarakat", deskripsi: "Untuk menyampaikan pengaduan atas pelayanan" }, { no: "2.", nama: "Formulir Pengaduan Whistleblowing System", deskripsi: "Untuk melaporkan dugaan pelanggaran" }] },
      { kode: "C.", judul: "Formulir Layanan Hukum", items: [{ no: "1.", nama: "Formulir Permohonan Prodeo", deskripsi: "Untuk masyarakat tidak mampu" }, { no: "2.", nama: "Formulir Permohonan Salinan Putusan", deskripsi: "Untuk memperoleh salinan putusan perkara" }, { no: "3.", nama: "Formulir Permohonan Legalisasi", deskripsi: "Untuk legalisasi dokumen" }] },
      { kode: "D.", judul: "Formulir Layanan Perkara", items: [{ no: "1.", nama: "Formulir Pendaftaran Gugatan", deskripsi: "Untuk pendaftaran perkara gugatan" }, { no: "2.", nama: "Formulir Pendaftaran Permohonan", deskripsi: "Untuk pendaftaran perkara permohonan" }] },
    ],
  },
  {
    id: 'formulir-keberatan',
    slug: '/informasi-publik/formulir-keberatan',
    menuTitle: 'Formulir Keberatan Informasi',
    heroTitle: 'Formulir Keberatan Informasi',
    customData: [], 
  },
  {
    id: 'laporan-hasil',
    slug: '/laporan/laporan-hasil',
    menuTitle: 'Laporan Hasil Penanganan Pengaduan',
    heroTitle: 'Menyampaikan Hasil Penanganan Pengaduan',
    customData: [
      { no: 1, nama: "Laporan Pengaduan Triwulan I 2026", link: "#" },
      { no: 2, nama: "Laporan Pengaduan Triwulan I", link: "#" },
      { no: 3, nama: "Laporan Pengaduan Triwulan II", link: "#" },
      { no: 4, nama: "Laporan Pengaduan Triwulan III", link: "#" },
      { no: 5, nama: "Laporan Pengaduan Triwulan IV", link: "#" },
    ],
  },
  {
    id: 'laporan-bulanan',
    slug: '/laporan/laporan-bulanan',
    menuTitle: 'Laporan Bulanan',
    heroTitle: 'Laporan Bulanan',
    heroSubtitle: 'Berikut Laporan Bulanan Kesekretariatan dan Kepaniteraan Tahun 2026',
    customData: [
      {
        kode: "A.",
        nama: "Laporan Bulanan Kesekretariatan",
        link: {
          "Januari":   "https://drive.google.com/file/d/1bhiywGjxxQ8BIrB38YL2Vp4QfiQy7tM9/view?usp=drive_link",
          "Februari":  "https://drive.google.com/file/d/1e_yX_-KUvBrtea4s_msz_wesHnx_DtS7/view?usp=drive_link",
          "Maret":     "https://drive.google.com/file/d/1juLqS9MNB_wCWxjJwNZZztC_qkWKuy6x/view?usp=drive_link",
          "April":     "https://drive.google.com/file/d/1T0BnEfjggUSGhlxdq4xzOV4GEdT6QoBm/view?usp=drive_link",
          "Mei":       "https://drive.google.com/file/d/1Jo06d8EPzSxUpDPslY-0Tt2f8bEII1vj/view?usp=drive_link",
          "Juni":      "https://drive.google.com/file/d/1jm7rc09gw_DsvnCkoHmFSPRv_3SCpSrs/view?usp=drive_link",
          "Juli":      "https://drive.google.com/file/d/1mlPYd97eK-T7-xKWNghJJR4-uNQpuED1/view?usp=drive_link",
          "Agustus":   "https://drive.google.com/file/d/1lEKe8uAos8SRpN3f7v-4-rTtPif73INY/view?usp=drive_link",
          "September": "https://drive.google.com/file/d/1O8e8-c0gUwry_FiyXkrwYd3Hy1tYN10m/view?usp=drive_link",
          "Oktober":   "#",
          "November":  "#",
          "Desember":  "#",
        },
      },
      {
        kode: "B.",
        nama: "Laporan Bulanan Kepaniteraan",
        link: {
          "Januari":   "https://drive.google.com/file/d/1OaRolF-TylXX0XA8xG0B9AfeTojrypqT/view?usp=drive_link",
          "Februari":  "https://drive.google.com/file/d/1cVhndChbwXOox_IxgsIG3sONrvEehsDf/view?usp=drive_link",
          "Maret":     "https://drive.google.com/file/d/1wPRibbXeC_IxNfHdilq2TFcEfj7tKaOW/view?usp=drive_link",
          "April":     "https://drive.google.com/file/d/1Or5Y2uVGRKcaM9ldZVeFibun3x8F-LUi/view?usp=drive_link",
          "Mei":       "https://drive.google.com/file/d/1Sg8Y9bf26CLbY8S_oqGCncVRkZ9ucFpQ/view?usp=drive_link",
          "Juni":      "https://drive.google.com/file/d/1vWrMedkLGCWWNxwiJLN3blJXaIkuvkze/view?usp=drive_link",
          "Juli":      "https://drive.google.com/file/d/1CfxCrFpNt4KPJ_Ey1Ycdz6MBveDH83NG/view?usp=drive_link",
          "Agustus":   "https://drive.google.com/file/d/1nSECN5fddh0uO3JyTZpkz5Mu5zy2rUeu/view?usp=drive_link",
          "September": "https://drive.google.com/file/d/1_ZMGVWETZ83jHsP3dG7OxqlPgxUZhcJX/view?usp=drive_link",
          "Oktober":   "#",
          "November":  "#",
          "Desember":  "#",
        },
      },
    ], 
  },
  {
    id: 'survei-ikm',
    slug: '/laporan/survei-IKM-IPAK',
    menuTitle: 'Survei IKM dan IPAK',
    heroTitle: 'Survei IKM dan IPAK',
    heroSubtitle: 'Berikut Laporan Survei IKM dan IPAK Per Triwulan Tahun 2026',
    customData: [
      { kode: "A.", nama: "Laporan Survei IKM", links: { "Triwulan 1": "https://drive.google.com/file/d/14Vo-Utw8brPYf8CFyNXWsprUO183GBQP/view", "Triwulan 2": "https://drive.google.com/file/d/12n5iIxjYRXx0AkqKpH3RobRDWD841PIq/view", "Triwulan 3": "https://drive.google.com/file/d/1wgip7eMNdVaN5cjiDzJwFiH0Fxf-38Nz/view" } },
      { kode: "B.", nama: "Laporan Survei IPAK", links: { "Triwulan 1": "https://drive.google.com/file/d/1ORY0-uLLNDb-KP3HIY_WUswmTxThxErR/view?usp=drive_link", "Triwulan 2": "https://drive.google.com/file/d/1YNNw3IQdmvYqAXwSwkBmCAmvXH4ExRIw/view", "Triwulan 3": "https://drive.google.com/file/d/1do_OZlUTZpDmV9Kyiy6IAyRHNggPGZZ4/view" } },
    ], 
  },
  {
    id: 'informasi-akses',
    slug: '/laporan/informasi-akses',
    menuTitle: 'Informasi mengenai Laporan Akses Informasi Badan Publik',
    heroTitle: 'Laporan Akses Informasi Badan Publik',
    customData: [
      { no: 1, nama: "Laporan Data Pelayanan Informasi September", link: "https://drive.google.com/file/d/1mAlcLvAS-2yUTZneOy7ZkLO17WPDLJZH/view" },
      { no: 2, nama: "Laporan Data Keberatan Pelayanan Informasi Januari", link: "#" },
      { no: 3, nama: "Laporan Data Keberatan Pelayanan Informasi Maret", link: "#" },
      { no: 4, nama: "Laporan Data Keberatan Pelayanan Informasi Februari", link: "#" },
      { no: 5, nama: "Laporan Data Pelayanan Informasi Januari", link: "https://drive.google.com/file/d/1sp10lV-7WWm28sUdpnwtgjyVDwqUJ46P/view" },
      { no: 6, nama: "Laporan Data Keberatan Pelayanan Informasi Juni", link: "#" },
      { no: 7, nama: "Laporan Data Pelayanan Informasi Publik 2025", link: "https://drive.google.com/file/d/12BpaCBWiCkcEFLEC49iUW7f2dIh4n81m/view" },
      { no: 8, nama: "Laporan Data Pelayanan Informasi Maret", link: "https://drive.google.com/file/d/1sp10lV-7WWm28sUdpnwtgjyVDwqUJ46P/view?usp=drive_link" },
      { no: 9, nama: "Laporan Data Pelayanan Informasi Februari", link: "https://drive.google.com/file/d/1S0E1DkQTd4HIE10kwhrhuojEA5lL0ZGB/view" },
      { no: 10, nama: "Laporan Data Pelayanan Informasi Agustus", link: "https://drive.google.com/file/d/1ZGgLf7omM9kqLsnzQzglj9qUo9rTwaFi/view" },
      { no: 11, nama: "Laporan Data Pelayanan Informasi Juli", link: "https://drive.google.com/file/d/19FMvpOtzFi9rxbnSo0WRkHM34w9qZc3D/view" },
      { no: 12, nama: "Laporan Data Keberatan Pelayanan Informasi Agustus", link: "#" },
      { no: 13, nama: "Laporan Data Keberatan Pelayanan Informasi November", link: "#" },
      { no: 14, nama: "Laporan Data Keberatan Pelayanan Informasi September", link: "#" },
      { no: 15, nama: "Laporan Data Pelayanan Informasi Januari", link: "#" },
      { no: 16, nama: "Laporan Data Pelayanan Informasi Oktober", link: "#" },
      { no: 17, nama: "Laporan Data Keberatan Pelayanan Informasi Juli", link: "#" },
      { no: 18, nama: "Laporan Data Pelayanan Informasi Juni", link: "#" },
      { no: 19, nama: "Laporan Data Pelayanan Informasi Maret", link: "#" },
      { no: 20, nama: "Laporan Data Pelayanan Informasi Februari", link: "#" },
      { no: 21, nama: "Laporan Data Pelayanan Informasi Mei", link: "#" },
      { no: 22, nama: "Laporan Data Keberatan Pelayanan Informasi April", link: "#" },
      { no: 23, nama: "Laporan Data Pelayanan Informasi April", link: "#" },
      { no: 24, nama: "Laporan Data Keberatan Pelayanan Informasi Oktober", link: "#" },
      { no: 25, nama: "Laporan Data Keberatan Pelayanan Informasi Desember", link: "#" },
      { no: 26, nama: "LAPORAN MONEV E-PPID 2025 OKE", link: "#" },
      { no: 27, nama: "Laporan Data Pelayanan Informasi November", link: "#" },
      { no: 28, nama: "Laporan Data Keberatan Pelayanan Informasi Mei", link: "#" },
    ], 
  },
  {
    id: 'laporan-layanan',
    slug: '/laporan/laporan-layanan',
    menuTitle: 'Laporan Layanan Informasi dan Dokumentasi',
    heroTitle: 'Laporan Tahunan Layanan Informasi dan Dokumentasi',
    customData: [
      { tahun: "- 2025", link: "https://drive.google.com/file/d/12BpaCBWiCkcEFLEC49iUW7f2dIh4n81m/view" },
      { tahun: "- 2026", link: "https://drive.google.com/drive/folders/1yRBYW4k14LAd5DqISDBCvXEF94c7FaKj" },
    ],
  },
  {
    id: 'sop-peringatan-dini',
    slug: '/standar-pelayanan/SOP-peringatan-dini',
    menuTitle: 'SOP Peringatan Dini dan Evakuasi',
    heroTitle: 'Peringatan Dini dan Evakuasi',
    customText: '<p>Prosedur peringatan dini dan evakuasi keadaan darurat adalah hal-hal yang dilakukan sebagai antisipasi awal dalam menghadapi keadaan darurat.</p><div class="mt-6"><h2 class="mb-3 text-lg font-bold text-slate-900">A. Apabila Anda Melihat Keadaan Tanda Bahaya / Alat Terdekat</h2><ol class="list-decimal space-y-2 pl-6"><li>Tetap tenang;</li><li>Bunyikan alat tanda bahaya / terdekat;</li><li>Putar nomor keadaan darurat.</li></ol></div><div class="mt-6"><h2 class="mb-3 text-lg font-bold text-slate-900">B. Prosedur Evakuasi Dalam Keadaan Darurat Kebakaran</h2><ol class="list-decimal space-y-2 pl-6"><li>Saat melihat api tetap tenang dan jangan panik;</li><li>Menjauh dari sumber api;</li><li>Segera menuju tangga darurat yang terdekat dengan berjalan biasa dengan cepat namun tidak berlari;</li><li>Bila memungkinkan ambil alat pemadam api ringan (APAR) untuk memadamkan api;</li><li>Bila tidak, berjalanlah dengan biasa dengan cepat. <strong>JANGAN LARI</strong>;</li><li>Lepaskan sepatu hak tinggi karena menyulitkan dalam langkah kaki;</li><li>Janganlah membawa barang yang lebih besar dari tas kantor/tas tangan;</li><li>Beritahu orang lain / tamu yang masih berada di dalam ruangan lain untuk segera melakukan evakuasi;</li><li>Bila api dirasa membesar jangan panik dan tetap tertib segera meninggalkan gedung sesuai petunjuk/jalur yang ada;</li><li>Bila pandangan tertutup asap, berjalanlah dengan merayap pada tembok atau pegangan pada tangga, atur pernafasan pendek-pendek;</li><li>Jangan berbalik arah karena akan bertabrakan dengan orang-orang di belakang Anda dan menghambat evakuasi;</li><li>Segeralah menuju titik kumpul yang ada di tempat tersebut untuk menunggu instruksi berikutnya.</li></ol></div><div class="mt-6"><h2 class="mb-3 text-lg font-bold text-slate-900">C. Prosedur Evakuasi Dalam Keadaan Darurat Gempa Bumi</h2><ol class="list-decimal space-y-2 pl-6"><li>Tetap tenang jangan panik;</li><li>Bila memungkinkan segera lari keluar gedung sesuai petunjuk/jalur evakuasi yang telah ada, bila tidak memungkinkan cari tempat berlindung yang dirasa aman. Tempat berlindung yang dirasa aman adalah:<ul class="mt-2 list-disc space-y-1 pl-6"><li>Disamping almari atau meja, posisi merunduk dengan tangan melindungi kepala;</li><li>Disamping pintu dalam kondisi setengah terbuka/jangan ditutup;</li><li>Disamping benda/mebel yang dirasa cukup kuat menopang benda jatuh.</li></ul></li></ol><p class="mt-3 font-bold text-red-600">JANGAN BERLINDUNG DIBAWAH TANGGA DAN JAUHI AREA TANGGA!</p></div><div class="mt-6"><h2 class="mb-3 text-lg font-bold text-slate-900">D. Apabila Anda Mengalami Keadaan Darurat, Maka:</h2><ul class="space-y-3 pl-2"><li><strong>SEGERA</strong> : Hentikan pekerjaan dan tinggalkan gedung ketika diketahui/didengar terdapat tanda bahaya atau ketika Anda diminta untuk melakukannya.</li><li><strong>HINDARI</strong> : Kepanikan.</li><li><strong>IKUTI</strong> : Instruksi dan bekerjasamalah dengan mereka yang bertanggung jawab atas keadaan darurat.</li><li><strong>MATIKAN</strong> : Semua peralatan kerja terutama listrik dan tutup laci meja.</li><li><strong>JANGAN</strong> : Menunda untuk segera meninggalkan gedung dengan mencari barang-barang pribadi/atau orang lain.</li><li><strong>PERGI</strong> : Ke daerah terbuka yang cukup jauh dari gedung dan jangan menghalangi petugas dan peralatan mereka.</li><li><strong>JANGAN</strong> : Masuk kembali ke dalam gedung sampai ada instruksi dari atasan atau petugas.</li></ul></div><p class="italic mt-6">Kita tidak pernah menginginkan musibah terjadi, namun paling tidak jika kita memahami prosedur peringatan dini dan keadaan darurat maka kita akan bisa mengambil langkah-langkah dan keputusan yang tepat sesuai prosedur, jika suatu saat terjadi keadaan darurat seperti keadaan darurat kebakaran maupun gempa bumi di lingkungan yang kita tinggali.</p>',
  },
  {
    id: 'sop-pelayanan-disabilitas',
    slug: '/standar-pelayanan/SOP-pelayanan-disabilitas',
    menuTitle: 'SOP Pelayanan Informasi untuk Penyandang Disabilitas',
    heroTitle: 'SOP Pelayanan Informasi untuk Penyandang Disabilitas',
    customImage: 'https://drive.google.com/file/d/1q3VovkJMAXXFfGGRwdnMU1V3oi-ItRYH/preview',
    customText: '<p class="text-center text-sm text-slate-500"><a href="https://drive.google.com/file/d/1q3VovkJMAXXFfGGRwdnMU1V3oi-ItRYH/view" class="text-blue-600 underline" target="_blank" rel="noopener noreferrer">Klik di sini untuk mengunduh dokumen.</a></p>',
  },
  {
    id: 'sop-ppid',
    slug: '/standar-pelayanan/SOP-PPID',
    menuTitle: 'SOP PPID',
    heroTitle: 'SOP Terkait PPID',
    heroSubtitle: 'Berikut Adalah SOP Terkait PPID di Pengadilan Negeri Sragen :',
    customData: [
      { no: 1, judul: "SOP Pengumuman Informasi", link: "https://drive.google.com/file/d/1ovYBqytNNzyUxchkLatMPaTU_ahGEDy0/view" },
      { no: 2, judul: "SOP Pengujian tentang Konsekuensi", link: "https://drive.google.com/file/d/1fDB97IYHlKZmB-krOpJYFnve7XTb9UEH/view" },
      { no: 3, judul: "SOP Pengelolaan Permohonan Informasi", link: "https://drive.google.com/file/d/1PZTM-l9hest-h8Q8ZLFcbybiyP8j0j4e/view" },
      { no: 4, judul: "SOP Pengelolaan Keberatan Atas Informasi", link: "https://drive.google.com/file/d/1ekGF7bg6E9X4_CAim8Hiymr0hUcIKcOs/view" },
      { no: 5, judul: "SOP Pendokumentasian Informasi yang Dikecualikan", link: "https://drive.google.com/file/d/1ps63u3LnYOuzF8b9JDejFQ1lnqz6DPXM/view" },
      { no: 6, judul: "SOP Pendokumentasian Informasi Publik", link: "https://drive.google.com/file/d/15SLrlgWiI5K0yVFUy1oeaAGZnwyNv_tE/view" },
      { no: 7, judul: "SOP Penetapan dan Pemutakhiran Daftar Informasi Publik", link: "https://drive.google.com/file/d/14o2ja6Xj0L97anTLULe0iwpObkK_pnJ9/view" },
      { no: 8, judul: "SOP Penanganan Sengketa Informasi Publik oleh Atasan PPID", link: "https://drive.google.com/file/d/1XduPP2EMUWWI1QroB9Wq1kC4qzvJDeWn/view" },
      { no: 9, judul: "SOP Pelayanan Disabilitas", link: "https://drive.google.com/file/d/1q3VovkJMAXXFfGGRwdnMU1V3oi-ItRYH/view" },
    ],
  },
  {
    id: 'jam-kerja-pelayanan',
    slug: '/standar-pelayanan/jam-kerja-pelayanan',
    menuTitle: 'Jam Kerja dan Pelayanan',
    heroTitle: 'Jam Kerja dan Pelayanan',
    customText: '<p>Berdasarkan Lampiran I Angka Romawi XIV Huruf A Keputusan Ketua Mahkamah Agung RI Nomor: 2-144/KMA/SK/VIII/2022 tanggal 30 Agustus 2022, Waktu Pelayanan Informasi Publik adalah sebagai berikut:</p><p>Hari Senin s.d. Kamis: pukul 08.00 s.d. 16.00 WIB</p><p>Hari Jumat: pukul 08.00 s.d. 16.30 WIB</p>',
  },
  {
    id: 'maklumat-pelayanan',
    slug: '/standar-pelayanan/maklumat-pelayanan',
    menuTitle: 'Maklumat Pelayanan',
    heroTitle: 'Maklumat Pelayanan',
    customImage: '/maklumat.png',
  }
];

const DEFAULT_DATA: WebsiteData = {
  global: { siteName: 'PPID', siteSubName: 'Pengadilan Negeri Sragen', logoUrl: '/logo-pn.png', primaryColor: '#2563eb' },
  pages: DEFAULT_PAGES, 
  navbar: DEFAULT_NAVBAR, 
};

const WebsiteContext = createContext<Ctx | null>(null);

export function WebsiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<WebsiteData>(DEFAULT_DATA);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch('/api/website', { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error('Gagal mengambil data website');
        return res.json();
      })
      .then((d: Partial<WebsiteData>) => {
        const serverPages = d.pages ?? [];
        const mergedPages = [...DEFAULT_PAGES];
        
        serverPages.forEach(sp => {
          const idx = mergedPages.findIndex(dp => dp.id === sp.id || dp.slug === sp.slug);
          if (idx !== -1) {
            mergedPages[idx] = { ...mergedPages[idx], ...sp };
          } else {
            mergedPages.push(sp);
          }
        });

        setData({
          ...DEFAULT_DATA,
          ...d,
          global: { ...DEFAULT_DATA.global, ...(d.global || {}) },
          pages: mergedPages,
          navbar: d.navbar ?? DEFAULT_NAVBAR,
        });
      })
      .catch(err => console.error(err));
  }, []);

  const saveToServer = async (newData?: WebsiteData) => {
    setIsSaving(true);

    try {
      const dataToSave = newData ?? data;

      const res = await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave),
      });

      if (!res.ok) {
        throw new Error('Gagal menyimpan data website');
      }

      alert('Perubahan berhasil disimpan!');
    } catch (err) {
      console.error('Error menyimpan data website:', err);
      alert('Gagal menyimpan perubahan!');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <WebsiteContext.Provider value={{ data, setData, saveToServer, isSaving }}>
      {children}
    </WebsiteContext.Provider>
  );
}

const FALLBACK: WebsiteData = {
  global: { siteName: '', siteSubName: '', logoUrl: '', primaryColor: '' },
  pages: DEFAULT_PAGES,
  navbar: DEFAULT_NAVBAR,
};

export const useWebsite = (): Ctx => {
  const ctx = useContext(WebsiteContext);
  if (!ctx) {
    return {
      data: FALLBACK,
      setData: () => {},
      saveToServer: async () => {},
      isSaving: false,
    };
  }
  return ctx;
};