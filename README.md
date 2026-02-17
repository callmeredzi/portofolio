# 💼 Hedwig Adityas Portfolio

> A modern, responsive portfolio website showcasing professional work, education, products, and certifications.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[**Live Demo**](#) · [**Report Bug**](https://github.com/callmeredzi/portofolio/issues) · [**Request Feature**](https://github.com/callmeredzi/portofolio/issues)

---

## 📸 Preview

<p align="center">
  <img src="./public/screenshot.png" alt="Portfolio Preview" width="800">
</p>

---

## ✨ Features

- **🎨 Responsive Design** — Optimized for mobile, tablet, and desktop devices
- **🌓 Dark/Light Mode** — Theme toggle with system preference detection
- **📂 Portfolio Showcase** — Filterable project gallery with source badges (GitHub, Notion, Google Drive)
- **📧 Contact Form** — Interactive contact form with validation
- **🎓 Education Timeline** — Animated vertical timeline showcasing academic journey
- **💼 Experience** — Professional work history with detailed descriptions
- **🛍️ Products** — Product showcase with features and information
- **📚 Library** — Organized collection of books, journals, and articles
- **🗺️ Roadmap** — Visual timeline with goal tracking and progress indicators
- **🏆 Certifications** — Professional certifications with credential IDs
- **✨ Smooth Animations** — Scroll-based animations using Intersection Observer
- **🔍 SEO Optimized** — Meta tags, sitemap, and robots.txt included

---

## 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | [Next.js 16](https://nextjs.org/) | React framework with App Router |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first CSS framework |
| **Theme** | [next-themes](https://github.com/pacocoursey/next-themes) | Dark/light mode management |
| **Icons** | [Lucide React](https://lucide.dev/) | Beautiful icon library |
| **Fonts** | [Geist](https://vercel.com/font) | Modern typography by Vercel |
| **Animation** | Intersection Observer API | Scroll-based animations |

---

## 📁 Project Structure

```
portofolio/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & CSS variables
│   ├── portfolio/          # Portfolio page
│   ├── products/           # Products showcase
│   ├── experience/         # Work experience
│   ├── education/          # Education timeline
│   ├── library/            # Books & resources
│   ├── roadmap/            # Goal tracking
│   ├── certifications/     # Certifications
│   ├── contact/            # Contact form
│   ├── sitemap.ts          # SEO sitemap
│   └── robots.ts           # SEO robots.txt
├── components/
│   ├── navbar.tsx          # Navigation bar
│   ├── hero.tsx            # Hero section
│   ├── footer.tsx          # Footer component
│   ├── timeline.tsx        # Roadmap timeline
│   ├── contact-form.tsx    # Contact form
│   ├── theme-toggle.tsx    # Theme switcher
│   └── ui/                 # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       └── badge.tsx
├── lib/
│   ├── utils.ts            # Utility functions
│   └── data.ts             # Mock data
├── public/                 # Static assets
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/callmeredzi/portofolio.git
cd portofolio
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Hero section with highlights and CTAs |
| **Portfolio** | `/portfolio` | Filterable project gallery |
| **Products** | `/products` | Product showcase |
| **Experience** | `/experience` | Work experience timeline |
| **Education** | `/education` | Academic journey with animated timeline |
| **Library** | `/library` | Books, journals, and articles |
| **Roadmap** | `/roadmap` | Goal tracking with progress |
| **Certifications** | `/certifications` | Professional certifications |
| **Contact** | `/contact` | Contact form and social links |

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. **Fork the Project**
2. **Create your Feature Branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your Changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the Branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

---

## 📜 Code of Conduct

By participating in this project, you agree to abide by its [Code of Conduct](CODE_OF_CONDUCT.md).

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

## 📝 Changelog

See [`CHANGELOG.md`](CHANGELOG.md) for a list of changes in each version.

---

## 📬 Contact

- **GitHub**: [@callmeredzi](https://github.com/callmeredzi)
- **LinkedIn**: [Hedwig Adityas](https://www.linkedin.com/in/hedwig-adityas-a54298252)
- **Email**: [hedwigadityas@gmail.com](mailto:hedwigadityas@gmail.com)

---

<div align="center">

Made with ❤️ by [Hedwig Adityas](https://github.com/callmeredzi)

**⭐ Star this repo if you find it useful!**

</div>
