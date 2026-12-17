import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { notFound } from "next/navigation";

async function getData() {
  const res = await fetch('http://localhost:3000/api/website', { cache: 'no-store' });
  if (!res.ok) return { pages: [] };
  return res.json();
}

export default async function PublicPage({ params }: { params: { slug: string } }) {
  const data = await getData();
  const pageData = data.pages.find((p: any) => p.slug === `/${params.slug}`);

  if (!pageData) {
    return (
      <main className="min-h-screen bg-[#EEF0FC]">
        <Navbar />
        <div className="p-20 text-center text-slate-500">
          <h1 className="text-2xl font-bold mb-2">404 - Halaman Tidak Ditemukan</h1>
          <p>Silakan tambahkan halaman ini melalui Dashboard Admin.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EEF0FC]">
      <Navbar />
      <Hero data={pageData} />
        <div className="max-w-7xl mx-auto px-6 py-12 text-slate-600">
      </div>
    </main>
  );
}