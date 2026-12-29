import type { Metadata } from "next";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import { ALL_PRODUCTS, getProductBySlug, getRelatedProducts } from "@/data/products";
import ProductDetail from "@/components/produk/ProductDetail";

const SITE_URL = "https://www.selerasuksesbersama.com";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const title = product.name;
  const description = `${product.name} — ${product.specs?.beratBersih ?? ""} ${product.category === "dimsum" ? "frozen dimsum premium halal" : "produk premium"} dari PT Selera Sukses Bersama. Tersedia untuk hotel, restoran, dan distributor.`;
  const url = `${SITE_URL}/produk/${slug}`;
  const ogImage = product.image ? `${SITE_URL}${product.image}` : `${SITE_URL}/images/banner/Homepage%20Banner.png`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | PT Selera Sukses Bersama`,
      description,
      url,
      images: [{ url: ogImage, width: 800, height: 800, alt: title }],
    },
    twitter: { card: "summary_large_image", title: `${title} | PT Selera Sukses Bersama`, description, images: [ogImage] },
  };
}

function getGalleryImages(slug: string): string[] {
  const galleryDir = path.join(process.cwd(), "public", "images", "products", "gallery", slug);
  try {
    const files = fs
      .readdirSync(galleryDir)
      .filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f))
      .sort((a, b) => parseInt(a) - parseInt(b));
    return files.map((f) => `/images/products/gallery/${slug}/${f}`);
  } catch {
    return [];
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const gallery = getGalleryImages(slug);
  return <ProductDetail product={product} images={gallery.length ? gallery : [product.image]} related={getRelatedProducts(product)} />;
}
