import type { Metadata } from "next";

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

const bags = [
  {
    slug: "rose-bag",
    image: "/bags/rose-bag.svg", image2: "/bags/rose-bag-2.svg",
    price: 25,
    size: "25 × 18 cm · 25 × 35 cm",
    title: { en: "Rose Crochet Bag", ru: "Розовая вязаная сумка", sk: "Ružová háčkovaná taška" },
    text: {
      en: "A soft rose-and-white bag hand-crocheted from 100% cotton yarn. Dense chunky weave, braided handle for hand, elbow or shoulder, metal rings and a flower clasp that also works as a hair clip. One of a kind, made in Trenčín.",
      ru: "Мягкая сумка в розово-белой гамме, связанная вручную из 100% хлопковой пряжи плотным крупным вязанием. Плетёная ручка для руки, локтя или плеча, металлические кольца и застёжка-цветок, которая работает и как крабик для волос. Единственный экземпляр, сделано в Тренчине.",
      sk: "Mäkká ružovo-biela taška ručne háčkovaná zo 100% bavlnenej priadze hustým hrubým vzorom. Pletená rúčka do ruky, na lakeť alebo na rameno, kovové krúžky a zapínanie v tvare kvetu, ktoré poslúži aj ako štipka do vlasov. Jedinečný kus vyrobený v Trenčíne.",
    },
  },
  {
    slug: "sunny-bag",
    image: "/bags/sunny-bag.svg", image2: "/bags/sunny-bag-2.svg",
    price: 20,
    size: "20 × 14 cm · 20 × 31 cm",
    title: { en: "Sunny Crochet Bag", ru: "Солнечная вязаная сумка", sk: "Slnečná háčkovaná taška" },
    text: {
      en: "A sunny lemon-and-white bag hand-crocheted from cotton yarn — a bright accent for the city and seaside walks. Chunky weave, braided handle and a flower clasp that also works as a hair clip. Hand wash cold. One of a kind.",
      ru: "Солнечная сумка в лимонно-белой гамме, связанная вручную из хлопковой пряжи — яркий акцент для города и прогулок у моря. Крупное вязание, плетёная ручка и застёжка-цветок, которая работает и как крабик для волос. Ручная стирка в холодной воде. Единственный экземпляр.",
      sk: "Slnečná citrónovo-biela taška ručne háčkovaná z bavlnenej priadze — výrazný akcent do mesta aj na prechádzky pri mori. Hrubý vzor, pletená rúčka a zapínanie v tvare kvetu, ktoré poslúži aj ako štipka do vlasov. Ručné pranie v studenej vode. Jedinečný kus.",
    },
  },
  {
    slug: "heart-bag",
    image: "/bags/heart-bag.svg", image2: "/bags/heart-bag-2.svg",
    price: 10,
    size: "19 × 13 cm · 19 × 23 cm",
    title: { en: "Heart Crochet Bag", ru: "Вязаная сумка с сердцем", sk: "Háčkovaná taška so srdcom" },
    text: {
      en: "A small soft-pink bag hand-crocheted from cotton cord yarn. It holds its shape, feels tactile and warm, and closes with a heart clasp that also works as a hair clip. One of a kind.",
      ru: "Маленькая нежно-розовая сумка ручной работы из хлопковой шнуровой пряжи. Держит форму, приятная на ощупь и закрывается застёжкой-сердцем, которая работает и как крабик для волос. Единственный экземпляр.",
      sk: "Malá nežne ružová taška ručne háčkovaná z bavlnenej šnúrkovej priadze. Drží tvar, je príjemná na dotyk a zapína sa srdcom, ktoré poslúži aj ako štipka do vlasov. Jedinečný kus.",
    },
  },
] as const;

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
            ? "Сумки ручной работы Ольги Трихлеб из хлопковой пряжи. Каждая в единственном экземпляре, застёжка работает и как крабик для волос."
            : sk ? "Ručne háčkované tašky Olgy Trikhleb z bavlnenej priadze. Každá je jedinečná a jej zapínanie poslúži aj ako štipka do vlasov."
            : "Hand-crocheted cotton bags by Olga Trikhleb. Each one is unique, and the clasp also works as a hair clip."}
        </p>
      </header>
      <section className="prints-grid" aria-label={ru ? "Вязаные сумки" : sk ? "Háčkované tašky" : "Crochet bags"}>
        {bags.map((bag) => (
          <article className="prints-card" key={bag.slug}>
            <div className="prints-card-image">
              <img src={bag.image} alt={bag.title[lang]} loading="lazy" />
              <img src={bag.image2} alt={bag.title[lang]} loading="lazy" style={{ marginTop: 8 }} />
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
              <a href={`mailto:manager@petitsot.com?subject=${encodeURIComponent(bag.title.en)}`}>
                {ru ? "Купить ↗" : sk ? "Kúpiť ↗" : "Buy ↗"}
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
