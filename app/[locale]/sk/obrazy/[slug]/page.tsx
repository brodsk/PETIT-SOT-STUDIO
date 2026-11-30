import type { Metadata } from "next";
import { getWork } from "../../../../../lib/works";
import StandardArtworkPage from "../../../works/[slug]/page";

const SITE_URL = "https://www.petitsot.com";

function slovakMedium(value: string) {
  const raw = (value || "").toLowerCase();
  const surface = /paper|papier|бумаг/.test(raw) ? "na papieri" : /wood|drevo|дерев/.test(raw) ? "na dreve" : "na plátne";
  if (/oil|масл/.test(raw)) return "Olej " + surface;
  if (/acrylic|акрил/.test(raw)) return "Akryl " + surface;
  if (/watercolou?r|акварел/.test(raw)) return "Akvarel " + surface;
  if (/gouache|гуаш/.test(raw)) return "Gvaš " + surface;
  if (/mixed media|смешан/.test(raw)) return "Kombinovaná technika";
  return value || "Maľba";
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) return {};
  const artworkTitle = work.titleSk || work.titleEn;
  const artworkDescription = work.descriptionSk || `${artworkTitle} je originálne umelecké dielo Olgy Trikhleb.`;
  const title = artworkTitle + " — originálny obraz od Olgy Trikhleb | PETIT.SOT";
  const availability = work.available ? "Dostupný originálny obraz." : work.sold ? "Originálny obraz bol predaný." : "Dielo je súčasťou archívu.";
  const description = artworkDescription + " " + availability + " " + slovakMedium(work.medium) + ", " + work.size + ", " + work.year + ". Pozrite si fotografie a informácie o diele.";
  const canonical = SITE_URL + "/sk/obrazy/" + work.slug;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        sk: canonical,
        en: SITE_URL + "/works/" + work.slug,
        ru: SITE_URL + "/ru/works/" + work.slug,
        "x-default": SITE_URL + "/works/" + work.slug,
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: "PETIT.SOT STUDIO",
      locale: "sk_SK",
      ...(work.imageUrl ? { images: [{ url: work.imageUrl, alt: work.imageAlts.sk[0] }] } : {}),
    },
  };
}

export default async function SlovakArtworkPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  return StandardArtworkPage({ params: Promise.resolve({ locale: "sk", slug }) });
}
