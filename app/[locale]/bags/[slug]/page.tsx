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
    <main className="work-page">
      <Link href={`${prefix}/bags`} className="back">← {ru ? "Сумки" : sk ? "Tašky" : "Bags"}</Link>
      <BagGallery images={[bag.image, bag.image2]} alt={bag.title[lang]} />
      <aside className="work-info">
        <p className="eyebrow">PETIT.SOT / {ru ? "СУМКИ" : sk ? "TAŠKY" : "BAGS"}</p>
        <h1>{bag.title[lang]}</h1>
        <dl>
          <div><dt>{ru ? "Материал" : sk ? "Materiál" : "Material"}</dt><dd>{ru ? "Хлопковая пряжа" : sk ? "Bavlnená priadza" : "Cotton yarn"}</dd></div>
          <div><dt>{ru ? "Размер" : sk ? "Rozmery" : "Size"}</dt><dd>{bag.size}</dd></div>
          <div><dt>{ru ? "Автор" : sk ? "Autorka" : "Maker"}</dt><dd>Olga Trikhleb</dd></div>
        </dl>
        <p className="work-description">{bag.text[lang]}</p>
        <div className="purchase-box">
          <div>
            <span className="purchase-label">{ru ? "Доступна" : sk ? "Dostupné" : "Available"}</span>
            <strong>€{bag.price.toFixed(2)}</strong>
          </div>
          <a className="purchase-button" href={`mailto:manager@petitsot.com?subject=${encodeURIComponent(bag.title.en)}`}>
            {ru ? "Купить" : sk ? "Kúpiť" : "Buy"} <span>↗</span>
          </a>
          <p>{ru ? "Единственный экземпляр, ручная работа. Напишите студии, чтобы оформить покупку." : sk ? "Jedinečný kus, ručná práca. Napíšte štúdiu a dohodneme nákup." : "One of a kind, handmade. Write to the studio to arrange your purchase."}</p>
        </div>
      </aside>
    </main>
  );
}
