import type { Metadata } from "next";
import { notFound } from "next/navigation";

const SITE_URL = "https://www.petitsot.com";

const content = {
  en: {
    title: "Returns & Refunds",
    updated: "Last updated: 13 November 2026",
    description: "Return and refund information for original paintings by Olga Trikhleb purchased through PETIT.SOT STUDIO and partner marketplaces.",
    sections: [
      { title: "1. Where your purchase is made", paragraphs: [
        "PETITSOT.COM is an artist portfolio and also accepts direct custom painting commissions. Purchases of listed ready-made works may still be completed through a marketplace such as Etsy or Sashe; those returns should be started through the same marketplace and account used for the order. Custom painting commissions requested and accepted through this website are contracted directly with PETIT.SOT STUDIO and paid securely through PayPal. The separate custom commission terms apply to those orders.",
        "Marketplace procedures apply alongside any mandatory consumer rights that cannot legally be excluded. If this policy and applicable consumer law differ, the mandatory legal rights apply."
      ]},
      { title: "2. Change of mind", paragraphs: [
        "Where the law gives you a right to withdraw from a distance purchase, consumers in the European Union generally have 14 days from the day they receive the artwork to notify the seller that they wish to withdraw, unless a legal exception applies. After notifying the seller, the artwork must generally be sent back within a further 14 days. Please use the marketplace's order messaging system or contact the seller through the order to receive return instructions before sending it.",
        "The buyer is responsible for the direct cost of returning an item when the buyer has been informed of this responsibility before purchase and the return is not due to an error on our part. Please package the artwork securely to help prevent transit damage. You may handle the artwork as reasonably necessary to establish its nature and characteristics; you may be responsible for any diminished value caused by handling beyond what is necessary, as provided by law.",
        "Statutory withdrawal rights may not apply to certain legally exempt orders, such as artwork made to the customer's specifications or clearly personalised for them. Any exception will be applied only where permitted by applicable law."
      ]},
      { title: "3. Damaged, incorrect or missing items", paragraphs: [
        "If an artwork arrives damaged, you receive a different item, or your order does not arrive, contact the seller through the marketplace as soon as reasonably possible. Include your order number and clear photographs of the packaging and artwork where relevant. We will review the issue and work with you through the marketplace to arrange the remedy required by applicable law and the marketplace's procedures. Your statutory rights are not limited by this request for information."
      ]},
      { title: "4. Refunds", paragraphs: [
        "For marketplace purchases, approved refunds are processed through the original marketplace and, where possible, the original payment method. For direct custom commissions, any refund due will be arranged through the original PayPal payment method where possible and in accordance with the agreed commission terms and mandatory consumer law. Where a statutory withdrawal applies, the refund is generally due within 14 days after the seller is informed of the withdrawal; the seller may withhold it until the artwork is received back or you provide evidence that it has been sent back, whichever happens first. The refund includes the standard outbound delivery cost where required by law, but not additional costs arising from choosing a more expensive delivery option.",
        "For returns because an item is faulty, damaged or incorrectly supplied, return costs and remedies will be handled according to applicable consumer law and the marketplace's process."
      ]},
      { title: "5. Contact", paragraphs: [
        "For help with a return, contact the seller through the marketplace where you placed the order, or email us at"
      ]}
    ],
    contact: "manager@petitsot.com"
  },
  ru: {
    title: "Возврат товаров и денежных средств",
    updated: "Последнее обновление: 13 ноября 2026 года",
    description: "Информация об условиях возврата и возмещения денежных средств за оригинальные картины Ольги Трихлеб, приобретённые через PETIT.SOT STUDIO и партнёрские торговые площадки.",
    sections: [
      { title: "1. Где оформляется покупка", paragraphs: [
        "Сайт PETITSOT.COM является портфолио художницы и также принимает прямые заказы на картины, созданные на заказ. Покупка готовых работ, представленных в каталоге, может оформляться через торговые площадки, например Etsy или Sashe. Запрос на возврат такой покупки необходимо направлять через ту же площадку и тот же аккаунт, которые использовались при оформлении заказа. Заказы на индивидуальные картины, принятые непосредственно через этот сайт, оформляются напрямую с PETIT.SOT STUDIO и оплачиваются через PayPal. К таким заказам применяются отдельные условия заказа картин на заказ.",
        "Правила торговых площадок действуют наряду с обязательными правами потребителей, которые не могут быть исключены законом. Если положения этой политики отличаются от применимого законодательства о защите прав потребителей, преимущественную силу имеют обязательные нормы закона."
      ]},
      { title: "2. Возврат по причине изменения решения", paragraphs: [
        "Если закон предоставляет вам право отказаться от дистанционной покупки, потребители в Европейском союзе, как правило, могут уведомить продавца об отказе в течение 14 дней со дня получения картины, если не действует предусмотренное законом исключение. После уведомления об отказе картину обычно необходимо отправить обратно в течение следующих 14 дней. До отправки запросите инструкции по возврату через систему сообщений торговой площадки или связавшись с продавцом в рамках заказа.",
        "Покупатель оплачивает непосредственные расходы на обратную отправку, если до покупки он был уведомлён об этой обязанности и возврат не вызван нашей ошибкой. Пожалуйста, надёжно упакуйте картину, чтобы избежать повреждений при перевозке. Вы вправе осматривать и держать картину так, как это разумно необходимо для определения её характера и свойств. В соответствии с законом вы можете нести ответственность за снижение стоимости, вызванное обращением с картиной сверх необходимого.",
        "Законное право на отказ от покупки может не распространяться на отдельные категории заказов, для которых предусмотрено исключение, например на картины, изготовленные по индивидуальным требованиям покупателя или явно персонализированные для него. Такие исключения применяются только в случаях, разрешённых действующим законодательством."
      ]},
      { title: "3. Повреждённый, неверный или недоставленный товар", paragraphs: [
        "Если картина прибыла повреждённой, вы получили другой товар или заказ не был доставлен, как можно скорее свяжитесь с продавцом через торговую площадку. Укажите номер заказа и, если это уместно, приложите чёткие фотографии упаковки и картины. Мы рассмотрим ситуацию и через торговую площадку поможем организовать решение, предусмотренное применимым законодательством и правилами площадки. Запрос этой информации не ограничивает ваши законные права."
      ]},
      { title: "4. Возмещение денежных средств", paragraphs: [
        "При покупках через торговые площадки одобренный возврат денежных средств оформляется через исходную площадку и, по возможности, тем же способом оплаты, который использовался при покупке. При прямых заказах картин на заказ причитающаяся сумма возвращается, по возможности, на исходный способ оплаты PayPal в соответствии с согласованными условиями заказа и обязательными нормами законодательства о защите потребителей. Если применяется установленное законом право на отказ от покупки, возврат средств обычно производится в течение 14 дней после получения продавцом уведомления об отказе. При этом продавец вправе удержать выплату до получения картины обратно или до предоставления покупателем подтверждения её отправки — в зависимости от того, что произойдёт раньше. Возврат включает стандартную стоимость первоначальной доставки, если этого требует закон, но не дополнительные расходы, возникшие из-за выбора более дорогого способа доставки.",
        "Если возврат связан с дефектом, повреждением или ошибочной комплектацией заказа, расходы на обратную отправку и способы урегулирования вопроса определяются применимым законодательством о защите потребителей и правилами торговой площадки."
      ]},
      { title: "5. Контакты", paragraphs: [
        "Если вам нужна помощь с возвратом, свяжитесь с продавцом через торговую площадку, на которой был оформлен заказ, или напишите нам на"
      ]},
    ],
    contact: "manager@petitsot.com"
  },
  sk: {
    title: "Vrátenie tovaru a peňazí",
    updated: "Aktualizované: 13. novembra 2026",
    description: "Informácie o vrátení a refundácii originálnych obrazov Olgy Trikhleb zakúpených cez PETIT.SOT STUDIO a partnerské trhoviská.",
    sections: [
      { title: "1. Kde sa nákup uskutočňuje", paragraphs: [
        "Web petitsot.com je umelecké portfólio a zároveň prijíma priame objednávky obrazov na mieru. Nákup hotových diel uvedených v ponuke môže prebiehať prostredníctvom trhoviska, napríklad Etsy alebo Sashe. Žiadosť o vrátenie takéhoto nákupu treba začať na tom istom trhovisku a v účte, ktorý bol použitý pri objednávke. Objednávky obrazov na mieru, ktoré boli vyžiadané a prijaté cez túto stránku, sa uzatvárajú priamo s PETIT.SOT STUDIO a platia sa bezpečne cez PayPal. Na tieto objednávky sa vzťahujú samostatné podmienky objednávky obrazu.",
        "Postupy trhoviska platia popri povinných právach spotrebiteľa, ktoré nemožno zo zákona vylúčiť. Ak sa toto vyhlásenie líši od kogentných právnych predpisov, prednosť majú zákonné práva spotrebiteľa."
      ]},
      { title: "2. Odstúpenie od zmluvy bez uvedenia dôvodu", paragraphs: [
        "Ak vám zákon priznáva právo odstúpiť od zmluvy uzavretej na diaľku, spotrebitelia v Európskej únii majú spravidla 14 dní odo dňa prevzatia obrazu na oznámenie predávajúcemu, že chcú od zmluvy odstúpiť, pokiaľ sa neuplatňuje zákonná výnimka. Po oznámení odstúpenia je spravidla potrebné odoslať obraz späť v ďalšej lehote 14 dní. Pred odoslaním si vyžiadajte pokyny na vrátenie prostredníctvom správ v trhovisku alebo kontaktovaním predávajúceho v rámci objednávky.",
        "Kupujúci znáša priame náklady na vrátenie tovaru, ak bol o tejto povinnosti informovaný pred nákupom a vrátenie nie je spôsobené našou chybou. Obraz bezpečne zabaľte, aby sa počas prepravy nepoškodil. S obrazom môžete zaobchádzať v rozsahu primerane potrebnom na zistenie jeho povahy a vlastností; za zníženie hodnoty spôsobené zaobchádzaním nad tento rozsah môžete zodpovedať podľa zákona.",
        "Zákonné právo na odstúpenie sa nemusí vzťahovať na niektoré objednávky, pri ktorých platí zákonná výnimka, napríklad na obraz vytvorený podľa osobitných požiadaviek zákazníka alebo jasne personalizovaný pre konkrétnu osobu. Výnimku uplatníme iba v rozsahu povolenom príslušnými právnymi predpismi."
      ]},
      { title: "3. Poškodený, nesprávny alebo nedoručený tovar", paragraphs: [
        "Ak obraz príde poškodený, dostanete iný výrobok alebo vám objednávka nebude doručená, kontaktujte predávajúceho prostredníctvom trhoviska hneď, ako je to primerane možné. Uveďte číslo objednávky a podľa okolností priložte jasné fotografie obalu a obrazu. Situáciu preveríme a v spolupráci s trhoviskom zabezpečíme nápravu požadovanú príslušnými právnymi predpismi a postupmi trhoviska. Vaše zákonné práva nie sú obmedzené touto žiadosťou o doplňujúce informácie."
      ]},
      { title: "4. Vrátenie peňazí", paragraphs: [
        "Pri nákupoch cez trhovisko sa schválená refundácia spracúva prostredníctvom pôvodného trhoviska a podľa možností rovnakým spôsobom platby. Pri priamych objednávkach obrazov na mieru sa prípadná refundácia uskutoční podľa možností prostredníctvom pôvodnej platby PayPal, v súlade s dohodnutými podmienkami objednávky a kogentnými právnymi predpismi na ochranu spotrebiteľa. Ak sa uplatňuje zákonné odstúpenie od zmluvy, predávajúci spravidla vráti platbu do 14 dní od oznámenia odstúpenia; môže ju však zadržať, kým nedostane obraz späť alebo kým kupujúci nepreukáže jeho odoslanie, podľa toho, čo nastane skôr. Refundácia zahŕňa štandardné náklady na pôvodné doručenie, ak to vyžaduje zákon, nie však dodatočné náklady na drahší spôsob doručenia zvolený kupujúcim.",
        "Pri vrátení z dôvodu vady, poškodenia alebo nesprávne dodaného tovaru sa náklady na vrátenie a spôsob nápravy riešia podľa príslušných právnych predpisov na ochranu spotrebiteľa a postupu trhoviska."
      ]},
      { title: "5. Kontakt", paragraphs: [
        "Ak potrebujete pomoc s vrátením tovaru, kontaktujte predávajúceho prostredníctvom trhoviska, na ktorom ste objednávku uskutočnili, alebo napíšte na"
      ]}
    ],
    contact: "manager@petitsot.com"
  }
} as const;

type Locale = keyof typeof content;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!(locale in content)) return {};
  const lang = locale as Locale;
  const canonical = lang === "en" ? `${SITE_URL}/return-policy` : `${SITE_URL}/${lang}/return-policy`;
  return {
    title: `${content[lang].title} | PETIT.SOT STUDIO`,
    description: content[lang].description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/return-policy`,
        ru: `${SITE_URL}/ru/return-policy`,
        sk: `${SITE_URL}/sk/return-policy`,
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function ReturnPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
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
          fontFamily: 'Georgia, "Times New Roman", serif',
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
                fontFamily: 'Georgia, "Times New Roman", serif',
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
                  {section.title.startsWith("5.") && index === 0 && (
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
