import AboutPage from "@/components/tentang-kami/AboutPage";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal PT Selera Sukses Bersama — partner distribusi makanan dan foodservice terpercaya di Indonesia sejak 2020.",
  alternates: { canonical: "https://www.selerasuksesbersama.com/tentang-kami" },
  openGraph: {
    title: "Tentang Kami | PT Selera Sukses Bersama",
    description:
      "Mengenal PT Selera Sukses Bersama — partner distribusi makanan dan foodservice terpercaya di Indonesia sejak 2020.",
    url: "https://www.selerasuksesbersama.com/tentang-kami",
    images: [{ url: "/images/banner/perjalanankami_banner.png", width: 1200, height: 630, alt: "Perjalanan PT Selera Sukses Bersama" }],
  },
};

export default function TentangKami() {
  return <AboutPage />;
}
