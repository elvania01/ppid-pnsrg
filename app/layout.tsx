import type { Metadata } from "next";
import "./globals.css";
import { WebsiteProvider } from "@/context/WebsiteContext";

export const metadata: Metadata = {
  title: {
    default: "E-PPID PN Sragen",
    template: "%s | E-PPID PN Sragen",
  },
  description: "Portal layanan informasi publik Pengadilan Negeri Sragen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        <WebsiteProvider>
          {children}
        </WebsiteProvider>
      </body>
    </html>
  );
}