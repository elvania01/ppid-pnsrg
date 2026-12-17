
import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getSql() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error('DATABASE_URL belum dikonfigurasi');
  }

  return neon(databaseUrl);
}

const DEFAULT_NAVBAR = [
  { id: 'beranda', label: 'Beranda', href: '/' },
  {
    id: 'profil',
    label: 'Profile',
    href: '/',
    children: [
      {
        id: 'profil-singkat',
        label: 'Profile Singkat',
        href: '/profil/profil-singkat',
      },
      {
        id: 'struktur-ppid',
        label: 'Struktur PPID',
        href: '/profil/struktur-ppid',
      },
      {
        id: 'tugas-wewenang',
        label: 'Tugas Fungsi & Wewenang PPID',
        href: '/profil/tugas-wewenang',
      },
    ],
  },
  {
    id: 'regulasi',
    label: 'Regulasi',
    href: '/',
    children: [
      {
        id: 'penetapan-sk',
        label: 'Penetapan SK DIP',
        href: '/regulasi/penetapan-sk',
      },
      {
        id: 'daftar-rancangan',
        label:
          'Daftar Rancangan Peraturan, keputusan dan/atau kebijakan yang akan dikeluarkan/ditetapkan',
        href: '/regulasi/daftar-rancangan',
      },
      {
        id: 'peraturan-kip',
        label: 'Peraturan Mengenai Keterbukaan Informasi Publik',
        href: 'https://jdih.mahkamahagung.go.id/legal-product/sk-kma-nomor-2-144kmaskviii2022/detail',
      },
      {
        id: 'sk-ppid',
        label: 'SK PPID',
        href: 'https://jdih.mahkamahagung.go.id/legal-product/sk-kptun-semarang-nomor-1694kptunw3-tun2skhm12viii2026/detail',
      },
      {
        id: 'regulasi-badan-publik',
        label: 'Regulasi Badan Publik',
        href: '/regulasi/regulasi-badan-publik',
      },
    ],
  },
  {
    id: 'informasi-publik',
    label: 'Informasi Publik',
    href: '/',
    children: [
      {
        id: 'dip',
        label: 'Daftar Informasi Publik',
        href: '/informasi-publik/daftar-informasi-publik',
      },
      {
        id: 'berkala',
        label: 'Informasi Berkala',
        href: '/informasi-publik/informasi-berkala',
      },
      {
        id: 'serta-merta',
        label: 'Informasi Serta Merta',
        href: '/informasi-publik/informasi-serta-merta',
      },
      {
        id: 'tersedia',
        label: 'Informasi Tersedia Setiap Saat',
        href: '/informasi-publik/informasi-tersedia',
      },
      {
        id: 'dikecualikan',
        label: 'Informasi yang Dikecualikan',
        href: '/informasi-publik/informasi-dikecualikan',
      },
      {
        id: 'prosedur-permohonan',
        label: 'Prosedur Permohonan Informasi',
        href: '/informasi-publik/prosedur-permohonan',
      },
      {
        id: 'keberatan',
        label: 'Prosedur Keberatan Informasi',
        href: '/informasi-publik/keberatan-informasi',
      },
      {
        id: 'sengketa',
        label: 'Prosedur Sengketa Informasi',
        href: '/informasi-publik/sengketa-informasi',
      },
      {
        id: 'formulir-permohonan',
        label: 'Formulir Permohonan Informasi',
        href: '/informasi-publik/formulir-permohonan',
      },
      {
        id: 'formulir-keberatan',
        label: 'Formulir Keberatan Informasi',
        href: '/informasi-publik/formulir-keberatan',
      },
    ],
  },
  {
    id: 'laporan',
    label: 'Laporan',
    href: '/',
    children: [
      {
        id: 'hasil',
        label: 'Laporan Hasil Penanganan Pengaduan',
        href: '/laporan/laporan-hasil',
      },
      {
        id: 'bulanan',
        label: 'Laporan Bulanan',
        href: '/laporan/laporan-bulanan',
      },
      {
        id: 'survei',
        label: 'Survei IKM dan IPAK',
        href: '/laporan/survei-IKM-IPAK',
      },
      {
        id: 'akses',
        label:
          'Informasi mengenai Laporan Akses Informasi Badan Publik',
        href: '/laporan/informasi-akses',
      },
      {
        id: 'layanan',
        label: 'Laporan Layanan Informasi dan Dokumentasi',
        href: '/laporan/laporan-layanan',
      },
    ],
  },
  {
    id: 'standar-pelayanan',
    label: 'Standar Pelayanan',
    href: '/',
    children: [
      {
        id: 'sop-dini',
        label: 'SOP Peringatan Dini dan Evakuasi',
        href: '/standar-pelayanan/SOP-peringatan-dini',
      },
      {
        id: 'sop-disabilitas',
        label:
          'SOP Pelayanan Informasi untuk Penyandang Disabilitas',
        href: '/standar-pelayanan/SOP-pelayanan-disabilitas',
      },
      {
        id: 'sop-ppid',
        label: 'SOP PPID',
        href: '/standar-pelayanan/SOP-PPID',
      },
      {
        id: 'jam-kerja',
        label: 'Jam Kerja dan Pelayanan',
        href: '/standar-pelayanan/jam-kerja-pelayanan',
      },
      {
        id: 'maklumat',
        label: 'Maklumat Pelayanan',
        href: '/standar-pelayanan/maklumat-pelayanan',
      },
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
  pages: [],
  navbar: DEFAULT_NAVBAR,
};

// Normalisasi halaman
function normalizePages(pages: any[]) {
  if (!Array.isArray(pages)) return [];

  return pages.map((p) => {
    let cd = p.customData;

    if (typeof cd === 'string') {
      try {
        cd = JSON.parse(cd);
      } catch {
        cd = [];
      }
    }

    return {
      ...p,
      customData: cd,
    };
  });
}

export async function GET() {
  try {
    const sql = getSql();

    const result = await sql`
      SELECT data
      FROM website_config
      WHERE id = 'main'
      LIMIT 1
    `;
    if (result.length === 0) {
      return NextResponse.json(DEFAULT_DATA, {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      });
    }

    const websiteData = result[0].data || {};

    return NextResponse.json(
      {
        ...DEFAULT_DATA,
        ...websiteData,

        global: {
          ...DEFAULT_DATA.global,
          ...(websiteData.global || {}),
        },

        pages: normalizePages(
          Array.isArray(websiteData.pages)
            ? websiteData.pages
            : []
        ),

        navbar: Array.isArray(websiteData.navbar)
          ? websiteData.navbar
          : DEFAULT_NAVBAR,
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('GET website error:', error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Gagal mengambil data website',
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const sql = getSql();
    const body = await req.json();

    if (
      !body ||
      typeof body !== 'object' ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: 'Format data website tidak valid',
        },
        { status: 400 }
      );
    }

    const merged = {
      ...DEFAULT_DATA,
      ...body,

      global: {
        ...DEFAULT_DATA.global,
        ...(body.global || {}),
      },

      pages: normalizePages(
        Array.isArray(body.pages)
          ? body.pages
          : []
      ),

      navbar: Array.isArray(body.navbar)
        ? body.navbar
        : DEFAULT_NAVBAR,
    };

    const jsonData = JSON.stringify(merged);

    await sql`
      INSERT INTO website_config (
        id,
        data,
        updated_at
      )
      VALUES (
        'main',
        ${jsonData}::jsonb,
        NOW()
      )
      ON CONFLICT (id)
      DO UPDATE SET
        data = EXCLUDED.data,
        updated_at = NOW()
    `;

    return NextResponse.json({
      success: true,
      message: 'Data website berhasil disimpan',
    });
  } catch (error) {
    console.error('POST website error:', error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Gagal menyimpan data website',
      },
      { status: 500 }
    );
  }
}
