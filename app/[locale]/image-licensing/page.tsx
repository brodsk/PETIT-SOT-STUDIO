import type { Metadata } from "next";
import { notFound } from "next/navigation";

const SITE_URL = "https://www.petitsot.com";
const pages = {
  en: { title:"Image Licensing & Copyright", updated:"Last updated: 19 October 2026", description:"Copyright and image licensing information for artwork and photographs published by Olga Trikhleb and PETIT.SOT STUDIO.", sections:[
    ["Copyright","Paintings presented on petitsot.com are attributed to artist Olga Trikhleb unless stated otherwise. Artwork, photographs and website text may be protected by copyright and may have different rights holders. PETIT.SOT STUDIO does not claim ownership of third-party material."],
    ["Buying an original painting","Buying a physical painting does not, by itself, transfer copyright or grant permission to reproduce, publish or commercially use its image. Any separate licence or transfer of rights must be agreed with the relevant rights holder."],
    ["Using and sharing images","You may link to a public page on this website. Re-uploading, reproducing or commercially using an artwork image generally requires permission unless applicable law says otherwise. This notice does not limit any exceptions or rights provided by law."],
    ["Permission and copyright concerns","For licensing requests or to report a suspected infringement or incorrect credit, email"]
  ], tail:"Include the artwork title or page URL, your intended use or concern, and contact details. Permission is granted only when confirmed by the relevant rights holder." },
  ru: { title:"Лицензирование изображений и авторские права", updated:"Последнее обновление: 19 октября 2026 года", description:"Информация об авторских правах и лицензировании произведений искусства и фотографий, опубликованных Ольгой Трихлеб и PETIT.SOT STUDIO.", sections:[
    ["Авторские права","Картины, представленные на сайте petitsot.com, считаются работами художницы Ольги Трихлеб, если не указано иное. Произведения искусства, фотографии и тексты сайта могут охраняться авторским правом, при этом правообладатели у них могут быть разными. PETIT.SOT STUDIO не заявляет прав собственности на материалы третьих лиц."],
    ["Покупка оригинальной картины","Покупка физического оригинала картины сама по себе не передаёт авторские права и не даёт разрешения воспроизводить, публиковать или использовать изображение в коммерческих целях. Любая отдельная лицензия или передача прав должна быть согласована с соответствующим правообладателем."],
    ["Использование и распространение изображений","Вы можете размещать ссылку на общедоступную страницу этого сайта. Повторная загрузка, воспроизведение или коммерческое использование изображения произведения искусства, как правило, требует разрешения, если применимое законодательство не предусматривает иное. Это уведомление не ограничивает предусмотренные законом исключения и права."],
    ["Запрос разрешения и вопросы авторских прав","По вопросам лицензирования, а также для сообщения о предполагаемом нарушении авторских прав или неверном указании автора напишите на адрес"]
  ], tail:"Укажите название произведения или URL страницы, предполагаемый способ использования либо суть обращения и свои контактные данные. Разрешение считается предоставленным только после подтверждения соответствующим правообладателем." },
  sk: { title:"Licencia k obrázkom a autorské práva", updated:"Aktualizované: 19. októbra 2026", description:"Informácie o autorských právach a používaní obrazov a fotografií zverejnených Olgou Trikhleb a PETIT.SOT STUDIO.", sections:[
    ["Autorské práva","Obrazy prezentované na stránke petitsot.com sú pripísané výtvarníčke Olge Trikhleb, pokiaľ nie je uvedené inak. Obrazy, fotografie a texty webovej stránky môžu byť chránené autorským právom a ich nositelia práv sa môžu líšiť. PETIT.SOT STUDIO si nenárokuje vlastníctvo materiálov tretích strán."],
    ["Kúpa originálneho obrazu","Kúpou fyzického obrazu sa automaticky neprevádzajú autorské práva ani nevzniká oprávnenie obraz rozmnožovať, zverejňovať alebo komerčne používať jeho reprodukciu. Akákoľvek samostatná licencia alebo prevod práv musí byť dohodnutý s príslušným nositeľom práv."],
    ["Používanie a zdieľanie obrázkov","Môžete zdieľať odkaz na verejnú stránku tohto webu. Opätovné nahrávanie, rozmnožovanie alebo komerčné používanie obrázka umeleckého diela spravidla vyžaduje povolenie, pokiaľ príslušné právne predpisy neustanovujú inak. Toto vyhlásenie neobmedzuje zákonné výnimky ani práva priznané zákonom."],
    ["Žiadosť o povolenie a podnet týkajúci sa autorských práv","V prípade žiadosti o licenciu alebo oznámenia podozrenia na porušenie práv či nesprávne uvedenie autora napíšte na"]
  ], tail:"Uveďte názov diela alebo URL stránky, zamýšľaný spôsob použitia alebo opis problému a svoje kontaktné údaje. Povolenie sa považuje za udelené až po potvrdení príslušným nositeľom práv." }
} as const;
type Locale = keyof typeof pages;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!(locale in pages)) return {};
  const lang = locale as Locale;
  const canonical = lang === "en" ? `${SITE_URL}/image-licensing` : `${SITE_URL}/${lang}/image-licensing`;
  return { title:`${pages[lang].title} | PETIT.SOT STUDIO`, description:pages[lang].description,
    alternates:{ canonical, languages:{ en:`${SITE_URL}/image-licensing`, ru:`${SITE_URL}/ru/image-licensing`, sk:`${SITE_URL}/sk/image-licensing` } },
    robots:{ index:true, follow:true } };
}

export default async function ImageLicensingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(locale in pages)) notFound();
  const lang = locale as Locale;
  const page = pages[lang];
  return <main lang={lang} style={{ width:"100%", maxWidth:"800px", boxSizing:"border-box", margin:"0 auto", padding:"clamp(36px, 6vw, 64px) clamp(18px, 4.5vw, 32px) 80px", color:"#171717" }}>
    <p style={{ margin:"0 0 12px", fontSize:"11px", letterSpacing:"0.16em", textTransform:"uppercase", color:"#777" }}>PETIT.SOT STUDIO</p>
    <h1 style={{ margin:"0 0 20px", fontFamily:'Georgia, "Times New Roman", serif', fontStyle:"italic", fontWeight:400, fontSize:"clamp(32px, 7.5vw, 58px)", lineHeight:1.06, letterSpacing:"-0.04em", overflowWrap:"break-word" }}>{page.title}</h1>
    <p style={{ margin:"0 0 42px", fontSize:"13px", lineHeight:1.5, color:"#777" }}>{page.updated}</p>
    <div style={{ display:"grid", gap:"30px", fontSize:"15px", lineHeight:1.75 }}>
      {page.sections.map(([heading, paragraph], index) => <section key={heading} style={{ minWidth:0 }}>
        <h2 style={{ margin:"0 0 12px", fontFamily:'Georgia, "Times New Roman", serif', fontStyle:"italic", fontWeight:400, fontSize:"clamp(22px, 5vw, 30px)", lineHeight:1.2, letterSpacing:"-0.025em" }}>{heading}</h2>
        <p style={{ margin:0, textAlign:"justify", textAlignLast:"left", overflowWrap:"break-word", hyphens:"auto" }}>
          {paragraph}{index === 3 && <> <a style={{ textDecoration:"underline", textUnderlineOffset:"3px" }} href="mailto:manager@petitsot.com">manager@petitsot.com</a>. {page.tail}</>}
        </p>
      </section>)}
    </div>
  </main>;
}