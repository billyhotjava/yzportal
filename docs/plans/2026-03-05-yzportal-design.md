# YZPortal - AI Company Portal Website Design

## Overview

Build a modern, futuristic company portal website for an AI technology company (综合 AI 平台). The website positions the company as an **Enterprise AI Agent Platform** provider, targeting both potential and existing customers.

**Key characteristics:**
- Dark theme with neon gradients, 3D animations, and WebGL effects
- Inspired by OpenAI, Anthropic, Perplexity AI, Cursor
- Chinese/English bilingual
- Pure display (no login/registration)
- 5 pages: Home, Products, Technology, Cases, About

## Technical Architecture

### Tech Stack
- **Framework:** Next.js 14+ (App Router) + TypeScript
- **Styling:** Tailwind CSS 4
- **Animation:** Framer Motion + GSAP (ScrollTrigger)
- **3D:** Three.js via React Three Fiber (@react-three/fiber + @react-three/drei)
- **i18n:** next-intl (route-level `/zh` and `/en`)
- **Deployment:** Nginx static hosting on cloud server (Next.js static export)
- **Database:** None for V1.0 (all content in code/JSON, CMS can be added later)

### Project Structure
```
src/
  app/
    [locale]/              # i18n routing
      page.tsx             # Home
      products/page.tsx
      technology/page.tsx
      cases/page.tsx
      about/page.tsx
    layout.tsx
  components/
    ui/                    # Shared UI components (buttons, cards, etc.)
    sections/              # Page section components
    3d/                    # Three.js 3D components
    animations/            # Animation wrapper components
  i18n/
    messages/
      zh.json
      en.json
  lib/                     # Utility functions
```

## Page Structure & Content

### Home (首页)

1. **Hero Section** - Full-screen dark background + Three.js 3D neural network particle animation
   - Title: "Build Your Enterprise AI Brain" / "构建企业 AI 大脑"
   - Subtitle: "Agent-native platform for automation, data intelligence, and enterprise AI"
   - CTA buttons: "Start Demo" / "View Platform"
   - Background: 3D neural network with mouse-follow parallax

2. **Products Overview** - Three floating cards with glow hover effect
   - AI Automation
   - AI Agent
   - Enterprise Copilot

3. **Technology Highlights** - Interactive architecture diagram (Three.js/SVG)
   - Agent → Skill → Knowledge → LLM → Data flow visualization

4. **Case Studies** - Scroll carousel cards with industry icons
   - Manufacturing / Energy / Research Institute

5. **CTA Section** - Gradient background + "Start building with AI"

### Products (产品页)
- Independent section per product: AI Automation, Data Intelligence, Enterprise Copilot
- Product demo animations/video embeds
- Feature grid layout

### Technology (技术页)
- Technical capability showcase: Multi-Agent, RAG, LLM, Data Lake, Workflow
- Interactive tech architecture diagram
- Performance metrics / data visualization

### Cases (案例页)
- Industry category filter
- Case cards: client logo + scenario description + result data

### About (关于页)
- Company intro + mission & vision
- Team/culture showcase
- Contact info + map

## Visual & Animation Design

### Color System
- **Background:** `#0A0A0F` ~ `#111119` (deep dark)
- **Accent:** Blue-purple gradient `#6366F1` → `#8B5CF6` → `#A855F7` (neon tech)
- **Secondary:** Cyan glow `#06B6D4`, Green success `#10B981`
- **Text:** White `#F8FAFC` + Gray `#94A3B8`
- **Cards:** Semi-transparent glass `rgba(255,255,255,0.05)` + border glow

### Animation Plan

1. **Hero 3D Background** - React Three Fiber neural network particle system
   - Hundreds of nodes + connections, slowly rotating/floating
   - Mouse interaction: subtle parallax view angle adjustment

2. **Scroll Animations** - GSAP ScrollTrigger
   - Element fade-in + slide-up reveals
   - Number count-up animations
   - Tech architecture nodes lighting up progressively

3. **Interaction Feedback** - Framer Motion
   - Card hover: glowing border + micro-displacement
   - Button hover: gradient flow animation
   - Page transition animations

4. **Background Effects** (CSS-based)
   - Aurora gradient light bands
   - Grid line background pattern
   - Floating light particles

### Responsive Strategy
- **Desktop:** Full 3D + all animations
- **Tablet:** Simplified 3D, core animations preserved
- **Mobile:** Three.js 3D disabled, replaced with static gradients; basic Framer Motion animations retained

## Deployment Architecture
- **Build:** `next build` with static export (`output: 'export'`)
- **Server:** Nginx serving static files from build output
- **HTTPS:** Let's Encrypt / certbot for SSL certificates
- **Nginx config:** gzip compression, cache headers, SPA fallback routing

## Non-Functional Requirements
- SEO optimized (Next.js SSG with static export)
- Performance: Lighthouse score > 80 on desktop
- Accessibility: basic ARIA labels, keyboard navigation
- Mobile-first responsive design with progressive enhancement for desktop 3D
