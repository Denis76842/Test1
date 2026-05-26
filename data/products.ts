export type Availability = "in_stock" | "on_order";

export type Product = {
  slug: string;
  name: string;
  category: string;
  cas?: string;
  formula?: string;
  synonyms?: string[];
  packaging: string;
  price: number | "on_request";
  unit?: string;
  availability: Availability;
  description: string;
  specs?: { label: string; value: string }[];
};

export const products: Product[] = [
  // ── Промышленная химия ─────────────────────────────────────────
  {
    slug: "izopropilovyy-spirt",
    name: "Изопропиловый спирт",
    category: "promyshlennaya-himiya",
    cas: "67-63-0",
    formula: "C3H8O",
    synonyms: ["ИПС", "Изопропанол", "Propan-2-ol"],
    packaging: "Канистра 20 л / бочка 160 кг",
    price: 23.32,
    unit: "кг",
    availability: "in_stock",
    description:
      "Технический изопропиловый спирт высокой чистоты для растворителей, очистки и дезинфекции. Прямые поставки от азиатских производителей.",
  },
  {
    slug: "n-propanol",
    name: "Н-пропанол",
    category: "promyshlennaya-himiya",
    cas: "71-23-8",
    formula: "C3H8O",
    synonyms: ["1-Пропанол", "Пропиловый спирт"],
    packaging: "Бочка 160 кг",
    price: 35.19,
    unit: "кг",
    availability: "in_stock",
    description:
      "Н-пропанол технический — растворитель для лакокрасочной и химической промышленности.",
  },
  {
    slug: "metanol",
    name: "Метанол технический",
    category: "promyshlennaya-himiya",
    cas: "67-56-1",
    formula: "CH4O",
    synonyms: ["Метиловый спирт"],
    packaging: "Контейнер / автоцистерна",
    price: "on_request",
    availability: "on_order",
    description:
      "Метанол технический для химического синтеза и производства. Поставка крупным оптом.",
  },
  {
    slug: "atseton",
    name: "Ацетон технический",
    category: "promyshlennaya-himiya",
    cas: "67-64-1",
    formula: "C3H6O",
    packaging: "Канистра 20 л / бочка 160 кг",
    price: 28.4,
    unit: "кг",
    availability: "in_stock",
    description:
      "Ацетон технический — универсальный растворитель для промышленности и производства ЛКМ.",
  },
  {
    slug: "etilenglikol",
    name: "Этиленгликоль",
    category: "promyshlennaya-himiya",
    cas: "107-21-1",
    formula: "C2H6O2",
    synonyms: ["Моноэтиленгликоль", "МЭГ"],
    packaging: "Бочка 215 кг / IBC 1000 кг",
    price: 42.1,
    unit: "кг",
    availability: "in_stock",
    description:
      "Моноэтиленгликоль для антифризов, теплоносителей и химического производства.",
  },
  {
    slug: "edkiy-natr",
    name: "Едкий натр (гидроксид натрия)",
    category: "promyshlennaya-himiya",
    cas: "1310-73-2",
    formula: "NaOH",
    synonyms: ["Каустическая сода", "Каустик"],
    packaging: "Мешок 25 кг",
    price: 19.9,
    unit: "кг",
    availability: "in_stock",
    description:
      "Гидроксид натрия в чешуе и гранулах для химической, целлюлозной и пищевой промышленности.",
  },

  // ── Антисептики ────────────────────────────────────────────────
  {
    slug: "hlorid-benzalkoniya",
    name: "Хлорид бензалкония 50%",
    category: "antiseptiki",
    cas: "8001-54-5",
    synonyms: ["БКХ", "Benzalkonium chloride"],
    packaging: "Канистра 25 кг",
    price: 24.29,
    unit: "кг",
    availability: "in_stock",
    description:
      "Действующее вещество для дезинфицирующих средств широкого спектра. Раствор 50%.",
  },
  {
    slug: "didetsildimetilammoniya-hlorid",
    name: "Дидецилдиметиламмония хлорид",
    category: "antiseptiki",
    cas: "7173-51-5",
    synonyms: ["ДДАХ", "DDAC 80%"],
    packaging: "Канистра 25 кг",
    price: 45.48,
    unit: "кг",
    availability: "in_stock",
    description:
      "ЧАС нового поколения для дезинфектантов с пролонгированным действием.",
  },
  {
    slug: "trihlorizotsianurovaya-kislota",
    name: "Трихлоризоциануровая кислота",
    category: "antiseptiki",
    cas: "87-90-1",
    formula: "C3Cl3N3O3",
    synonyms: ["ТХЦК", "TCCA"],
    packaging: "Таблетки/гранулы, мешок 25 кг",
    price: 24.73,
    unit: "кг",
    availability: "in_stock",
    description:
      "Хлорсодержащий дезинфектант для водоподготовки, бассейнов и санитарии.",
  },
  {
    slug: "glutarovyy-aldegid",
    name: "Глутаровый альдегид 50%",
    category: "antiseptiki",
    cas: "111-30-8",
    formula: "C5H8O2",
    packaging: "Канистра 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Глутаровый альдегид для дезинфекции и стерилизации в медицине и АПК.",
  },
  {
    slug: "pgmg-gh",
    name: "Полигексаметиленгуанидин гидрохлорид",
    category: "antiseptiki",
    cas: "57028-96-3",
    synonyms: ["ПГМГ-ГХ"],
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Полимерный биоцид с длительным антимикробным действием, без запаха.",
  },
  {
    slug: "perekis-vodoroda-50",
    name: "Перекись водорода 50%",
    category: "antiseptiki",
    cas: "7722-84-1",
    formula: "H2O2",
    packaging: "Канистра 30 кг / IBC",
    price: 18.5,
    unit: "кг",
    availability: "in_stock",
    description:
      "Пероксид водорода технический для дезинфекции, отбеливания и водоподготовки.",
  },

  // ── Агрохимия ──────────────────────────────────────────────────
  {
    slug: "karbamid",
    name: "Карбамид (мочевина)",
    category: "agro-himiya",
    cas: "57-13-6",
    formula: "CH4N2O",
    synonyms: ["Мочевина", "Urea 46%"],
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Азотное удобрение с содержанием азота 46% для всех типов культур.",
  },
  {
    slug: "sulfat-ammoniya",
    name: "Сульфат аммония",
    category: "agro-himiya",
    cas: "7783-20-2",
    formula: "(NH4)2SO4",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Азотно-серное удобрение, подкисляет почву и улучшает усвоение азота.",
  },
  {
    slug: "monokaliyfosfat",
    name: "Монокалийфосфат (MKP)",
    category: "agro-himiya",
    cas: "7778-77-0",
    formula: "KH2PO4",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Водорастворимое фосфорно-калийное удобрение для фертигации и листовых подкормок.",
  },
  {
    slug: "glifosat-95-tk",
    name: "Глифосат 95% ТК",
    category: "agro-himiya",
    cas: "1071-83-6",
    formula: "C3H8NO5P",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Технический продукт глифосата для производства гербицидов сплошного действия.",
  },
  {
    slug: "imidakloprid-97-tk",
    name: "Имидаклоприд 97% ТК",
    category: "agro-himiya",
    cas: "138261-41-3",
    packaging: "Барабан 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Действующее вещество для производства системных инсектицидов.",
  },
  {
    slug: "gumat-kaliya",
    name: "Гумат калия",
    category: "agro-himiya",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Органоминеральный стимулятор роста и улучшитель почвы на основе гуминовых кислот.",
  },

  // ── Буровая химия ──────────────────────────────────────────────
  {
    slug: "kmc-burovaya",
    name: "КМЦ (карбоксиметилцеллюлоза)",
    category: "burovaya-himiya",
    cas: "9004-32-4",
    synonyms: ["CMC HV/LV"],
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Понизитель фильтрации и регулятор вязкости буровых растворов.",
  },
  {
    slug: "pac-burovaya",
    name: "ПАЦ (полианионная целлюлоза) HV",
    category: "burovaya-himiya",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Полианионная целлюлоза высокой вязкости для стабилизации буровых растворов.",
  },
  {
    slug: "ksantanovaya-kamed-xc",
    name: "Ксантановая камедь (XC-polymer)",
    category: "burovaya-himiya",
    cas: "11138-66-2",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Биополимер для повышения несущей способности и реологии бурового раствора.",
  },
  {
    slug: "barit-api",
    name: "Барит (сульфат бария) API",
    category: "burovaya-himiya",
    cas: "7727-43-7",
    formula: "BaSO4",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Утяжелитель буровых растворов плотностью 4.2 г/см³, стандарт API 13A.",
  },
  {
    slug: "bentonit-burovoy-ocma",
    name: "Бентонит буровой OCMA",
    category: "burovaya-himiya",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Глинопорошок для приготовления буровых растворов, стандарт OCMA/API.",
  },
  {
    slug: "kaustik-cheshuirovannyy",
    name: "Каустическая сода чешуированная",
    category: "burovaya-himiya",
    cas: "1310-73-2",
    formula: "NaOH",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Регулятор pH буровых растворов и реагент для нейтрализации.",
  },

  // ── Буровое оборудование ───────────────────────────────────────
  {
    slug: "burovaya-ustanovka-xsc",
    name: "Буровая установка XCMG XSC10/350",
    category: "burovoe-oborudovanye",
    packaging: "Контейнер / негабарит",
    price: "on_request",
    availability: "on_order",
    description:
      "Гидравлическая буровая установка для скважин на воду и геологоразведки.",
    specs: [
      { label: "Глубина бурения", value: "до 350 м" },
      { label: "Привод", value: "гидравлический" },
      { label: "Производитель", value: "XCMG, Китай" },
    ],
  },
  {
    slug: "burovoy-nasos-3nb-32",
    name: "Буровой насос 3НБ-32",
    category: "burovoe-oborudovanye",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Трёхпоршневой буровой насос для промывки скважин при бурении.",
    specs: [
      { label: "Тип", value: "трёхпоршневой" },
      { label: "Подача", value: "до 32 л/с" },
    ],
  },
  {
    slug: "doloto-sharoshechnoe-215",
    name: "Долото шарошечное 215.9 мм",
    category: "burovoe-oborudovanye",
    packaging: "Ящик",
    price: "on_request",
    availability: "on_order",
    description:
      "Трёхшарошечное долото для бурения скважин в породах средней твёрдости.",
    specs: [
      { label: "Диаметр", value: "215.9 мм" },
      { label: "Тип", value: "TCI / стальное" },
    ],
  },
  {
    slug: "obsadnaya-truba-146",
    name: "Обсадная труба 146 мм",
    category: "burovoe-oborudovanye",
    packaging: "Связка",
    price: "on_request",
    availability: "on_order",
    description:
      "Обсадные трубы с резьбовым соединением для крепления стенок скважины.",
    specs: [
      { label: "Диаметр", value: "146 мм" },
      { label: "Соединение", value: "резьбовое" },
    ],
  },
  {
    slug: "burovoy-klyuch-akb",
    name: "Буровой ключ АКБ-3М2",
    category: "burovoe-oborudovanye",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Автоматический буровой ключ для свинчивания и развинчивания труб.",
  },

  // ── Водоподготовка ─────────────────────────────────────────────
  {
    slug: "poliakrilamid-anionnyy",
    name: "Полиакриламид анионный (флокулянт)",
    category: "vodopodgotovka",
    cas: "9003-05-8",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Флокулянт для осветления воды и обезвоживания осадка на очистных сооружениях.",
  },
  {
    slug: "pac-30",
    name: "Полиалюминия хлорид (PAC) 30%",
    category: "vodopodgotovka",
    cas: "1327-41-9",
    synonyms: ["ПАХ", "Полиоксихлорид алюминия"],
    packaging: "Мешок 25 кг / IBC",
    price: "on_request",
    availability: "on_order",
    description:
      "Эффективный коагулянт для подготовки питьевой и технической воды.",
  },
  {
    slug: "sulfat-alyuminiya",
    name: "Сульфат алюминия",
    category: "vodopodgotovka",
    cas: "10043-01-3",
    formula: "Al2(SO4)3",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Коагулянт для водоочистки и целлюлозно-бумажной промышленности.",
  },
  {
    slug: "gipohlorit-kaltsiya-65",
    name: "Гипохлорит кальция 65%",
    category: "vodopodgotovka",
    cas: "7778-54-3",
    formula: "Ca(ClO)2",
    packaging: "Барабан 40 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Хлорирующий агент для обеззараживания воды и санитарной обработки.",
  },
  {
    slug: "ionoobmennaya-smola-kationit",
    name: "Ионообменная смола (катионит)",
    category: "vodopodgotovka",
    packaging: "Мешок 25 л",
    price: "on_request",
    availability: "on_order",
    description:
      "Сильнокислотный катионит для умягчения и деминерализации воды.",
  },

  // ── Добыча драгметаллов ────────────────────────────────────────
  {
    slug: "tsianid-natriya",
    name: "Цианид натрия 98% (брикеты)",
    category: "dobycha-dragmetallov",
    cas: "143-33-9",
    formula: "NaCN",
    packaging: "Контейнер ISO-tank / биг-бэг",
    price: "on_request",
    availability: "on_order",
    description:
      "Реагент для цианидного выщелачивания золота и серебра. Поставка по спецразрешениям.",
  },
  {
    slug: "aktivirovannyy-ugol-kokosovyy",
    name: "Активированный уголь кокосовый (CIP/CIL)",
    category: "dobycha-dragmetallov",
    packaging: "Мешок 25 кг / биг-бэг",
    price: "on_request",
    availability: "on_order",
    description:
      "Гранулированный кокосовый уголь для сорбции золота из растворов.",
  },
  {
    slug: "butilovyy-ksantogenat-kaliya",
    name: "Бутиловый ксантогенат калия",
    category: "dobycha-dragmetallov",
    cas: "871-58-9",
    packaging: "Барабан 50 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Флотореагент-собиратель для обогащения сульфидных руд.",
  },
  {
    slug: "tsinkovaya-pyl",
    name: "Цинковая пыль",
    category: "dobycha-dragmetallov",
    cas: "7440-66-6",
    formula: "Zn",
    packaging: "Барабан 50 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Цинковая пыль для осаждения благородных металлов (процесс Меррилл-Кроу).",
  },

  // ── Катализаторы ───────────────────────────────────────────────
  {
    slug: "katalizator-gidroochistki-como",
    name: "Катализатор гидроочистки Co-Mo/Al2O3",
    category: "katalizatory",
    packaging: "Барабан / биг-бэг",
    price: "on_request",
    availability: "on_order",
    description:
      "Кобальт-молибденовый катализатор для гидроочистки нефтяных фракций.",
  },
  {
    slug: "katalizator-riforminga-pt",
    name: "Катализатор риформинга Pt/Al2O3",
    category: "katalizatory",
    packaging: "Барабан",
    price: "on_request",
    availability: "on_order",
    description:
      "Платиновый катализатор каталитического риформинга бензинов.",
  },
  {
    slug: "tseolitnyy-katalizator-zsm5",
    name: "Цеолитный катализатор ZSM-5",
    category: "katalizatory",
    cas: "308081-08-5",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Цеолит ZSM-5 для процессов крекинга, изомеризации и синтеза.",
  },
  {
    slug: "nikelevyy-katalizator",
    name: "Никелевый катализатор гидрирования",
    category: "katalizatory",
    packaging: "Барабан",
    price: "on_request",
    availability: "on_order",
    description:
      "Никель на носителе для процессов гидрирования в химии и пищепроме.",
  },
  {
    slug: "vanadievyy-katalizator",
    name: "Ванадиевый катализатор сернокислотный",
    category: "katalizatory",
    packaging: "Барабан",
    price: "on_request",
    availability: "on_order",
    description:
      "Катализатор окисления SO₂ в SO₃ для производства серной кислоты.",
  },

  // ── Кормовая химия ─────────────────────────────────────────────
  {
    slug: "l-lizin-sulfat-70",
    name: "L-лизин сульфат 70%",
    category: "kormovaya-himiya",
    cas: "657-27-2",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Кормовая аминокислота для балансировки рационов в животноводстве.",
  },
  {
    slug: "dl-metionin-99",
    name: "DL-метионин 99%",
    category: "kormovaya-himiya",
    cas: "59-51-8",
    formula: "C5H11NO2S",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Незаменимая аминокислота для птицеводства и свиноводства.",
  },
  {
    slug: "l-treonin-98",
    name: "L-треонин 98.5%",
    category: "kormovaya-himiya",
    cas: "72-19-5",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Кормовая аминокислота для повышения продуктивности животных.",
  },
  {
    slug: "holina-hlorid-60",
    name: "Холина хлорид 60%",
    category: "kormovaya-himiya",
    cas: "67-48-1",
    formula: "C5H14ClNO",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Витаминоподобная добавка на кукурузном носителе для кормов.",
  },
  {
    slug: "monokaltsiyfosfat-mcp",
    name: "Монокальцийфосфат кормовой (MCP)",
    category: "kormovaya-himiya",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Источник фосфора и кальция в рационах сельхозживотных.",
  },

  // ── Лабораторные реактивы ──────────────────────────────────────
  {
    slug: "sernaya-kislota-osch",
    name: "Серная кислота ос.ч.",
    category: "labreaktivy",
    cas: "7664-93-9",
    formula: "H2SO4",
    packaging: "Бутыль 2.5 л",
    price: "on_request",
    availability: "on_order",
    description:
      "Серная кислота особой чистоты для аналитики и лабораторных работ.",
  },
  {
    slug: "solyanaya-kislota-hch",
    name: "Соляная кислота х.ч.",
    category: "labreaktivy",
    cas: "7647-01-0",
    formula: "HCl",
    packaging: "Бутыль 2.5 л",
    price: "on_request",
    availability: "on_order",
    description:
      "Соляная кислота химически чистая для титрования и пробоподготовки.",
  },
  {
    slug: "natriy-hloristyy-hch",
    name: "Натрий хлористый х.ч.",
    category: "labreaktivy",
    cas: "7647-14-5",
    formula: "NaCl",
    packaging: "Банка 1 кг",
    price: 12.0,
    unit: "кг",
    availability: "in_stock",
    description:
      "Хлорид натрия химически чистый для приготовления растворов и сред.",
  },
  {
    slug: "permanganat-kaliya",
    name: "Калий марганцовокислый (перманганат)",
    category: "labreaktivy",
    cas: "7722-64-7",
    formula: "KMnO4",
    packaging: "Банка 1 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Перманганат калия для аналитики, окисления и дезинфекции.",
  },
  {
    slug: "etanol-absolyutirovannyy",
    name: "Этанол абсолютированный",
    category: "labreaktivy",
    cas: "64-17-5",
    formula: "C2H6O",
    packaging: "Бутыль 1 л",
    price: "on_request",
    availability: "on_order",
    description:
      "Безводный этиловый спирт для хроматографии и синтеза.",
  },
  {
    slug: "natriy-tiosulfat",
    name: "Натрий тиосульфат 5-водный",
    category: "labreaktivy",
    cas: "10102-17-7",
    packaging: "Банка 1 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Реактив для йодометрического титрования и фотопроцессов.",
  },

  // ── Металлургия ────────────────────────────────────────────────
  {
    slug: "ferrosilitsiy-fs75",
    name: "Ферросилиций ФС75",
    category: "metallurgiya",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Ферросплав для раскисления и легирования стали и чугуна.",
  },
  {
    slug: "ferromarganets-fmn78",
    name: "Ферромарганец ФМн78",
    category: "metallurgiya",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Высокоуглеродистый ферромарганец для производства сталей.",
  },
  {
    slug: "silikokaltsiy",
    name: "Силикокальций",
    category: "metallurgiya",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Комплексный раскислитель и модификатор для внепечной обработки стали.",
  },
  {
    slug: "grafit-kristallicheskiy",
    name: "Графит кристаллический",
    category: "metallurgiya",
    cas: "7782-42-5",
    formula: "C",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Природный кристаллический графит для металлургии и огнеупоров.",
  },
  {
    slug: "kriolit",
    name: "Криолит (гексафтороалюминат натрия)",
    category: "metallurgiya",
    cas: "15096-52-3",
    formula: "Na3AlF6",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Флюс для электролитического производства алюминия и сварки.",
  },

  // ── Производство пигментов ─────────────────────────────────────
  {
    slug: "dioksid-titana-r902",
    name: "Диоксид титана рутил R-902",
    category: "proizvodstvo-pigmentov",
    cas: "13463-67-7",
    formula: "TiO2",
    synonyms: ["Двуокись титана", "TiO2 рутил"],
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Универсальный белый пигмент для ЛКМ, пластика и бумаги.",
  },
  {
    slug: "oksid-zheleza-krasnyy-130",
    name: "Оксид железа красный 130",
    category: "proizvodstvo-pigmentov",
    cas: "1309-37-1",
    formula: "Fe2O3",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Железооксидный пигмент для бетона, краски и тротуарной плитки.",
  },
  {
    slug: "oksid-zheleza-zheltyy-313",
    name: "Оксид железа жёлтый 313",
    category: "proizvodstvo-pigmentov",
    cas: "51274-00-1",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Жёлтый железооксидный пигмент для строительных и лакокрасочных материалов.",
  },
  {
    slug: "ftalotsianinovyy-siniy-153",
    name: "Фталоцианиновый синий 15:3",
    category: "proizvodstvo-pigmentov",
    cas: "147-14-8",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Органический пигмент синего цвета для красок, пластмасс и чернил.",
  },
  {
    slug: "tsinkovye-belila",
    name: "Цинковые белила (оксид цинка)",
    category: "proizvodstvo-pigmentov",
    cas: "1314-13-2",
    formula: "ZnO",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Оксид цинка как белый пигмент и функциональная добавка.",
  },

  // ── Производство химреагентов ──────────────────────────────────
  {
    slug: "limonnaya-kislota",
    name: "Лимонная кислота моногидрат",
    category: "proizvodstvo-himreagentov",
    cas: "5949-29-1",
    formula: "C6H8O7",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Пищевая и техническая лимонная кислота для производства и водоподготовки.",
  },
  {
    slug: "uksusnaya-kislota-ledyanaya",
    name: "Уксусная кислота ледяная",
    category: "proizvodstvo-himreagentov",
    cas: "64-19-7",
    formula: "C2H4O2",
    packaging: "Канистра 25 кг / IBC",
    price: "on_request",
    availability: "on_order",
    description:
      "Ледяная уксусная кислота для синтеза и производства реагентов.",
  },
  {
    slug: "fosfornaya-kislota-85",
    name: "Фосфорная кислота 85%",
    category: "proizvodstvo-himreagentov",
    cas: "7664-38-2",
    formula: "H3PO4",
    packaging: "Канистра 35 кг / IBC",
    price: "on_request",
    availability: "on_order",
    description:
      "Ортофосфорная кислота техническая и пищевая для производства.",
  },
  {
    slug: "kaltsinirovannaya-soda",
    name: "Кальцинированная сода",
    category: "proizvodstvo-himreagentov",
    cas: "497-19-8",
    formula: "Na2CO3",
    synonyms: ["Карбонат натрия", "Сода Light/Dense"],
    packaging: "Мешок 25 кг / биг-бэг",
    price: "on_request",
    availability: "on_order",
    description:
      "Карбонат натрия для стекольной, химической и моющей промышленности.",
  },
  {
    slug: "ammiachnaya-selitra",
    name: "Аммиачная селитра техническая",
    category: "proizvodstvo-himreagentov",
    cas: "6484-52-2",
    formula: "NH4NO3",
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Нитрат аммония технический для производства и спецприменений.",
  },

  // ── Промышленное оборудование ──────────────────────────────────
  {
    slug: "vintovoy-kompressor-75",
    name: "Винтовой компрессор 7.5 кВт",
    category: "promyshlennoe-oborudovanie",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Винтовой воздушный компрессор для цехов и производственных линий.",
    specs: [
      { label: "Мощность", value: "7.5 кВт" },
      { label: "Давление", value: "8 бар" },
      { label: "Производительность", value: "1.1 м³/мин" },
    ],
  },
  {
    slug: "tsentrobezhnyy-nasos-ih",
    name: "Центробежный насос IH 50-32",
    category: "promyshlennoe-oborudovanie",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Химический центробежный насос из нержавеющей стали для агрессивных сред.",
    specs: [
      { label: "Подача", value: "до 12.5 м³/ч" },
      { label: "Материал", value: "нерж. сталь 304/316" },
    ],
  },
  {
    slug: "plastinchatyy-teploobmennik",
    name: "Пластинчатый теплообменник",
    category: "promyshlennoe-oborudovanie",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Разборный пластинчатый теплообменник под технологическую задачу.",
    specs: [
      { label: "Материал пластин", value: "AISI 316" },
      { label: "Исполнение", value: "разборный" },
    ],
  },
  {
    slug: "dizelnyy-generator-100",
    name: "Дизельный генератор 100 кВт",
    category: "promyshlennoe-oborudovanie",
    packaging: "Контейнер / на раме",
    price: "on_request",
    availability: "on_order",
    description:
      "Дизель-генераторная установка для резервного и основного электроснабжения.",
    specs: [
      { label: "Мощность", value: "100 кВт" },
      { label: "Исполнение", value: "открытое / в кожухе" },
    ],
  },
  {
    slug: "lentochnyy-konveyer",
    name: "Ленточный конвейер (секция)",
    category: "promyshlennoe-oborudovanie",
    packaging: "Негабарит",
    price: "on_request",
    availability: "on_order",
    description:
      "Секция ленточного конвейера для транспортировки сыпучих материалов.",
  },

  // ── Строительная техника ───────────────────────────────────────
  {
    slug: "ekskavator-pogruzchik-xcmg",
    name: "Экскаватор-погрузчик XCMG",
    category: "stroitelnaya-tehnika",
    packaging: "Своим ходом / трал",
    price: "on_request",
    availability: "on_order",
    description:
      "Универсальный экскаватор-погрузчик для земляных и погрузочных работ.",
    specs: [
      { label: "Производитель", value: "XCMG, Китай" },
      { label: "Объём ковша", value: "1.0 м³" },
    ],
  },
  {
    slug: "frontalnyy-pogruzchik-3t",
    name: "Фронтальный погрузчик 3 т",
    category: "stroitelnaya-tehnika",
    packaging: "Трал",
    price: "on_request",
    availability: "on_order",
    description:
      "Колёсный фронтальный погрузчик грузоподъёмностью 3 тонны.",
    specs: [
      { label: "Грузоподъёмность", value: "3 000 кг" },
      { label: "Объём ковша", value: "1.8 м³" },
    ],
  },
  {
    slug: "avtobetonosmesitel-8",
    name: "Автобетоносмеситель 8 м³",
    category: "stroitelnaya-tehnika",
    packaging: "Своим ходом",
    price: "on_request",
    availability: "on_order",
    description:
      "Автобетоносмеситель на шасси для доставки товарного бетона.",
    specs: [{ label: "Объём барабана", value: "8 м³" }],
  },
  {
    slug: "bashennyy-kran-sektsiya",
    name: "Башенный кран",
    category: "stroitelnaya-tehnika",
    packaging: "Контейнер / негабарит",
    price: "on_request",
    availability: "on_order",
    description:
      "Башенный кран для высотного строительства, поставка с монтажом.",
  },
  {
    slug: "vibroplita-90",
    name: "Виброплита 90 кг",
    category: "stroitelnaya-tehnika",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Реверсивная виброплита для уплотнения грунта и асфальта.",
    specs: [{ label: "Масса", value: "90 кг" }],
  },

  // ── Сырьё для шин и РТИ ─────────────────────────────────────────
  {
    slug: "kauchuk-sbr-1502",
    name: "Бутадиен-стирольный каучук SBR-1502",
    category: "syre-dlya-proizvodstva-shin-i-rti",
    cas: "9003-55-8",
    packaging: "Кипа 35 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Синтетический каучук SBR для производства шин и РТИ.",
  },
  {
    slug: "tehnicheskiy-uglerod-n330",
    name: "Технический углерод N330",
    category: "syre-dlya-proizvodstva-shin-i-rti",
    cas: "1333-86-4",
    synonyms: ["Сажа", "Carbon black"],
    packaging: "Биг-бэг 1000 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Усиливающий наполнитель резиновых смесей и пластиков.",
  },
  {
    slug: "oksid-tsinka-997",
    name: "Оксид цинка 99.7%",
    category: "syre-dlya-proizvodstva-shin-i-rti",
    cas: "1314-13-2",
    formula: "ZnO",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Активатор вулканизации резиновых смесей.",
  },
  {
    slug: "sera-tehnicheskaya-molotaya",
    name: "Сера техническая молотая",
    category: "syre-dlya-proizvodstva-shin-i-rti",
    cas: "7704-34-9",
    formula: "S",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Вулканизирующий агент для производства резины.",
  },
  {
    slug: "uskoritel-tbbs-ns",
    name: "Ускоритель вулканизации TBBS (NS)",
    category: "syre-dlya-proizvodstva-shin-i-rti",
    cas: "95-31-8",
    packaging: "Мешок 25 кг",
    price: "on_request",
    availability: "on_order",
    description:
      "Сульфенамидный ускоритель вулканизации с замедленным началом.",
  },

  // ── Трубопроводная арматура ────────────────────────────────────
  {
    slug: "zadvizhka-klinovaya-dn100",
    name: "Задвижка клиновая DN100 PN16",
    category: "truboprovodnaya-armatura",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Стальная клиновая задвижка для трубопроводов воды, пара и нефтепродуктов.",
    specs: [
      { label: "Условный проход", value: "DN100" },
      { label: "Давление", value: "PN16" },
      { label: "Материал", value: "сталь" },
    ],
  },
  {
    slug: "sharovoy-kran-dn50",
    name: "Шаровой кран DN50 PN40",
    category: "truboprovodnaya-armatura",
    packaging: "Коробка",
    price: "on_request",
    availability: "on_order",
    description:
      "Фланцевый шаровой кран для запорных операций на трубопроводах.",
    specs: [
      { label: "Условный проход", value: "DN50" },
      { label: "Давление", value: "PN40" },
    ],
  },
  {
    slug: "zatvor-diskovyy-dn150",
    name: "Затвор дисковый поворотный DN150",
    category: "truboprovodnaya-armatura",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Поворотный дисковый затвор с редуктором для регулирования потока.",
    specs: [
      { label: "Условный проход", value: "DN150" },
      { label: "Привод", value: "редуктор / ручной" },
    ],
  },
  {
    slug: "obratnyy-klapan-dn80",
    name: "Обратный клапан DN80",
    category: "truboprovodnaya-armatura",
    packaging: "Коробка",
    price: "on_request",
    availability: "on_order",
    description:
      "Обратный клапан для предотвращения обратного потока среды.",
    specs: [{ label: "Условный проход", value: "DN80" }],
  },
  {
    slug: "flanets-stalnoy-dn100",
    name: "Фланец стальной DN100",
    category: "truboprovodnaya-armatura",
    packaging: "Связка",
    price: "on_request",
    availability: "on_order",
    description:
      "Приварной стальной фланец для трубопроводных соединений.",
    specs: [{ label: "Условный проход", value: "DN100" }],
  },

  // ── Электродвигатели G-YB2 ─────────────────────────────────────
  {
    slug: "elektrodvigatel-gyb2-75",
    name: "Электродвигатель G-YB2 7.5 кВт",
    category: "elektrodvigateli",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Взрывозащищённый асинхронный электродвигатель для опасных производств.",
    specs: [
      { label: "Мощность", value: "7.5 кВт" },
      { label: "Частота вращения", value: "1500 об/мин" },
      { label: "Взрывозащита", value: "Ex d IIB T4" },
    ],
  },
  {
    slug: "elektrodvigatel-gyb2-15",
    name: "Электродвигатель G-YB2 15 кВт",
    category: "elektrodvigateli",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Взрывозащищённый электродвигатель серии G-YB2 для химии и нефтегаза.",
    specs: [
      { label: "Мощность", value: "15 кВт" },
      { label: "Частота вращения", value: "1500 об/мин" },
      { label: "Взрывозащита", value: "Ex d IIB T4" },
    ],
  },
  {
    slug: "elektrodvigatel-gyb2-30",
    name: "Электродвигатель G-YB2 30 кВт",
    category: "elektrodvigateli",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Взрывозащищённый двигатель повышенной мощности для промышленных насосов.",
    specs: [
      { label: "Мощность", value: "30 кВт" },
      { label: "Взрывозащита", value: "Ex d IIB T4" },
    ],
  },
  {
    slug: "elektrodvigatel-gyb2-55",
    name: "Электродвигатель G-YB2 55 кВт",
    category: "elektrodvigateli",
    packaging: "Паллета",
    price: "on_request",
    availability: "on_order",
    description:
      "Взрывозащищённый электродвигатель для тяжёлых производственных нагрузок.",
    specs: [
      { label: "Мощность", value: "55 кВт" },
      { label: "Взрывозащита", value: "Ex d IIB T4" },
    ],
  },
  {
    slug: "elektrodvigatel-gyb2-90",
    name: "Электродвигатель G-YB2 90 кВт",
    category: "elektrodvigateli",
    packaging: "Негабарит",
    price: "on_request",
    availability: "on_order",
    description:
      "Мощный взрывозащищённый двигатель для компрессоров и насосных станций.",
    specs: [
      { label: "Мощность", value: "90 кВт" },
      { label: "Взрывозащита", value: "Ex d IIB T4" },
    ],
  },
];

export const productBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const productsByCategory = (categorySlug: string) =>
  products.filter((p) => p.category === categorySlug);
