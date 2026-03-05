# YZPortal Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a futuristic AI company portal website with dark theme, 3D animations, and Chinese/English bilingual support.

**Architecture:** Next.js 14+ App Router with static export. Pages organized under `[locale]` route for i18n. 3D effects via React Three Fiber, animations via Framer Motion + GSAP. All content stored as static JSON/code. Deployed as static files served by Nginx.

**Tech Stack:** Next.js 14+, TypeScript, Tailwind CSS 4, Framer Motion, GSAP, React Three Fiber, next-intl, pnpm

---

## Sprint 1: Project Foundation

### Task 1: Scaffold Next.js Project

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs`
- Create: `src/app/layout.tsx`, `src/app/globals.css`

**Step 1: Create Next.js project with pnpm**

```bash
cd /opt/prod/yzcloud/yzportal
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --turbopack
```

Accept overwriting existing files if prompted. This scaffolds the project with App Router, TypeScript, Tailwind CSS, ESLint, and src directory.

**Step 2: Verify project builds**

Run: `pnpm build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js project with TypeScript and Tailwind"
```

---

### Task 2: Install Core Dependencies

**Files:**
- Modify: `package.json`

**Step 1: Install animation and 3D libraries**

```bash
pnpm add framer-motion gsap @gsap/react three @react-three/fiber @react-three/drei
pnpm add -D @types/three
```

**Step 2: Install i18n library**

```bash
pnpm add next-intl
```

**Step 3: Verify build still works**

Run: `pnpm build`
Expected: Build succeeds

**Step 4: Commit**

```bash
git add package.json pnpm-lock.yaml
git commit -m "feat: install animation, 3D, and i18n dependencies"
```

---

### Task 3: Configure Dark Theme and Global Styles

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `tailwind.config.ts`

**Step 1: Update tailwind.config.ts with custom theme**

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0F",
        foreground: "#F8FAFC",
        muted: "#94A3B8",
        accent: {
          blue: "#6366F1",
          purple: "#8B5CF6",
          violet: "#A855F7",
          cyan: "#06B6D4",
          green: "#10B981",
        },
        card: "rgba(255,255,255,0.05)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 2: Update globals.css with dark theme base styles**

```css
@import "tailwindcss";

:root {
  --background: #0A0A0F;
  --foreground: #F8FAFC;
}

body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: "Inter", system-ui, sans-serif;
}

/* Grid background pattern */
.bg-grid {
  background-image:
    linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}

/* Aurora gradient */
.bg-aurora {
  background: radial-gradient(ellipse at 50% 0%, rgba(99, 102, 241, 0.15) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 20% 80%, rgba(6, 182, 212, 0.08) 0%, transparent 50%);
}

/* Glow border for cards */
.glow-border {
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: border-color 0.3s, box-shadow 0.3s;
}
.glow-border:hover {
  border-color: rgba(99, 102, 241, 0.5);
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.15);
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #6366F1, #8B5CF6, #A855F7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

**Step 3: Update layout.tsx with dark theme HTML**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "YZCloud - Enterprise AI Agent Platform",
  description: "Agent-native platform for automation, data intelligence, and enterprise AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

**Step 4: Verify build**

Run: `pnpm build`
Expected: Build succeeds

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: configure dark theme, color system, and global styles"
```

---

### Task 4: Set Up i18n with next-intl

**Files:**
- Create: `src/i18n/messages/en.json`
- Create: `src/i18n/messages/zh.json`
- Create: `src/i18n/request.ts`
- Create: `src/i18n/routing.ts`
- Create: `src/middleware.ts`
- Create: `src/app/[locale]/layout.tsx`
- Create: `src/app/[locale]/page.tsx`
- Modify: `next.config.ts`

**Step 1: Create i18n message files**

`src/i18n/messages/en.json`:
```json
{
  "nav": {
    "home": "Home",
    "products": "Products",
    "technology": "Technology",
    "cases": "Cases",
    "about": "About",
    "startDemo": "Start Demo"
  },
  "hero": {
    "title": "Build Your Enterprise AI Brain",
    "subtitle": "Agent-native platform for automation, data intelligence, and enterprise AI.",
    "cta1": "Start Demo",
    "cta2": "View Platform"
  },
  "products": {
    "sectionTitle": "Our Products",
    "automation": {
      "title": "AI Automation",
      "description": "Automate complex business workflows with intelligent agents that learn and adapt."
    },
    "agent": {
      "title": "AI Agent",
      "description": "Deploy autonomous agents powered by LLMs to handle enterprise tasks end-to-end."
    },
    "copilot": {
      "title": "Enterprise Copilot",
      "description": "AI-powered assistant that understands your business context and boosts team productivity."
    }
  },
  "technology": {
    "sectionTitle": "Technology",
    "subtitle": "Built on cutting-edge AI infrastructure",
    "items": {
      "multiAgent": "Multi-Agent",
      "rag": "RAG",
      "llm": "LLM",
      "dataLake": "Data Lake",
      "workflow": "Workflow"
    }
  },
  "cases": {
    "sectionTitle": "Case Studies",
    "subtitle": "Trusted by industry leaders",
    "manufacturing": {
      "title": "Smart Manufacturing",
      "description": "AI-driven quality inspection and production optimization for leading manufacturers."
    },
    "energy": {
      "title": "Energy Intelligence",
      "description": "Predictive maintenance and energy optimization across distributed infrastructure."
    },
    "research": {
      "title": "Research Institute",
      "description": "Accelerating scientific discovery with AI-powered data analysis and knowledge graphs."
    }
  },
  "cta": {
    "title": "Ready to Build with AI?",
    "subtitle": "Start your enterprise AI journey today.",
    "button": "Start Building"
  },
  "about": {
    "title": "About Us",
    "mission": "Our Mission",
    "missionText": "Empowering enterprises with AI-native solutions that transform how organizations operate, innovate, and grow.",
    "contact": "Contact Us"
  },
  "footer": {
    "copyright": "© 2026 YZCloud. All rights reserved.",
    "products": "Products",
    "technology": "Technology",
    "company": "Company"
  }
}
```

`src/i18n/messages/zh.json`:
```json
{
  "nav": {
    "home": "首页",
    "products": "产品",
    "technology": "技术",
    "cases": "案例",
    "about": "关于",
    "startDemo": "申请演示"
  },
  "hero": {
    "title": "构建企业 AI 大脑",
    "subtitle": "Agent 原生平台，赋能自动化、数据智能与企业 AI。",
    "cta1": "申请演示",
    "cta2": "查看平台"
  },
  "products": {
    "sectionTitle": "产品与服务",
    "automation": {
      "title": "AI 自动化",
      "description": "通过智能 Agent 自动化复杂业务流程，持续学习与优化。"
    },
    "agent": {
      "title": "AI Agent",
      "description": "部署基于大模型的自主 Agent，端到端处理企业任务。"
    },
    "copilot": {
      "title": "企业 Copilot",
      "description": "理解业务上下文的 AI 助手，全面提升团队生产力。"
    }
  },
  "technology": {
    "sectionTitle": "核心技术",
    "subtitle": "基于前沿 AI 基础设施构建",
    "items": {
      "multiAgent": "多智能体",
      "rag": "RAG",
      "llm": "大语言模型",
      "dataLake": "数据湖",
      "workflow": "工作流"
    }
  },
  "cases": {
    "sectionTitle": "客户案例",
    "subtitle": "行业领军企业的信赖之选",
    "manufacturing": {
      "title": "智能制造",
      "description": "AI 驱动的质量检测与生产优化，服务头部制造企业。"
    },
    "energy": {
      "title": "能源智能",
      "description": "分布式基础设施的预测性维护与能源优化。"
    },
    "research": {
      "title": "科研机构",
      "description": "AI 驱动的数据分析与知识图谱，加速科学发现。"
    }
  },
  "cta": {
    "title": "准备好用 AI 构建未来了吗？",
    "subtitle": "立即开启企业 AI 之旅。",
    "button": "开始构建"
  },
  "about": {
    "title": "关于我们",
    "mission": "我们的使命",
    "missionText": "以 AI 原生解决方案赋能企业，变革组织的运营、创新与增长方式。",
    "contact": "联系我们"
  },
  "footer": {
    "copyright": "© 2026 YZCloud. 保留所有权利。",
    "products": "产品",
    "technology": "技术",
    "company": "公司"
  }
}
```

**Step 2: Create i18n configuration files**

`src/i18n/routing.ts`:
```ts
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "zh"],
  defaultLocale: "zh",
});
```

`src/i18n/request.ts`:
```ts
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as "en" | "zh")) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
```

**Step 3: Create middleware for locale routing**

`src/middleware.ts`:
```ts
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
```

**Step 4: Create locale layout**

`src/app/[locale]/layout.tsx`:
```tsx
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = (await import(`@/i18n/messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
```

**Step 5: Create placeholder home page**

`src/app/[locale]/page.tsx`:
```tsx
import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("hero");
  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold gradient-text">{t("title")}</h1>
    </main>
  );
}
```

**Step 6: Update next.config.ts for i18n and static export**

```ts
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
```

**Step 7: Remove original src/app/page.tsx (now under [locale])**

Delete `src/app/page.tsx` if it exists (content is now in `src/app/[locale]/page.tsx`).

**Step 8: Verify build**

Run: `pnpm build`
Expected: Build succeeds, static files generated in `out/`

**Step 9: Commit**

```bash
git add -A
git commit -m "feat: set up next-intl i18n with zh/en bilingual routing"
```

---

## Sprint 2: Layout & Navigation

### Task 5: Create Header/Navigation Component

**Files:**
- Create: `src/components/ui/Header.tsx`
- Create: `src/components/ui/LanguageSwitcher.tsx`
- Create: `src/components/ui/MobileMenu.tsx`
- Modify: `src/app/[locale]/layout.tsx`

**Step 1: Create LanguageSwitcher component**

`src/components/ui/LanguageSwitcher.tsx`:
```tsx
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  return (
    <button
      onClick={() => switchLocale(locale === "zh" ? "en" : "zh")}
      className="px-3 py-1 text-sm border border-white/20 rounded-full text-muted hover:text-foreground hover:border-accent-blue transition-colors"
    >
      {locale === "zh" ? "EN" : "中文"}
    </button>
  );
}
```

**Step 2: Create Header component**

`src/components/ui/Header.tsx`:
```tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

const navItems = ["home", "products", "technology", "cases", "about"] as const;

const navPaths: Record<string, string> = {
  home: "",
  products: "/products",
  technology: "/technology",
  cases: "/cases",
  about: "/about",
};

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href={`/${locale}`} className="text-xl font-bold gradient-text">
          YZCloud
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item}
              href={`/${locale}${navPaths[item]}`}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              {t(item)}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <Link
            href={`/${locale}#contact`}
            className="px-4 py-2 text-sm bg-accent-blue hover:bg-accent-purple rounded-full transition-colors"
          >
            {t("startDemo")}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </motion.header>
  );
}
```

**Step 3: Create MobileMenu component**

`src/components/ui/MobileMenu.tsx`:
```tsx
"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";

const navItems = ["home", "products", "technology", "cases", "about"] as const;
const navPaths: Record<string, string> = {
  home: "",
  products: "/products",
  technology: "/technology",
  cases: "/cases",
  about: "/about",
};

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-white/5 bg-background/95 backdrop-blur-md"
        >
          <nav className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`/${locale}${navPaths[item]}`}
                onClick={onClose}
                className="text-lg text-muted hover:text-foreground transition-colors"
              >
                {t(item)}
              </Link>
            ))}
            <div className="pt-4 flex items-center gap-4">
              <LanguageSwitcher />
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

**Step 4: Update locale layout to include Header**

Update `src/app/[locale]/layout.tsx` to include `<Header />` inside the `NextIntlClientProvider`.

**Step 5: Verify build**

Run: `pnpm build`
Expected: Build succeeds

**Step 6: Commit**

```bash
git add -A
git commit -m "feat: add responsive header with navigation and language switcher"
```

---

### Task 6: Create Footer Component

**Files:**
- Create: `src/components/ui/Footer.tsx`
- Modify: `src/app/[locale]/layout.tsx`

**Step 1: Create Footer component**

`src/components/ui/Footer.tsx`:
```tsx
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer className="border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold gradient-text mb-4">YZCloud</h3>
            <p className="text-sm text-muted">
              Enterprise AI Agent Platform
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("products")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/products`} className="hover:text-foreground transition-colors">AI Automation</Link></li>
              <li><Link href={`/${locale}/products`} className="hover:text-foreground transition-colors">AI Agent</Link></li>
              <li><Link href={`/${locale}/products`} className="hover:text-foreground transition-colors">Enterprise Copilot</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("technology")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/technology`} className="hover:text-foreground transition-colors">Multi-Agent</Link></li>
              <li><Link href={`/${locale}/technology`} className="hover:text-foreground transition-colors">RAG</Link></li>
              <li><Link href={`/${locale}/technology`} className="hover:text-foreground transition-colors">LLM</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("company")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/about`} className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link href={`/${locale}/cases`} className="hover:text-foreground transition-colors">Cases</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-muted">
          {t("copyright")}
        </div>
      </div>
    </footer>
  );
}
```

**Step 2: Add Footer to locale layout**

**Step 3: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add footer component with navigation links"
```

---

## Sprint 3: Home Page Sections

### Task 7: Hero Section (without 3D — add later)

**Files:**
- Create: `src/components/sections/HeroSection.tsx`
- Modify: `src/app/[locale]/page.tsx`

**Step 1: Create HeroSection with gradient background placeholder**

`src/components/sections/HeroSection.tsx`:
```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-aurora" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 gradient-text"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="px-8 py-3 bg-accent-blue hover:bg-accent-purple rounded-full font-medium transition-colors">
            {t("cta1")}
          </button>
          <button className="px-8 py-3 border border-white/20 rounded-full font-medium text-muted hover:text-foreground hover:border-white/40 transition-colors">
            {t("cta2")}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
```

**Step 2: Update home page to use HeroSection**

**Step 3: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add hero section with gradient background and animations"
```

---

### Task 8: Products Overview Section

**Files:**
- Create: `src/components/sections/ProductsSection.tsx`
- Modify: `src/app/[locale]/page.tsx`

**Step 1: Create ProductsSection with floating glow cards**

`src/components/sections/ProductsSection.tsx`:
```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const products = [
  { key: "automation", icon: "⚡" },
  { key: "agent", icon: "🤖" },
  { key: "copilot", icon: "🧠" },
] as const;

export default function ProductsSection() {
  const t = useTranslations("products");

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text"
        >
          {t("sectionTitle")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-card glow-border backdrop-blur-sm"
            >
              <div className="text-4xl mb-6">{product.icon}</div>
              <h3 className="text-xl font-semibold mb-3">
                {t(`${product.key}.title`)}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {t(`${product.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Add to home page, verify build, commit**

```bash
pnpm build
git add -A
git commit -m "feat: add products overview section with glow cards"
```

---

### Task 9: Technology Highlights Section

**Files:**
- Create: `src/components/sections/TechnologySection.tsx`
- Modify: `src/app/[locale]/page.tsx`

**Step 1: Create TechnologySection with architecture flow diagram (SVG-based)**

`src/components/sections/TechnologySection.tsx` — SVG-based interactive architecture diagram showing Agent → Skill → Knowledge → LLM → Data flow with glowing nodes and animated connection lines. Each node lights up on scroll via Framer Motion `whileInView`.

**Step 2: Add to home page, verify build, commit**

```bash
pnpm build
git add -A
git commit -m "feat: add technology highlights section with architecture diagram"
```

---

### Task 10: Case Studies Section

**Files:**
- Create: `src/components/sections/CasesSection.tsx`
- Modify: `src/app/[locale]/page.tsx`

**Step 1: Create CasesSection with horizontal scroll cards**

Cards for Manufacturing, Energy, Research Institute with industry icons, descriptions, and result metrics. Uses Framer Motion for scroll reveal animations.

**Step 2: Add to home page, verify build, commit**

```bash
pnpm build
git add -A
git commit -m "feat: add case studies section with scroll cards"
```

---

### Task 11: CTA Section

**Files:**
- Create: `src/components/sections/CTASection.tsx`
- Modify: `src/app/[locale]/page.tsx`

**Step 1: Create CTASection with gradient background**

Full-width section with gradient background, title "Ready to Build with AI?", subtitle, and CTA button. Aurora gradient effect behind.

**Step 2: Add to home page, verify build, commit**

```bash
pnpm build
git add -A
git commit -m "feat: add CTA section with gradient background"
```

---

## Sprint 4: 3D Effects & Advanced Animations

### Task 12: Neural Network 3D Background for Hero

**Files:**
- Create: `src/components/3d/NeuralNetwork.tsx`
- Create: `src/components/3d/Scene.tsx`
- Modify: `src/components/sections/HeroSection.tsx`

**Step 1: Create NeuralNetwork component with React Three Fiber**

`src/components/3d/NeuralNetwork.tsx` — Particle system with:
- ~200 nodes as small glowing spheres
- Connection lines between nearby nodes (distance threshold)
- Slow rotation animation
- Mouse-follow camera parallax
- Blue/purple color scheme matching accent colors

`src/components/3d/Scene.tsx` — Canvas wrapper with:
- Suspense fallback (shows aurora gradient while loading)
- Responsive: only renders on desktop (use `window.innerWidth` check)
- Camera setup with appropriate FOV

**Step 2: Integrate into HeroSection**

Add Scene component as absolute-positioned background behind hero content. Keep the CSS aurora/grid as fallback for mobile.

**Step 3: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add Three.js neural network 3D background to hero"
```

---

### Task 13: GSAP Scroll Animations

**Files:**
- Create: `src/components/animations/ScrollReveal.tsx`
- Modify: existing section components to wrap with ScrollReveal

**Step 1: Create ScrollReveal wrapper component**

Uses GSAP ScrollTrigger for fade-in, slide-up animations. Wraps children and triggers animation when element enters viewport.

**Step 2: Add number count-up animation utility**

For case studies metrics (e.g., "99.9% accuracy", "50% cost reduction").

**Step 3: Apply to all sections, verify build, commit**

```bash
pnpm build
git add -A
git commit -m "feat: add GSAP scroll animations and count-up effects"
```

---

## Sprint 5: Sub Pages

### Task 14: Products Page

**Files:**
- Create: `src/app/[locale]/products/page.tsx`

**Step 1: Create Products page**

Three product sections (AI Automation, Data Intelligence, Enterprise Copilot), each with:
- Product hero with icon and description
- Feature grid (4-6 features per product)
- Visual demo placeholder area

**Step 2: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add products page with feature grids"
```

---

### Task 15: Technology Page

**Files:**
- Create: `src/app/[locale]/technology/page.tsx`

**Step 1: Create Technology page**

Technical capability showcase with:
- Large interactive architecture diagram
- Tech cards: Multi-Agent, RAG, LLM, Data Lake, Workflow
- Performance metrics section

**Step 2: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add technology page with capability showcase"
```

---

### Task 16: Cases Page

**Files:**
- Create: `src/app/[locale]/cases/page.tsx`

**Step 1: Create Cases page**

- Industry category tabs/filter (Manufacturing, Energy, Research)
- Case study cards with detailed descriptions
- Result metrics and client testimonials

**Step 2: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add cases page with industry filters"
```

---

### Task 17: About Page

**Files:**
- Create: `src/app/[locale]/about/page.tsx`

**Step 1: Create About page**

- Company intro with mission & vision
- Team/culture section
- Contact information and form placeholder
- Office location section

**Step 2: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add about page with company info"
```

---

## Sprint 6: Polish & Deployment

### Task 18: SEO & Meta Tags

**Files:**
- Modify: `src/app/[locale]/layout.tsx`
- Create: `src/app/[locale]/products/layout.tsx` (metadata)
- Create: `src/app/[locale]/technology/layout.tsx` (metadata)
- Create: `src/app/[locale]/cases/layout.tsx` (metadata)
- Create: `src/app/[locale]/about/layout.tsx` (metadata)

**Step 1: Add per-page metadata with generateMetadata**

Each page gets locale-specific title, description, and Open Graph tags.

**Step 2: Verify build and commit**

```bash
pnpm build
git add -A
git commit -m "feat: add SEO metadata for all pages"
```

---

### Task 19: Nginx Configuration

**Files:**
- Create: `deploy/nginx.conf`

**Step 1: Create Nginx config**

`deploy/nginx.conf`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    root /var/www/yzportal/out;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml image/svg+xml;
    gzip_min_length 1000;

    # Cache static assets
    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public";
    }

    # SPA fallback — try files, then locale index
    location / {
        try_files $uri $uri.html $uri/index.html /zh/index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

**Step 2: Create deployment script**

`deploy/deploy.sh`:
```bash
#!/bin/bash
set -e
echo "Building..."
pnpm build
echo "Deploying to server..."
rsync -avz --delete out/ user@server:/var/www/yzportal/out/
echo "Reloading Nginx..."
ssh user@server "sudo nginx -t && sudo systemctl reload nginx"
echo "Done!"
```

**Step 3: Commit**

```bash
git add deploy/
git commit -m "feat: add Nginx config and deployment script"
```

---

### Task 20: Final Build Verification

**Step 1: Full build and static export**

```bash
pnpm build
```
Expected: Build succeeds, `out/` directory contains all static files with zh/ and en/ subdirectories.

**Step 2: Local preview**

```bash
npx serve out
```
Expected: Site loads at localhost, all pages work, language switching works, animations play.

**Step 3: Final commit**

```bash
git add -A
git commit -m "chore: v1.0 ready for deployment"
```
