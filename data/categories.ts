export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: string;
  gradient: string;
};

export const categories: Category[] = [
  {
    slug: "agro-himiya",
    name: "Агрохимия",
    short: "Удобрения, СЗР и регуляторы роста",
    description:
      "Минеральные удобрения, средства защиты растений, регуляторы роста и микроэлементы для сельского хозяйства. Прямые поставки от азиатских производителей с документами для РФ.",
    icon: "Sprout",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    slug: "antiseptiki",
    name: "Антисептики",
    short: "Дезинфектанты и биоциды",
    description:
      "Антисептики, дезинфицирующие средства и биоциды для промышленности, медицины и АПК. Хлорид бензалкония, ЧАС и другие действующие вещества оптом.",
    icon: "Droplets",
    gradient: "from-cyan-500 to-sky-600",
  },
  {
    slug: "burovaya-himiya",
    name: "Буровая химия",
    short: "Реагенты для буровых растворов",
    description:
      "Специализированные реагенты для буровых растворов: полимеры, понизители фильтрации, утяжелители, смазочные добавки и ингибиторы для нефтегазовой отрасли.",
    icon: "FlaskConical",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    slug: "burovoe-oborudovanye",
    name: "Буровое оборудование",
    short: "Техника и оснастка для бурения",
    description:
      "Буровые установки, насосы, долота, обсадные трубы и комплектующие для бурения скважин. Поставка контейнерами с таможенным оформлением.",
    icon: "Drill",
    gradient: "from-slate-500 to-slate-700",
  },
  {
    slug: "vodopodgotovka",
    name: "Водоподготовка",
    short: "Реагенты и системы очистки воды",
    description:
      "Коагулянты, флокулянты, ионообменные смолы и реагенты для подготовки и очистки воды на промышленных и коммунальных объектах.",
    icon: "Waves",
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    slug: "dobycha-dragmetallov",
    name: "Добыча драгметаллов",
    short: "Реагенты для извлечения металлов",
    description:
      "Реагенты и материалы для добычи и аффинажа драгоценных металлов: цианиды, активированный уголь, флотореагенты и сорбенты.",
    icon: "Gem",
    gradient: "from-yellow-500 to-amber-600",
  },
  {
    slug: "katalizatory",
    name: "Катализаторы",
    short: "Промышленные катализаторы",
    description:
      "Катализаторы для нефтехимии, синтеза и очистки газов. Подбор по технологическому процессу и регенерация отработанных катализаторов.",
    icon: "Atom",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    slug: "kormovaya-himiya",
    name: "Кормовая химия",
    short: "Добавки для животноводства",
    description:
      "Кормовые добавки, аминокислоты, витамины и премиксы для животноводства и птицеводства. Сертифицированное сырьё от азиатских заводов.",
    icon: "Wheat",
    gradient: "from-lime-500 to-green-600",
  },
  {
    slug: "labreaktivy",
    name: "Лабораторные реактивы",
    short: "Реактивы и аналитика",
    description:
      "Химические реактивы для лабораторий, аналитики и научных исследований. Поиск по CAS-номеру и формуле, поставка под заказ.",
    icon: "TestTubes",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    slug: "metallurgiya",
    name: "Металлургия",
    short: "Материалы для металлургии",
    description:
      "Ферросплавы, лигатуры, флюсы, огнеупоры и реагенты для металлургических процессов. Прямые поставки от производителей Азии.",
    icon: "Flame",
    gradient: "from-orange-500 to-red-600",
  },
  {
    slug: "proizvodstvo-pigmentov",
    name: "Производство пигментов",
    short: "Сырьё для пигментов и красок",
    description:
      "Пигменты, красители и сырьё для лакокрасочной и полиграфической промышленности: диоксид титана, оксиды железа, органические пигменты.",
    icon: "Palette",
    gradient: "from-fuchsia-500 to-pink-600",
  },
  {
    slug: "proizvodstvo-himreagentov",
    name: "Производство химреагентов",
    short: "Сырьё для химпроизводства",
    description:
      "Базовое и промежуточное сырьё для производства химических реагентов: кислоты, щёлочи, растворители и интермедиаты.",
    icon: "FlaskRound",
    gradient: "from-teal-500 to-emerald-600",
  },
  {
    slug: "promyshlennaya-himiya",
    name: "Промышленная химия",
    short: "Универсальные химикаты",
    description:
      "Широкий ассортимент промышленной химии: растворители, спирты, кислоты, ПАВ и вещества для моющих средств. Более 1000 позиций под заказ.",
    icon: "Beaker",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    slug: "promyshlennoe-oborudovanie",
    name: "Промышленное оборудование",
    short: "Станки и механизмы",
    description:
      "Промышленные станки, насосы, компрессоры, теплообменники и линии для производства. Поставка и таможенное оформление под ключ.",
    icon: "Cog",
    gradient: "from-zinc-500 to-slate-600",
  },
  {
    slug: "stroitelnaya-tehnika",
    name: "Строительная техника",
    short: "Спецтехника для строительства",
    description:
      "Экскаваторы, погрузчики, бетонное и дорожное оборудование от азиатских производителей. Поставка контейнерами и негабаритными грузами.",
    icon: "HardHat",
    gradient: "from-yellow-500 to-orange-600",
  },
  {
    slug: "syre-dlya-proizvodstva-shin-i-rti",
    name: "Сырьё для шин и РТИ",
    short: "Каучуки и ингредиенты резины",
    description:
      "Каучуки, технический углерод, ускорители вулканизации и ингредиенты для производства шин и резинотехнических изделий.",
    icon: "Disc3",
    gradient: "from-stone-500 to-zinc-700",
  },
  {
    slug: "truboprovodnaya-armatura",
    name: "Трубопроводная арматура",
    short: "Запорная и регулирующая арматура",
    description:
      "Задвижки, краны, клапаны, затворы и фитинги для трубопроводов промышленного назначения. Подбор по давлению, среде и стандарту.",
    icon: "Wrench",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    slug: "elektrodvigateli",
    name: "Электродвигатели G-YB2",
    short: "Взрывозащищённые двигатели",
    description:
      "Взрывозащищённые электродвигатели серии G-YB2 для опасных производств. Подбор по мощности, исполнению и классу защиты.",
    icon: "Zap",
    gradient: "from-amber-500 to-yellow-600",
  },
];

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);
