
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

async function getData() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000');

  try {
    const response = await fetch(
      new URL('/api/website', baseUrl),
      {
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      throw new Error('Gagal mengambil data website');
    }

    return await response.json();
  } catch (error) {
    console.error('Gagal mengambil website:', error);

    return {
      pages: [],
    };
  }
}

export default async function PublicPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = await getData();

  const pageData = Array.isArray(data.pages)
    ? data.pages.find(
        (page: any) =>
          page.slug === `/${params.slug}`
      )
    : null;

  if (!pageData) {
    return (
      <main className="min-h-screen bg-[#EEF0FC]">
        <Navbar />

        <div className="p-20 text-center text-slate-500">
          <h1 className="mb-2 text-2xl font-bold">
            404 - Halaman Tidak Ditemukan
          </h1>

          <p>
            Silakan tambahkan halaman ini melalui Dashboard Admin.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EEF0FC]">
      <Navbar />

      <Hero data={pageData} />

      <div className="mx-auto max-w-7xl px-6 py-12 text-slate-600" />
    </main>
  );
}
