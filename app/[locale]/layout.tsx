import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LanguageSwitcher from "./language-switcher";
import BackToTop from "../components/BackToTop";
import MotionEffects from "../components/MotionEffects";
import styles from "./footer.module.css";

const SITE_URL = "https://www.petitsot.com";

const copy = {
  en: { title: "Olga Trikhleb — Contemporary Artist", description: "Official portfolio of contemporary artist Olga Trikhleb: original paintings, artistic practice and selected available works.", works: "Works", bags: "Bags", prints: "Fine Art Prints", commission: "Commission", journal: "Journal", about: "About", contact: "Contact", artist: "About the artist", studio: "Studio", legalHeading: "Legal", legal: "Legal information", licensing: "Image Licensing", privacy: "Privacy Policy", returns: "Returns & Refunds", terms: "Terms of Sale" },
  ru: { title: "Ольга Трихлеб — художница", description: "Официальный сайт художницы Ольги Трихлеб: оригинальная живопись, авторские картины и доступные работы.", works: "Работы", bags: "Сумки", prints: "Репродукции", commission: "На заказ", journal: "Журнал", about: "О студии", contact: "Контакты", artist: "О художнице", studio: "Студия", legalHeading: "Юридическое", legal: "Юридическая информация", licensing: "Лицензирование изображений", privacy: "Конфиденциальность", returns: "Возвраты и возврат средств", terms: "Условия продажи" },
  sk: { title: "Olga Trikhleb — súčasná výtvarníčka", description: "Oficiálna stránka výtvarníčky Olgy Trikhleb. Objavte originálne obrazy, umeleckú tvorbu a dostupné diela v PETIT.SOT STUDIO.", works: "Diela", bags: "Tašky", prints: "Umelecké reprodukcie", commission: "Na objednávku", journal: "Články", about: "O autorke", contact: "Kontakt", artist: "O autorke", studio: "Štúdio", legalHeading: "Právne", legal: "Právne informácie", licensing: "Licencia k obrázkom", privacy: "Ochrana súkromia", returns: "Vrátenie tovaru a peňazí", terms: "Obchodné podmienky" },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!(locale in copy)) return {};
  const lang = locale as keyof typeof copy;
  const canonical = locale === "en" ? SITE_URL : `${SITE_URL}/${locale}`;
  return {
    title: copy[lang].title,
    description: copy[lang].description,
    alternates: { canonical, languages: { en: SITE_URL, ru: `${SITE_URL}/ru`, sk: `${SITE_URL}/sk`, "x-default": SITE_URL } },
    openGraph: { title: copy[lang].title, description: copy[lang].description, url: canonical, locale: locale === "ru" ? "ru_RU" : locale === "sk" ? "sk_SK" : "en_GB" },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(locale in copy)) notFound();
  const lang = locale as keyof typeof copy;
  const t = copy[lang];
  const p = locale === "en" ? "" : `/${locale}`;
  return (
    <div data-locale={locale} lang={locale}>
      <header className="site-header">
        <div className="site-header-top">
          <Link href={locale === "en" ? "/" : `/${locale}`} className="wordmark">
            PETIT.SOT <span className="wordmark-divider">|</span> <span>STUDIO</span>
          </Link>
          <LanguageSwitcher locale={locale} />
        </div>
        <nav>
          <Link href={locale === "sk" ? "/sk/obrazy" : `${p}/works`}>{t.works}</Link>
          <Link href={`${p}/prints`}>{t.prints}</Link>
          <Link href={locale === "sk" ? "/sk/malba-na-objednavku" : `${p}/commission`}>{t.commission}</Link>
          <Link href={`${p}/journal`}>{t.journal}</Link>
          <Link href={`${p}/about`}>{t.about}</Link>
          <Link href={`${p}/contact`}>{t.contact}</Link>
        </nav>
      </header>
      {children}
      <MotionEffects />
      <BackToTop />
      <footer className={styles.footer}>
        <div className={styles.brand}>
          <p className={styles.wordmark}>PETIT.SOT <span className={styles.wordmarkDivider}>|</span> STUDIO</p>
          <a className={styles.email} href="mailto:manager@petitsot.com">manager@petitsot.com</a>
        </div>
        <nav aria-label={t.studio} className={`${styles.column} ${styles.studioColumn}`}>
          <h2 className={styles.heading}>{t.studio}</h2>
          <Link className={styles.link} href={`${p}/about`}>{t.artist}</Link>
          <a className={styles.link} href="https://www.instagram.com/petit.sot.studio" target="_blank" rel="noreferrer">Instagram ↗</a>
        </nav>
        <nav aria-label={t.legal} className={`${styles.column} ${styles.legalColumn}`}>
          <h2 className={styles.heading}>{t.legalHeading}</h2>
          <Link className={styles.link} href={locale === "sk" ? "/sk/image-licensing" : "/image-licensing"}>{t.licensing}</Link>
          <Link className={styles.link} href={locale === "sk" ? "/sk/privacy-policy" : "/privacy-policy"}>{t.privacy}</Link>
          <Link className={styles.link} href={locale === "en" ? "/return-policy" : `/${locale}/return-policy`}>{t.returns}</Link>
          <Link className={styles.link} href={locale === "en" ? "/terms-of-sale" : `/${locale}/terms-of-sale`}>{t.terms}</Link>
        </nav>
        <p className={styles.copyright}>© {new Date().getFullYear()} PETIT.SOT STUDIO</p>
      </footer>
    </div>
  );
}
