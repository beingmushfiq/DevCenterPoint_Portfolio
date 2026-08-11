# DevCenterPoint — Premium Corporate Digital Experience

[![Framework](https://img.shields.io/badge/Framework-Next.js%2016-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue?style=flat-square&logo=react)](https://react.dev/)
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Animation](https://img.shields.io/badge/Motion-GSAP%203.15-green?style=flat-square&logo=greensock)](https://greensock.com/gsap/)
[![Deployment](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com)

The official web application and digital portfolio for **DevCenterPoint** — an engineering studio based in Dhaka, Bangladesh, building serious digital products, software infrastructure, and intelligent applications for global clients.

---

## 🌟 Key Features & Experience

- **Corporate & Cinematic Aesthetics**: Dark-mode primary experience with subtle film-grain texture, precision typography (Syne + Inter), and dynamic architectural geometry.
- **Interactive 3D Work Showcase**: Mouse-driven 3D tilt perspective logic with GSAP ScrollTrigger timeline reveals for production systems.
- **Canvas-based System Map**: Real-time interactive 2D HTML5 Canvas rendering microservice pipelines and data architectures in the Hero section.
- **Zero-Flash Theme System**: Seamless Dark/Light mode switching powered by synchronous `localStorage` injection before initial paint and React 19 `useSyncExternalStore` + `MutationObserver` state binding.
- **Micro-Animations & Smooth Inertia Cursor**: Custom dual-ring mouse pointer with lerped inertia tracking interactive links and project panels.
- **Fully Responsive & Accessible**: Built with semantic HTML5 elements, fluid typography (`clamp()`), and zero horizontal overflow.

---

## 🛠️ Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router with Turbopack) |
| **UI Library** | React 19 (Server Components + Client Hydration) |
| **Styling** | Vanilla CSS Tokens + Tailwind CSS v4 |
| **Motion Physics** | GSAP 3.15 (ScrollTrigger + RAF Mouse Tilt) |
| **Icons** | Lucide React |
| **Typography** | Google Fonts (Syne & Inter) |
| **Deployment** | Vercel (Edge Network Static Prerendering) |

---

## 📂 Project Structure

```
devcenterpoint/
├── public/                # Static assets, portfolio images & metadata
├── src/
│   ├── app/
│   │   ├── globals.css    # Central theme token architecture & global CSS
│   │   ├── layout.tsx     # Root layout with no-flash theme injection script
│   │   └── page.tsx       # Single-page corporate experience route
│   ├── components/
│   │   ├── about/         # Editorial "Serious Builders" About section
│   │   ├── capabilities/  # Domain engineering deliverables & tabbed views
│   │   ├── contact/       # Direct inquiry engagement form
│   │   ├── footer/        # Corporate footer & location badges
│   │   ├── hero/          # Hero display, CTA, & Canvas SystemMap component
│   │   ├── navigation/    # Sticky glassmorphism header & mobile navigation
│   │   ├── philosophy/    # Engineering layers & architectural breakdown
│   │   ├── process/       # 4-stage product development timeline
│   │   ├── technology/    # Tech stack matrix & category cards
│   │   ├── ui/            # CustomCursor, ThemeToggle & UI primitives
│   │   └── work/          # 3D tilted project showcase cards (GSAP)
│   ├── data/              # Structured project & capability content
│   ├── hooks/             # Custom React hooks (useScrollReveal)
│   └── lib/               # Utility functions & GSAP registration engine
├── next.config.ts         # Image optimization & Next.js production settings
├── package.json           # Dependencies & build scripts
└── tsconfig.json          # Strict TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.17.0` or higher
- **npm** / **pnpm** / **yarn**

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/beingmushfiq/DevCenterPoint_Portfolio.git
   cd devcenterpoint
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚡ Deployment to Vercel

This repository is optimized for immediate zero-config deployment on **Vercel**.

### Option 1: Vercel Dashboard (Recommended)

1. Push your repository to **GitHub**, **GitLab**, or **Bitbucket**.
2. Go to [Vercel New Project](https://vercel.com/new).
3. Import the repository.
4. Framework Preset will automatically detect **Next.js**.
5. Click **Deploy**.

### Option 2: Vercel CLI

1. Install the Vercel CLI globally:
   ```bash
   npm i -g vercel
   ```

2. Run the deployment command from the project root:
   ```bash
   vercel
   ```

3. For production deployment:
   ```bash
   vercel --prod
   ```

### Verification & Production Build Test

To test the production bundle locally prior to deploying:
```bash
npm run build
npm run start
```

---

## 📄 License

© DevCenterPoint. All rights reserved. Built in Dhaka, Bangladesh.
