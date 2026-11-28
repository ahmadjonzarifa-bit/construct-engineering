# SPEC (Technical Specification & Architecture)
## Проект: «КонструктИнжиниринг» (ConstructEng Platform)

### 1. Архитектура и Стек Технологий
* **Фронтенд-фреймворк:** React 19 + TypeScript (Strict Mode)
* **Сборщик:** Vite 8+
* **Стилизация:** Tailwind CSS v4 + кастомная дизайн-система Clean Modern SaaS
* **Иконки:** `lucide-react`
* **Роутинг:** `react-router-dom` v7
* **Стейт-менеджмент:** Zustand 5 (глобальное состояние калькулятора, параметров проекта, темы и истории запросов)
* **Локальное хранилище данных (Offline-first / MVP database):** Dexie.js (IndexedDB) + `localStorage` для сохранения проектов клиента, сохраненных расчетов и диалогов с AI
* **AI Интеграция:** Google Gemini API 3.1 Flash Lite (`gemini-2.5-flash-lite` / `gemini-3.1-flash-lite`) с прямым REST/SDK клиентом, поддержкой системных инженерных инструкций и стримингом ответов
* **Качество кода:** Oxlint, ESLint, TypeScript Typecheck (`tsc -b`)
* **Тестирование:** Playwright (End-to-End тестирование всех ключевых сценариев: калькулятор, переключение тем, AI-чат, личный кабинет)
* **Деплоймент и CI/CD:** GitHub CLI (`gh`), Vercel CLI

---

### 2. Структура Директорий Проекта
```
d:/Исахан/CMS/
├── public/                 # Статические ассеты, favicon, фото кейсов
├── src/
│   ├── assets/             # Изображения узлов, стройплощадок, текстуры
│   ├── components/
│   │   ├── common/         # Header, Footer, Button, Modal, Card, Badge, ThemeToggle
│   │   ├── scheme/         # Интерактивная 2D/3D схема объекта (HouseSection, NodeHotspot, LoadDiagram)
│   │   ├── calculator/     # Форма параметров (фундамент, стены, перекрытия, нагрузки, смета)
│   │   ├── ai/             # Floating Gemini Drawer, ChatMessage, QuickPrompts, ApiKeyModal
│   │   ├── cabinet/        # Личный кабинет (ProjectTracker, DocumentArchive, RequestModal)
│   │   └── portfolio/      # Карточки проектов с ТЭП, фильтры, слайдер фото
│   ├── context/            # ThemeContext (Dark/Light)
│   ├── hooks/              # useCalculator, useGeminiAI, useTheme, useProjects
│   ├── lib/
│   │   ├── gemini.ts       # Клиент Gemini 3.1 Flash Lite (streaming, system prompt, audit prompt)
│   │   ├── calculations.ts # Инженерные формулы (нагрузки по СП 20.13330, давление грунта, материалы)
│   │   ├── defaultData.ts  # Демо-проекты, типовые конструкции, нормативные коэффициенты
│   │   └── db.ts           # Dexie IndexedDB схемы (проекты, документы, диалоги)
│   ├── pages/
│   │   ├── HomePage.tsx    # Главный SaaS-лендинг + встроенный быстрый конфигуратор
│   │   ├── CalculatorPage.tsx # Полноэкранная интерактивная схема и калькулятор
│   │   ├── CabinetPage.tsx # Личный кабинет клиента с трекингом и документами
│   │   ├── PortfolioPage.tsx # Каталог выполненных кейсов с ТЭП
│   │   └── NormsPage.tsx   # Инженерный справочник и стандарты (СП, СНиП, ГОСТ)
│   ├── types/              # TypeScript интерфейсы и схемы типов
│   ├── App.tsx             # Корневой компонент с Layout и роутером
│   ├── index.css           # Tailwind v4 стили, дизайн-токены
│   └── main.tsx            # Точка входа React
├── e2e/                    # Playwright E2E тесты
│   ├── navigation.spec.ts
│   ├── calculator.spec.ts
│   ├── ai-consultant.spec.ts
│   └── cabinet.spec.ts
├── playwright.config.ts    # Конфигурация Playwright
├── PRD.md
├── SPEC.md
├── TASKS.md
└── package.json
```

---

### 3. Модели Данных (TypeScript Data Models)

#### 3.1. Параметры здания и конструктива (`HouseBuildingParams`)
```typescript
export interface BuildingDimensions {
  lengthM: number;       // Длина, м (например, 10)
  widthM: number;        // Ширина, м (например, 12)
  floorsCount: number;   // Количество этажей (1, 2, 3, мансарда)
  floorHeightM: number;  // Высота этажа, м (например, 3.0)
  roofType: 'gable' | 'hip' | 'flat' | 'mansard'; // Тип кровли
  snowRegion: 1 | 2 | 3 | 4 | 5; // Снеговой район (СП 20.13330)
}

export interface FoundationParams {
  type: 'slab' | 'strip' | 'piles_grillage' | 'usphp'; // Плита / Лента / Сваи / УШП
  thicknessMm: number;    // Толщина плиты или ленты (например, 300мм)
  concreteGrade: 'B20' | 'B25' | 'B30'; // Класс бетона
  soilType: 'clay' | 'loam' | 'sand' | 'rock'; // Тип грунта (глина, суглинок, песок, скала)
  waterTableM: number;    // Уровень грунтовых вод, м
}

export interface WallsParams {
  material: 'aerated_concrete' | 'brick' | 'ceramic_block' | 'timber_frame';
  density: string;        // Например, D400, D500, М150
  wallThicknessMm: number;// 300, 375, 400, 500
  insulationType: 'mineral_wool' | 'eps' | 'pir' | 'none';
  insulationThicknessMm: number;
}

export interface SlabsParams {
  type: 'monolithic_concrete' | 'precast_slabs' | 'timber_beams';
  thicknessMm: number;
}
```

#### 3.2. Результаты расчетов (`CalculationResults`)
```typescript
export interface CalculationResults {
  totalAreaSqm: number;         // Общая площадь, м²
  buildingVolumeCubM: number;   // Строительный объем, м³
  deadLoadTonnes: number;       // Постоянная нагрузка (собственный вес конструкций), т
  liveLoadTonnes: number;       // Полезная временная нагрузка, т
  snowWindLoadTonnes: number;   // Снеговая + ветровая нагрузка, т
  totalLoadOnFoundationKn: number; // Суммарная нагрузка на фундамент, кН
  groundPressureKpa: number;    // Расчетное давление на грунт, кПа
  groundResistanceKpa: number;  // Расчетное сопротивление грунта R0, кПа
  safetyFactor: number;         // Коэффициент запаса несущей способности
  estimatedCostRub: {
    foundation: number;
    wallsAndSlabs: number;
    roof: number;
    engineeringBasics: number;
    total: number;
  };
  warnings: string[];           // Предупреждения (например, «Превышено давление на грунт для суглинка!»)
}
```

#### 3.3. Модель Личного Кабинета (`ClientProject`)
```typescript
export interface ClientProject {
  id: string;
  name: string;
  address: string;
  createdAt: string;
  status: 'draft' | 'under_review' | 'calculation_ready' | 'working_drawings' | 'approved';
  totalCost: number;
  progressPercent: number;
  documents: {
    id: string;
    title: string;
    type: 'pdf' | 'dwg' | 'xlsx';
    size: string;
    date: string;
    downloadUrl: string;
  }[];
  timeline: {
    step: string;
    date: string;
    completed: boolean;
    current: boolean;
  }[];
}
```

---

### 4. Инженерный Движок Расчетов (`calculations.ts`)
1. **Расчет собственного веса:**
   - Бетон: 2500 кг/м³
   - Газобетон D400: 500 кг/м³ (с учетом штукатурки и армирования)
   - Кирпич: 1800 кг/м³
   - Сборные плиты ж/б: 350 кг/м²
   - Кровля со стропильной системой: 50-70 кг/м²
2. **Снеговая нагрузка (СП 20.13330.2016):**
   - $S_g$ по районам: I (80 кг/м²), II (120 кг/м²), III (180 кг/м²), IV (240 кг/м²), V (320 кг/м²).
3. **Полезная нагрузка жилых помещений:** 150 кг/м² (1.5 кПа).
4. **Проверка несущей способности основания:**
   $$\sigma = \frac{N}{A} \le R$$
   Где $\sigma$ — расчетное давление по подошве фундамента, $N$ — вертикальная нагрузка, $A$ — площадь опирания фундамента, $R$ — нормативное расчетное сопротивление грунта.

---

### 5. Интеграция с Gemini 3.1 Flash Lite API
* **Модель:** `gemini-3.1-flash-lite` (резервный fallback: `gemini-2.5-flash-lite`).
* **Системный промпт:** Роль ГИПа (Главного инженера проекта) с 20-летним опытом в конструкциях гражданских малоэтажных зданий.
* **Функция передачи контекста проекта:** Текущие выбранные параметры (размеры, нагрузки, тип грунта, толщина стен) формируются в JSON-сводку и отправляются системным контекстом.
* **Функционал:**
  - Оценка рисков промерзания и пучения грунта.
  - Рекомендация сечений арматуры (А500С Ø12-14мм) и шага вязки.
  - Консультация по маркам утеплителей и паропроницаемости стеновых пирогов.
  - Стриминговая генерация ответов с отображением разметки Markdown, формул и списков.

---

### 6. Дизайн-система и Токены
* **Цветовая палитра:**
  - `primary`: `#0F172A` (slate-900), `#1E40AF` (blue-800), `#2563EB` (blue-600)
  - `accent`: `#06B6D4` (cyan-500), `#F97316` (orange-500)
  - `background`: Светлая (`#F8FAFC`, `#FFFFFF`), Темная (`#0A0E17`, `#111827`, `#1E293B`)
  - `border`: `#E2E8F0` (light), `#334155` (dark)
* **Типографика:** System Font Stack (`Roboto, Segoe UI, -apple-system, sans-serif`), Monospace (`ui-monospace, SFMono-Regular, Menlo, monospace`) для числовых расчетов.
* **UI Компоненты:** Glassmorphism хедера, Clean SaaS карточки с `shadow-sm`, плавные переходы цветов `transition-colors duration-200`.
* **Доступность:** Полная поддержка клавиатурной навигации, aria-метки для переключателей и вкладок.
