"use client";
import { useContactLanguage } from "@/components/hubungi-kami/ContactLanguageProvider";
import { shopText } from "@/data/shopCopy";

import ProductsHero from "@/components/produk/ProductsHero";
import CategoryNav from "@/components/produk/CategoryNav";
import ProductSection from "@/components/produk/ProductSection";
import ProductsTrustBar from "@/components/produk/ProductsTrustBar";
import Testimonials from "@/components/home/Testimonials";
import { ALL_PRODUCTS } from "@/data/products";

const dimsumProducts = ALL_PRODUCTS.filter((p) => p.category === "dimsum");
const sausProducts   = ALL_PRODUCTS.filter((p) => p.category === "saus");
const cemilanProducts = ALL_PRODUCTS.filter((p) => p.category === "cemilan");

export default function Produk() {
  const { language } = useContactLanguage();
  const t = (text: string) => shopText(language, text);
  return (
    <div lang={language}>
      <ProductsHero />
      <CategoryNav />

      <ProductSection
        id="dimsum"
        categoryId="dimsum"
        title="Frozen Dimsum"
        subtitle={t("SKS Dimsum — supplier frozen dimsum halal dengan bahan pilihan dan proses higienis untuk hotel, restoran, dan distributor di Jakarta & Indonesia.")}
        products={dimsumProducts}
      />

      <ProductSection
        id="saus"
        categoryId="saus"
        title={t("Aneka Saus")}
        subtitle={t("The Duck King Sauce — saus premium halal berkualitas untuk restoran, kafe, hotel, dan distributor di Indonesia.")}
        products={sausProducts}
      />

      <ProductSection
        id="cemilan"
        categoryId="cemilan"
        title={t("Cemilan")}
        subtitle={t("Pilihan camilan premium yang renyah dan lezat untuk berbagai segmen pasar.")}
        products={cemilanProducts}
      />

      <Testimonials />
      <ProductsTrustBar />
    </div>
  );
}
