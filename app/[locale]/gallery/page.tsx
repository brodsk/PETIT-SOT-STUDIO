import type { Metadata } from "next";
import Link from "next/link";
import { getWorks, localizeMedium } from "../../../lib/works";
import GalleryWall, { type GalleryWork } from "./GalleryWall";
import styles from "./gallery.module.css";

const SITE_URL = "https://www.petitsot.com";

const TEXT = {
  en: {
    title: "Gallery | PETIT.SOT STUDIO — Olga Trikhleb",
    description:
      "Walk the 3D gallery of PETIT.SOT STUDIO: original oil paintings by Olga Trikhleb from Trenčín, Slovakia. Scroll to move along the wall, open a painting for details.",
    eyebrow: "PETIT.SOT STUDIO · Olga Trikhleb · Trenčín",
    heading: "Gallery",
    scrollHint: "Scroll or drag to explore",
    caption: "Original paintings by Olga Trikhleb",
    clickHint: "Click a painting to look closer",
    focusHint: "Click the painting to open it",
    focusStepBack: "Scroll or Esc to step back",
    viewDetails: "View painting details",
    allWorks: "View all works",
    listHeading: "All paintings",
    listText: "Original oil, acrylic and watercolour paintings from Trenčín.",
    explore3d: "Explore in 3D",
    gallery: "Gallery",
    list: "List",
    works: "Works",
    about: "About",
    search: "Search",
    searchPlaceholder: "Search by title…",
    noResults: "No matching paintings.",
    fromCollection: "PETIT.SOT STUDIO",
    sold: "Sold",
    available: "Available",
    open: "Open",
    empty: "The gallery wall is being rehung. The paintings themselves are in the catalogue.",
    emptyLink: "View the paintings",
  },
  ru: {
    title: "Галерея | PETIT.SOT STUDIO — Ольга Трихлеб",
    description:
      "Пройдитесь по 3D-галерее PETIT.SOT STUDIO: оригинальные картины маслом Ольги Трихлеб из Тренчина. Листайте, чтобы идти вдоль стены, откройте картину для деталей.",
    eyebrow: "PETIT.SOT STUDIO · Ольга Трихлеб · Тренчин",
    heading: "Галерея",
    scrollHint: "Листайте или тяните, чтобы пройти",
    caption: "Оригинальные картины Ольги Трихлеб",
    clickHint: "Нажмите на картину, чтобы рассмотреть",
    focusHint: "Нажмите на картину, чтобы открыть",
    focusStepBack: "Скролл или Esc — шаг назад",
    viewDetails: "Смотреть картину",
    allWorks: "Все работы",
    listHeading: "Все картины",
    listText: "Оригинальные картины маслом, акрилом и акварелью из Тренчина.",
    explore3d: "Смотреть в 3D",
    gallery: "Галерея",
    list: "Список",
    works: "Работы",
    about: "О студии",
    search: "Поиск",
    searchPlaceholder: "Поиск по названию…",
    noResults: "Таких картин нет.",
    fromCollection: "PETIT.SOT STUDIO",
    sold: "Продана",
    available: "В продаже",
    open: "Открыть",
    empty: "Стену галереи сейчас перевешивают. Сами картины — в каталоге.",
    emptyLink: "Смотреть картины",
  },
  sk: {
    title: "Galéria | PETIT.SOT STUDIO — Olga Trikhleb",
    description:
      "Prejdite sa 3D galériou PETIT.SOT STUDIO: originálne olejomaľby Olgy Trikhleb z Trenčína. Posúvajte sa pozdĺž steny a otvorte obraz pre detaily.",
    eyebrow: "PETIT.SOT STUDIO · Olga Trikhleb · Trenčín",
    heading: "Galéria",
    scrollHint: "Posúvajte alebo ťahajte galériou",
    caption: "Originálne obrazy Olgy Trikhleb",
    clickHint: "Kliknite na obraz pre detail",
    focusHint: "Kliknite na obraz a otvorte ho",
    focusStepBack: "Posun alebo Esc — krok späť",
    viewDetails: "Zobraziť obraz",
    allWorks: "Všetky diela",
    listHeading: "Všetky obrazy",
    listText: "Originálne olejomaľby, akryly a akvarely z Trenčína.",
    explore3d: "Prezrieť v 3D",
    gallery: "Galéria",
    list: "Zoznam",
    works: "Diela",
    about: "O autorke",
    search: "Hľadať",
    searchPlaceholder: "Hľadať podľa názvu…",
    noResults: "Žiadne zodpovedajúce obrazy.",
    fromCollection: "PETIT.SOT STUDIO",
    sold: "Predané",
    available: "Dostupné",
    open: "Otvoriť",
    empty: "Stenu galérie práve prevešiavame. Samotné obrazy sú v katalógu.",
    emptyLink: "Pozrieť obrazy",
  },
} as const;

type Locale = keyof typeof TEXT;

function pickLocale(locale: string): Locale {
  return locale === "ru" || locale === "sk" ? locale : "en";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = pickLocale(raw);
  const text = TEXT[locale];
  const canonical = `${SITE_URL}${locale === "en" ? "" : `/${locale}`}/gallery`;
  const works = await getWorks();
  const preview = works.find((work) => work.imageUrl);

  return {
    title: text.title,
    description: text.description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/gallery`,
        ru: `${SITE_URL}/ru/gallery`,
        sk: `${SITE_URL}/sk/gallery`,
        "x-default": `${SITE_URL}/gallery`,
      },
    },
    openGraph: {
      type: "website",
      title: text.title,
      description: text.description,
      url: canonical,
      siteName: "PETIT.SOT STUDIO",
      locale: locale === "ru" ? "ru_RU" : locale === "sk" ? "sk_SK" : "en_GB",
      ...(preview?.imageUrl
        ? { images: [{ url: preview.imageUrl, alt: preview.imageAlts[locale][0] }] }
        : {}),
    },
    twitter: {
      card: preview?.imageUrl ? "summary_large_image" : "summary",
      title: text.title,
      description: text.description,
      ...(preview?.imageUrl ? { images: [preview.imageUrl] } : {}),
    },
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = pickLocale(raw);
  const text = TEXT[locale];

  const works = (await getWorks()).filter(
    (work) => (work.available || work.sold) && work.imageUrl,
  );

  const galleryWorks: GalleryWork[] = works.map((work) => ({
    slug: work.slug,
    title:
      locale === "ru" ? work.titleRu : locale === "sk" ? work.titleSk : work.titleEn,
    year: work.year,
    medium: localizeMedium(work.medium, locale),
    size: work.size,
    sold: work.sold,
    available: work.available,
    imageUrl: work.imageUrl as string,
    alt: work.imageAlts[locale][0],
    href:
      locale === "sk"
        ? `/sk/obrazy/${work.slug}`
        : `${locale === "ru" ? "/ru" : ""}/works/${work.slug}`,
    aspect:
      work.widthCm && work.heightCm
        ? Math.min(1.6, Math.max(0.55, work.widthCm / work.heightCm))
        : 0.8,
    widthCm: work.widthCm,
    heightCm: work.heightCm,
    // Angel is painted on a round canvas (30 × 30 cm diameter).
    round: work.slug === "angel",
  }));

  if (galleryWorks.length === 0) {
    return (
      <section className={styles.empty}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h1 className={styles.emptyTitle}>{text.heading}</h1>
        <p>{text.empty}</p>
        <Link className="arrow-link" href={locale === "sk" ? "/sk/obrazy" : "/works"}>
          {text.emptyLink} <span>↗</span>
        </Link>
      </section>
    );
  }

  return (
    <GalleryWall
      works={galleryWorks}
      labels={{
        eyebrow: text.eyebrow,
        heading: text.heading,
        caption: `${text.caption} · ${galleryWorks.length}`,
        scrollHint: text.scrollHint,
        clickHint: text.clickHint,
        focusHint: text.focusHint,
        focusStepBack: text.focusStepBack,
        sold: text.sold,
        available: text.available,
        open: text.open,
        viewDetails: text.viewDetails,
        allWorks: text.allWorks,
        listHeading: text.listHeading,
        listText: text.listText,
        explore3d: text.explore3d,
        gallery: text.gallery,
        list: text.list,
        works: text.works,
        about: text.about,
        search: text.search,
        searchPlaceholder: text.searchPlaceholder,
        noResults: text.noResults,
        fromCollection: text.fromCollection,
        homeHref: locale === "en" ? "/" : `/${locale}`,
        worksHref: locale === "sk" ? "/sk/obrazy" : `${locale === "ru" ? "/ru" : ""}/works`,
        aboutHref: `${locale === "en" ? "" : `/${locale}`}/about`,
      }}
    />
  );
}
