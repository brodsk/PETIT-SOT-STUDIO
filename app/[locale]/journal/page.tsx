import type { Metadata } from "next";
import Link from "next/link";
import { getWorks } from "../../../lib/works";

const SITE_URL = "https://www.petitsot.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ru = locale === "ru";
  const sk = locale === "sk";
  const title = ru ? "Статьи об искусстве и оригинальной живописи | PETIT.SOT" : sk ? "Články o umení a originálnej maľbe | PETIT.SOT STUDIO" : "Art & Original Painting Journal | PETIT.SOT STUDIO";
  const description = ru
    ? "Практические статьи о выборе оригинальной картины, заказе авторской живописи, размещении работ в интерьере и уходе за ними."
    : sk ? "Praktické články o výbere originálnych obrazov, objednávaní maľby, vystavovaní diel v interiéri a starostlivosti o umelecké diela." : "Thoughtful, practical articles on choosing original paintings, commissioning artwork, displaying art at home and caring for the works you live with.";
  const canonical = `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}/journal`;
  return {
    title, description,
    alternates: { canonical, languages: { en: `${SITE_URL}/journal`, ru: `${SITE_URL}/ru/journal`, sk: `${SITE_URL}/sk/journal`, "x-default": `${SITE_URL}/journal` } },
    openGraph: { type: "website", title, description, url: canonical, siteName: "PETIT.SOT STUDIO" },
  };
}

const guides = [
  {
    slug: "how-to-choose-an-original-painting",
    en: { title: "How to Choose an Original Painting for Your Home", description: "A thoughtful guide to scale, colour, subject, placement and choosing artwork that feels right in your space." },
    ru: { title: "Как выбрать оригинальную картину для дома", description: "Практическое руководство: размер, цвет, сюжет, размещение и выбор картины, которая будет близка именно вам." },
    sk: { title: "Ako si vybrať originálny obraz do domácnosti", description: "Sprievodca výberom veľkosti, farieb, motívu a umiestnenia obrazu, ktorý bude prirodzene ladiť s vaším priestorom." },
  },
  {
    slug: "original-art-vs-print",
    en: { title: "Original Art vs Art Prints: What Is the Difference?", description: "Understand the difference between a one-of-a-kind original painting and a printed reproduction." },
    ru: { title: "Оригинальная картина или принт: в чём разница?", description: "Разбираемся, чем уникальная авторская работа отличается от печатной репродукции." },
    sk: { title: "Originálny obraz alebo reprodukcia: aký je rozdiel?", description: "Zistite, čím sa jedinečný originálny obraz líši od tlačenej umeleckej reprodukcie." },
  },
  {
    slug: "how-to-hang-a-painting",
    en: { title: "How to Hang a Painting: Height, Space and Placement", description: "A clear guide to choosing the right wall, hanging height and spacing so an artwork feels balanced in your room." },
    ru: { title: "Как повесить картину: высота, место и композиция", description: "Как выбрать стену, высоту и расстояние вокруг картины, чтобы она гармонично смотрелась в интерьере." },
    sk: { title: "Ako zavesiť obraz: výška, priestor a umiestnenie", description: "Ako vybrať správnu stenu, výšku zavesenia a odstupy, aby obraz v interiéri pôsobil vyvážene." },
  },
  {
    slug: "commission-an-original-painting",
    en: { title: "How to Commission an Original Painting", description: "What to consider before commissioning a painting, from size and subject to references, timing and the creative process." },
    ru: { title: "Как заказать оригинальную картину", description: "Что важно обсудить перед заказом: размер, сюжет, референсы, сроки и этапы создания авторской работы." },
    sk: { title: "Ako si objednať originálny obraz", description: "Čo zvážiť pred objednávkou obrazu — od veľkosti a motívu až po referencie, termín a tvorivý proces." },
  },
  {
    slug: "how-to-care-for-an-original-painting",
    en: { title: "How to Care for an Original Painting", description: "Simple, careful ways to protect paintings on canvas and paper from light, dust and environmental changes." },
    ru: { title: "Как ухаживать за оригинальной картиной", description: "Как беречь живопись на холсте и бумаге от света, пыли и перепадов окружающей среды." },
    sk: { title: "Ako sa starať o originálny obraz", description: "Jednoduché odporúčania, ako chrániť obrazy na plátne a papieri pred svetlom, prachom a zmenami prostredia." },
  },  {
    slug: "oil-painting-for-interior",
    en: { title: "How to Choose an Oil Painting for Your Interior", description: "Surface, light, colour depth and sizes: what makes oil painting different in a room." },
    ru: { title: "Как выбрать картину маслом для интерьера", description: "Фактура, свет, глубина цвета и размеры: чем живопись маслом отличается в комнате." },
    sk: { title: "Ako vybrať olejomaľbu do interiéru", description: "Povrch, svetlo, hĺbka farieb a veľkosti: čím sa olejomaľba líši v miestnosti." },
  },
  {
    slug: "painting-as-a-gift",
    en: { title: "An Original Painting as a Gift: How to Choose Well", description: "Subject, forgiving sizes, framing and timing when choosing artwork for someone else." },
    ru: { title: "Оригинальная картина в подарок: как выбрать удачно", description: "Сюжет, удобные размеры, оформление и сроки при выборе картины для другого человека." },
    sk: { title: "Originálny obraz ako darček: ako dobre vybrať", description: "Motív, praktické veľkosti, rámovanie a termíny pri výbere obrazu pre niekoho iného." },
  },
  {
    slug: "landscape-painting-in-modern-interior",
    en: { title: "A Landscape Painting in a Modern Interior", description: "Horizon, natural colour and handmade texture against straight lines and plain surfaces." },
    ru: { title: "Пейзаж маслом в современном интерьере", description: "Горизонт, природный цвет и ручная фактура рядом с прямыми линиями и гладкими поверхностями." },
    sk: { title: "Krajinomaľba v modernom interiéri", description: "Horizont, prírodné farby a ručná štruktúra vedľa rovných línií a hladkých povrchov." },
  },
  {
    slug: "painting-sizes-for-rooms",
    en: { title: "Painting Sizes: Living Room, Bedroom and Hallway", description: "Proportions above a sofa and bed, hallway formats and testing dimensions with paper." },
    ru: { title: "Размеры картин: гостиная, спальня и прихожая", description: "Пропорции над диваном и кроватью, форматы для прихожей и проверка размеров бумагой." },
    sk: { title: "Veľkosti obrazov: obývačka, spálňa a predsieň", description: "Proporcie nad pohovkou a posteľou, formáty do predsiene a skúška rozmerov papierom." },
  },
  {
    slug: "commission-painting-from-a-photo",
    en: { title: "Commissioning a Painting from a Photo", description: "References, size and medium, interpretation instead of copying, timing and delivery." },
    ru: { title: "Картина на заказ по фотографии: как проходит процесс", description: "Референсы, размер и техника, интерпретация вместо копии, сроки и доставка." },
    sk: { title: "Obraz na objednávku podľa fotografie", description: "Referencie, veľkosť a technika, interpretácia namiesto kópie, termíny a doprava." },
  },
];

export default async function JournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const ru = locale === "ru";
  const sk = locale === "sk";
  const works = await getWorks();
  // One distinct painting per article preview, matched to the topic.
  const preferredImages: Record<string, string> = {
    "how-to-choose-an-original-painting": "meadow",
    "original-art-vs-print": "anthuriums",
    "how-to-hang-a-painting": "evening",
    "commission-an-original-painting": "road",
    "how-to-care-for-an-original-painting": "road-in-the-fog",
    "oil-painting-for-interior": "tuman",
    "painting-as-a-gift": "angel",
    "landscape-painting-in-modern-interior": "sunset",
    "painting-sizes-for-rooms": "rain",
    "commission-painting-from-a-photo": "nice",
  };
  const usedWorkSlugs = new Set<string>();
  const imageFor = (slug: string) => {
    const preferred = preferredImages[slug];
    const work = works.find((item) => item.slug.toLowerCase() === preferred && (item.imageUrl || item.thumbnailUrl) && !usedWorkSlugs.has(item.slug.toLowerCase()))
      || works.find((item) => (item.imageUrl || item.thumbnailUrl) && !usedWorkSlugs.has(item.slug.toLowerCase()));
    if (work) usedWorkSlugs.add(work.slug.toLowerCase());
    return work ? { src: work.imageUrl || work.thumbnailUrl!, alt: (ru ? work.titleRu : sk ? work.titleSk : work.titleEn) + " — " + (ru ? "оригинальная картина Ольги Трихлеб" : sk ? "originálny obraz Olgy Trikhleb" : "original painting by Olga Trikhleb") } : null;
  };
  const guideImages = guides.map((guide) => imageFor(guide.slug));
  return (
    <main className="text-page journal-page">
      <section className="journal-hero">
        <p className="eyebrow">PETIT.SOT STUDIO · {ru ? "ЖУРНАЛ" : sk ? "ČLÁNKY" : "JOURNAL"}</p>
        <h1><i>{ru ? <>Об искусстве<br />и живописи.</> : sk ? <>O umení<br />a maľbe.</> : <>Art &amp;<br />painting.</>}</i></h1>
        <div className="about-lead">
          <span className="about-index">PETIT.SOT / JOURNAL</span>
          <p>{ru
            ? "Практические статьи о том, как выбирать оригинальные картины, заказывать живопись и заботиться о произведениях искусства."
            : sk ? "Praktické články o výbere originálnych obrazov, objednávaní umeleckých diel, ich vystavovaní v domácnosti a starostlivosti o ne." : "Thoughtful articles on choosing original paintings, commissioning artwork and caring for art."}</p>
        </div>
      </section>
      <section className="works-section">
        <div className="works-section-heading">
          <span className="eyebrow">{ru ? "ЖУРНАЛ PETIT.SOT" : sk ? "ČLÁNKY PETIT.SOT" : "THE PETIT.SOT JOURNAL"}</span>
          <h2>{ru ? "Статьи о живописи" : sk ? "Objavte články" : "Explore the articles"}</h2>
        </div>
        <div className="archive-grid archive-grid-even journal-grid">
          {guides.map((guide, index) => {
            const item = ru ? guide.ru : sk ? guide.sk : guide.en;
            return (
              <Link className="archive-card" href={`${ru ? "/ru" : sk ? "/sk" : ""}/journal/${guide.slug}`} key={guide.slug}>
                <div className="archive-image journal-card-image">
                  {guideImages[index] ? <img src={guideImages[index]!.src} alt={guideImages[index]!.alt} loading="lazy" decoding="async" /> : <div className="journal-image-fallback"><span>{String(index + 1).padStart(2, "0")}</span><small>{ru ? "РУКОВОДСТВО" : sk ? "SPRIEVODCA" : "GUIDE"}</small></div>}
                </div>
                <div className="archive-card-meta"><span>{item.title}</span><span>↗</span></div>
                <p>{item.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="about-originals">
        <p className="eyebrow">PETIT.SOT STUDIO · {ru ? "ОРИГИНАЛЬНЫЕ РАБОТЫ" : sk ? "ORIGINÁLNE OBRAZY" : "ORIGINAL PAINTINGS"}</p>
        <p className="about-originals-statement">{ru ? "Оригинальная живопись Ольги Трихлеб." : sk ? "Originálne obrazy Olgy Trikhleb." : "Original paintings by Olga Trikhleb."}</p>
        <div className="about-originals-bottom">
          <span>{ru ? "Независимая художественная студия" : sk ? "Nezávislé umelecké štúdio" : "Independent art studio"}</span>
          <Link className="arrow-link" href={ru ? "/ru/works" : sk ? "/sk/obrazy" : "/works"}>{ru ? "Открыть каталог" : sk ? "Pozrieť kolekciu" : "Explore the collection"} <span>↗</span></Link>
          <Link className="arrow-link" href={ru ? "/ru/commission" : sk ? "/sk/malba-na-objednavku" : "/commission"}>{ru ? "Заказать картину" : sk ? "Objednať obraz" : "Commission a painting"} <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
