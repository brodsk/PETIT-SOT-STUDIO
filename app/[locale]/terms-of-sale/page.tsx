import type { Metadata } from "next";
import { notFound } from "next/navigation";

const SITE_URL = "https://www.petitsot.com";

const content = {
  en: {
    title: "Terms of Sale",
    updated: "Last updated: 27 December 2026",
    description: "Terms of sale for original paintings by Olga Trikhleb from PETIT.SOT STUDIO, Trenčín, Slovakia.",
    sections: [
      { title: "1. Seller", paragraphs: ["PETIT.SOT STUDIO, Trenčín, Slovakia. Original paintings by Olga Trikhleb. Contact: manager@petitsot.com."] },
      { title: "2. Prices and payment", paragraphs: ["Prices are shown in euros and include delivery unless stated otherwise. Payment is made through PayPal or through the marketplace where the work is listed, such as Etsy or SAShE.sk."] },
      { title: "3. Delivery", paragraphs: ["Works are dispatched from Trenčín within 2–3 business days after payment. Delivery within the European Union takes up to 14 days, worldwide up to 30 days."] },
      { title: "4. Originals and copyright", paragraphs: ["Each work is a one-of-a-kind original. Buying a painting does not transfer copyright or reproduction rights; those remain with the artist unless agreed in writing."] },
      { title: "5. Returns", paragraphs: ["Returns and refunds are described in our Returns & Refunds policy. Mandatory consumer rights under applicable law remain unaffected."] },
      { title: "6. Contact", paragraphs: ["Questions about a purchase:"] }
    ],
    contact: "manager@petitsot.com"
  },
  ru: {
    title: "Условия продажи",
    updated: "Последнее обновление: 27 декабря 2026 года",
    description: "Условия продажи оригинальных картин Ольги Трихлеб, PETIT.SOT STUDIO, Тренчин, Словакия.",
    sections: [
      { title: "1. Продавец", paragraphs: ["PETIT.SOT STUDIO, Тренчин, Словакия. Оригинальные картины Ольги Трихлеб. Контакт: manager@petitsot.com."] },
      { title: "2. Цены и оплата", paragraphs: ["Цены указаны в евро и включают доставку, если не указано иное. Оплата через PayPal или через площадку, где размещена работа, например Etsy или SAShE.sk."] },
      { title: "3. Доставка", paragraphs: ["Работы отправляются из Тренчина в течение 2–3 рабочих дней после оплаты. Доставка по Европейскому союзу до 14 дней, по миру до 30 дней."] },
      { title: "4. Оригиналы и авторское право", paragraphs: ["Каждая работа — оригинал в единственном экземпляре. Покупка картины не передаёт авторское право и права на воспроизведение; они остаются у художницы, если иное не согласовано письменно."] },
      { title: "5. Возвраты", paragraphs: ["Возвраты и возмещение описаны в политике возврата. Обязательные права потребителей по применимому закону сохраняются."] },
      { title: "6. Контакты", paragraphs: ["Вопросы о покупке:"] }
    ],
    contact: "manager@petitsot.com"
  },
  sk: {
    title: "Obchodné podmienky",
    updated: "Aktualizované: 27. decembra 2026",
    description: "Obchodné podmienky predaja originálnych obrazov Olgy Trikhleb, PETIT.SOT STUDIO, Trenčín.",
    sections: [
      { title: "1. Predávajúci", paragraphs: ["PETIT.SOT STUDIO, Trenčín, Slovensko. Originálne obrazy Olgy Trikhleb. Kontakt: manager@petitsot.com."] },
      { title: "2. Ceny a platba", paragraphs: ["Ceny sú uvedené v eurách a zahŕňajú doručenie, pokiaľ nie je uvedené inak. Platba cez PayPal alebo cez trhovisko, kde je dielo uvedené, napríklad Etsy alebo SAShE.sk."] },
      { title: "3. Doručenie", paragraphs: ["Diela odosielame z Trenčína do 2–3 pracovných dní po platbe. Doručenie v Európskej únii do 14 dní, celosvetovo do 30 dní."] },
      { title: "4. Originály a autorské právo", paragraphs: ["Každé dielo je jedinečný originál. Kúpou obrazu sa neprevádza autorské právo ani práva na rozmnožovanie; zostávajú umelkyni, pokiaľ nie je písomne dohodnuté inak."] },
      { title: "5. Vrátenie", paragraphs: ["Vrátenie tovaru a peňazí upravujú naše podmienky vrátenia. Povinné práva spotrebiteľa podľa platných predpisov zostávajú nedotknuté."] },
      { title: "6. Kontakt", paragraphs: ["Otázky k nákupu:"] }
    ],
    contact: "manager@petitsot.com"
  }
} as const;

type Locale = keyof typeof content;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!(locale in content)) return {};
  const lang = locale as Locale;
  const canonical = lang === "en" ? `${SITE_URL}/terms-of-sale` : `${SITE_URL}/${lang}/terms-of-sale`;
  return {
    title: `${content[lang].title} | PETIT.SOT STUDIO`,
    description: content[lang].description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/terms-of-sale`,
        ru: `${SITE_URL}/ru/terms-of-sale`,
        sk: `${SITE_URL}/sk/terms-of-sale`,
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function TermsOfSalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(locale in content)) notFound();
  const lang = locale as Locale;
  const page = content[lang];

  return (
    <main
      lang={lang}
      style={{
        width: "100%",
        maxWidth: "800px",
        boxSizing: "border-box",
        margin: "0 auto",
        padding: "clamp(36px, 6vw, 64px) clamp(18px, 4.5vw, 32px) 80px",
        color: "#171717",
      }}
    >
      <p style={{ margin: "0 0 12px", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#777" }}>
        PETIT.SOT STUDIO
      </p>
      <h1
        style={{
          margin: "0 0 20px",
          fontFamily: 'var(--font-serif),Georgia,serif',
          fontStyle: "italic",
          fontWeight: 400,
          fontSize: "clamp(32px, 7.5vw, 58px)",
          lineHeight: 1.06,
          letterSpacing: "-0.04em",
          overflowWrap: "break-word",
        }}
      >
        {page.title}
      </h1>
      <p style={{ margin: "0 0 42px", fontSize: "13px", lineHeight: 1.5, color: "#777" }}>
        {page.updated}
      </p>
      <div style={{ display: "grid", gap: "30px", fontSize: "15px", lineHeight: 1.75 }}>
        {page.sections.map((section) => (
          <section key={section.title} style={{ minWidth: 0 }}>
            <h2
              style={{
                margin: "0 0 12px",
                fontFamily: 'var(--font-serif),Georgia,serif',
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "clamp(22px, 5vw, 30px)",
                lineHeight: 1.2,
                letterSpacing: "-0.025em",
              }}
            >
              {section.title}
            </h2>
            <div style={{ display: "grid", gap: "14px" }}>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    margin: 0,
                    textAlign: "justify",
                    textAlignLast: "left",
                    overflowWrap: "break-word",
                    hyphens: "auto",
                  }}
                >
                  {paragraph}
                  {section.title.startsWith("6.") && index === 0 && (
                    <> <a style={{ textDecoration: "underline", textUnderlineOffset: "3px" }} href={`mailto:${page.contact}`}>{page.contact}</a>.</>
                  )}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
