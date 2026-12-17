
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InfoCards from "@/components/InfoCards";
import InfoKontak from "@/components/InfoKontak";

import fs from "fs/promises";
import path from "path";

export const metadata = {
  title: "Beranda",
  description:
    "Media layanan informasi publik Pengadilan Negeri Sragen sesuai UU No. 14 Tahun 2008 dan SK KMA No. 2-144/KMA/SK/VIII/2022."
};

async function getData() {
  const FILE_PATH = path.join(process.cwd(), "data", "website.json");

  try {
    const raw = await fs.readFile(FILE_PATH, "utf-8");
    const data = JSON.parse(raw);

    return {
      ...data,
      pages: Array.isArray(data.pages) ? data.pages : [],
    };
  } catch (error) {
    console.error("Error mengambil data website:", error);

    return {
      global: {},
      pages: [],
      navbar: [],
    };
  }
}

export default async function HomePage() {
  const data = await getData();

  const homeData =
    data.pages.find((p: any) => p.slug === "/") || {};

  return (
    <main className="min-h-screen bg-[#EEF0FC]">
      <Navbar />
      <Hero data={homeData} />
      <InfoCards />
      <InfoKontak />
    </main>
  );
}
