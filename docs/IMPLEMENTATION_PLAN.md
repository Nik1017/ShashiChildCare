# Phased Implementation Plan

**Project:** Shashi Gopal Childcare Platform  
**Pre-condition:** Architecture and documentation (`docs/*` and `AGENTS.md`) reviewed and approved before Phase 1 begins.

---

## Phase 1: Foundation, Tooling & i18n Setup
**Goal:** Establish a clean, strictly typed Next.js + Tailwind + `next-intl` + Supabase-ready foundation.
- Initialize Next.js (App Router, TypeScript `strict: true`, Tailwind CSS v4).
- Install compatible stable dependencies: `next-intl`, `motion`, `gsap`, `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `lucide-react`.
- Configure `next.config.ts` (image domains, security headers) and `tsconfig.json`.
- Configure `next-intl` (`src/i18n/routing.ts`, `src/i18n/request.ts`, `messages/en.json`, `messages/hi.json`).
- Load Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `Noto Sans Devanagari`) and define `@theme` design tokens in `src/app/globals.css`.
- Build core UI primitives (`Button`, `Badge`, `Card`, `SectionHeading`, `Container`) and Motion/GSAP wrappers (`Reveal`, `StaggerGroup`, `Counter`, `MotionProvider`).
- **Verification Gate:** `npx tsc --noEmit`, `npm run lint`, `npm run build` pass cleanly; `/` and `/hi` render with working one-click language switching.

---

## Phase 2: Supabase Schema, RLS & Typed Data Layer
**Goal:** Provision database schema, Row Level Security, storage bucket, and server-side query/mutation helpers.
- Create SQL migration files in `supabase/migrations/`:
  - `001_initial_schema.sql`: `profiles`, `site_settings`, `doctor_qualifications`, `research_publications`, `academic_activities`, `facilities_services`, `achievements`, `articles`, `announcements`, `events_campaigns`, `impact_metrics`, `gallery_items`, `inquiries`.
  - `002_rls_policies.sql`: Strict RLS policies (public read only for `status = 'published'`; `impact_metrics` also requires `is_verified = true`; admin-only writes; public `INSERT` on `inquiries`).
  - `003_storage.sql`: `media` bucket with public read and admin-only upload/delete.
  - `004_seed_defaults.sql`: Safe structural defaults with `[PENDING CLIENT INPUT]` markers where client data is not yet provided (zero fabricated credentials/stats).
- Implement `src/lib/supabase/client.ts`, `server.ts`, `middleware.ts`, and TypeScript database types.
- Implement cached public read queries (`src/lib/queries/*`) with `revalidateTag` support.
- **Verification Gate:** Migrations apply cleanly; TypeScript types match schema; RLS verified for `anon` vs `admin`.

---

## Phase 3: Public Layout & Unified Home Experience
**Goal:** Build the global bilingual navigation, footer, and the flagship Home page.
- Build `Navbar` (desktop + accessible mobile drawer + `LanguageSwitcher` with Motion `layoutId` pill).
- Build `Footer` (initiative links, Bilaspur location placeholder/verified data, informational disclaimer).
- Build `/` (`[locale]/page.tsx`):
  - GSAP-choreographed Hero introducing all four initiatives.
  - Four Initiatives Bento Grid (Childcare, Akshya Patra, Mission 2040, Donation Coming Soon).
  - Daily ₹1 Checkup Spotlight section.
  - Latest Announcements & Health Awareness Articles preview.
  - Verified Impact Snapshot (renders only verified metrics).
- **Verification Gate:** Responsive check (`375px`, `768px`, `1280px`), EN/HI parity check, `prefers-reduced-motion` check, build pass.

---

## Phase 4: Initiative Pages & Public Modules
**Goal:** Implement all dedicated initiative pages, dynamic content pages, and public forms.
- **Shashi Gopal Health Care (`/childcare`):** All 8 dedicated sections—About Dr. Roushan Shukla, Professional Qualifications & Experience, Clinical Practice & Child Healthcare, Research & International Publications (DOI/links), Medical Education & Mentorship (pediatric residents & neonatology fellows), Achievements & Recognitions, Daily ₹1 Checkup Initiative, and Social Welfare Contributions—plus strictly informational notice (no booking/EMR).
- **Akshya Patra (`/akshya-patra`):** 24×7 food & care story, activities, upcoming/past events, verified impact counters, volunteer participation form.
- **Mission 2040 (`/mission-2040`):** Cleanest, Greenest, Purest Bilaspur pillars, GSAP progress tracking dashboard, upcoming campaigns, completed projects, volunteer participation form.
- **Health Awareness (`/health-articles` & `/health-articles/[slug]`):** Category filter, search, reading view with bilingual typography.
- **Announcements (`/announcements`):** Pinned & chronological notices filterable by initiative.
- **Gallery (`/gallery`):** Initiative filter tabs + keyboard-accessible Motion lightbox.
- **Contact (`/contact`):** Verified hospital contact/timings, Bilaspur map container, general inquiry form.
- **Donation (`/donate`):** Dedicated Coming Soon page with future-ready "Notify Me" interest capture and zero active payment code.
- Implement `/api/inquiries` (or Server Action) with Zod validation, honeypot field, and basic rate limiting.
- **Verification Gate:** All public routes render in EN and HI; forms validate and persist to `inquiries`; no fabricated data anywhere.

---

## Phase 5: Secure Bilingual Admin Panel (`/admin`)
**Goal:** Deliver a complete, secure CMS for managing all public content, galleries, and inquiries.
- Implement `/admin/login` and `middleware.ts` auth guard + server-side role verification.
- Build Admin Shell (sidebar, EN/HI admin UI toggle, sign out).
- Build CRUD modules with side-by-side EN/HI editors and automatic `revalidateTag` / `revalidatePath`:
  - Site Settings & Profiles (Hospital info, official logo, ₹1 Checkup, Initiative intros).
  - Doctor Profile, Qualifications & Experience (Dr. Roushan Shukla bio, approved portrait, degrees/experience).
  - Research & International Publications (title, authors, journal name, date, abstract EN/HI, DOI, external URL).
  - Academic & Teaching Activities (pediatric residents & neonatology fellows mentorship, EN/HI).
  - Health Awareness Articles (create, edit, publish/draft, delete).
  - Announcements (create, pin, expiry, publish/draft).
  - Events & Campaigns (Akshya Patra & Mission 2040, upcoming/completed).
  - Initiatives Data (Facilities, Achievements, Verified Impact Metrics with `is_verified` toggle).
  - Gallery Manager (Supabase Storage upload, preview, bilingual captions & alt text).
  - Inquiries Inbox (filter by initiative, mark `new` / `reviewed` / `archived`).
- **Verification Gate:** Unauthenticated `/admin` access redirects to `/admin/login`; admin edits immediately reflect on `/en` and `/hi` public pages.

---

## Phase 6: SEO, Accessibility, Security & Performance Hardening
**Goal:** Production-readiness audit and optimization.
- Add `generateMetadata` with `hreflang` (`en`, `hi`), OpenGraph tags, `sitemap.ts`, `robots.ts`, and safe JSON-LD structured data.
- Audit WCAG 2.1 AA: keyboard navigation, focus rings, contrast, ARIA labels in EN/HI, image alt attributes.
- Security audit: verify `SUPABASE_SERVICE_ROLE_KEY` is never bundled client-side, verify CSP & security headers, verify Zod validation & HTML sanitization.
- Performance audit: verify dynamic imports for GSAP/admin modules, `next/image` sizing, and clean production build (`npm run build`).
- **Verification Gate:** Zero TypeScript errors, zero lint errors, clean production build, full route & responsiveness smoke test.
