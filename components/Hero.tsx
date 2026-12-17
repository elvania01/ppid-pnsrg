"use client"; // Tambahkan ini agar bisa membaca Context jika diperlukan nanti

import Image from "next/image";
import { useWebsite } from "@/context/WebsiteContext";

interface HeroProps {
  data: {
    heroTitle?: string;
    heroSubtitle?: string;
    heroImage?: string;
  };
}

export default function Hero({ data }: HeroProps) {
  const { data: globalData } = useWebsite(); 
  const primaryColor = globalData?.global?.primaryColor || "#1e40af";
  const title = data?.heroTitle || "Selamat datang di E-PPID";
  const subtitle = data?.heroSubtitle || "E-PPID merupakan media layanan informasi, sebagai bentuk keterbukaan informasi publik pada Pengadilan Negeri Sragen dan amanat Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik serta SK KMA Nomor 2-144/KMA/SK/VIII/2022 tentang Standar Pelayanan Informasi Publik di Pengadilan.";
  const image = data?.heroImage || "/images.png"; 

  return (
    <section className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h1 
          className="text-4xl font-extrabold leading-tight sm:text-4xl mb-6"
          style={{ color: "#0f172a" }} 
        >
          {title}
        </h1>
        <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base text-justify">
          {subtitle}
        </p>
      </div>
      
      <div className="relative aspect-[9/6] w-full overflow-hidden rounded-2xl shadow-lg">
        {image.startsWith('http') || image.startsWith('/uploads') ? (
          <img
            src={image}
            alt="Ilustrasi petugas PPID"
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={image}
            alt="Ilustrasi petugas PPID Pengadilan Negeri Sragen mengoperasikan laptop"
            fill
            priority
            className="object-cover"
          />
        )}
      </div>
    </section>
  );
}