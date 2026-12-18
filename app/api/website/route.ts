import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DEFAULT_DATA = {
  global: {
    siteName: 'PPID',
    siteSubName: 'Pengadilan Negeri Sragen',
    logoUrl: '/logo-pn.png',
    primaryColor: '#2563eb',
  },
  pages: [],
  navbar: null,
};

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL belum dikonfigurasi');
  return neon(url);
}

function isObject(value: unknown): value is Record<string, any> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function normalizePages(value: unknown) {
  if (!Array.isArray(value)) return value;
  return value.map((page) => {
    if (!isObject(page)) return page;
    let customData = page.customData;
    if (typeof customData === 'string') {
      try { customData = JSON.parse(customData); }
      catch { customData = []; }
    }
    return { ...page, ...(customData !== undefined ? { customData } : {}) };
  });
}

function validatePatch(body: unknown) {
  if (!isObject(body)) return null;
  const allowed = ['global', 'pages', 'navbar'];
  const keys = Object.keys(body);
  if (!keys.length || keys.some((key) => !allowed.includes(key))) return null;
  if ('global' in body && !isObject(body.global)) return null;
  if ('pages' in body && !Array.isArray(body.pages)) return null;
  if ('navbar' in body && body.navbar !== null && !Array.isArray(body.navbar)) return null;
  return body;
}

export async function GET() {
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT data FROM website_config WHERE id = 'main' LIMIT 1
    `;
    const stored = rows[0]?.data;
    const data = isObject(stored)
      ? {
          ...DEFAULT_DATA,
          ...stored,
          global: { ...DEFAULT_DATA.global, ...(isObject(stored.global) ? stored.global : {}) },
          pages: Array.isArray(stored.pages) ? normalizePages(stored.pages) : DEFAULT_DATA.pages,
          navbar: stored.navbar === null || Array.isArray(stored.navbar) ? stored.navbar : DEFAULT_DATA.navbar,
        }
      : DEFAULT_DATA;

    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch (error) {
    console.error('GET /api/website:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data website' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = validatePatch(await request.json());
    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Payload harus berisi global, pages, atau navbar dengan format valid' },
        { status: 400 }
      );
    }

    const patch: Record<string, unknown> = { ...body };
    if ('pages' in patch) patch.pages = normalizePages(patch.pages);

    const sql = getSql();
    const jsonPatch = JSON.stringify(patch);
    const jsonDefaults = JSON.stringify(DEFAULT_DATA);

    // Merge berlangsung di PostgreSQL dalam satu statement.
    // Properti yang tidak dikirim tidak akan menghapus properti yang sudah ada.
    await sql`
      INSERT INTO website_config (id, data, updated_at)
      VALUES (
        'main',
        (${jsonDefaults}::jsonb || ${jsonPatch}::jsonb),
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        data = jsonb_set(
          COALESCE(website_config.data, '{}'::jsonb) || (${jsonPatch}::jsonb - 'global'),
          '{global}',
          COALESCE(website_config.data->'global', '{}'::jsonb)
            || COALESCE(${jsonPatch}::jsonb->'global', '{}'::jsonb),
          true
        ),
        updated_at = NOW()
    `;

    return NextResponse.json({
      success: true,
      message: 'Data website berhasil disimpan',
    });
  } catch (error) {
    console.error('POST /api/website:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal menyimpan data website' },
      { status: 500 }
    );
  }
}
