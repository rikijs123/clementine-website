import React, { createContext, useContext, useState, useEffect } from "react";

export type Lang = "lv" | "en" | "ru";

export const translations = {
  lv: {
    nav: {
      home: "Sākums",
      about: "Par mums",
      menu: "Ēdienkarte",
      gallery: "Galerija",
      contacts: "Kontakti",
      reserve: "Rezervēt galdu",
    },
    topbar: {
      hours: "Darba laiks:",
    },
    hero: {
      title: "Clementine — ģimenes\nkafejnīca Jelgavā",
      subtitle: "Vieta, kura apvieno cilvēkus. Brokastis visas dienas garumā, gardi ēdieni un pašceptas kūkas.",
      viewMenu: "Skatīt ēdienkarti",
      reserve: "Rezervēt galdu",
    },
    about: {
      title: "Par Clementine",
      storyFallback: "Kafejnīca \"Clementine\" ir ģimenes bizness, kuru 2025. gada martā atvēra Karīna un Dmitrijs Kirilovi. Karīna par šo vietu sapņoja jau desmit gadus — viņa bieži gāja garām un nodomāja: kādreiz man šeit būs kafejnīca. Kad iepriekšējie saimnieki atbrīvoja telpas, abiem ar vīru tapa skaidrs — tagad ir īstais brīdis rīkoties. Viss izremontēts pašu spēkiem.",
      quoteFallback: "Es dzīvoju netālu, bieži gāju garām šai vietai un vienmēr pie sevis nodomāju – kādreiz man šeit būs kafejnīca.",
      quoteAuthorFallback: "Karīna",
      features: [
        "Ģimeniska siltuma atmosfēra",
        "Pašgatavoti ēdieni un kūkas",
        "Individuāla pieeja katram viesim",
        "Kvalitatīvas sastāvdaļas",
        "Mājīga vide bez restorāna stingrības",
      ],
    },
    menu: {
      title: "Mūsu ēdienkarte",
      subtitle: "Papildus iespējams pielāgot ēdienu jūsu gaumei.",
      tabs: {
        brokastis: "Brokastis",
        otrie: "Otrie ēdieni",
        deserti: "Deserti",
        dzērieni: "Dzērieni",
      },
      empty: "Šobrīd nav pieejamu vienumu",
      contactLink: "Sazināties par pilnu ēdienkarti",
    },
    gallery: {
      title: "Mūsu kafejnīca",
    },
    features: {
      title: "Ko piedāvājam",
      items: [
        { icon: "👨‍👩‍👧", title: "Ģimenēm ar bērniem", desc: "Mājīga vide, piemērota visai ģimenei" },
        { icon: "♿", title: "Pieejamība", desc: "Pieejama cilvēkiem ar kustību traucējumiem" },
        { icon: "💍", title: "Kāzu vieta", desc: "Kāzas, banketi, dzimšanas dienas un svinības" },
        { icon: "🍷", title: "Degustācijas", desc: "Īpaši degustācijas pasākumi" },
        { icon: "💳", title: "Maksājums ar karti", desc: "Pieņemam visas maksājumu kartes" },
        { icon: "🅿️", title: "Stāvvieta", desc: "Bezmaksas auto stāvvieta" },
        { icon: "🍽️", title: "Ēdienu pielāgošana", desc: "Pielāgojam ēdienus jūsu gaumei" },
        { icon: "📶", title: "Wi-Fi", desc: "Bezmaksas internets" },
      ],
    },
    testimonials: {
      title: "Ko saka mūsu viesi",
    },
    contact: {
      title: "Kontakti",
      hours: "Darba laiks",
      badges: ["💳 Maksājums ar karti", "🅿️ Bezmaksas stāvvieta", "♿ Pieejams visiem", "👨‍👩‍👧 Ģimenēm draudzīga"],
      languages: "Valodas: Latviešu • English • Русский",
    },
    footer: {
      rights: "© 2026 SIA Clementine. Visas tiesības aizsargātas.",
      reg: "Reģ. nr.:",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About us",
      menu: "Menu",
      gallery: "Gallery",
      contacts: "Contacts",
      reserve: "Book a table",
    },
    topbar: {
      hours: "Opening hours:",
    },
    hero: {
      title: "Clementine — a family\ncafé in Jelgava",
      subtitle: "A place that brings people together. Breakfast all day, delicious food, and home-baked cakes.",
      viewMenu: "View menu",
      reserve: "Book a table",
    },
    about: {
      title: "About Clementine",
      storyFallback: "Clementine is a family business opened in March 2025 by Karīna and Dmitrijs Kirilovi. Karīna had dreamed of this place for ten years — she would often walk by and think: someday I'll have a café here. When the previous owners vacated the premises, both she and her husband knew — now was the right time to act. Everything was renovated by their own hands.",
      quoteFallback: "I lived nearby, often walked past this place and always thought to myself — someday I'll have a café here.",
      quoteAuthorFallback: "Karīna",
      features: [
        "Warm, family atmosphere",
        "Home-made food and cakes",
        "Individual approach to every guest",
        "Quality ingredients",
        "Cosy environment without restaurant formality",
      ],
    },
    menu: {
      title: "Our menu",
      subtitle: "Dishes can also be customised to your taste.",
      tabs: {
        brokastis: "Breakfast",
        otrie: "Main dishes",
        deserti: "Desserts",
        dzērieni: "Drinks",
      },
      empty: "No items available at the moment",
      contactLink: "Contact us for the full menu",
    },
    gallery: {
      title: "Our café",
    },
    features: {
      title: "What we offer",
      items: [
        { icon: "👨‍👩‍👧", title: "Family friendly", desc: "Cosy environment suitable for the whole family" },
        { icon: "♿", title: "Accessibility", desc: "Accessible for people with mobility impairments" },
        { icon: "💍", title: "Venue for events", desc: "Weddings, banquets, birthdays and celebrations" },
        { icon: "🍷", title: "Tastings", desc: "Special tasting events" },
        { icon: "💳", title: "Card payment", desc: "We accept all payment cards" },
        { icon: "🅿️", title: "Parking", desc: "Free car parking" },
        { icon: "🍽️", title: "Customised dishes", desc: "We adapt dishes to your taste" },
        { icon: "📶", title: "Wi-Fi", desc: "Free internet" },
      ],
    },
    testimonials: {
      title: "What our guests say",
    },
    contact: {
      title: "Contacts",
      hours: "Opening hours",
      badges: ["💳 Card payment", "🅿️ Free parking", "♿ Accessible", "👨‍👩‍👧 Family friendly"],
      languages: "Languages: Latviešu • English • Русский",
    },
    footer: {
      rights: "© 2026 SIA Clementine. All rights reserved.",
      reg: "Reg. no.:",
    },
  },

  ru: {
    nav: {
      home: "Главная",
      about: "О нас",
      menu: "Меню",
      gallery: "Галерея",
      contacts: "Контакты",
      reserve: "Забронировать стол",
    },
    topbar: {
      hours: "Часы работы:",
    },
    hero: {
      title: "Clementine — семейное\nкафе в Елгаве",
      subtitle: "Место, которое объединяет людей. Завтраки весь день, вкусная еда и домашняя выпечка.",
      viewMenu: "Смотреть меню",
      reserve: "Забронировать стол",
    },
    about: {
      title: "О Clementine",
      storyFallback: "Кафе «Clementine» — это семейный бизнес, который в марте 2025 года открыли Карина и Дмитрий Кириловы. Карина мечтала об этом месте уже десять лет — она часто проходила мимо и думала: когда-нибудь здесь будет моё кафе. Когда предыдущие хозяева освободили помещение, они с мужем поняли — сейчас самое время действовать. Всё отремонтировано своими руками.",
      quoteFallback: "Я жила рядом, часто проходила мимо этого места и всегда думала про себя — когда-нибудь здесь будет моё кафе.",
      quoteAuthorFallback: "Карина",
      features: [
        "Тёплая, семейная атмосфера",
        "Домашняя еда и выпечка",
        "Индивидуальный подход к каждому гостю",
        "Качественные ингредиенты",
        "Уютная обстановка без ресторанной строгости",
      ],
    },
    menu: {
      title: "Наше меню",
      subtitle: "Блюда можно адаптировать под ваш вкус.",
      tabs: {
        brokastis: "Завтраки",
        otrie: "Горячие блюда",
        deserti: "Десерты",
        dzērieni: "Напитки",
      },
      empty: "В данный момент нет доступных позиций",
      contactLink: "Связаться по поводу полного меню",
    },
    gallery: {
      title: "Наше кафе",
    },
    features: {
      title: "Что мы предлагаем",
      items: [
        { icon: "👨‍👩‍👧", title: "Для семей с детьми", desc: "Уютная атмосфера, подходящая для всей семьи" },
        { icon: "♿", title: "Доступность", desc: "Доступно для людей с ограниченными возможностями" },
        { icon: "💍", title: "Площадка для мероприятий", desc: "Свадьбы, банкеты, дни рождения и торжества" },
        { icon: "🍷", title: "Дегустации", desc: "Специальные дегустационные мероприятия" },
        { icon: "💳", title: "Оплата картой", desc: "Принимаем все платёжные карты" },
        { icon: "🅿️", title: "Парковка", desc: "Бесплатная парковка" },
        { icon: "🍽️", title: "Адаптация блюд", desc: "Адаптируем блюда под ваш вкус" },
        { icon: "📶", title: "Wi-Fi", desc: "Бесплатный интернет" },
      ],
    },
    testimonials: {
      title: "Что говорят наши гости",
    },
    contact: {
      title: "Контакты",
      hours: "Часы работы",
      badges: ["💳 Оплата картой", "🅿️ Бесплатная парковка", "♿ Доступно для всех", "👨‍👩‍👧 Для семей"],
      languages: "Языки: Latviešu • English • Русский",
    },
    footer: {
      rights: "© 2026 SIA Clementine. Все права защищены.",
      reg: "Рег. №:",
    },
  },
} as const;

export type Translations = typeof translations.lv;

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "lv",
  setLang: () => {},
  t: translations.lv,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const stored = (typeof localStorage !== "undefined" && localStorage.getItem("lang")) as Lang | null;
  const [lang, setLangState] = useState<Lang>(stored || "lv");

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  useEffect(() => {
    document.documentElement.lang = lang === "ru" ? "ru" : lang === "en" ? "en" : "lv";
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
