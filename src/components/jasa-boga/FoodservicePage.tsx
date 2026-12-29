"use client";

import JasaBogaHero from "@/components/jasa-boga/JasaBogaHero";
import JasaBogaTrustBar from "@/components/jasa-boga/JasaBogaTrustBar";
import SolusiDitawarkan from "@/components/jasa-boga/SolusiDitawarkan";
import AlurPengembangan from "@/components/jasa-boga/AlurPengembangan";
import MengapaBermitra from "@/components/jasa-boga/MengapaBermitra";
import KlienKami from "@/components/jasa-boga/KlienKami";
import SaluranPenjualan from "@/components/jasa-boga/SaluranPenjualan";

import { useContactLanguage } from "@/components/hubungi-kami/ContactLanguageProvider";

export default function FoodservicePage() {
  const { language } = useContactLanguage();
  return (
    <div lang={language}>
      <JasaBogaHero language={language} />
      <JasaBogaTrustBar language={language} />
      <SolusiDitawarkan language={language} />
      <AlurPengembangan language={language} />
      <MengapaBermitra language={language} />
      <KlienKami language={language} />
      <SaluranPenjualan language={language} />
    </div>
  );
}
