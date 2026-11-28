import type { HouseBuildingParams, ClientProject, NormStandard } from '../types/engineering';
import { calculateStructuralLoads } from './calculations';

export const DEFAULT_BUILDING_PARAMS: HouseBuildingParams = {
  dimensions: {
    lengthM: 12,
    widthM: 10,
    floorsCount: 2,
    floorHeightM: 3.0,
    roofType: 'gable',
    snowRegion: 3, // Московский регион (1.8 кПа)
  },
  foundation: {
    type: 'slab',
    thicknessMm: 300,
    concreteGrade: 'B25',
    soilType: 'loam',
    waterTableM: 2.1,
    insulationBase: true,
  },
  walls: {
    material: 'aerated_concrete',
    density: 'D400',
    wallThicknessMm: 400,
    insulationType: 'mineral_wool',
    insulationThicknessMm: 100,
  },
  slabs: {
    type: 'monolithic_concrete',
    thicknessMm: 180,
  },
};

export const INITIAL_DEMO_PROJECTS: ClientProject[] = [
  {
    id: 'proj-001',
    name: 'Коттедж «Северная Ривьера» (Новорижское шоссе)',
    address: 'Московская обл., Истринский р-н, к/п Лесное',
    createdAt: '2026-10-14',
    status: 'working_drawings',
    buildingParams: DEFAULT_BUILDING_PARAMS,
    results: calculateStructuralLoads(DEFAULT_BUILDING_PARAMS),
    totalCost: 11450000,
    progressPercent: 75,
    documents: [
      {
        id: 'doc-1',
        title: 'Раздел КР: Конструкции железобетонные (Фундаментная плита 300мм)',
        type: 'pdf',
        size: '14.2 MB',
        date: '2026-10-25',
        downloadUrl: '#',
      },
      {
        id: 'doc-2',
        title: 'Сводный сметный расчет стоимости строительных материалов',
        type: 'xlsx',
        size: '1.8 MB',
        date: '2026-10-28',
        downloadUrl: '#',
      },
      {
        id: 'doc-3',
        title: 'Схема армирования несущих монолитных перекрытий и колонн',
        type: 'dwg',
        size: '22.5 MB',
        date: '2026-11-05',
        downloadUrl: '#',
      },
    ],
    timeline: [
      { step: 'Инженерно-геологические изыскания грунтов', date: '14.10.2026', completed: true, current: false },
      { step: 'Сбор нагрузок и расчет фундамента по СП 22.13330', date: '20.10.2026', completed: true, current: false },
      { step: 'Разработка рабочей документации (КР + АР)', date: '05.11.2026', completed: true, current: true },
      { step: 'Согласование и передача комплекта чертежей на стройплощадку', date: '02.12.2026', completed: false, current: false },
    ],
  },
  {
    id: 'proj-002',
    name: 'Эко-резиденция «Хвойный Берег»',
    address: 'Ленинградская обл., Выборгский р-н, оз. Глубокое',
    createdAt: '2026-11-01',
    status: 'under_review',
    buildingParams: {
      ...DEFAULT_BUILDING_PARAMS,
      dimensions: {
        ...DEFAULT_BUILDING_PARAMS.dimensions,
        lengthM: 14,
        widthM: 11,
        floorsCount: 1,
        roofType: 'flat',
      },
      foundation: {
        ...DEFAULT_BUILDING_PARAMS.foundation,
        type: 'usphp',
        thicknessMm: 250,
      },
    },
    results: calculateStructuralLoads({
      ...DEFAULT_BUILDING_PARAMS,
      dimensions: {
        ...DEFAULT_BUILDING_PARAMS.dimensions,
        lengthM: 14,
        widthM: 11,
        floorsCount: 1,
        roofType: 'flat',
      },
    }),
    totalCost: 8900000,
    progressPercent: 40,
    documents: [
      {
        id: 'doc-4',
        title: 'Эскизный проект и теплотехнический расчет ограждающих конструкций',
        type: 'pdf',
        size: '8.4 MB',
        date: '2026-11-10',
        downloadUrl: '#',
      },
    ],
    timeline: [
      { step: 'Топографическая съемка и анализ грунтов', date: '02.11.2026', completed: true, current: false },
      { step: 'Расчет УШП фундамента со встроенным теплым полом', date: '12.11.2026', completed: true, current: true },
      { step: 'Формирование ведомости объемов работ (ВОР)', date: '28.11.2026', completed: false, current: false },
    ],
  },
];

export const PORTFOLIO_CASES = [
  {
    id: 'case-1',
    title: 'Двухэтажный коттедж в стиле хай-тек 240 м²',
    location: 'Московская обл., КП «Миллениум Парк»',
    area: '240 м²',
    floors: '2 этажа + эксплуатируемая кровля',
    foundation: 'Монолитная ж/б плита 300 мм с ребрами вверх',
    walls: 'Крупноформатный поризованный блок Porotherm 38',
    budget: '14 800 000 ₽',
    savings: '1 450 000 ₽ (оптимизация армирования по МКЭ)',
    timeline: '45 дней проектирование, 5 месяцев возведение коробки',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Комплексный конструктивный расчет несущих пилонов и безбалочного монолитного перекрытия с пролетом 7.2м. Проведен пространственный расчет в расчетном комплексе, исключивший прогибы перекрытия.',
  },
  {
    id: 'case-2',
    title: 'Загородный дом из клееного бруса с монолитным цоколем',
    location: 'Ленинградская обл., Репино',
    area: '310 м²',
    floors: '1 этаж + полуцокольный этаж',
    foundation: 'Утепленная шведская плита (УШП) с дренажем глубокого заложения',
    walls: 'Клееный брус 240 мм + монолитный ж/б цоколь',
    budget: '19 200 000 ₽',
    savings: '890 000 ₽ на отоплении за счет интеграции терморазрывов',
    timeline: '30 дней рабочий проект КД/КЖ',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    description: 'Сложный рельеф с перепадом высот 2.4м. Запроектирована подпорная стена, совмещенная с цоколем здания, обеспечившая 100% стабильность склона.',
  },
  {
    id: 'case-3',
    title: 'Энергоэффективный дом из газобетона 180 м²',
    location: 'Калужская обл., Боровск',
    area: '180 м²',
    floors: '1 этаж с двусветной гостиной',
    foundation: 'Ленточный мелкозаглубленный с утепленной отмосткой',
    walls: 'Газобетонные блоки D400 400 мм на клей-пене',
    budget: '9 400 000 ₽',
    savings: '620 000 ₽ за счет отказа от дорогостоящей свайной техники',
    timeline: '25 дней полный комплект документации',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Инженерный расчет показал достаточную несущую способность суглинков для МЗЛФ при условии утепления отмостки на 1.2м по периметру для устранения морозного пучения.',
  },
];

export const NORMS_CATALOG: NormStandard[] = [
  {
    code: 'СП 20.13330.2016',
    title: 'Нагрузки и воздействия (Актуализированная редакция СНиП 2.01.07-85*)',
    category: 'Нагрузки',
    keyRules: [
      'Определение нормативных снеговых нагрузок по снеговым районам РФ (I–VIII)',
      'Коэффициенты надежности по нагрузке для собственного веса конструкций γf = 1.05 - 1.3',
      'Нормативная полезная нагрузка на перекрытия жилых зданий: 1.5 кПа (150 кг/м²)',
    ],
    link: 'https://docs.cntd.ru/document/456044318',
  },
  {
    code: 'СП 22.13330.2016',
    title: 'Основания зданий и сооружений (СНиП 2.02.01-83*)',
    category: 'Основания',
    keyRules: [
      'Расчет деформаций основания методом послойного суммирования',
      'Проверка краевых и средних давлений под подошвой фундамента: p ≤ R',
      'Учет влияния уровня грунтовых вод и сезонного морозного пучения грунтов',
    ],
    link: 'https://docs.cntd.ru/document/456044319',
  },
  {
    code: 'СП 63.13330.2018',
    title: 'Бетонные и железобетонные конструкции. Основные положения',
    category: 'Конструкции',
    keyRules: [
      'Минимальный процент продольного армирования железобетонных элементов (не менее 0.1%)',
      'Требования к защитному слою бетона для рабочей арматуры в фундаментах (не менее 40-50 мм)',
      'Расчет по двум предельным состояниям: по несущей способности (I) и по раскрытию трещин (II)',
    ],
    link: 'https://docs.cntd.ru/document/551522067',
  },
  {
    code: 'СП 15.13330.2020',
    title: 'Каменные и армокаменные конструкции',
    category: 'Конструкции',
    keyRules: [
      'Обязательное устройство монолитных распределительных поясов (армопоясов) под перекрытия',
      'Опирание сборных плит перекрытия на стену из газобетона — не менее 120 мм через армопояс',
      'Конструктивное армирование подоконных зон и каждого 3-4 ряда кладки базальтовой сеткой',
    ],
    link: 'https://docs.cntd.ru/document/573244243',
  },
  {
    code: 'СП 50.13330.2012',
    title: 'Тепловая защита зданий',
    category: 'Теплотехника',
    keyRules: [
      'Требуемое сопротивление теплопередаче R₀тр стен для Московского региона: не менее 3.14 м²·°С/Вт',
      'Исключение теплопроводных включений («мостиков холода») в узлах примыкания плит и перемычек',
    ],
    link: 'https://docs.cntd.ru/document/1200095525',
  },
];
