import type { Metadata } from "next";
import Link from "next/link";
import { getWorks } from "../../../../lib/works";
import { notFound } from "next/navigation";
import { safeJsonLd } from "../../../../lib/json-ld";

const SITE_URL = "https://www.petitsot.com";
const PUBLISHED = "2026-11-09";

const ARTICLE_IMAGE_PREFERENCES: Record<string, string[]> = {
  "how-to-choose-an-original-painting": ["meadow", "evening", "sunset"],
  "original-art-vs-print": ["rain", "angel", "mallorca"],
  "how-to-care-for-an-original-painting": ["road", "road-in-the-fog", "tuman"],
};

async function getArticleImage(slug: string) {
  const works = await getWorks();
  const preferred = ARTICLE_IMAGE_PREFERENCES[slug] || [];
  const work = preferred.map((key) => works.find((item) => item.slug.toLowerCase() === key && (item.imageUrl || item.thumbnailUrl))).find(Boolean)
    || works.find((item) => item.imageUrl || item.thumbnailUrl);
  const src = work?.thumbnailUrl || work?.imageUrl;
  return work && src ? { src, title: work.titleEn || work.title } : null;
}

type Section = { heading: string; paragraphs: string[]; bullets?: string[] };
type LocalArticle = { title: string; description: string; intro: string; sections: Section[]; takeaway: string };
type Article = { slug: string; en: LocalArticle; ru: LocalArticle; sk?: LocalArticle; related: { slug: string; en: string; ru: string; sk?: string }[] };

const articles: Article[] = [
  {
    slug: "how-to-choose-an-original-painting",
    en: {
      title: "How to Choose an Original Painting for Your Home",
      description: "A practical guide to choosing original art for your home, from scale and colour to subject, placement and personal connection.",
      intro: "Choosing a painting is not only a question of matching colours. An original artwork becomes part of the atmosphere of a room, and the right choice is usually the one you continue to enjoy looking at over time.",
      sections: [
        { heading: "Start with the feeling, not the furniture", paragraphs: ["Notice what draws you in: a landscape, a city scene, flowers, a quiet horizon or a more expressive composition. Think about the mood you want the work to bring into the room. A painting can complement a space, but it does not have to repeat every colour already in it."] },
        { heading: "Check the scale and the wall", paragraphs: ["Measure the available wall area before choosing. A small work can create an intimate point of focus on a narrow wall, shelf or in a carefully arranged group. A larger painting can hold its own above a sofa or console. Leave enough visual space around the artwork so that it does not feel crowded.", "If you are unsure, mark the intended dimensions on the wall with removable paper. This simple step helps you judge proportion before making a decision."] },
        { heading: "Think about light and viewing distance", paragraphs: ["Look at the wall at different times of day. Strong direct sunlight can gradually affect colours and materials, so a place with indirect or controlled light is generally preferable. Also consider where people will usually see the work from: across the room, while sitting, or close enough to notice brushwork and surface texture."] },
        { heading: "Understand the medium and dimensions", paragraphs: ["Read the artwork details before buying. Oil, acrylic and watercolour have different surface qualities and care considerations. Check the stated dimensions, support and whether a frame is included; do not assume that every work is framed.", "A compact original can be meaningful and visually strong. Size alone does not determine whether a painting will suit your home."] },
        { heading: "Choose a work you want to live with", paragraphs: ["Give yourself time to return to the image. Ask whether the subject, colours or atmosphere still interest you after the first impression. An original painting is a personal choice, and a lasting connection matters more than following a short-lived trend."] },
      ],
      takeaway: "The best painting for your home is one that fits the space thoughtfully and continues to mean something to you.",
    },
    ru: {
      title: "Как выбрать оригинальную картину для дома",
      description: "Практическое руководство по выбору авторской живописи: размер, цвет, сюжет, размещение и личное восприятие.",
      intro: "Выбор картины — это не только подбор цвета под мебель. Оригинальная работа становится частью атмосферы комнаты, и чаще всего правильный выбор — тот, на который вам приятно смотреть снова и снова.",
      sections: [
        { heading: "Начните с ощущения, а не с мебели", paragraphs: ["Обратите внимание, что вас притягивает: пейзаж, городской сюжет, цветы, спокойный горизонт или более экспрессивная композиция. Подумайте, какое настроение вы хотите привнести в комнату. Картина может гармонировать с интерьером, но ей необязательно повторять все его цвета."] },
        { heading: "Оцените размер и стену", paragraphs: ["Измерьте свободное пространство до покупки. Небольшая работа может стать камерным акцентом на узкой стене, полке или в небольшой композиции. Более крупная картина может самостоятельно удерживать внимание над диваном или консолью. Оставьте вокруг неё достаточно свободного пространства.", "Если сомневаетесь, обозначьте предполагаемые размеры на стене листами бумаги или малярной лентой. Так проще оценить пропорции заранее."] },
        { heading: "Учитывайте освещение и расстояние", paragraphs: ["Посмотрите на стену в разное время суток. Прямой солнечный свет со временем может влиять на цвета и материалы, поэтому обычно лучше выбирать место с рассеянным или контролируемым освещением. Подумайте и о дистанции: картину будут рассматривать из другого конца комнаты или вблизи, чтобы увидеть мазки и фактуру?"] },
        { heading: "Изучите технику и размеры", paragraphs: ["Перед покупкой прочитайте описание работы. Масло, акрил и акварель отличаются характером поверхности и требованиями к уходу. Проверьте размеры, основу и наличие рамы — не стоит автоматически считать, что каждая работа уже оформлена.", "Небольшая оригинальная картина тоже может стать сильным визуальным акцентом. Размер сам по себе не определяет, насколько работа подойдёт вашему дому."] },
        { heading: "Выбирайте картину, с которой хочется жить", paragraphs: ["Дайте себе время вернуться к изображению. Подумайте, интересны ли вам сюжет, цвета и настроение не только при первом впечатлении. Оригинальная живопись — личный выбор, и эмоциональная связь важнее кратковременного тренда."] },
      ],
      takeaway: "Хорошая картина для дома — та, которая уместно занимает своё место и продолжает быть вам интересной.",
    },
    sk: {
      title: "Ako si vybrať originálny obraz do domácnosti",
      description: "Praktický sprievodca výberom originálneho obrazu podľa veľkosti, farieb, motívu, umiestnenia a osobného vzťahu k dielu.",
      intro: "Výber obrazu nie je len otázkou zladenia farieb s nábytkom. Originálne umelecké dielo sa stáva súčasťou atmosféry miestnosti. Správna voľba je často tá, ku ktorej sa budete radi vracať aj po dlhšom čase.",
      sections: [
        { heading: "Začnite pocitom, nie nábytkom", paragraphs: ["Všímajte si, čo vás priťahuje: krajina, mestská scenéria, kvety, pokojný horizont alebo výraznejšia kompozícia. Zamyslite sa nad náladou, ktorú má obraz priniesť do miestnosti. Dielo môže s interiérom harmonizovať, nemusí však opakovať každú farbu, ktorá sa v ňom nachádza."] },
        { heading: "Zvážte rozmery a priestor na stene", paragraphs: ["Pred výberom si zmerajte dostupnú plochu steny. Menší obraz môže vytvoriť intímny akcent na úzkej stene, polici alebo v premyslenej skupine diel. Väčší obraz môže vyniknúť nad pohovkou či komodou. Okolo diela nechajte dostatok voľného priestoru, aby nepôsobilo stiesnene.", "Ak si nie ste istí, vyznačte si plánované rozmery na stene pomocou odnímateľného papiera. Jednoducho tak posúdite proporcie ešte pred nákupom."] },
        { heading: "Myslite na svetlo a vzdialenosť", paragraphs: ["Pozrite sa na stenu v rôznych častiach dňa. Silné priame slnečné svetlo môže časom ovplyvniť farby a materiály, preto je zvyčajne vhodnejšie miesto s nepriamym alebo regulovaným osvetlením. Zvážte aj to, odkiaľ budete obraz najčastejšie pozorovať — z druhej strany miestnosti, posediačky alebo zblízka, aby vynikla štruktúra a ťahy štetca."] },
        { heading: "Overte si techniku a rozmery", paragraphs: ["Pred nákupom si prečítajte podrobnosti o diele. Olejomaľba, akryl a akvarel majú odlišný charakter povrchu aj nároky na starostlivosť. Skontrolujte rozmery, podklad a informáciu o ráme; nepredpokladajte, že každý obraz je už zarámovaný.", "Aj menší originál môže mať výrazný vizuálny účinok. Samotná veľkosť nerozhoduje o tom, či sa obraz hodí do vášho domova."] },
        { heading: "Vyberte si dielo, s ktorým chcete žiť", paragraphs: ["Doprajte si čas a vráťte sa k obrazu aj neskôr. Opýtajte sa sami seba, či vás jeho motív, farby a atmosféra stále oslovujú aj po prvom dojme. Originálna maľba je osobnou voľbou a dlhodobý vzťah k dielu je dôležitejší než krátkodobý trend."] },
      ],
      takeaway: "Najlepší obraz do domácnosti je ten, ktorý prirodzene zapadne do priestoru a bude pre vás mať význam aj po čase.",
    },
    related: [
      { slug: "Meadow", en: "Meadow — landscape painting", ru: "Meadow — пейзаж", sk: "Meadow — krajina" },
      { slug: "rain", en: "Rain in the City — city painting", ru: "Rain in the City — городской сюжет", sk: "Rain in the City — mestská maľba" },
      { slug: "Mallorca", en: "Coastal Sunset — seascape", ru: "Coastal Sunset — морской пейзаж", sk: "Coastal Sunset — prímorská krajina" },
    ],
  },
  {
    slug: "original-art-vs-print",
    en: {
      title: "Original Art vs Art Prints: What Is the Difference?",
      description: "Learn how an original painting differs from a printed reproduction, including uniqueness, materials, surface and what to check before buying.",
      intro: "An original painting and an art print can both bring an image into a room, but they are different kinds of objects. Understanding the difference helps you choose what suits your interests, space and budget.",
      sections: [
        { heading: "An original is the artwork itself", paragraphs: ["An original painting is the physical work made by the artist. Its surface, marks, layers and small variations belong to that individual object. Unless the artist creates a series, an original is generally a one-of-a-kind work rather than a repeatable copy."] },
        { heading: "A print is a reproduction", paragraphs: ["An art print reproduces an image from an original or a digital artwork. Prints can be produced in editions or as open editions, on different papers and with different printing methods. They can be an accessible way to enjoy an image, but they do not carry the same physical painted surface as the original."] },
        { heading: "Look closely at the materials", paragraphs: ["For an original, check the medium and support: for example, oil on canvas, acrylic on paper or watercolour on paper. For a print, check the paper, printing process, edition information and whether it is signed or numbered. A listing should make clear which type of object is being offered."] },
        { heading: "Consider what matters to you", paragraphs: ["Choose an original if you value the unique physical object, the artist's actual brushwork and owning that particular work. Choose a print if you prefer a reproduction, want a different price point or need several copies. Neither option is automatically right for everyone; clarity in the product description is what matters."] },
        { heading: "Questions to ask before buying", paragraphs: ["Confirm that the listing says original painting or print, check the dimensions and materials, ask whether a frame is included, and review delivery and return terms. If anything is unclear, contact the seller before placing an order."] },
      ],
      takeaway: "The key distinction is simple: an original is the unique physical artwork; a print is a reproduction of an image.",
    },
    ru: {
      title: "Оригинальная картина или принт: в чём разница?",
      description: "Чем авторская живопись отличается от печатной репродукции: уникальность, материалы, фактура и что проверить перед покупкой.",
      intro: "Оригинальная картина и принт могут украшать один и тот же интерьер, но это разные по своей природе объекты. Понимание разницы помогает выбрать то, что подходит вашим интересам, пространству и бюджету.",
      sections: [
        { heading: "Оригинал — это само произведение", paragraphs: ["Оригинальная картина — физическая работа, созданная художником. Её поверхность, мазки, слои и небольшие особенности принадлежат именно этому объекту. Если художник не создаёт серию, оригинал обычно существует в единственном экземпляре, а не как многократно воспроизводимая копия."] },
        { heading: "Принт — это репродукция", paragraphs: ["Арт-принт воспроизводит изображение с оригинала или цифровой работы. Принты могут выпускаться ограниченным или открытым тиражом, на разной бумаге и с использованием разных технологий печати. Это доступный способ оформить изображение, но у него нет той же физической живописной поверхности, что у оригинала."] },
        { heading: "Внимательно изучите материалы", paragraphs: ["Для оригинала проверьте технику и основу: например, масло на холсте, акрил на бумаге или акварель на бумаге. Для принта уточните тип бумаги, способ печати, информацию о тираже, подписи и нумерации. В объявлении должно быть понятно, какой именно объект продаётся."] },
        { heading: "Определите, что важно именно вам", paragraphs: ["Выбирайте оригинал, если цените уникальный физический объект, настоящие мазки художника и владение конкретной работой. Принт подойдёт, если вам нужна репродукция, другой ценовой диапазон или несколько копий. Ни один вариант не является универсально лучшим — важна честная информация о товаре."] },
        { heading: "Что уточнить перед покупкой", paragraphs: ["Проверьте, указано ли, что это оригинальная картина или принт, сверьте размеры и материалы, уточните наличие рамы, условия доставки и возврата. Если описание оставляет вопросы, лучше связаться с продавцом до оплаты."] },
      ],
      takeaway: "Hlavný rozdiel je jednoduchý: originál je jedinečné fyzické umelecké dielo, zatiaľ čo print je tlačenou reprodukciou obrazu.",
    },
    sk: {
      title: "Originálny obraz alebo art print: aký je medzi nimi rozdiel?",
      description: "Zistite, čím sa originálna maľba líši od tlačenej reprodukcie — od jedinečnosti a materiálov až po povrch a informácie pred nákupom.",
      intro: "Originálny obraz aj art print môžu skrášliť interiér, no ide o dva odlišné druhy predmetov. Keď poznáte rozdiel, ľahšie si vyberiete dielo podľa svojich záujmov, priestoru a rozpočtu.",
      sections: [
        { heading: "Originál je samotné umelecké dielo", paragraphs: ["Originálna maľba je fyzické dielo vytvorené umelcom. Jej povrch, ťahy štetca, vrstvy farby a drobné odlišnosti patria konkrétnemu kusu. Originál je spravidla jedinečný, nie opakovateľnou kópiou."] },
        { heading: "Print je reprodukcia", paragraphs: ["Art print reprodukuje obraz z originálu alebo digitálneho diela. Môže vychádzať v limitovanej alebo otvorenej edícii, na rôznych druhoch papiera a rôznymi tlačovými technológiami. Umožňuje dostupnejšie vlastniť obľúbený motív, nemá však rovnaký fyzický maliarsky povrch ako originál."] },
        { heading: "Pozorne si všimnite materiály", paragraphs: ["Pri origináli si overte techniku a podklad, napríklad olej na plátne, akryl na papieri alebo akvarel na papieri. Pri printe skontrolujte druh papiera, spôsob tlače, informácie o edícii a to, či je podpísaný alebo číslovaný. Ponuka musí jasne uvádzať, aký predmet kupujete."] },
        { heading: "Rozhodnite sa, na čom vám záleží", paragraphs: ["Originál si vyberte, ak oceňujete jedinečný fyzický predmet, skutočné ťahy umelca a vlastníctvo konkrétneho diela. Print môže byť vhodný, ak preferujete reprodukciu, inú cenovú úroveň alebo viac kusov. Ani jedna možnosť nie je automaticky lepšia pre každého; dôležitý je jasný opis produktu."] },
        { heading: "Čo si overiť pred nákupom", paragraphs: ["Skontrolujte, či je v ponuke uvedený originálny obraz alebo print, overte rozmery a materiály, opýtajte sa na rám a prečítajte si podmienky dopravy a vrátenia. Ak niečo nie je jasné, kontaktujte predajcu ešte pred objednávkou."] },
      ],
      takeaway: "Základný rozdiel je jednoduchý: originál je jedinečné fyzické dielo, print je jeho tlačená reprodukcia.",
    },
    related: [
      { slug: "Anthuriums", en: "Pink Anthuriums — acrylic on paper", ru: "Pink Anthuriums — акрил на бумаге", sk: "Pink Anthuriums — akryl na papieri" },
      { slug: "road-in-the-fog", en: "Mountain Road — watercolour on paper", ru: "Mountain Road — акварель на бумаге", sk: "Mountain Road — akvarel na papieri" },
      { slug: "Meadow", en: "Meadow — oil on canvas", ru: "Meadow — масло на холсте", sk: "Meadow — olej na plátne" },
    ],
  },
  {
    slug: "how-to-care-for-an-original-painting",
    en: {
      title: "How to Care for an Original Painting",
      description: "Practical guidance for protecting original paintings on canvas and paper from direct sunlight, dust, moisture and accidental damage.",
      intro: "A few careful habits can help keep an original painting in good condition. The right approach depends on the medium and support, so always follow any care instructions supplied by the artist.",
      sections: [
        { heading: "Choose a stable place", paragraphs: ["Avoid hanging artwork where it receives strong direct sunlight, sits above a radiator or fireplace, or is exposed to frequent changes in temperature and humidity. Bathrooms, kitchens and damp exterior walls can be challenging environments for many artworks."] },
        { heading: "Handle the surface carefully", paragraphs: ["Hold a painting by its edges or frame and avoid touching the painted surface. Oils from fingers, pressure and accidental scratches can mark the work. Keep food, drinks and plants that may leak or shed debris away from the artwork."] },
        { heading: "Dust gently and only when appropriate", paragraphs: ["For a stable, unvarnished or varnished surface, do not assume that a household cleaning product is safe. Avoid sprays, water, solvents and wet cloths. If the artist confirms that light dusting is suitable, use a clean, very soft dry brush with minimal pressure. If you are uncertain, leave the surface alone and ask a professional conservator."] },
        { heading: "Give works on paper extra protection", paragraphs: ["Watercolour and other works on paper are especially sensitive to moisture and handling. Consider professional framing with suitable archival materials and glazing, while ensuring the artwork does not touch the glass. Keep paper works away from damp and strong light."] },
        { heading: "Ask before cleaning or restoring", paragraphs: ["Do not apply varnish, adhesive, polish or retouching materials yourself. Oil paintings may need specific treatment depending on their age and condition. For stains, flaking paint, mould or structural damage, consult a qualified art conservator rather than attempting a home repair."] },
      ],
      takeaway: "When in doubt, do less: protect the artwork from harsh conditions and ask a conservator before cleaning or restoring it.",
    },
    ru: {
      title: "Как ухаживать за оригинальной картиной",
      description: "Практические советы по защите живописи на холсте и бумаге от прямого солнца, пыли, влаги и случайных повреждений.",
      intro: "Несколько простых привычек помогут сохранить оригинальную картину в хорошем состоянии. Правильный уход зависит от техники и основы, поэтому в первую очередь учитывайте рекомендации художника.",
      sections: [
        { heading: "Выберите стабильное место", paragraphs: ["Не размещайте картину там, где на неё постоянно попадает прямой солнечный свет, рядом находится батарея или камин либо часто меняются температура и влажность. Ванная, кухня и сырые наружные стены могут быть сложной средой для многих произведений искусства."] },
        { heading: "Бережно обращайтесь с поверхностью", paragraphs: ["Берите картину за края или раму и не касайтесь красочного слоя. Жир с пальцев, давление и случайные царапины могут оставить следы. Не размещайте рядом продукты, напитки и растения, которые могут протечь или осыпаться."] },
        { heading: "Удаляйте пыль только безопасным способом", paragraphs: ["Не стоит считать бытовую химию безопасной для лакированной или нелаковой поверхности. Избегайте спреев, воды, растворителей и влажной ткани. Если художник подтвердил, что лёгкое удаление пыли допустимо, используйте чистую очень мягкую сухую кисть без нажима. Если сомневаетесь, не трогайте поверхность и обратитесь к профессиональному реставратору."] },
        { heading: "Особенно берегите работы на бумаге", paragraphs: ["Акварель и другие произведения на бумаге чувствительны к влаге и прикосновениям. Можно рассмотреть профессиональное оформление с подходящими архивными материалами и стеклом, при этом работа не должна соприкасаться со стеклом. Держите бумагу вдали от сырости и сильного света."] },
        { heading: "Не чистите и не реставрируйте самостоятельно", paragraphs: ["Не наносите самостоятельно лак, клей, полироль или материалы для подкрашивания. Масляная живопись может требовать особого подхода в зависимости от возраста и состояния. При пятнах, осыпании краски, плесени или повреждении основы обратитесь к квалифицированному реставратору."] },
      ],
      takeaway: "Ak si nie ste istí, ničím neexperimentujte: chráňte obraz pred nevhodnými podmienkami a pred čistením sa poraďte s reštaurátorom.",
    },
    sk: {
      title: "Ako sa starať o originálny obraz",
      description: "Praktické rady, ako chrániť originálne obrazy na plátne a papieri pred priamym slnkom, prachom, vlhkosťou a náhodným poškodením.",
      intro: "Niekoľko jednoduchých návykov pomôže zachovať originálny obraz v dobrom stave. Správna starostlivosť závisí od použitej techniky a podkladu, preto sa vždy riaďte pokynmi autora.",
      sections: [
        { heading: "Vyberte stabilné miesto", paragraphs: ["Nevešajte obraz tam, kde naň dopadá silné priame slnko, nad radiátor či krb alebo na miesto s častými zmenami teploty a vlhkosti. Kúpeľne, kuchyne a vlhké vonkajšie steny môžu byť pre mnohé diela nevhodným prostredím."] },
        { heading: "S povrchom zaobchádzajte opatrne", paragraphs: ["Obraz držte za okraje alebo rám a nedotýkajte sa maľovanej plochy. Mastnota z prstov, tlak či náhodné škrabance môžu zanechať stopy. V blízkosti diela sa vyhnite jedlu, nápojom a rastlinám, z ktorých môže kvapkať voda alebo opadávať materiál."] },
        { heading: "Prach odstraňujte jemne a len vtedy, keď je to bezpečné", paragraphs: ["Nepredpokladajte, že bežné čistiace prípravky sú vhodné na lakovaný alebo nelakovaný povrch. Nepoužívajte spreje, vodu, rozpúšťadlá ani vlhkú handričku. Ak autor potvrdí, že je jemné oprášenie vhodné, použite čistý, veľmi mäkký a suchý štetec bez tlaku. Pri neistote sa povrchu nedotýkajte a obráťte sa na odborného reštaurátora."] },
        { heading: "Dielam na papieri venujte osobitnú pozornosť", paragraphs: ["Akvarely a ďalšie diela na papieri sú obzvlášť citlivé na vlhkosť a manipuláciu. Zvážte profesionálne zarámovanie s vhodnými archívnymi materiálmi a zasklením; dielo sa pritom nesmie dotýkať skla. Papierové práce chráňte pred vlhkosťou a silným svetlom."] },
        { heading: "Pred čistením alebo obnovou sa poraďte", paragraphs: ["Sami nenanášajte lak, lepidlo, leštiace prípravky ani retušovacie materiály. Olejomaľba môže podľa veku a stavu vyžadovať osobitné ošetrenie. Pri škvrnách, odlupujúcej sa farbe, plesni alebo poškodení podkladu vyhľadajte kvalifikovaného reštaurátora a nepokúšajte sa o domácu opravu."] },
      ],
      takeaway: "Ak si nie ste istí, radšej nič neskúšajte: chráňte dielo pred nevhodnými podmienkami a pred čistením sa poraďte s reštaurátorom.",
    },
    related: [
      { slug: "road-in-the-fog", en: "Mountain Road — watercolour on paper", ru: "Mountain Road — акварель на бумаге" },
      { slug: "Anthuriums", en: "Pink Anthuriums — acrylic on paper", ru: "Pink Anthuriums — акрил на бумаге" },
      { slug: "Mallorca", en: "Coastal Sunset — oil on canvas", ru: "Coastal Sunset — масло на холсте" },
    ],
  },
  {
    slug: "how-to-hang-a-painting",
    en: {
      title: "How to Hang a Painting: Height, Space and Placement",
      description: "A practical guide to choosing the right wall, hanging height and spacing for original art.",
      intro: "A painting can change the balance of a room. A little planning before making holes in the wall helps the artwork feel connected to the furniture, the architecture and the people who live with it.",
      sections: [
        { heading: "Choose the wall deliberately", paragraphs: ["Look for a place where the painting can be seen comfortably without competing with doors, shelves or strong visual patterns. Consider the view from the main seating area as well as the first impression when entering the room."] },
        { heading: "Use eye level as a starting point", paragraphs: ["As a general guide, place the centre of the artwork around eye level for a standing viewer. This is only a starting point: in a room where people mostly sit, or above a piece of furniture, adjust the position to suit the actual viewing experience."] },
        { heading: "Relate the work to furniture", paragraphs: ["When hanging a painting above a sofa, console or bed, keep a visual connection between the two. The artwork should not look as if it is floating too far above the furniture, and it should leave enough breathing room around its edges."] },
        { heading: "Test the dimensions first", paragraphs: ["Cut paper to the size of the artwork and temporarily attach it to the wall with painter's tape. Live with the outline for a day and check it from different positions before drilling or fixing hooks."] },
        { heading: "Give the artwork room", paragraphs: ["A single painting often benefits from clear space around it. If you are arranging several works together, plan the group as one composition and keep the gaps intentional and consistent."] },
      ],
      takeaway: "The right placement makes a painting feel naturally connected to the room: test the height, scale and spacing before hanging it.",
    },
    ru: {
      title: "Как повесить картину: высота, место и композиция",
      description: "Практическое руководство по выбору стены, высоты и расстояния вокруг оригинальной картины.",
      intro: "Картина способна изменить восприятие комнаты. Небольшая подготовка до того, как вы сделаете отверстия в стене, поможет связать работу с мебелью, архитектурой и повседневной жизнью дома.",
      sections: [
        { heading: "Выберите стену осознанно", paragraphs: ["Ищите место, где картину удобно рассматривать и где она не спорит с дверями, полками или активным рисунком обоев. Учитывайте не только вид с дивана, но и первое впечатление при входе в комнату."] },
        { heading: "Начните с уровня глаз", paragraphs: ["В качестве ориентира можно расположить центр картины примерно на уровне глаз стоящего человека. Но это лишь отправная точка: если в комнате чаще сидят или работа размещается над мебелью, подстройте высоту под реальный сценарий просмотра."] },
        { heading: "Свяжите картину с мебелью", paragraphs: ["Если работа висит над диваном, консолью или кроватью, между ними должна ощущаться визуальная связь. Картина не должна казаться слишком оторванной от мебели, но вокруг неё важно оставить свободное пространство."] },
        { heading: "Сначала проверьте размер", paragraphs: ["Вырежьте бумажный шаблон по размеру картины и временно закрепите его малярной лентой. Посмотрите на него с разных точек комнаты и поживите с такой разметкой хотя бы день, прежде чем сверлить стену."] },
        { heading: "Оставьте работе пространство", paragraphs: ["Одна картина часто лучше смотрится, когда вокруг неё достаточно свободного места. Если вы составляете группу из нескольких работ, планируйте их как единую композицию и заранее определите расстояния между ними."] },
      ],
      takeaway: "Správne umiestnenie prirodzene prepojí obraz s miestnosťou: vopred si overte výšku, mierku a priestor okolo diela.",
    },
    sk: {
      title: "Ako zavesiť obraz: výška, priestor a umiestnenie",
      description: "Praktický sprievodca výberom vhodnej steny, výšky zavesenia a rozostupov pre originálne umelecké diela.",
      intro: "Obraz dokáže zmeniť rovnováhu celej miestnosti. Krátke plánovanie pred vŕtaním do steny pomôže prepojiť dielo s nábytkom, architektúrou aj každodenným životom domácnosti.",
      sections: [
        { heading: "Stenu vyberajte premyslene", paragraphs: ["Hľadajte miesto, odkiaľ sa obraz pohodlne pozoruje a kde nekonkuruje dverám, policiam ani výrazným vzorom. Zvážte pohľad z hlavného miesta na sedenie aj prvý dojem pri vstupe do miestnosti."] },
        { heading: "Ako východisko použite úroveň očí", paragraphs: ["Všeobecným vodidlom je umiestniť stred obrazu približne do výšky očí stojaceho človeka. Je to však len začiatok: v miestnosti, kde sa prevažne sedí, alebo pri obraze nad nábytkom upravte výšku podľa skutočného spôsobu pozorovania."] },
        { heading: "Prepojte obraz s nábytkom", paragraphs: ["Ak obraz visí nad pohovkou, komodou alebo posteľou, mal by s nimi vizuálne súvisieť. Nemal by pôsobiť, akoby sa vznášal príliš vysoko, no zároveň potrebuje dostatok voľného priestoru po okrajoch."] },
        { heading: "Najprv si vyskúšajte rozmery", paragraphs: ["Vystrihnite papier vo veľkosti obrazu a dočasne ho pripevnite na stenu maliarskou páskou. Nechajte si tento obrys na stene jeden deň a pozrite sa naň z rôznych miest ešte pred vŕtaním alebo montážou háčikov."] },
        { heading: "Doprajte dielu priestor", paragraphs: ["Samostatný obraz často najlepšie vynikne, keď má okolo seba dostatok voľného miesta. Ak vytvárate skupinu viacerých diel, naplánujte ju ako jednu kompozíciu a zachovajte premyslené, jednotné rozostupy."] },
      ],
      takeaway: "Obraz bude pôsobiť prirodzene, keď sa spojí s priestorom: pred zavesením si overte výšku, veľkosť aj odstupy.",
    },
    related: [
      { slug: "Meadow", en: "Meadow — landscape painting", ru: "Meadow — пейзаж" },
      { slug: "Evening", en: "Evening — original painting", ru: "Evening — оригинальная картина" },
      { slug: "Nice", en: "Nice — coastal painting", ru: "Nice — морской пейзаж" },
    ],
  },
  {
    slug: "commission-an-original-painting",
    en: {
      title: "How to Commission an Original Painting",
      description: "What to consider before commissioning an original painting, from size and subject to references and the creative process.",
      intro: "Commissioning a painting is a collaboration between the artist and the person who will live with the finished work. A clear starting point helps the process feel thoughtful while leaving room for the artist's own interpretation.",
      sections: [
        { heading: "Describe the idea, not every brushstroke", paragraphs: ["Share the subject, atmosphere or feeling that matters to you. A few clear references can help communicate direction, but an original commission should leave space for the artist to make creative decisions."] },
        { heading: "Choose the dimensions and location", paragraphs: ["Think about where the painting will hang and measure the available wall. The intended location helps determine a suitable format and proportions before work begins."] },
        { heading: "Discuss materials and finish", paragraphs: ["Confirm the medium, support, dimensions and whether framing is included. Ask how the finished work will be protected for transport and what care it may require once it arrives."] },
        { heading: "Agree on the process and timing", paragraphs: ["Before confirming, make sure you understand the proposal, price, payment stages and estimated production time. Allow for the fact that handmade work takes time and that drying or finishing may affect the schedule."] },
        { heading: "Allow room for the artist's interpretation", paragraphs: ["The most successful commissions balance a clear brief with trust. Explain what is important to you, ask questions early and give the artist room to create a coherent original work rather than a mechanical copy of a reference."] },
      ],
      takeaway: "A good commission begins with a clear idea, agreed dimensions and expectations, and enough creative freedom for an original work to emerge.",
    },
    ru: {
      title: "Как заказать оригинальную картину",
      description: "Что обсудить перед заказом авторской работы: размер, сюжет, референсы, материалы и сроки.",
      intro: "Заказ картины — это сотрудничество художника и человека, который будет жить с готовой работой. Понятная отправная точка помогает выстроить процесс и при этом оставляет место для авторской интерпретации.",
      sections: [
        { heading: "Опишите идею, а не каждый мазок", paragraphs: ["Расскажите о сюжете, атмосфере или ощущении, которое хотите передать. Несколько подходящих референсов помогут обозначить направление, но оригинальный заказ должен оставлять художнику пространство для творческих решений."] },
        { heading: "Определите размер и место", paragraphs: ["Подумайте, где будет висеть картина, и измерьте свободную стену. Будущее расположение помогает выбрать подходящий формат и пропорции ещё до начала работы."] },
        { heading: "Обсудите материалы и оформление", paragraphs: ["Уточните технику, основу, размеры и входит ли рама в заказ. Также стоит спросить, как готовая работа будет защищена при перевозке и какой уход ей потребуется после получения."] },
        { heading: "Согласуйте этапы и сроки", paragraphs: ["До подтверждения заказа убедитесь, что вам понятны предложение, стоимость, этапы оплаты и ориентировочное время создания. Ручная работа требует времени, а сушка и финальная обработка могут влиять на сроки."] },
        { heading: "Оставьте место авторскому взгляду", paragraphs: ["Лучшие заказы сочетают ясное техническое задание и доверие. Объясните, что для вас принципиально, задайте вопросы заранее и позвольте художнику создать цельную оригинальную работу, а не механическую копию референса."] },
      ],
      takeaway: "Dobrá objednávka sa začína jasnou predstavou, dohodnutými rozmermi a očakávaniami a zároveň priestorom na vznik samostatného autorského diela.",
    },
    sk: {
      title: "Ako si objednať originálny obraz",
      description: "Čo zvážiť pred objednaním originálneho obrazu — od rozmerov a motívu až po referencie a tvorivý proces.",
      intro: "Objednávka obrazu je spoluprácou medzi umelcom a človekom, ktorý bude s hotovým dielom žiť. Jasné zadanie pomáha nastaviť proces a zároveň ponecháva priestor na autorskú interpretáciu.",
      sections: [
        { heading: "Opíšte predstavu, nie každý ťah štetca", paragraphs: ["Podeľte sa o motív, atmosféru alebo pocit, ktorý chcete zachytiť. Niekoľko vhodných referencií pomôže určiť smer, no originálna objednávka by mala ponechať umelcovi priestor na vlastné tvorivé rozhodnutia."] },
        { heading: "Určite rozmery a miesto", paragraphs: ["Premyslite si, kde bude obraz visieť, a zmerajte dostupnú plochu steny. Budúce umiestnenie pomôže vybrať vhodný formát a proporcie ešte pred začiatkom práce."] },
        { heading: "Dohodnite materiály a finálnu úpravu", paragraphs: ["Potvrďte techniku, podklad, rozmery a to, či je súčasťou objednávky aj rám. Opýtajte sa, ako bude hotové dielo chránené počas prepravy a akú starostlivosť bude potrebovať po doručení."] },
        { heading: "Dohodnite postup a termín", paragraphs: ["Pred potvrdením objednávky sa uistite, že rozumiete návrhu, cene, jednotlivým platbám a predpokladanému času výroby. Ručná tvorba si vyžaduje čas a schnutie či záverečné úpravy môžu ovplyvniť termín dokončenia."] },
        { heading: "Nechajte priestor autorskému pohľadu", paragraphs: ["Najlepšie objednávky spájajú jasné zadanie s dôverou. Vysvetlite, na čom vám záleží, otázky položte vopred a doprajte umelcovi priestor vytvoriť ucelené originálne dielo namiesto mechanickej kópie referencie."] },
      ],
      takeaway: "Dobrá objednávka sa začína jasnou predstavou, dohodnutými rozmermi a očakávaniami a dostatočnou tvorivou slobodou pre vznik originálneho diela.",
    },
    related: [
      { slug: "Meadow", en: "Meadow — original painting", ru: "Meadow — оригинальная картина" },
      { slug: "Road", en: "Road — landscape painting", ru: "Road — пейзаж" },
      { slug: "Angel", en: "Angel — original artwork", ru: "Angel — оригинальная работа" },
    ],
  },
];

export function generateStaticParams() {
  return ["en", "ru", "sk"].flatMap((locale) => articles.map((article) => ({ locale, slug: article.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  const ru = locale === "ru";
  const sk = locale === "sk";
  const content = ru ? article.ru : sk ? (article.sk || article.en) : article.en;
  const canonical = `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}/journal/${slug}`;
  const articleImage = await getArticleImage(slug);
  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical,
      languages: { en: `${SITE_URL}/journal/${slug}`, ru: `${SITE_URL}/ru/journal/${slug}`, sk: `${SITE_URL}/sk/journal/${slug}`, "x-default": `${SITE_URL}/journal/${slug}` },
    },
    openGraph: {
      type: "article", title: content.title, description: content.description, url: canonical, siteName: "PETIT.SOT STUDIO",
      ...(articleImage ? { images: [{ url: articleImage.src, alt: articleImage.title }] } : {}),
    },
  };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const ru = locale === "ru";
  const sk = locale === "sk";
  const content: LocalArticle = (ru ? article.ru : sk ? article.sk : article.en) ?? article.en;
  const canonical = `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}/journal/${slug}`;
  const articleImage = await getArticleImage(slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}#article`,
    headline: content.title,
    description: content.description,
    ...(articleImage ? { image: articleImage.src } : {}),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    inLanguage: sk ? "sk" : ru ? "ru" : "en",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    author: { "@type": "Organization", "@id": `${SITE_URL}/#studio`, name: "PETIT.SOT STUDIO", url: SITE_URL },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#studio`, name: "PETIT.SOT STUDIO", url: SITE_URL },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ru ? "Главная" : sk ? "Domov" : "Home", item: `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}` },
      { "@type": "ListItem", position: 2, name: ru ? "Гид" : sk ? "Články" : "Journal", item: `${SITE_URL}${ru ? "/ru" : sk ? "/sk" : ""}/journal` },
      { "@type": "ListItem", position: 3, name: content.title, item: canonical },
    ],
  };
  return (
    <main className="text-page journal-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }} />
      <article>
        <section className="journal-hero journal-article-hero">
          <p className="eyebrow">PETIT.SOT STUDIO · {ru ? "ГИД ПО ИСКУССТВУ" : sk ? "SPRIEVODCA UMENÍM" : "ART GUIDE"}</p>
          <h1>{content.title}</h1>
          <div className="about-lead"><span className="about-index">PETIT.SOT / JOURNAL</span><p>{content.intro}</p></div>
          {articleImage && <figure className="journal-article-image"><img src={articleImage.src} alt={articleImage.title + (sk ? " — originálny obraz Olgy Trikhleb" : ru ? " — оригинальная работа Ольги Трихлеб" : " — original painting by Olga Trikhleb")} /><figcaption>{ru ? "Оригинальная работа Ольги Трихлеб" : sk ? "Originálne dielo Olgy Trikhleb" : "An original work by Olga Trikhleb"}</figcaption></figure>}
          <p className="eyebrow">{ru ? "Материал PETIT.SOT STUDIO" : sk ? "Sprievodca PETIT.SOT STUDIO" : "A PETIT.SOT STUDIO guide"}</p>
        </section>
        {content.sections.map((section, index) => (
          <section className="about-section" key={section.heading}>
            <div className="about-section-label"><span>{String(index + 1).padStart(2, "0")}</span><span>{ru ? "ПРАКТИЧЕСКИЙ СОВЕТ" : sk ? "PRAKTICKÁ RADA" : "PRACTICAL NOTE"}</span></div>
            <div className="about-section-copy">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </div>
          </section>
        ))}
        <section className="about-originals">
          <p className="eyebrow">{ru ? "ГЛАВНОЕ" : sk ? "V SKRATKE" : "IN SHORT"}</p>
          <p className="about-originals-statement">{content.takeaway}</p>
          <div className="about-originals-bottom">
            <span>{ru ? "Посмотрите примеры работ" : sk ? "Pozrite si ukážky z kolekcie" : "Explore examples from the collection"}</span>
            <Link className="arrow-link" href="/works">{ru ? "Каталог картин" : sk ? "Pozrieť obrazy" : "View paintings"} <span>↗</span></Link>
          </div>
        </section>
        <section className="about-section">
          <div className="about-section-label"><span>↗</span><span>{ru ? "ПРИМЕРЫ" : sk ? "SÚVISIACE DIELA" : "RELATED WORKS"}</span></div>
          <div className="about-section-copy">
            <h2>{ru ? "Картины PETIT.SOT STUDIO" : sk ? "Obrazy PETIT.SOT STUDIO" : "Paintings at PETIT.SOT STUDIO"}</h2>
            <ul>{article.related.map((item) => <li key={item.slug}><Link href={`/works/${item.slug}`}>{ru ? item.ru : sk ? (item.sk || item.en) : item.en}</Link></li>)}</ul>
            <p><Link href="/journal">{ru ? "Вернуться к руководствам" : sk ? "Späť na všetky články" : "Back to all guides"} ↗</Link></p>
          </div>
        </section>
      </article>
    </main>
  );
}
