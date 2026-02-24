# Техническое задание на разработку веб-сайта
## AG Auto Serwis - Автосервис в Польше

---

## 1. Общая информация о проекте

### 1.1. Информация о компании

| Параметр | Значение |
|----------|----------|
| **Название** | Andrzej Golański AG Auto Serwis |
| **Адрес** | ul. Mstowska 50, 42-256 Olsztyn, woj. śląskie, Polska |
| **Телефон** | 609 901 945 |
| **NIP** | 5771324453 |
| **GPS координаты** | 50.75089N, 19.26921E |
| **Владелец** | Andrzej Golański |

### 1.2. Цель проекта

Создание современного многоязычного веб-сайта для автосервиса AG Auto Serwis с целью:
- Повышения узнаваемости бренда
- Привлечения новых клиентов
- Предоставления информации об услугах
- Улучшения локального SEO и GEO позиционирования

### 1.3. Целевая аудитория

- Жители региона Силезия (śląskie)
- Владельцы автомобилей (легковые и грузовые)
- Польские, украинские и англоязычные клиенты

---

## 2. Требования к сайту

### 2.1. Языковые версии

| Язык | Код | Приоритет |
|------|-----|-----------|
| Польский (основной) | pl | Высокий |
| Украинский | ua | Высокий |
| Английский | en | Средний |

### 2.2. Дизайн

- **Тема**: Тёмная (Dark Theme)
- **Стиль**: Современный, минималистичный
- **Адаптивность**: Полностью адаптивный (Mobile-first)
- **Цветовая схема**:
  - Основной фон: #0D0D0D / #1A1A1A
  - Акцентный цвет: #FF6B00 (оранжевый) или #E63946 (красный)
  - Текст: #FFFFFF / #B3B3B3
  - Дополнительный: #2D2D2D (карточки)

### 2.3. Функциональные требования

#### Обязательные функции:
- [x] Список услуг с описанием
- [x] Контактная форма
- [x] Интеграция с Google Maps
- [x] Секция отзывов
- [x] Многоязычность (3 языка)
- [x] Адаптивный дизайн

#### Дополнительные функции (опционально):
- [ ] Галерея работ
- [ ] Блог/Новости
- [ ] Онлайн-запись (будущее расширение)

---

## 3. Архитектура сайта

### 3.1. Структура страниц

```
┌─────────────────────────────────────────────────────────────┐
│                        HEADER                                │
│  [Logo]  [Услуги]  [О нас]  [Отзывы]  [Контакты]  [Lang ▼]  │
└─────────────────────────────────────────────────────────────┘
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              HERO SECTION                            │   │
│  │        AG Auto Serwis - Ваш надежный                 │   │
│  │           партнер в обслуживании авто                │   │
│  │              [CTA: Связаться с нами]                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              SERVICES SECTION                        │   │
│  │   [Card 1]    [Card 2]    [Card 3]    [Card 4]      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              ABOUT SECTION                           │   │
│  │        Информация о компании и владельце             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              REVIEWS SECTION                         │   │
│  │        Отзывы клиентов с рейтингом                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              CONTACT SECTION                         │   │
│  │   [Contact Form]           [Google Maps]             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
│                        FOOTER                               │
│     [Logo] [Address] [Phone] [Social] [Copyright]           │
└─────────────────────────────────────────────────────────────┘
```

### 3.2. Карта сайта (Sitemap)

```
/
├── /pl (Польская версия)
│   ├── /uslugi (Услуги)
│   ├── /o-nas (О нас)
│   ├── /kontakt (Контакты)
│   └── /opinie (Отзывы)
├── /ua (Украинская версия)
│   ├── /poslugy (Услуги)
│   ├── /pro-nas (О нас)
│   ├── /kontakty (Контакты)
│   └── /vidguky (Отзывы)
└── /en (Английская версия)
    ├── /services (Services)
    ├── /about (About us)
    ├── /contact (Contact)
    └── /reviews (Reviews)
```

---

## 4. Детальное описание страниц

### 4.1. Главная страница (Landing Page)

#### Hero Section
- Заголовок: "AG Auto Serwis - Twój zaufany partner w serwisie samochodowym"
- Подзаголовок: "Profesjonalna obsługa Twojego pojazdu w Olsztynie"
- CTA кнопка: "Skontaktuj się z nami"
- Фон: Изображение автосервиса или абстрактное с затемнением

#### Services Section
Карточки услуг с иконками:

| Услуга | Иконка | Описание |
|--------|--------|----------|
| Stacja obsługi samochodów | 🔧 | Kompleksowa obsługa pojazdów |
| Serwis mechaniczny | ⚙️ | Naprawy mechaniczne i diagnostyka |
| Serwis gwarancyjny | 📋 | Obsługa w ramach gwarancji |
| Serwis pogwarancyjny | 🛠️ | Naprawy po okresie gwarancyjnym |
| Samochody osobowe | 🚗 | Serwis aut osobowych |
| Samochody ciężarowe | 🚚 | Serwis pojazdów ciężarowych |

#### About Section
- Информация о владельце: Andrzej Golański
- Опыт работы в отрасли
- Миссия компании
- Преимущества выбора AG Auto Serwis

#### Reviews Section
- Отзывы клиентов с panoramafirm.pl
- Рейтинг в звёздах
- Имя клиента и дата

#### Contact Section
- Контактная форма (Имя, Телефон, Email, Сообщение)
- Google Maps с местоположением
- Контактная информация

### 4.2. Страница услуг

Детальное описание каждой услуги:
- Описание процесса
- Преимущества
- Примерная стоимость (опционально)

### 4.3. Страница контактов

- Полная контактная информация
- Форма обратной связи
- Карта Google Maps
- Часы работы

---

## 5. Технологический стек

### 5.1. Рекомендуемые фреймворки

#### Основной вариант: Next.js 14+

```
Преимущества для SEO и GEO:
├── Server-Side Rendering (SSR)
├── Static Site Generation (SSG)
├── Automatic sitemap generation
├── Built-in i18n routing
├── Excellent Core Web Vitals
├── Meta tags management
└── Structured data support
```

#### Альтернативный вариант: Astro 4+

```
Преимущества:
├── Zero JavaScript by default
├── Excellent performance scores
├── Built-in i18n support
├── Markdown/MDX support
├── Partial hydration
└── Great for content-focused sites
```

### 5.2. Технологии

| Категория | Технология | Обоснование |
|-----------|------------|-------------|
| **Framework** | Next.js 14+ | SSR, SEO, i18n |
| **Language** | TypeScript | Type safety |
| **Styling** | Tailwind CSS | Rapid development, dark theme |
| **UI Components** | shadcn/ui или Radix UI | Accessible, customizable |
| **Icons** | Lucide React | Modern icons |
| **Forms** | React Hook Form + Zod | Validation |
| **Maps** | Google Maps API | GEO integration |
| **Analytics** | Google Analytics 4 | User tracking |
| **SEO** | next-seo | Meta management |
| **i18n** | next-intl | Translations |

### 5.3. Структура проекта

```
ag-auto-serwis/
├── public/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero-bg.jpg
│   │   └── services/
│   ├── fonts/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── services/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   └── reviews/
│   │   └── globals.css
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Reviews.tsx
│   │   ├── Contact.tsx
│   │   └── Map.tsx
│   ├── i18n/
│   │   ├── config.ts
│   │   ├── pl.json
│   │   ├── ua.json
│   │   └── en.json
│   └── lib/
│       └── utils.ts
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 6. SEO и GEO оптимизация

### 6.1. SEO требования

#### Meta теги для каждой страницы
```html
<title>AG Auto Serwis - Warsztat samochodowy Olsztyn | Serwis mechaniczny</title>
<meta name="description" content="Profesjonalny warsztat samochodowy AG Auto Serwis w Olsztynie. Serwis mechaniczny, gwarancyjny i pogwarancyjny. Tel: 609 901 945" />
<meta name="keywords" content="warsztat samochodowy, serwis mechaniczny, Olsztyn, stacja obsługi, naprawa aut" />
```

#### Structured Data (Schema.org)
```json
{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "AG Auto Serwis",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Mstowska 50",
    "addressLocality": "Olsztyn",
    "postalCode": "42-256",
    "addressRegion": "śląskie",
    "addressCountry": "PL"
  },
  "telephone": "+48609901945",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 50.75089,
    "longitude": 19.26921
  },
  "openingHours": "Mo-Fr 08:00-18:00",
  "priceRange": "$$"
}
```

### 6.2. Local SEO

- Регистрация в Google Business Profile
- Локальные ключевые слова
- NAP (Name, Address, Phone) consistency
- Местные цитирования

### 6.3. GEO оптимизация

- Embed Google Maps
- Geo-meta теги
- Local business schema
- Регистрация в локальных директориях

---

## 7. Многоязычность (i18n)

### 7.1. Структура URL

```
https://agautoserwis.pl/pl/  - Польский (по умолчанию)
https://agautoserwis.pl/ua/  - Украинский
https://agautoserwis.pl/en/  - Английский
```

### 7.2. Переключатель языков

- Выпадающий список в header
- Флаги стран: 🇵🇱 🇺🇦 🇬🇧
- Сохранение выбора в cookies

### 7.3. Примеры переводов

| Ключ | PL | UA | EN |
|------|-----|-----|-----|
| nav.services | Usługi | Послуги | Services |
| nav.about | O nas | Про нас | About |
| nav.contact | Kontakt | Контакти | Contact |
| nav.reviews | Opinie | Відгуки | Reviews |
| hero.title | Twój zaufany partner | Ваш надійний партнер | Your trusted partner |
| cta.contact | Skontaktuj się | Зв'яжіться з нами | Contact us |

---

## 8. Адаптивный дизайн

### 8.1. Breakpoints

| Устройство | Ширина | Описание |
|------------|--------|----------|
| Mobile | < 640px | Smartphone portrait |
| Tablet | 640px - 1024px | Tablet / Small laptop |
| Desktop | > 1024px | Desktop / Large screens |

### 8.2. Mobile-first подход

- Приоритет мобильной версии
- Touch-friendly элементы (мин. 44px)
- Hamburger menu на мобильных
- Оптимизация изображений

---

## 9. Производительность

### 9.1. Целевые показатели (Core Web Vitals)

| Метрика | Цель |
|---------|------|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| Performance Score | > 90 |

### 9.2. Оптимизации

- Lazy loading изображений
- Image optimization (WebP, AVIF)
- Code splitting
- Caching strategies
- CDN для статики

---

## 10. Безопасность

- HTTPS (SSL сертификат)
- CSP Headers
- XSS Protection
- CSRF токены для форм
- Rate limiting для контактной формы

---

## 11. Хостинг и деплой

### 11.1. Рекомендуемые платформы

| Платформа | Преимущества |
|-----------|--------------|
| Vercel | Native Next.js support, Edge functions |
| Netlify | Easy deployment, forms handling |
| Cloudflare Pages | Global CDN, D1 database |

### 11.2. CI/CD Pipeline

```
GitHub Repository
       │
       ▼
┌──────────────┐
│   Lint &     │
│   Type Check │
└──────────────┘
       │
       ▼
┌──────────────┐
│    Build     │
└──────────────┘
       │
       ▼
┌──────────────┐
│   Deploy to  │
│   Production │
└──────────────┘
```

---

## 12. Контент

### 12.1. Тексты для сайта

#### Hero Section (PL)
```
Nagłówek: AG Auto Serwis
Podtytuł: Twój zaufany partner w serwisie samochodowym
Opis: Profesjonalna obsługa Twojego pojazdu w Olsztynie. 
      Oferujemy kompleksowe usługi mechaniczne, serwis gwarancyjny 
      i pogwarancyjny dla samochodów osobowych i ciężarowych.
CTA: Skontaktuj się z nami
```

#### Services (PL)
```
1. Stacja obsługi samochodów
   Kompleksowa obsługa pojazdów wszystkich marek.

2. Serwis mechaniczny
   Diagnostyka komputerowa i naprawy mechaniczne.

3. Serwis gwarancyjny
   Obsługa w ramach gwarancji producenta.

4. Serwis pogwarancyjny
   Profesjonalne naprawy po okresie gwarancyjnym.

5. Samochody osobowe
   Specjalistyczny serwis aut osobowych.

6. Samochody ciężarowe
   Serwis pojazdów ciężarowych i dostawczych.
```

#### Contact Info
```
Adres: ul. Mstowska 50, 42-256 Olsztyn
Telefon: 609 901 945
Województwo: śląskie
NIP: 5771324453
```

---

## 13. Этапы разработки

### Phase 1: Setup & Design
- [ ] Инициализация проекта Next.js
- [ ] Настройка Tailwind CSS
- [ ] Создание дизайн-системы
- [ ] Настройка i18n

### Phase 2: Development
- [ ] Разработка компонентов
- [ ] Создание страниц
- [ ] Интеграция Google Maps
- [ ] Контактная форма

### Phase 3: Content & SEO
- [ ] Добавление контента (3 языка)
- [ ] SEO оптимизация
- [ ] Structured data
- [ ] Sitemap generation

### Phase 4: Testing & Deploy
- [ ] Тестирование на разных устройствах
- [ ] Performance optimization
- [ ] Деплой на хостинг
- [ ] Настройка домена

---

## 14. Дополнительные материалы

### 14.1. Референсы для дизайна

- Современные автосервисные сайты
- Dark theme UI examples
- Automotive industry design patterns

### 14.2. Иконки и изображения

- Lucide Icons (https://lucide.dev)
- Unsplash (автомобильная тематика)
- Custom logo design (опционально)

---

## 15. Контакты

**Заказчик**: AG Auto Serwis  
**Адрес**: ul. Mstowska 50, 42-256 Olsztyn, Polska  
**Телефон**: 609 901 945  
**NIP**: 5771324453  

---

*Документ создан: 2026-02-24*  
*Версия: 1.0*
