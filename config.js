/* ==========================================================================
   СТУДИЯ КРАСОТЫ ЧЕРНОВОЙ ОЛЬГИ (г. Александров, 2 филиала)
   Адреса: Красный пер., 10 и ул. Институтская, 23А
   Все контакты, график, ссылка ВКонтакте и рейтинг 5.0 «Хорошее место»
   подтверждены по открытым источникам.
   Прайс, фото и наличие услуг редактируются в admin.html (PIN: 1234).
   ========================================================================== */

const CHERNOVA_CONFIG = {
  id: "chernova-aleksandrov",
  brand: {
    name: "СТУДИЯ КРАСОТЫ ЧЕРНОВОЙ ОЛЬГИ",
    shortName: "CHERNOVA",
    headerName: "ОЛЬГА ЧЕРНОВА",
    logoMark: "ОЧ",
    tagline: "Парикмахерские услуги, сложные окрашивания, ногтевой сервис, косметология, брови и макияж в Александрове",
    city: "Александров",
    rating: "5.0",
    award: "Хорошее место",
    workingHours: "Пн–Вс 10:00 – 20:00"
  },
  branches: [
    {
      id: "krasny",
      label: "Красный пер., 10",
      full: "г. Александров, Красный пер., 10 (1-й этаж, центральный вход)"
    },
    {
      id: "institutskaya",
      label: "ул. Институтская, 23А",
      full: "г. Александров, ул. Институтская, 23А"
    }
  ],
  contacts: {
    phone: "+7 (910) 676-16-09",
    phoneHref: "tel:+79106761609",
    vkUrl: "https://vk.com/olgacolor33",
    whatsappUrl: "",
    telegramUsername: "",
    email: "",
    address: "г. Александров, Красный пер., 10 · ул. Институтская, 23А"
  },
  directions: [
    {
      category: "hair",
      eyebrow: "01 · ПАРИКМАХЕРСКИЙ ЗАЛ И КОЛОРИСТИКА",
      title: "Стрижки, сложные окрашивания и уход",
      desc: "Женские и мужские стрижки, блонд, мелирование и тонирование, восстановление и ботокс для волос, укладки, причёски и брейды.",
      priceFrom: "По запросу",
      image: "./assets/images/colorist.jpg"
    },
    {
      category: "nails",
      eyebrow: "02 · НОГТЕВОЙ СЕРВИС",
      title: "Маникюр, педикюр и укрепление ногтей",
      desc: "Аппаратный и классический маникюр, покрытие гель-лак, укрепление и наращивание ногтей, педикюр.",
      priceFrom: "По запросу",
      image: "./assets/images/manicure.jpg"
    },
    {
      category: "beauty",
      eyebrow: "03 · КОСМЕТОЛОГИЯ, БРОВИ И МАКИЯЖ",
      title: "Эстетика лица, оформление взгляда и солярий",
      desc: "Услуги косметолога-эстетиста (чистки лица, пилинги, уходы), коррекция и окрашивание бровей, ресницы, макияж и солярий.",
      priceFrom: "По запросу",
      image: "./assets/images/care.jpg"
    }
  ],
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "hair", label: "Волосы и окрашивание" },
    { id: "nails", label: "Ногтевой сервис" },
    { id: "beauty", label: "Косметология и взгляд" }
  ],
  menu: [
    {
      id: "hair-color-complex",
      category: "hair",
      name: "Сложное окрашивание волос, блонд и тонирование",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "hair-highlights",
      category: "hair",
      name: "Мелирование и коррекция цвета",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "haircut-women",
      category: "hair",
      name: "Женская стрижка",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "haircut-men",
      category: "hair",
      name: "Мужская стрижка",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "hair-care-botox",
      category: "hair",
      name: "Уход за волосами, ботокс и восстановление",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "hair-styling-braids",
      category: "hair",
      name: "Укладки, причёски и плетение (брейды, афрокосы)",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "nails-manicure",
      category: "nails",
      name: "Маникюр (аппаратный / классический) и покрытие гель-лак",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "nails-extension",
      category: "nails",
      name: "Наращивание и укрепление ногтей",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "nails-pedicure",
      category: "nails",
      name: "Педикюр",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "cosmetology-care",
      category: "beauty",
      name: "Косметолог-эстетист: чистки лица, пилинги и уходы",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "brows-lashes",
      category: "beauty",
      name: "Коррекция и окрашивание бровей, ламинирование и наращивание ресниц",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "makeup-solarium",
      category: "beauty",
      name: "Макияж и солярий",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    }
  ],
  owner: {
    pin: "1234",
    telegramBot: {
      token: "",
      chatId: ""
    }
  }
};
