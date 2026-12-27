import type { Metadata } from "next";
import Link from "next/link";
import { bags } from "../../../lib/bags";

const SITE_URL = "https://www.petitsot.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ru = locale === "ru";
  const sk = locale === "sk";
  const title = ru ? "Вязаные сумки — PETIT.SOT STUDIO" : sk ? "Háčkované tašky — PETIT.SOT STUDIO" : "Crochet Bags — PETIT.SOT STUDIO";
  const description = ru
    ? "Вязаные сумки ручной работы Ольги Трихлеб из хлопковой пряжи. Каждая сумка в единственном экземпляре."
    : sk ? "Ručne háčkované tašky Olgy Trikhleb z bavlnenej priadze. Každá taška je jedinečný originál."
    : "Hand-crocheted cotton bags by Olga Trikhleb. Each bag is one of a kind.";
  const canonical = `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}/bags`;
  return {
    title,
    description,
    alternates: { canonical, languages: { en: `${SITE_URL}/bags`, ru: `${SITE_URL}/ru/bags`, sk: `${SITE_URL}/sk/bags`, "x-default": `${SITE_URL}/bags` } },
    openGraph: { type: "website", title, description, url: canonical, siteName: "PETIT.SOT STUDIO", locale: ru ? "ru_RU" : sk ? "sk_SK" : "en_GB" },
  };
}



export default async function BagsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = locale === "ru" || locale === "sk" ? locale : "en";
  const ru = lang === "ru";
  const sk = lang === "sk";
  return (
    <main className="prints-page">
      <header className="prints-intro">
        <p className="eyebrow">PETIT.SOT / {ru ? "СУМКИ" : sk ? "TAŠKY" : "BAGS"}</p>
        <h1>{ru ? <>Вязаные <i>сумки</i></> : sk ? <>Háčkované <i>tašky</i></> : <>Crochet <i>Bags</i></>}</h1>
        <p className="prints-intro-copy">
          {ru
            ? "Сумки ручной работы Ольги Трихлеб из хлопковой пряжи. Каждая в единственном экземпляре."
            : sk ? "Ručne háčkované tašky Olgy Trikhleb z bavlnenej priadze. Každá je jedinečná."
            : "Hand-crocheted cotton bags by Olga Trikhleb. Each one is unique."}
        </p>
      </header>
      <section className="prints-grid" aria-label={ru ? "Вязаные сумки" : sk ? "Háčkované tašky" : "Crochet bags"}>
        {bags.map((bag) => (
          <Link className="prints-card" href={`${lang === "en" ? "" : "/" + lang}/bags/${bag.slug}`} key={bag.slug}>
            <div className="prints-card-image">
              <img src={bag.image} alt={bag.title[lang]} loading="lazy" />
            </div>
            <div className="prints-card-meta">
              <div>
                <h2>{bag.title[lang]}</h2>
                <p>{bag.text[lang]}</p>
                <p>{bag.size}</p>
              </div>
            </div>
            <div className="prints-card-bottom">
              <span>€{bag.price.toFixed(2)}</span>
              <span>
                {ru ? "Купить ↗" : sk ? "Kúpiť ↗" : "Buy ↗"}
              </span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
