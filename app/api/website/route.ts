import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const FILE_PATH = path.join(process.cwd(), 'data', 'website.json');
const DEFAULT_NAVBAR = [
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

const DEFAULT_DATA = {
  global: {
    siteName: 'PPID',
    siteSubName: 'Pengadilan Negeri SRAGEN',
    logoUrl: '/logo-pn.png',
    primaryColor: '#2563eb',
  },
  pages: [
    {
      id: 'home',
      slug: '/',
      menuTitle: 'Beranda',
      heroTitle: 'Selamat datang di E-PPID',
      heroSubtitle:
        'E-PPID merupakan media layanan informasi, sebagai bentuk keterbukaan informasi publik pada Pengadilan Negeri Sragen dan amanat Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik serta SK KMA Nomor 2-144/KMA/SK/VIII/2022 tentang Standar Pelayanan Informasi Publik di Pengadilan.',
      heroImage: '/images/hero-default.jpg',
      links: [], 
    },
    {
      id: 'profil',
      slug: '/profil',
      menuTitle: 'Profil',
      heroTitle: 'Profil PPID',
      heroSubtitle: 'Sejarah dan struktur organisasi PPID Pengadilan Negeri Sragen.',
      heroImage: '',
      links: [], 
    },
  ],
  navbar: DEFAULT_NAVBAR, 
};

export async function GET() {
  try {
    const raw = await fs.readFile(FILE_PATH, 'utf-8');
    const data = JSON.parse(raw);

    return NextResponse.json({
      global: { ...DEFAULT_DATA.global, ...(data.global || {}) },
      pages: Array.isArray(data.pages) ? data.pages : DEFAULT_DATA.pages,
      navbar: Array.isArray(data.navbar) && data.navbar.length > 0
        ? data.navbar
        : DEFAULT_NAVBAR,
    });
  } catch {
    await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(DEFAULT_DATA, null, 2));
    return NextResponse.json(DEFAULT_DATA);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const merged = {
      global: { ...DEFAULT_DATA.global, ...(body.global || {}) },
      pages: Array.isArray(body.pages) ? body.pages : [],
      navbar: Array.isArray(body.navbar) ? body.navbar : DEFAULT_NAVBAR,
    };

    await fs.writeFile(FILE_PATH, JSON.stringify(merged, null, 2));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Gagal menyimpan data' }, { status: 500 });
  }
}