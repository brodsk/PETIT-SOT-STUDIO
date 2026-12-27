import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bags } from "../../../../lib/bags";
import BagGallery from "./BagGallery";

const SITE_URL = "https://www.petitsot.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const bag = bags.find((item) => item.slug === slug);
  if (!bag) return {};
  const lang = locale === "ru" || locale === "sk" ? locale : "en";
  const title = `${bag.title[lang]} — PETIT.SOT STUDIO`;
  const canonical = `${SITE_URL}${lang === "en" ? "" : "/" + lang}/bags/${bag.slug}`;
  return {
    title,
    description: bag.text[lang],
    alternates: { canonical, languages: { en: `${SITE_URL}/bags/${bag.slug}`, ru: `${SITE_URL}/ru/bags/${bag.slug}`, sk: `${SITE_URL}/sk/bags/${bag.slug}`, "x-default": `${SITE_URL}/bags/${bag.slug}` } },
    openGraph: { type: "website", title, description: bag.text[lang], url: canonical, siteName: "PETIT.SOT STUDIO", images: [{ url: `${SITE_URL}${bag.image}` }] },
  };
}

export default async function BagPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const bag = bags.find((item) => item.slug === slug);
  if (!bag) notFound();
  const lang = locale === "ru" || locale === "sk" ? locale : "en";
  const ru = lang === "ru";
  const sk = lang === "sk";
  const prefix = lang === "en" ? "" : `/${lang}`;
  return (
    <main className="prints-page">
      <p className="eyebrow"><Link href={`${prefix}/bags`}>PETIT.SOT / {ru ? "СУМКИ" : sk ? "TAŠKY" : "BAGS"}</Link></p>
      <header className="prints-intro">
        <h1>{bag.title[lang]}</h1>
        <p className="prints-intro-copy">{bag.text[lang]}</p>
        <p>{bag.size}</p>
        <p style={{ fontSize: 20 }}>€{bag.price.toFixed(2)}</p>
        <a className="purchase-button" style={{ maxWidth: 420 }} href={`mailto:manager@petitsot.com?subject=${encodeURIComponent(bag.title.en)}`}>
          {ru ? "Купить" : sk ? "Kúpiť" : "Buy"} <span>↗</span>
        </a>
      </header>
      <BagGallery images={[bag.image, bag.image2]} alt={bag.title[lang]} />
    </main>
  );
}
