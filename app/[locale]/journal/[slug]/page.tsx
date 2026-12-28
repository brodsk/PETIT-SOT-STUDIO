import type { Metadata } from "next";
import Link from "next/link";
import { getWorks } from "../../../../lib/works";
import { notFound } from "next/navigation";
import { safeJsonLd } from "../../../../lib/json-ld";

const SITE_URL = "https://www.petitsot.com";
const PUBLISHED = "2026-11-09";

// Same distinct painting per article as the journal list previews.
const ARTICLE_IMAGE_PREFERENCES: Record<string, string[]> = {
  "how-to-choose-an-original-painting": ["meadow"],
  "original-art-vs-print": ["anthuriums"],
  "how-to-hang-a-painting": ["evening"],
  "commission-an-original-painting": ["road"],
  "how-to-care-for-an-original-painting": ["road-in-the-fog"],
  "oil-painting-for-interior": ["tuman"],
  "painting-as-a-gift": ["angel"],
  "landscape-painting-in-modern-interior": ["sunset"],
  "painting-sizes-for-rooms": ["rain"],
  "commission-painting-from-a-photo": ["nice"],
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
type Article = { slug: string; published?: string; en: LocalArticle; ru: LocalArticle; sk?: LocalArticle; related: { slug: string; en: string; ru: string; sk?: string }[] };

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
      takeaway: "Главный вывод прост: оригинал — уникальное физическое произведение, а принт — печатная репродукция изображения.",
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
      takeaway: "Если сомневаетесь, ничего не предпринимайте: защитите картину от неподходящих условий и перед чисткой посоветуйтесь с реставратором.",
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
      takeaway: "Правильное размещение естественно связывает картину с комнатой: заранее проверьте высоту, масштаб и пространство вокруг работы.",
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
      takeaway: "Хороший заказ начинается с ясной идеи, согласованных размеров и ожиданий и пространства для создания самостоятельной авторской работы.",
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
{
  "slug": "oil-painting-for-interior",
  "published": "2026-12-28",
  "en": {
    "title": "How to Choose an Oil Painting for Your Interior",
    "description": "What makes oil painting different in a room: surface, light, colour depth, suitable sizes and how to place an original oil painting at home.",
    "intro": "Oil is one of the oldest painting techniques, and it still behaves differently from a print or a flat poster. An oil painting has a physical surface: layers of paint, visible brushwork and colours that shift slightly as the light in the room changes. That is exactly what to take into account when choosing one for your interior.",
    "sections": [
      {
        "heading": "Look at the surface, not only the image",
        "paragraphs": [
          "In an oil painting the image and the surface are inseparable. Thick strokes catch the light, thin glazes let lower layers glow through, and the same landscape can look calm in the morning and warmer in the evening. If you can, look at close-up photographs of the work, not only a full view, so you can judge the texture you will live with."
        ]
      },
      {
        "heading": "Colour depth and changing light",
        "paragraphs": [
          "Oil colours are known for their depth, especially in dark greens, deep blues and warm earth tones. Before choosing, think about the light in the room: a north-facing wall gives even, cool light, while evening lamps make warm subjects glow. Avoid a place where strong direct sunlight falls on the painting for hours, as it can gradually affect any artwork."
        ]
      },
      {
        "heading": "Size: small originals work too",
        "paragraphs": [
          "An oil painting does not have to be large to hold a wall. A compact work of around 18 × 24 cm suits a hallway, a reading corner or a group of several small paintings. A canvas of 30 × 40 cm or 40 × 50 cm can carry a wall above a console or a sofa on its own. Measure the wall first and mark the outline with paper before deciding."
        ]
      },
      {
        "heading": "Canvas, paper and framing",
        "paragraphs": [
          "Check what the painting is made on. Oil on canvas is the classic combination and usually needs no glass. Works on paper, including watercolour and acrylic, are better protected behind glass in a frame. Always check the listing for the medium, the support, the exact dimensions and whether a frame is included."
        ]
      },
      {
        "heading": "Living with an original",
        "paragraphs": [
          "An original oil painting is a single physical object: no second copy will have exactly the same strokes. Give it a little clear space on the wall, keep it away from radiators and damp, and dust it only gently and rarely. In return, it keeps changing with the light of your home for years."
        ]
      }
    ],
    "takeaway": "Choose an oil painting by its surface and light as much as by its subject, and it will feel like part of the room rather than decoration on it."
  },
  "ru": {
    "title": "Как выбрать картину маслом для интерьера",
    "description": "Чем живопись маслом отличается в интерьере: фактура, свет, глубина цвета, подходящие размеры и размещение оригинальной картины дома.",
    "intro": "Масло — одна из старейших живописных техник, и в комнате оно ведёт себя иначе, чем принт или плоский постер. У картины маслом есть физическая поверхность: слои краски, видимые мазки и цвета, которые слегка меняются вместе со светом. Именно это стоит учитывать при выборе.",
    "sections": [
      {
        "heading": "Смотрите на поверхность, а не только на изображение",
        "paragraphs": [
          "В живописи маслом изображение и поверхность неразделимы. Густые мазки ловят свет, тонкие лессировки пропускают нижние слои, и один и тот же пейзаж утром выглядит спокойным, а вечером — теплее. Если есть возможность, посмотрите фотографии работы крупным планом, а не только общий вид: так понятнее фактура, с которой вы будете жить."
        ]
      },
      {
        "heading": "Глубина цвета и меняющийся свет",
        "paragraphs": [
          "Масляные краски ценят за глубину цвета, особенно тёмно-зелёные, глубокие синие и тёплые земляные оттенки. Перед выбором подумайте об освещении комнаты: северная стена даёт ровный холодный свет, а вечерние лампы усиливают тёплые сюжеты. Избегайте места, где на картину часами падает прямой солнечный свет: он постепенно вредит любой работе."
        ]
      },
      {
        "heading": "Размер: небольшие оригиналы тоже работают",
        "paragraphs": [
          "Картина маслом не обязана быть большой, чтобы держать стену. Компактная работа около 18 × 24 см подойдёт для прихожей, уголка для чтения или группы из нескольких небольших картин. Холст 30 × 40 или 40 × 50 см может самостоятельно занять стену над консолью или диваном. Сначала измерьте стену и обозначьте контур бумагой."
        ]
      },
      {
        "heading": "Холст, бумага и оформление",
        "paragraphs": [
          "Проверяйте, на чём написана работа. Масло на холсте — классическое сочетание, стеклу оно обычно не нужно. Работы на бумаге, включая акварель и акрил, лучше защищать стеклом в раме. В описании всегда уточняйте технику, основу, точные размеры и входит ли рама в стоимость."
        ]
      },
      {
        "heading": "Жизнь с оригиналом",
        "paragraphs": [
          "Оригинальная картина маслом существует в единственном экземпляре: ни одна копия не повторит те же мазки. Оставьте вокруг неё немного свободного пространства, держите подальше от батарей и сырости, пыль убирайте редко и очень бережно. В ответ картина годами будет меняться вместе со светом вашего дома."
        ]
      }
    ],
    "takeaway": "Выбирайте картину маслом по фактуре и свету не меньше, чем по сюжету, и она станет частью комнаты, а не просто украшением на стене."
  },
  "sk": {
    "title": "Ako vybrať olejomaľbu do interiéru",
    "description": "Čím sa olejomaľba líši v miestnosti: povrch, svetlo, hĺbka farieb, vhodné rozmery a umiestnenie originálneho obrazu doma.",
    "intro": "Olej je jednou z najstarších maliarskych techník a v miestnosti sa správa inak než print alebo plochý plagát. Olejomaľba má fyzický povrch: vrstvy farby, viditeľné ťahy štetca a farby, ktoré sa jemne menia spolu so svetlom. Práve to treba pri výbere zohľadniť.",
    "sections": [
      {
        "heading": "Pozerajte na povrch, nielen na motív",
        "paragraphs": [
          "Pri olejomaľbe sa motív a povrch nedajú oddeliť. Husté ťahy zachytávajú svetlo, tenké lazúry prepúšťajú spodné vrstvy a tá istá krajina pôsobí ráno pokojne a večer teplejšie. Ak je to možné, pozrite si aj detailné fotografie diela, nielen celkový pohľad, aby ste posúdili štruktúru, s ktorou budete žiť."
        ]
      },
      {
        "heading": "Hĺbka farieb a meniace sa svetlo",
        "paragraphs": [
          "Olejové farby sú známe hĺbkou, najmä tmavozelené, hlboké modré a teplé zemité odtiene. Pred výberom premyslite osvetlenie miestnosti: severná stena dáva rovnomerné chladné svetlo, večerné lampy zvýraznia teplé motívy. Vyhnite sa miestu, kam na obraz celé hodiny dopadá priame slnko, pretože časom škodí každému dielu."
        ]
      },
      {
        "heading": "Veľkosť: aj menšie originály fungujú",
        "paragraphs": [
          "Olejomaľba nemusí byť veľká, aby udržala stenu. Kompaktné dielo okolo 18 × 24 cm sa hodí do predsiene, čitateľského kúta alebo skupiny menších obrazov. Plátno 30 × 40 či 40 × 50 cm môže samo obsadiť stenu nad komodou alebo pohovkou. Najprv si stenu zmerajte a obrys si vyznačte papierom."
        ]
      },
      {
        "heading": "Plátno, papier a rámovanie",
        "paragraphs": [
          "Overte si, na čom je dielo namaľované. Olej na plátne je klasická kombinácia a zvyčajne nepotrebuje sklo. Diela na papieri vrátane akvarelu a akrylu je lepšie chrániť sklom v ráme. V popise si vždy skontrolujte techniku, podklad, presné rozmery a to, či je rám súčasťou ceny."
        ]
      },
      {
        "heading": "Život s originálom",
        "paragraphs": [
          "Originálna olejomaľba existuje v jedinom exemplári: žiadna kópia nezopakuje tie isté ťahy. Nechajte okolo nej trochu voľného priestoru, držte ju ďalej od radiátorov a vlhkosti a prach odstraňujte zriedka a veľmi jemne. Na oplátku sa bude roky meniť spolu so svetlom vášho domova."
        ]
      }
    ],
    "takeaway": "Vyberajte olejomaľbu podľa povrchu a svetla rovnako ako podľa motívu a stane sa súčasťou miestnosti, nie len dekoráciou na stene."
  },
  "related": [
    {
      "slug": "meadow",
      "en": "Meadow — oil on canvas",
      "ru": "Meadow — масло на холсте",
      "sk": "Meadow — olej na plátne"
    },
    {
      "slug": "evening",
      "en": "Evening — oil on canvas",
      "ru": "Evening — масло на холсте",
      "sk": "Evening — olej na plátne"
    },
    {
      "slug": "rain",
      "en": "Rain in the City — oil on canvas",
      "ru": "Rain in the City — масло на холсте",
      "sk": "Rain in the City — olej na plátne"
    }
  ]
},
{
  "slug": "painting-as-a-gift",
  "published": "2026-12-28",
  "en": {
    "title": "An Original Painting as a Gift: How to Choose Well",
    "description": "How to choose an original painting as a gift: subject, size, occasion, framing and what to check before ordering artwork for someone else.",
    "intro": "An original painting is a gift that stays in someone's home for years, which makes it both memorable and a little risky to choose. The good news: a few practical checks make the choice much safer, even if you do not know the recipient's interior in detail.",
    "sections": [
      {
        "heading": "Start from the person, not the room",
        "paragraphs": [
          "Think about places, seasons or moods the person loves: the sea, mountains, a quiet village evening, flowers, a city in the rain. A subject connected to a memory or a shared trip usually matters more than matching a sofa colour you have never seen."
        ]
      },
      {
        "heading": "Choose a forgiving size",
        "paragraphs": [
          "For a gift, a compact original is often the safest format. A work around 18 × 24 cm or 21 × 29.7 cm fits a hallway, a desk wall or a shelf and can join a group of pictures later. Larger canvases need a known wall; choose them only if you are sure about the space."
        ]
      },
      {
        "heading": "Original, print or commission",
        "paragraphs": [
          "An original is a one-of-a-kind object and carries the strongest sense of occasion. A print is lighter on the budget and easier to replace. A commissioned painting can reflect a personal subject, but it needs time, so plan it well before the date. Whatever you choose, check the medium, dimensions and whether framing is included."
        ]
      },
      {
        "heading": "Framing and presentation",
        "paragraphs": [
          "A ready-to-hang work is easier to give. If the painting is unframed, say so in the card and consider adding a simple frame in a neutral colour. Works on paper are usually presented behind glass; oil on canvas is often hung without glass."
        ]
      },
      {
        "heading": "Timing and delivery",
        "paragraphs": [
          "Order early enough for packing and shipping, especially before holidays. Check the stated dispatch time and delivery estimates for the recipient's country, and keep the confirmation and tracking details. If the gift is a surprise, make sure the parcel will not arrive while the recipient is away."
        ]
      }
    ],
    "takeaway": "A painting chosen for the person, in a forgiving size and ordered in good time, is one of the few gifts that becomes part of a home."
  },
  "ru": {
    "title": "Оригинальная картина в подарок: как выбрать удачно",
    "description": "Как выбрать оригинальную картину в подарок: сюжет, размер, повод, оформление и что проверить перед заказом живописи для другого человека.",
    "intro": "Оригинальная картина — подарок, который остаётся в доме на годы, поэтому он и запоминается, и немного рискован в выборе. Хорошая новость: несколько практических проверок заметно снижают риск, даже если вы не знаете интерьер получателя в деталях.",
    "sections": [
      {
        "heading": "Начните с человека, а не с комнаты",
        "paragraphs": [
          "Подумайте о местах, временах года и настроениях, которые любит этот человек: море, горы, тихий деревенский вечер, цветы, город под дождём. Сюжет, связанный с воспоминанием или совместной поездкой, обычно важнее, чем попадание в цвет дивана, которого вы не видели."
        ]
      },
      {
        "heading": "Выберите удобный размер",
        "paragraphs": [
          "Для подарка компактный оригинал часто самый безопасный формат. Работа около 18 × 24 или 21 × 29,7 см поместится в прихожей, над рабочим столом или на полке и позже может войти в группу картин. Крупные холсты требуют известной стены: выбирайте их, только если уверены в пространстве."
        ]
      },
      {
        "heading": "Оригинал, принт или заказ",
        "paragraphs": [
          "Оригинал существует в единственном экземпляре и сильнее всего передаёт торжественность повода. Принт легче по бюджету и проще заменяется. Картина на заказ может отразить личный сюжет, но требует времени, поэтому планируйте её задолго до даты. Что бы вы ни выбрали, проверьте технику, размеры и наличие рамы."
        ]
      },
      {
        "heading": "Оформление и подача",
        "paragraphs": [
          "Работу, готовую к развеске, дарить проще. Если картина без рамы, честно напишите об этом в открытке и подумайте о простой раме нейтрального цвета. Работы на бумаге обычно оформляют под стекло, масло на холсте часто вешают без стекла."
        ]
      },
      {
        "heading": "Сроки и доставка",
        "paragraphs": [
          "Заказывайте заранее с учётом упаковки и пересылки, особенно перед праздниками. Проверьте заявленные сроки отправки и доставки в страну получателя и сохраните подтверждение и трек-номер. Если подарок — сюрприз, убедитесь, что посылка не придёт, пока получателя нет дома."
        ]
      }
    ],
    "takeaway": "Картина, выбранная для человека, в удобном размере и заказанная вовремя, — один из немногих подарков, который становится частью дома."
  },
  "sk": {
    "title": "Originálny obraz ako darček: ako dobre vybrať",
    "description": "Ako vybrať originálny obraz ako darček: motív, veľkosť, príležitosť, rámovanie a čo skontrolovať pred objednávkou pre niekoho iného.",
    "intro": "Originálny obraz je darček, ktorý zostáva v domácnosti celé roky, preto je zapamätateľný, ale aj trochu riskantný na výber. Dobrá správa je, že niekoľko praktických kontrol riziko výrazne zníži, aj keď interiér obdarovaného nepoznáte do detailov.",
    "sections": [
      {
        "heading": "Začnite človekom, nie miestnosťou",
        "paragraphs": [
          "Premyslite si miesta, ročné obdobia a nálady, ktoré má daný človek rád: more, hory, tichý dedinský večer, kvety, mesto v daždi. Motív spojený so spomienkou alebo spoločným výletom zvyčajne znamená viac než trafenie farby pohovky, ktorú ste nikdy nevideli."
        ]
      },
      {
        "heading": "Vyberte praktickú veľkosť",
        "paragraphs": [
          "Na darček je kompaktný originál často najbezpečnejším formátom. Dielo okolo 18 × 24 alebo 21 × 29,7 cm sa zmestí do predsiene, nad pracovný stôl či na policu a neskôr môže byť súčasťou skupiny obrazov. Veľké plátna potrebujú známu stenu; vyberajte ich len vtedy, keď si ste priestorom istí."
        ]
      },
      {
        "heading": "Originál, print alebo objednávka",
        "paragraphs": [
          "Originál existuje v jedinom exemplári a najsilnejšie vyjadruje výnimočnosť príležitosti. Print je šetrnejší k rozpočtu a ľahšie sa nahrádza. Obraz na objednávku môže zachytiť osobný motív, ale potrebuje čas, preto ho plánujte dlho pred termínom. Nech si vyberiete čokoľvek, skontrolujte techniku, rozmery a rám."
        ]
      },
      {
        "heading": "Rámovanie a prezentácia",
        "paragraphs": [
          "Dielo pripravené na zavesenie sa daruje ľahšie. Ak je obraz bez rámu, úprimne to napíšte do priania a zvážte jednoduchý rám v neutrálnej farbe. Diela na papieri sa zvyčajne rámujú pod sklo, olej na plátne sa často vešia bez skla."
        ]
      },
      {
        "heading": "Termíny a doprava",
        "paragraphs": [
          "Objednávajte včas s ohľadom na balenie a prepravu, najmä pred sviatkami. Skontrolujte uvedené lehoty odoslania a doručenia do krajiny obdarovaného a uložte si potvrdenie aj sledovacie číslo. Ak má byť darček prekvapením, uistite sa, že balík nepríde, kým je obdarovaný preč."
        ]
      }
    ],
    "takeaway": "Obraz vybraný pre konkrétneho človeka, v praktickej veľkosti a objednaný včas patrí k darčekom, ktoré sa stanú súčasťou domova."
  },
  "related": [
    {
      "slug": "sunset",
      "en": "Sunset in the Village — oil on canvas",
      "ru": "Sunset in the Village — масло на холсте",
      "sk": "Sunset in the Village — olej na plátne"
    },
    {
      "slug": "anthuriums",
      "en": "Pink Anthuriums — acrylic on paper",
      "ru": "Pink Anthuriums — акрил на бумаге",
      "sk": "Pink Anthuriums — akryl na papieri"
    },
    {
      "slug": "angel",
      "en": "Angel — round original painting",
      "ru": "Angel — круглая оригинальная картина",
      "sk": "Angel — okrúhly originálny obraz"
    }
  ]
},
{
  "slug": "landscape-painting-in-modern-interior",
  "published": "2026-12-28",
  "en": {
    "title": "A Landscape Painting in a Modern Interior",
    "description": "Why landscape paintings work in modern interiors: calm horizons, natural colour, placement above furniture and pairing with minimalist rooms.",
    "intro": "Modern interiors are often built from straight lines, plain surfaces and a restrained palette. A landscape painting brings the opposite qualities into the room: depth, weather, distance and a horizon. That contrast is exactly why landscapes sit so comfortably in contemporary spaces.",
    "sections": [
      {
        "heading": "A horizon calms a room",
        "paragraphs": [
          "A landscape gives the eye somewhere to travel. Even a small painting with fields, fog or a road creates a sense of distance on a flat wall. In a room full of screens and sharp furniture edges, that quiet depth can change how the space feels at the end of the day."
        ]
      },
      {
        "heading": "Natural colour without matching everything",
        "paragraphs": [
          "Landscapes carry greens, earth tones, grey skies and warm sunset light. These colours tend to sit well with wood, linen, stone and white walls, and they do not need to repeat the exact shade of a sofa. One warm accent in the painting is often enough to connect it to the room."
        ]
      },
      {
        "heading": "Where a landscape works best",
        "paragraphs": [
          "Above a sofa or console, a horizontal landscape echoes the furniture line. In a hallway, a vertical work with a road or trees leads the eye forward. In a bedroom, quieter subjects such as fog, meadow or evening light are easier to live with than dramatic scenes. Keep the centre of the painting near eye level and leave clear space around it."
        ]
      },
      {
        "heading": "Small landscapes and groups",
        "paragraphs": [
          "Several small landscapes can work as one composition: a meadow, an evening sky and a road in fog, hung with even gaps. Grouping lets you build a larger presence on the wall from compact originals and makes it easy to add another work later."
        ]
      },
      {
        "heading": "Original texture in a smooth interior",
        "paragraphs": [
          "Modern rooms have many smooth surfaces: glass, laminate, painted walls. The brushwork of an original oil painting adds a handmade texture that prints cannot imitate. Look at the work from the distance you will usually see it, and also up close, where the surface becomes part of the pleasure."
        ]
      }
    ],
    "takeaway": "A landscape painting brings horizon, weather and handmade texture into a modern interior, and it does not need to match anything exactly to belong there."
  },
  "ru": {
    "title": "Пейзаж маслом в современном интерьере",
    "description": "Почему пейзажи подходят современным интерьерам: спокойный горизонт, природный цвет, размещение над мебелью и сочетание с минимализмом.",
    "intro": "Современные интерьеры часто построены на прямых линиях, гладких поверхностях и сдержанной палитре. Пейзаж приносит в комнату противоположное: глубину, погоду, даль и горизонт. Именно поэтому пейзажи так спокойно чувствуют себя в современных пространствах.",
    "sections": [
      {
        "heading": "Горизонт успокаивает комнату",
        "paragraphs": [
          "Пейзаж даёт глазу, куда путешествовать. Даже небольшая картина с полями, туманом или дорогой создаёт ощущение дали на плоской стене. В комнате, полной экранов и острых углов мебели, эта тихая глубина меняет ощущение пространства в конце дня."
        ]
      },
      {
        "heading": "Природный цвет без точного совпадения",
        "paragraphs": [
          "В пейзажах живут зелень, земляные оттенки, серое небо и тёплый закатный свет. Эти цвета хорошо сочетаются с деревом, льном, камнем и белыми стенами и не обязаны повторять точный оттенок дивана. Часто одного тёплого акцента в картине достаточно, чтобы связать её с комнатой."
        ]
      },
      {
        "heading": "Где пейзаж работает лучше всего",
        "paragraphs": [
          "Над диваном или консолью горизонтальный пейзаж повторяет линию мебели. В прихожей вертикальная работа с дорогой или деревьями ведёт взгляд вперёд. В спальне спокойные сюжеты — туман, луг, вечерний свет — легче воспринимаются, чем драматичные сцены. Центр картины держите примерно на уровне глаз и оставляйте вокруг свободное пространство."
        ]
      },
      {
        "heading": "Небольшие пейзажи и группы",
        "paragraphs": [
          "Несколько небольших пейзажей могут работать как единая композиция: луг, вечернее небо и дорога в тумане, развешенные с ровными промежутками. Группа позволяет собрать заметное присутствие на стене из компактных оригиналов и легко добавить ещё одну работу позже."
        ]
      },
      {
        "heading": "Фактура оригинала в гладком интерьере",
        "paragraphs": [
          "В современных комнатах много гладких поверхностей: стекло, ламинат, крашеные стены. Мазки оригинальной живописи маслом добавляют ручную фактуру, которую принт не повторит. Посмотрите на работу с обычной дистанции и вблизи, где поверхность становится частью удовольствия."
        ]
      }
    ],
    "takeaway": "Пейзаж приносит в современный интерьер горизонт, погоду и ручную фактуру, и ему не нужно точно совпадать с чем-либо, чтобы быть на своём месте."
  },
  "sk": {
    "title": "Krajinomaľba v modernom interiéri",
    "description": "Prečo krajiny fungujú v moderných interiéroch: pokojný horizont, prírodné farby, umiestnenie nad nábytkom a spojenie s minimalizmom.",
    "intro": "Moderné interiéry sú často postavené na rovných líniách, hladkých povrchoch a zdržanlivej palete. Krajinomaľba prináša do miestnosti opak: hĺbku, počasie, diaľku a horizont. Práve preto sa krajiny v súčasných priestoroch cítia tak prirodzene.",
    "sections": [
      {
        "heading": "Horizont miestnosť upokojuje",
        "paragraphs": [
          "Krajina dáva oku kam cestovať. Aj menší obraz s poľami, hmlou alebo cestou vytvára na plochej stene pocit diaľky. V miestnosti plnej obrazoviek a ostrých hrán nábytku táto tichá hĺbka mení pocit z priestoru na konci dňa."
        ]
      },
      {
        "heading": "Prírodné farby bez presného ladenia",
        "paragraphs": [
          "V krajinách žijú zelené tóny, zemité odtiene, sivá obloha a teplé svetlo západu slnka. Tieto farby dobre ladia s drevom, ľanom, kameňom a bielymi stenami a nemusia opakovať presný odtieň pohovky. Často stačí jeden teplý akcent v obraze, aby ho spojil s miestnosťou."
        ]
      },
      {
        "heading": "Kde krajina funguje najlepšie",
        "paragraphs": [
          "Nad pohovkou alebo komodou horizontálna krajina opakuje líniu nábytku. V predsieni vedie vertikálne dielo s cestou alebo stromami pohľad dopredu. V spálni sa pokojnejšie motívy — hmla, lúka, večerné svetlo — znášajú ľahšie než dramatické scény. Stred obrazu držte približne vo výške očí a nechajte okolo voľný priestor."
        ]
      },
      {
        "heading": "Menšie krajiny a skupiny",
        "paragraphs": [
          "Niekoľko menších krajín môže fungovať ako jedna kompozícia: lúka, večerná obloha a cesta v hmle zavesené s rovnomernými medzerami. Skupina umožní vytvoriť výraznú prítomnosť na stene z kompaktných originálov a neskôr ľahko pridať ďalšie dielo."
        ]
      },
      {
        "heading": "Štruktúra originálu v hladkom interiéri",
        "paragraphs": [
          "V moderných miestnostiach je veľa hladkých povrchov: sklo, laminát, maľované steny. Ťahy originálnej olejomaľby pridávajú ručnú štruktúru, ktorú print nenapodobní. Pozrite sa na dielo z obvyklej vzdialenosti aj zblízka, kde sa povrch stáva súčasťou zážitku."
        ]
      }
    ],
    "takeaway": "Krajinomaľba prináša do moderného interiéru horizont, počasie a ručnú štruktúru a nemusí presne ladiť s ničím, aby tam patrila."
  },
  "related": [
    {
      "slug": "meadow",
      "en": "Meadow — landscape painting",
      "ru": "Meadow — пейзаж",
      "sk": "Meadow — krajina"
    },
    {
      "slug": "tuman",
      "en": "Fog — landscape painting",
      "ru": "Fog — пейзаж",
      "sk": "Fog — krajina"
    },
    {
      "slug": "road",
      "en": "Road — landscape painting",
      "ru": "Road — пейзаж",
      "sk": "Road — krajina"
    }
  ]
},
{
  "slug": "painting-sizes-for-rooms",
  "published": "2026-12-28",
  "en": {
    "title": "Painting Sizes: Choosing for a Living Room, Bedroom and Hallway",
    "description": "A practical guide to painting sizes by room: proportions above a sofa and bed, hallway formats, small originals and how to test dimensions on the wall.",
    "intro": "Size is the most common reason a painting feels wrong in a room, even when the subject is loved. The good news is that proportions are easy to test before buying, and small originals have more good places in a home than most people expect.",
    "sections": [
      {
        "heading": "Measure the wall, then the furniture",
        "paragraphs": [
          "Start with the free wall area, then compare it with the furniture below. A painting above a sofa usually looks balanced when it is noticeably narrower than the sofa, with clear space on both sides. Above a bed or console the same logic applies: the work should relate to the furniture, not stretch edge to edge."
        ]
      },
      {
        "heading": "Living room",
        "paragraphs": [
          "Above a sofa, a canvas around 40 × 50 cm can hold the wall in a compact room, while wider walls may take a horizontal work or a group of smaller paintings. If the sofa is long, consider two or three compact originals with even gaps instead of one oversized piece."
        ]
      },
      {
        "heading": "Bedroom",
        "paragraphs": [
          "In a bedroom, calmer subjects and moderate sizes usually work best. A painting of 30 × 40 cm above the bed or on the opposite wall is easy to live with. Keep the bottom edge comfortably above pillows and headboards so the work does not feel crowded."
        ]
      },
      {
        "heading": "Hallway and small walls",
        "paragraphs": [
          "Hallways suit vertical formats and compact originals: 18 × 24 cm or 21 × 29.7 cm works fit narrow walls, the end of a corridor or the space beside a door. A small painting seen up close every day can be more memorable than a large one seen from far away."
        ]
      },
      {
        "heading": "Test before you buy",
        "paragraphs": [
          "Cut paper to the exact size, tape it to the wall and live with the outline for a day. Check it standing, sitting and from the doorway. Remember to include the frame in the final dimensions if the work will be framed."
        ]
      }
    ],
    "takeaway": "Measure the wall, relate the painting to the furniture below it and test the outline with paper: size mistakes are the easiest ones to avoid."
  },
  "ru": {
    "title": "Размеры картин: как выбрать для гостиной, спальни и прихожей",
    "description": "Практическое руководство по размерам картин по комнатам: пропорции над диваном и кроватью, форматы для прихожей и проверка размеров на стене.",
    "intro": "Размер — самая частая причина, почему картина кажется неуместной в комнате, даже если сюжет любим. Хорошая новость: пропорции легко проверить до покупки, а у небольших оригиналов в доме больше удачных мест, чем обычно думают.",
    "sections": [
      {
        "heading": "Измерьте стену, затем мебель",
        "paragraphs": [
          "Начните со свободного участка стены и сравните его с мебелью внизу. Картина над диваном обычно выглядит уравновешенно, когда заметно уже дивана и по бокам остаётся свободное пространство. Над кроватью или консолью логика та же: работа должна соотноситься с мебелью, а не тянуться от края до края."
        ]
      },
      {
        "heading": "Гостиная",
        "paragraphs": [
          "Над диваном в компактной комнате стену удержит холст около 40 × 50 см, а широкая стена может принять горизонтальную работу или группу небольших картин. Если диван длинный, подумайте о двух-трёх компактных оригиналах с ровными промежутками вместо одной слишком большой работы."
        ]
      },
      {
        "heading": "Спальня",
        "paragraphs": [
          "В спальне обычно лучше работают спокойные сюжеты и умеренные размеры. Картина 30 × 40 см над кроватью или на противоположной стене легко воспринимается каждый день. Нижний край держите с запасом выше подушек и изголовья, чтобы работе не было тесно."
        ]
      },
      {
        "heading": "Прихожая и узкие стены",
        "paragraphs": [
          "Прихожим подходят вертикальные форматы и компактные оригиналы: работы 18 × 24 или 21 × 29,7 см помещаются на узких стенах, в торце коридора или рядом с дверью. Небольшая картина, которую каждый день видят вблизи, может запомниться сильнее большой, видимой издалека."
        ]
      },
      {
        "heading": "Проверьте до покупки",
        "paragraphs": [
          "Вырежьте бумагу точно по размеру, закрепите на стене и поживите с контуром день. Посмотрите стоя, сидя и от двери. Не забудьте учесть раму в итоговых размерах, если работа будет оформляться."
        ]
      }
    ],
    "takeaway": "Измерьте стену, соотнесите картину с мебелью под ней и проверьте контур бумагой: ошибок с размером легче всего избежать."
  },
  "sk": {
    "title": "Veľkosti obrazov: výber do obývačky, spálne a predsiene",
    "description": "Praktický sprievodca veľkosťami obrazov podľa miestností: proporcie nad pohovkou a posteľou, formáty do predsiene a skúška rozmerov na stene.",
    "intro": "Veľkosť je najčastejším dôvodom, prečo obraz v miestnosti pôsobí nesprávne, aj keď je motív obľúbený. Dobrá správa je, že proporcie sa dajú ľahko vyskúšať pred nákupom a menšie originály majú v domácnosti viac dobrých miest, než si väčšina ľudí myslí.",
    "sections": [
      {
        "heading": "Zmerajte stenu, potom nábytok",
        "paragraphs": [
          "Začnite voľnou plochou steny a porovnajte ju s nábytkom pod ňou. Obraz nad pohovkou zvyčajne pôsobí vyvážene, keď je citeľne užší než pohovka a po stranách zostáva voľný priestor. Nad posteľou či komodou platí rovnaká logika: dielo má súvisieť s nábytkom, nie ťahať sa od okraja po okraj."
        ]
      },
      {
        "heading": "Obývačka",
        "paragraphs": [
          "Nad pohovkou v kompaktnej miestnosti udrží stenu plátno okolo 40 × 50 cm, širšia stena znesie horizontálne dielo alebo skupinu menších obrazov. Ak je pohovka dlhá, zvážte dva-tri kompaktné originály s rovnomernými medzerami namiesto jedného príliš veľkého diela."
        ]
      },
      {
        "heading": "Spálňa",
        "paragraphs": [
          "V spálni zvyčajne najlepšie fungujú pokojnejšie motívy a mierne veľkosti. Obraz 30 × 40 cm nad posteľou alebo na protiľahlej stene sa ľahko znáša každý deň. Spodný okraj držte s rezervou nad vankúšmi a čelom postele, aby dielu nebolo tesno."
        ]
      },
      {
        "heading": "Predsieň a úzke steny",
        "paragraphs": [
          "Predsieniam svedčia vertikálne formáty a kompaktné originály: diela 18 × 24 alebo 21 × 29,7 cm sa zmestia na úzke steny, na koniec chodby alebo vedľa dverí. Menší obraz, ktorý vidíte každý deň zblízka, môže zostať v pamäti silnejšie než veľký videný z diaľky."
        ]
      },
      {
        "heading": "Vyskúšajte pred nákupom",
        "paragraphs": [
          "Vystrihnite papier presne vo veľkosti obrazu, pripevnite ho na stenu a žite s obrysom jeden deň. Pozrite sa postojačky, posediačky aj od dverí. Nezabudnite započítať rám do konečných rozmerov, ak sa dielo bude rámovať."
        ]
      }
    ],
    "takeaway": "Zmerajte stenu, vzťahujte obraz k nábytku pod ním a vyskúšajte obrys papierom: chybám vo veľkosti sa vyhýba najľahšie."
  },
  "related": [
    {
      "slug": "rain",
      "en": "Rain in the City — larger canvas",
      "ru": "Rain in the City — крупный холст",
      "sk": "Rain in the City — väčšie plátno"
    },
    {
      "slug": "nice",
      "en": "Nice — coastal painting",
      "ru": "Nice — морской пейзаж",
      "sk": "Nice — prímorská krajina"
    },
    {
      "slug": "evening",
      "en": "Evening — compact original",
      "ru": "Evening — компактный оригинал",
      "sk": "Evening — kompaktný originál"
    }
  ]
},
{
  "slug": "commission-painting-from-a-photo",
  "published": "2026-12-28",
  "en": {
    "title": "Commissioning a Painting from a Photo: How the Process Works",
    "description": "How a painting commissioned from a photograph is made: choosing references, agreeing size and medium, interpretation instead of copying, timing and delivery.",
    "intro": "A photograph can be the starting point for an original painting: a place you love, a house, a landscape from a trip. The result is not a printed copy of the photo, but a painted interpretation of it. Here is how the process usually works, step by step.",
    "sections": [
      {
        "heading": "Choose a clear reference",
        "paragraphs": [
          "Pick one main photograph with a clear subject and good light. Additional photos can help with details, but too many references with different angles make the brief confusing. Note what matters most in the image: the place itself, the season, the light, or a small detail that carries the memory."
        ]
      },
      {
        "heading": "Agree size, medium and format",
        "paragraphs": [
          "Decide where the painting will hang and measure the wall. Then agree the dimensions, the medium, such as oil on canvas or a work on paper, and whether framing is included. A vertical photo does not have to become a vertical painting, but changing the format changes the composition, so discuss it before work begins."
        ]
      },
      {
        "heading": "Interpretation, not a copy",
        "paragraphs": [
          "A painter translates a photograph into paint: simplifying details, adjusting colour and deciding what to emphasise. Small elements can be removed or softened if they distract. Agree in advance which details must stay recognisable and where the artist has freedom."
        ]
      },
      {
        "heading": "Proposal, timing and payment stages",
        "paragraphs": [
          "Before work starts, you should receive a clear proposal: size, medium, price estimate, payment stages and an approximate production time. Oil paint needs drying time between layers, so a commissioned oil painting cannot be rushed like a print. Ask how progress will be shown and what happens if you want changes."
        ]
      },
      {
        "heading": "Finishing and delivery",
        "paragraphs": [
          "When the painting is finished and dry, it is packed for transport with protection for the surface and corners. Check the dispatch time and delivery estimate for your country, and inspect the parcel on arrival. Once home, hang the work away from direct sunlight and radiators, as with any original."
        ]
      }
    ],
    "takeaway": "A painting from a photo works best with one clear reference, agreed size and medium, and freedom for the artist to interpret rather than copy."
  },
  "ru": {
    "title": "Картина на заказ по фотографии: как проходит процесс",
    "description": "Как создаётся картина на заказ по фотографии: выбор референсов, согласование размера и техники, интерпретация вместо копии, сроки и доставка.",
    "intro": "Фотография может стать отправной точкой для оригинальной картины: любимое место, дом, пейзаж из поездки. Результат — не печатная копия снимка, а живописная интерпретация. Вот как обычно проходит процесс, шаг за шагом.",
    "sections": [
      {
        "heading": "Выберите понятный референс",
        "paragraphs": [
          "Возьмите одну главную фотографию с ясным сюжетом и хорошим светом. Дополнительные снимки помогут с деталями, но слишком много референсов с разных ракурсов запутывает задание. Отметьте, что в изображении главное: само место, время года, свет или маленькая деталь, в которой живёт воспоминание."
        ]
      },
      {
        "heading": "Согласуйте размер, технику и формат",
        "paragraphs": [
          "Решите, где будет висеть картина, и измерьте стену. Затем согласуйте размеры, технику — например, масло на холсте или работу на бумаге — и входит ли рама. Вертикальная фотография не обязана стать вертикальной картиной, но смена формата меняет композицию, поэтому обсудите это до начала работы."
        ]
      },
      {
        "heading": "Интерпретация, а не копия",
        "paragraphs": [
          "Художник переводит фотографию в живопись: упрощает детали, настраивает цвет и решает, что подчеркнуть. Мелкие элементы можно убрать или смягчить, если они отвлекают. Заранее согласуйте, какие детали должны остаться узнаваемыми, а где у художника свобода."
        ]
      },
      {
        "heading": "Предложение, сроки и этапы оплаты",
        "paragraphs": [
          "До начала работы вы должны получить понятное предложение: размер, технику, предварительную оценку стоимости, этапы оплаты и ориентировочное время создания. Масляной краске нужно время на высыхание между слоями, поэтому картину маслом на заказ нельзя торопить, как принт. Уточните, как будет показан прогресс и что делать, если захочется изменений."
        ]
      },
      {
        "heading": "Завершение и доставка",
        "paragraphs": [
          "Когда картина готова и высохла, её упаковывают для перевозки с защитой поверхности и углов. Проверьте сроки отправки и доставки в вашу страну и осмотрите посылку при получении. Дома повесьте работу вдали от прямого солнца и батарей, как любой оригинал."
        ]
      }
    ],
    "takeaway": "Картина по фотографии удаётся лучше всего с одним понятным референсом, согласованными размером и техникой и свободой художника интерпретировать, а не копировать."
  },
  "sk": {
    "title": "Obraz na objednávku podľa fotografie: ako prebieha proces",
    "description": "Ako vzniká obraz objednaný podľa fotografie: výber referencií, dohoda o veľkosti a technike, interpretácia namiesto kópie, termíny a doprava.",
    "intro": "Fotografia môže byť východiskom pre originálny obraz: obľúbené miesto, dom, krajina z výletu. Výsledkom nie je tlačená kópia snímky, ale maliarska interpretácia. Takto proces zvyčajne prebieha, krok za krokom.",
    "sections": [
      {
        "heading": "Vyberte jasnú referenciu",
        "paragraphs": [
          "Zvoľte jednu hlavnú fotografiu s jasným motívom a dobrým svetlom. Ďalšie snímky pomôžu s detailmi, ale priveľa referencií z rôznych uhlov zadanie zamotáva. Poznačte si, čo je na obrázku najdôležitejšie: samotné miesto, ročné obdobie, svetlo alebo malý detail, v ktorom žije spomienka."
        ]
      },
      {
        "heading": "Dohodnite veľkosť, techniku a formát",
        "paragraphs": [
          "Rozhodnite sa, kde bude obraz visieť, a zmerajte stenu. Potom dohodnite rozmery, techniku — napríklad olej na plátne alebo dielo na papieri — a či je súčasťou aj rám. Vertikálna fotografia nemusí vzniknúť ako vertikálny obraz, ale zmena formátu mení kompozíciu, preto to preberte pred začiatkom práce."
        ]
      },
      {
        "heading": "Interpretácia, nie kópia",
        "paragraphs": [
          "Maliar prekladá fotografiu do maľby: zjednodušuje detaily, ladí farby a rozhoduje, čo zdôrazní. Drobné prvky sa dajú odstrániť alebo zmierniť, ak rušia. Vopred sa dohodnite, ktoré detaily musia zostať rozpoznateľné a kde má umelec slobodu."
        ]
      },
      {
        "heading": "Návrh, termíny a etapy platby",
        "paragraphs": [
          "Pred začiatkom práce by ste mali dostať jasný návrh: veľkosť, techniku, predbežný odhad ceny, etapy platby a orientačný čas výroby. Olejová farba potrebuje čas na schnutie medzi vrstvami, preto sa obraz na objednávku nedá uponáhľať ako print. Opýtajte sa, ako sa bude ukazovať postup a čo robiť, ak budete chcieť zmeny."
        ]
      },
      {
        "heading": "Dokončenie a doprava",
        "paragraphs": [
          "Keď je obraz hotový a suchý, zabalí sa na prepravu s ochranou povrchu a rohov. Skontrolujte lehoty odoslania a doručenia do vašej krajiny a balík pri prevzatí skontrolujte. Doma dielo zaveste ďalej od priameho slnka a radiátorov, ako každý originál."
        ]
      }
    ],
    "takeaway": "Obraz podľa fotografie sa podarí najlepšie s jednou jasnou referenciou, dohodnutou veľkosťou a technikou a slobodou umelca interpretovať, nie kopírovať."
  },
  "related": [
    {
      "slug": "sunset",
      "en": "Sunset in the Village — oil on canvas",
      "ru": "Sunset in the Village — масло на холсте",
      "sk": "Sunset in the Village — olej na plátne"
    },
    {
      "slug": "road",
      "en": "Road — landscape painting",
      "ru": "Road — пейзаж",
      "sk": "Road — krajina"
    },
    {
      "slug": "nice",
      "en": "Nice — coastal painting",
      "ru": "Nice — морской пейзаж",
      "sk": "Nice — prímorská krajina"
    }
  ]
}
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
    datePublished: article.published || PUBLISHED,
    dateModified: article.published || PUBLISHED,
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
            <Link className="arrow-link" href={ru ? "/ru/works" : sk ? "/sk/obrazy" : "/works"}>{ru ? "Каталог картин" : sk ? "Pozrieť obrazy" : "View paintings"} <span>↗</span></Link>
          </div>
        </section>
        <section className="about-section">
          <div className="about-section-label"><span>↗</span><span>{ru ? "ПРИМЕРЫ" : sk ? "SÚVISIACE DIELA" : "RELATED WORKS"}</span></div>
          <div className="about-section-copy">
            <h2>{ru ? "Картины PETIT.SOT STUDIO" : sk ? "Obrazy PETIT.SOT STUDIO" : "Paintings at PETIT.SOT STUDIO"}</h2>
            <ul>{article.related.map((item) => <li key={item.slug}><Link href={`${ru ? "/ru/works" : sk ? "/sk/obrazy" : "/works"}/${item.slug}`}>{ru ? item.ru : sk ? (item.sk || item.en) : item.en}</Link></li>)}</ul>
            <p><Link href={ru ? "/ru/journal" : sk ? "/sk/journal" : "/journal"}>{ru ? "Вернуться к руководствам" : sk ? "Späť na všetky články" : "Back to all guides"} ↗</Link></p>
          </div>
        </section>
      </article>
    </main>
  );
}
