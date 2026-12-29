import type { Metadata } from "next";
import ProductsPage from "@/components/produk/ProductsPage";
export const metadata: Metadata = {
  title: "Frozen Dimsum & Produk Makanan Premium",
  description:
    "Katalog frozen dimsum halal, saus premium, dan camilan berkualitas dari supplier terpercaya Indonesia. Tersedia untuk hotel, restoran, kafe, retail, dan distributor.",
  alternates: { canonical: "https://www.selerasuksesbersama.com/produk" },
  openGraph: {
    title: "Frozen Dimsum & Produk Makanan Premium | PT Selera Sukses Bersama",
    description:
      "Katalog frozen dimsum halal, saus premium, dan camilan berkualitas dari supplier terpercaya untuk hotel, restoran, kafe, dan distributor di Indonesia.",
    url: "https://www.selerasuksesbersama.com/produk",
    images: [{ url: "/images/beranda_thumbnails/Beranda_Aneka%20Dimsum.png", width: 1200, height: 630, alt: "Frozen Dimsum Premium — PT Selera Sukses Bersama" }],
  },
};

export default function Produk() { return <ProductsPage />; }
