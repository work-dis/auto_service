# Auto Service Website Template

A modern, multilingual landing page template for auto service businesses. Built with Next.js 14, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)

## 🌐 Live Demo

This is a demo project showcasing a professional auto service website template.

## ✨ Features

- **Multilingual Support** - Three languages out of the box:
  - 🇵🇱 Polish (default)
  - 🇺🇦 Ukrainian
  - 🇬🇧 English
- **Dark Theme** - Modern dark design with orange accent colors
- **Responsive Design** - Mobile-first approach, works on all devices
- **SEO Optimized** - Server-side rendering, meta tags, structured data support
- **Performance Focused** - Optimized for Core Web Vitals

## 📋 Sections

| Section | Description |
|---------|-------------|
| **Hero** | Eye-catching header with call-to-action |
| **Services** | Service cards with icons and descriptions |
| **About** | Company information and advantages |
| **Reviews** | Customer testimonials with ratings |
| **Contact** | Contact form with Google Maps integration |

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 14](https://nextjs.org/) | React framework with SSR/SSG |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [next-intl](https://next-intl-docs.vercel.app/) | Internationalization |
| [Lucide React](https://lucide.dev/) | Modern icons |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/auto-service-website.git

# Navigate to project directory
cd auto-service-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Reviews.tsx
│   │   └── Contact.tsx
│   ├── i18n/
│   │   ├── config.ts
│   │   ├── pl.json
│   │   ├── ua.json
│   │   └── en.json
│   └── lib/
│       └── utils.ts
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## 🎨 Customization

### Colors

The theme uses a dark color scheme defined in `tailwind.config.ts`:

```css
/* Primary colors */
--background: #0D0D0D / #1A1A1A
--accent: #FF6B00 (orange)
--text: #FFFFFF / #B3B3B3
--card: #2D2D2D
```

### Adding New Languages

1. Create a new translation file in `src/i18n/` (e.g., `de.json`)
2. Add the locale to `src/i18n/config.ts`
3. Update the middleware if needed

### Content

All text content is stored in JSON files under `src/i18n/`:
- [`pl.json`](src/i18n/pl.json) - Polish translations
- [`ua.json`](src/i18n/ua.json) - Ukrainian translations  
- [`en.json`](src/i18n/en.json) - English translations

## 📦 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/auto-service-website)

### Other Platforms

The project can be deployed to any platform supporting Next.js:
- Netlify
- Cloudflare Pages
- AWS Amplify
- Self-hosted with Docker

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

**Note:** This is a demo/template project. All business information shown in the demo is fictional and for demonstration purposes only.
