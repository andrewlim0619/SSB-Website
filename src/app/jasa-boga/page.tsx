import FoodservicePage from "@/components/jasa-boga/FoodservicePage";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jasa Boga",
  description:
    "Solusi makanan untuk bisnis Anda — produk siap pakai, custom development, private label, dan foodservice solutions dari PT Selera Sukses Bersama.",
  alternates: { canonical: "https://www.selerasuksesbersama.com/jasa-boga" },
  openGraph: {
    title: "Jasa Boga | PT Selera Sukses Bersama",
    description:
      "Solusi makanan untuk bisnis Anda — produk siap pakai, custom development, private label, dan foodservice solutions.",
    url: "https://www.selerasuksesbersama.com/jasa-boga",
    images: [{ url: "/images/banner/Jasa%20Boga%20Banner.png", width: 1200, height: 630, alt: "Jasa Boga SSB" }],
  },
};

export default function JasaBoga() {
  return <FoodservicePage />;
}
