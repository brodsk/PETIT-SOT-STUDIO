import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { safeJsonLd } from "../../../lib/json-ld";
import styles from "./about.module.css";

const SITE_URL = "https://www.petitsot.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ru = locale === "ru";
  const sk = locale === "sk";
  const title = ru ? "Ольга Трихлеб — современная художница, авторская живопись" : sk ? "Olga Trikhleb — súčasná výtvarníčka a autorka originálnych obrazov" : "Olga Trikhleb — Contemporary Artist & Original Painter";
  const description = ru
    ? "Ольга Трихлеб — современная художница и автор оригинальной живописи PETIT.SOT STUDIO. Биография, художественная практика, пейзажи, городские сюжеты и картины, доступные для покупки онлайн."
    : sk ? "Spoznajte súčasnú výtvarníčku Olgu Trikhleb, autorku originálnych obrazov PETIT.SOT STUDIO. Objavte jej umeleckú tvorbu, krajinky, mestské motívy a originálne diela dostupné na zakúpenie. Pôsobí na Slovensku." : "Meet contemporary artist Olga Trikhleb, creator of one-of-a-kind original paintings at PETIT.SOT STUDIO. Explore her artistic practice, landscape and city paintings, and original artwork available to collect online. Based in Slovakia, open to enquiries worldwide.";
  const canonical = `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}/about`;
  return {
    title, description,
    alternates: { canonical, languages: { en: `${SITE_URL}/about`, ru: `${SITE_URL}/ru/about`, sk: `${SITE_URL}/sk/about`, "x-default": `${SITE_URL}/about` } },
    openGraph: { title, description, url: canonical, images: [{ url: "/IMG_20261025_113638_516.jpg", alt: "Olga Trikhleb, artist behind PETIT.SOT" }] },
  };
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const ru = locale === "ru";
  const sk = locale === "sk";
  const pageUrl = `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}/about`;
  const artistSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#profile`,
    url: pageUrl,
    name: ru ? "Ольга Трихлеб — художница из Тренчина" : sk ? "Olga Trikhleb — výtvarníčka z Trenčína" : "Olga Trikhleb — Artist in Trenčín",
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#artist`,
      name: "Olga Trikhleb",
      url: `${SITE_URL}/about`,
      jobTitle: ru ? "Художница" : sk ? "Výtvarníčka" : "Visual artist",
      homeLocation: { "@type": "City", name: "Trenčín", containedInPlace: { "@type": "Country", name: "Slovakia" } },
      worksFor: { "@id": `${SITE_URL}/#studio` },
      sameAs: ["https://www.instagram.com/petit.sot.studio"],
      knowsAbout: ["Painting", "Contemporary art", "Oil painting", "Acrylic painting", "Watercolor painting", "Landscape painting"],
    },
  };
  return (
    <main className={`text-page about-page ${styles.presentation}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(artistSchema) }} />
      <section className="about-hero">
        <p className="eyebrow">{ru ? "Художница · Авторская живопись" : sk ? "Výtvarníčka · Originálna maľba" : "Artist · Original paintings"}</p>
        <h1>{ru ? <>Ольга<br /><i>Трихлеб.</i></> : <>Olga<br /><i>Trikhleb.</i></>}</h1>
        <div className="about-lead">
          <span className="about-index">PETIT.SOT / 01</span>
          <p>{ru
            ? "Я создаю картины, в которых важны настроение, цвет и тихая выразительность повседневных моментов. Для меня живопись — способ остановиться и внимательнее посмотреть на мир вокруг."
            : sk ? "Venujem sa maľbe, v ktorej zohrávajú dôležitú úlohu atmosféra, farby a tichá poézia každodenných okamihov. Maľovanie je pre mňa spôsob, ako sa na chvíľu zastaviť a pozrieť sa na svet okolo seba pozornejšie." : "I make paintings shaped by atmosphere, colour and the quiet poetry of everyday moments. For me, painting is a way to pause and look a little closer at the world around us."}</p>
        </div>
      </section>

      <nav className={styles.chapters} aria-label="Chapters">
        <a href="#artist"><b>01</b>{ru ? "Мой путь" : sk ? "Moja cesta" : "The artist"}</a>
        <a href="#education"><b>02</b>{ru ? "Образование" : sk ? "Vzdelanie" : "Education"}</a>
        <a href="#practice"><b>03</b>{ru ? "Практика" : sk ? "Tvorba" : "The practice"}</a>
        <a href="#studio"><b>04</b>{ru ? "Студия" : sk ? "Ateliér" : "The studio"}</a>
      </nav>
      <section className="about-portrait" aria-label={ru ? "О художнице" : sk ? "Portrét výtvarníčky" : "Portrait of the artist"}>
        <div className="about-portrait-image">
          <Image src="/IMG_20261025_113638_516.jpg" alt={ru ? "Ольга Трихлеб на пленэре с кистью и альбомом" : sk ? "Olga Trikhleb v prírode so štetcom a skicárom" : "Olga Trikhleb outdoors with a paintbrush and sketchbook"} fill priority sizes="(max-width: 700px) 100vw, 58vw" />
        </div>
        <div className="about-portrait-caption">
          <span>{ru ? "Ольга Трихлеб" : "Olga Trikhleb"}</span>
          <span>{ru ? "Художница · PETIT.SOT" : sk ? "Výtvarníčka · PETIT.SOT" : "Artist · PETIT.SOT"}</span>
        </div>
      </section>

      <div className={styles.timeline}>
        <div><strong>2013–2017</strong><span>{ru ? "Художественная школа · Северодонецк" : sk ? "Umelecká škola · Severodoneck" : "Art school · Sievierodonetsk"}</span></div>
        <div><strong>2023</strong><span>{ru ? "Бакалавр архитектуры и строительства" : sk ? "Bakalár architektúry a stavebníctva" : "Bachelor of Architecture and Construction"}</span></div>
        <div><strong>2026</strong><span>Art Explora Academy · Sorbonne University</span></div>
        <div><strong>2026</strong><span>UNESCO Open Learning</span></div>
        <div><strong>2026</strong><span>ITCILO · ILO</span></div>
        <div><strong>Trenčín</strong><span>PETIT.SOT STUDIO · Slovensko</span></div>
      </div>
      <section id="artist" className={`about-section ${styles.slide}`}>
        <div className="about-section-label"><span>01</span><span>{ru ? "Мой путь" : sk ? "Moja cesta" : "The artist"}</span></div>
        <div className="about-section-copy">
          <h2>{ru ? "Живопись как способ смотреть внимательнее." : sk ? "Maľba ako spôsob vnímať svet pozornejšie." : "A way of looking closer."}</h2>
          <p>{ru
            ? "Мой художественный путь начался с обучения искусству. Этот опыт стал основой моего визуального языка и интереса к тому, как настроение рождается из композиции, цвета и фактуры."
            : sk ? "Moja umelecká cesta sa začala štúdiom výtvarného umenia. Táto skúsenosť formovala môj vizuálny jazyk a záujem o to, ako nálada vzniká prostredníctvom kompozície, farieb a textúry." : "My artistic path began with art studies. That experience helped shape my visual language and my interest in how mood emerges through composition, colour and texture."}</p>
          <p>{ru
            ? "Сегодня я продолжаю развивать собственную художественную практику. В каждой работе мне важно не только то, что изображено, но и чувство, которое картина оставляет зрителю."
            : sk ? "Dnes ďalej rozvíjam vlastnú umeleckú tvorbu. V každom obraze mi záleží nielen na tom, čo zobrazuje, ale aj na pocite, ktorý v divákovi zanechá." : "Today, I continue to develop my own practice. In every painting, I care not only about what is depicted, but also about the feeling the work leaves with the viewer."}</p>
          <p>{ru
            ? "Я независимая художница из Тренчина, Словакия. Моя студия PETIT.SOT STUDIO представляет авторскую живопись и участвует в современной художественной жизни города."
            : sk ? "Som nezávislá výtvarníčka pôsobiaca v Trenčíne na Slovensku. Prostredníctvom PETIT.SOT STUDIO predstavujem originálne obrazy a zapájam sa do súčasného umeleckého života mesta." : "I am an independent visual artist based in Trenčín, Slovakia. Through PETIT.SOT STUDIO, I present original paintings and take part in the city’s contemporary art life."}</p>
        </div>
      </section>

      <section id="education" className={`about-section about-section-education ${styles.slide}`}>
        <div className="about-section-label"><span>02</span><span>{ru ? "Образование" : sk ? "Vzdelanie" : "Education"}</span></div>
        <div className="about-section-copy">
          <h2>{ru ? "Фундамент для творческого взгляда." : sk ? "Základy tvorivého pohľadu." : "A foundation for a creative perspective."}</h2>
          <p>{ru
            ? "В 2013–2017 годах я училась в художественной школе в Северодонецке, где получила первые системные знания в искусстве и развила интерес к цвету, композиции и визуальному выражению. В 2014–2016 годах я также училась в детской школе изобразительного искусства в Светлогорске, Беларусь."
            : sk ? "V rokoch 2013 – 2017 som študovala na umeleckej škole v Severodonecku, kde som získala základy výtvarného umenia a rozvíjala záujem o farby, kompozíciu a vizuálne vyjadrenie. V rokoch 2014 – 2016 som študovala aj na detskej škole výtvarného umenia vo Svetlogorsku v Bielorusku." : "From 2013 to 2017, I studied at an art school in Sievierodonetsk, where I built my early understanding of art and developed an interest in colour, composition and visual expression. In 2014–2016, I also studied at the children’s art school in Svetlogorsk, Belarus."}</p>
          <p>{ru
            ? "В 2023 году я получила степень бакалавра по направлению «Архитектура и строительство» в Харьковском национальном университете городского хозяйства имени А. Н. Бекетова. Моя образовательная программа — «Архитектура и градостроительство»."
            : sk ? "V roku 2023 som získala bakalársky titul v odbore architektúra a stavebníctvo na Charkovskej národnej univerzite mestského hospodárstva O. M. Beketova. Študijný program bol zameraný na architektúru a urbanizmus." : "In 2023, I earned a Bachelor's degree in Architecture and Construction from O. M. Beketov National University of Urban Economy in Kharkiv, completing the programme in Architecture and Town Planning."}</p>
          <p>{ru
            ? "В декабре 2026 года я завершила программу истории искусства Art Explora Academy и получила сертификат, валидированный Сорбонной (Sorbonne University). Программа объединяет одиннадцать курсов — от искусства Древнего Египта, Греции и Рима до Ренессанса, модернизма и современного искусства."
            : sk ? "V decembri 2026 som absolvovala program dejín umenia Art Explora Academy a získala certifikát validovaný Sorbonnou (Sorbonne University). Program tvorí jedenásť kurzov — od umenia starovekého Egypta, Grécka a Ríma cez renesanciu a modernizmus až po súčasné umenie." : "In December 2026, I completed the Art Explora Academy art history programme and was awarded a certificate validated by Sorbonne University. The programme brings together eleven courses, from the art of ancient Egypt, Greece and Rome to the Renaissance, modernism and contemporary art."}</p>
          <figure className={styles.certificate}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/olga-trikhleb-art-explora-certificate.svg" alt={ru ? "Сертификат Ольги Трихлеб Art Explora Academy, валидированный Сорбонной, 25 декабря 2026 года" : sk ? "Certifikát Olgy Trikhleb z Art Explora Academy validovaný Sorbonnou, 25. decembra 2026" : "Olga Trikhleb's Art Explora Academy certificate validated by Sorbonne University, 25 December 2026"} width={921} height={624} loading="lazy" />
            <figcaption>
              <span>Art Explora Academy · Sorbonne University</span>
              <span>{ru ? "Сертификат · 25 декабря 2026" : sk ? "Certifikát · 25. decembra 2026" : "Certificate · 25 December 2026"}</span>
            </figcaption>
          </figure>
          <p style={{ marginTop: 42 }}>{ru
            ? "В декабре 2026 года я также завершила курс UNESCO Open Learning «Preventing Illicit Trafficking of Cultural Property» о предотвращении незаконного оборота культурных ценностей и получила именной Certificate of Completion, выданный через UNESCO Open Learning 26 декабря 2026 года, завершив курс с результатом 98%."
            : sk ? "V decembri 2026 som tiež absolvovala kurz UNESCO Open Learning „Preventing Illicit Trafficking of Cultural Property“ o prevencii nezákonného obchodovania s kultúrnymi hodnotami a získala Certificate of Completion na svoje meno, vydaný prostredníctvom UNESCO Open Learning 26. decembra 2026, pričom kurz som ukončila s výsledkom 98 %." : "In December 2026, I also completed the UNESCO Open Learning course “Preventing Illicit Trafficking of Cultural Property” and was awarded a Certificate of Completion issued through UNESCO Open Learning on 26 December 2026, finishing the course with a grade of 98%."}</p>
          <figure className={styles.certificate}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/olga-trikhleb-unesco-certificate.svg" alt={ru ? "Certificate of Completion Ольги Трихлеб, выданный через UNESCO Open Learning за курс о предотвращении незаконного оборота культурных ценностей, 26 декабря 2026 года" : sk ? "Certificate of Completion Olgy Trikhleb vydaný prostredníctvom UNESCO Open Learning za kurz o prevencii nezákonného obchodovania s kultúrnymi hodnotami, 26. decembra 2026" : "Olga Trikhleb's Certificate of Completion issued through UNESCO Open Learning for Preventing Illicit Trafficking of Cultural Property, 26 December 2026"} width={1400} height={982} loading="lazy" />
            <figcaption>
              <span>UNESCO Open Learning · Preventing Illicit Trafficking of Cultural Property</span>
              <span>{ru ? "Certificate of Completion · 26 декабря 2026" : sk ? "Certificate of Completion · 26. decembra 2026" : "Certificate of Completion · 26 December 2026"}</span>
            </figcaption>
          </figure>
          <p style={{ marginTop: 42 }}>{ru
            ? "В декабре 2026 года я также завершила курс Международного учебного центра МОТ (ITCILO) «Advancing Decent Work in the Culture and Creative Sector» о достойном труде в культуре и креативном секторе и получила именной Certificate of Participation от 26 декабря 2026 года, завершив все пять модулей и финальный тест с результатом 13 из 13."
            : sk ? "V decembri 2026 som tiež absolvovala kurz Medzinárodného školiacieho centra MOP (ITCILO) „Advancing Decent Work in the Culture and Creative Sector“ o dôstojnej práci v kultúrnom a kreatívnom sektore a získala Certificate of Participation na svoje meno z 26. decembra 2026, pričom som ukončila všetkých päť modulov a záverečný test s výsledkom 13 z 13." : "In December 2026, I also completed the International Training Centre of the ILO (ITCILO) course “Advancing Decent Work in the Culture and Creative Sector” and was awarded a Certificate of Participation in my name dated 26 December 2026, finishing all five modules and the final test with a score of 13 out of 13."}</p>
          <figure className={styles.certificate}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/olga-trikhleb-ilo-certificate.svg" alt={ru ? "Certificate of Participation Ольги Трихлеб от ITCILO за курс Advancing Decent Work in the Culture and Creative Sector, 26 декабря 2026 года" : sk ? "Certificate of Participation Olgy Trikhleb od ITCILO za kurz Advancing Decent Work in the Culture and Creative Sector, 26. decembra 2026" : "Olga Trikhleb's Certificate of Participation from ITCILO for Advancing Decent Work in the Culture and Creative Sector, 26 December 2026"} width={1000} height={1348} loading="lazy" />
            <figcaption>
              <span>ITCILO · ILO · Advancing Decent Work in the Culture and Creative Sector</span>
              <span>{ru ? "Certificate of Participation · 26 декабря 2026" : sk ? "Certificate of Participation · 26. decembra 2026" : "Certificate of Participation · 26 December 2026"}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="practice" className={`about-section about-section-practice ${styles.slide}`}>
        <div className="about-section-label"><span>03</span><span>{ru ? "Практика" : sk ? "Tvorba" : "The practice"}</span></div>
        <div className="about-section-copy">
          <h2>{ru ? "Сюжеты, цвет, фактура." : sk ? "Motívy, farby, textúra." : "Subjects, colour, texture."}</h2>
          <p>{ru
            ? "Моя основная техника — масло. В моих работах встречаются городские сцены, пейзажи и фрагменты повседневной жизни. Я возвращаюсь к знакомым местам и простым моментам, позволяя цвету и живописной поверхности задавать настроение картины."
            : sk ? "Mojou hlavnou technikou je olejomaľba. V mojej tvorbe sa prelínajú mestské scenérie, krajiny a útržky každodenného života. Vraciam sa k známym miestam a obyčajným okamihom a nechávam farby a maliarsky povrch vytvárať atmosféru každého diela." : "Oil is my main medium. My work moves between city scenes, landscapes and fragments of everyday life. I return to familiar places and ordinary moments, letting colour and the painted surface shape the atmosphere of each piece."}</p>
          <p>{ru
            ? "Каждая картина создаётся как самостоятельная работа и приглашение к личному восприятию. Мне нравится, когда у зрителя остаётся пространство для собственных мыслей и чувств."
            : sk ? "Každý obraz je samostatným dielom a pozvaním k osobnému vnímaniu. Rada nechávam divákovi priestor na vlastné myšlienky, spomienky a pocity." : "Each painting is an independent work and an invitation to a personal response. I like to leave room for the viewer’s own thoughts, memories and feelings."}</p>
        </div>
      </section>


      <section id="studio" className={`about-section ${styles.slide}`}>
        <div className="about-section-label"><span>04</span><span>{ru ? "Место" : sk ? "Ateliér" : "The studio"}</span></div>
        <div className="about-section-copy">
          <h2>{ru ? "PETIT.SOT STUDIO в Тренчине." : sk ? "Nezávislé štúdio PETIT.SOT v Trenčíne." : "An independent studio in Trenčín."}</h2>
          <p>{ru
            ? "PETIT.SOT STUDIO — независимая художественная студия художницы Ольги Трихлеб, базирующаяся в Тренчине, Словакия. Здесь развивается её авторская практика и создаются оригинальные живописные работы."
            : sk ? "PETIT.SOT STUDIO je nezávislé umelecké štúdio výtvarníčky Olgy Trikhleb so sídlom v Trenčíne na Slovensku. Je priestorom pre jej umeleckú tvorbu a originálne obrazy." : "PETIT.SOT STUDIO is an independent art studio by visual artist Olga Trikhleb, based in Trenčín, Slovakia. It is the home of her ongoing artistic practice and original paintings."}</p>
          <p>{ru
            ? "В 2026 году Тренчин носит титул Европейской культурной столицы (European Capital of Culture). Для студии это часть культурного контекста города, в котором она работает. PETIT.SOT STUDIO является независимым проектом и не заявляет об официальной аффилиации с программой Trenčín 2026."
            : sk ? "V roku 2026 je Trenčín Európskym hlavným mestom kultúry. Je to súčasť širšieho kultúrneho kontextu, v ktorom štúdio pôsobí. PETIT.SOT STUDIO je nezávislý projekt a netvrdí, že je oficiálne prepojené s programom Trenčín 2026." : "In 2026, Trenčín holds the title of European Capital of Culture. This is part of the wider cultural context in which the studio is based. PETIT.SOT STUDIO is an independent project and is not claiming official affiliation with the Trenčín 2026 programme."}</p>
          <p><a href="https://www.trencin2026.eu/en/home/" target="_blank" rel="noreferrer">{ru ? "Официальный сайт Trenčín 2026 ↗" : sk ? "Oficiálna stránka Trenčín 2026 ↗" : "Official Trenčín 2026 website ↗"}</a></p>
        </div>
      </section>
      <p className={styles.quote}>{ru ? <>Настроение, цвет и <i>тихая выразительность</i> повседневных моментов.</> : sk ? <>Atmosféra, farby a <i>tichá poézia</i> každodenných okamihov.</> : <>Atmosphere, colour and the <i>quiet poetry</i> of everyday moments.</>}</p>
      <section className="about-originals">
        <p className="eyebrow">{ru ? "PETIT.SOT · Оригинальные работы" : sk ? "PETIT.SOT · Originálne diela" : "PETIT.SOT · Original works"}</p>
        <p className="about-originals-statement">{ru
          ? "Картины, созданные вручную. Работы, которые остаются с вами."
          : sk ? "Ručne maľované obrazy. Diela, ktoré vo vás zostanú." : "Paintings made by hand. Works that stay with you."}</p>
        <div className="about-originals-bottom">
          <span>{ru ? "Живопись · Оригиналы · PETIT.SOT" : sk ? "Maľba · Originály · PETIT.SOT" : "Painting · Originals · PETIT.SOT"}</span>
          <Link className="arrow-link" href="/works">{ru ? "Смотреть работы" : sk ? "Pozrieť obrazy" : "Explore the paintings"} <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
