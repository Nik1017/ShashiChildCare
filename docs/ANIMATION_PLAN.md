# Animation Plan & Storyboards

**Philosophy:** *Restrained, Purpose-Driven Motion*  
Inspired by the organic editorial pacing of **Planetono** (Tubik Studio), the clear scroll-linked narrative progression of **Every Last Drop** (Nice & Serious), and disciplined **GSAP Showcase** choreography—adapted into an original, calm, human-centered interaction language.

---

## 1. Core Principles & Simplicity Rule

1. **Do Not Force Heavy Tech:** Use CSS transitions for simple hover/focus states (`color`, `border-color`, `underline` slides). Reserve **Motion** for React mount/unmount & layout transitions, and **GSAP** strictly for scroll-linked timelines, narrative progression, and verified counters.
2. **Usability First:** Animations must never delay link clicks, lock scroll, or obscure above-the-fold text before hydration.
3. **GPU-Only Properties:** Animate `transform` and `opacity` (plus `clip-path` sparingly for editorial image reveals).
4. **Accessibility:** `<MotionConfig reducedMotion="user">` wraps the app, and all GSAP timelines run inside `gsap.matchMedia()` checking `(prefers-reduced-motion: no-preference)`.

---

## 2. Animation Storyboards

### Storyboard A: Home Page Hero (Calm Editorial Entrance)
- **Inspiration:** Editorial magazine reveal (Planetono pacing, no flashy bounce).
- **Tool:** CSS + lightweight Motion (`duration: 0.55s`, `ease: [0.22, 1, 0.36, 1]`).
- **Beat 1 (`0.00s`):** Eyebrow label & hairline rule fade in (`opacity: 0 -> 1`).
- **Beat 2 (`0.08s`):** Playfair Display `<h1>` rises smoothly (`y: 16px -> 0`, `opacity: 0 -> 1`).
- **Beat 3 (`0.18s`):** Concise intro paragraph & primary/secondary buttons settle into place.
- **Beat 4 (`0.25s`):** Editorial hero image frame reveals with subtle scale (`1.03 -> 1.0`).
- **Reduced Motion:** Immediate static render, zero translation.

### Storyboard B: Four Initiatives Asymmetric Showcase
- **Inspiration:** Editorial index rows & spatial clarity.
- **Tool:** Motion `whileInView` (`viewport={{ once: true, amount: 0.15 }}`).
- **Interaction:** Each initiative row/panel reveals sequentially (`stagger: 0.08s`). On hover, the initiative's hairline rule shifts to its theme accent (`#174C49`, `#D6A55D`, `#243746`) and the arrow icon translates `4px` right via CSS.

### Storyboard C: Shashi Gopal Health Care & Dr. Roushan Shukla (`/childcare`)
- **Inspiration:** Narrative vertical progression + pediatric gentleness.
- **Tool:** GSAP `ScrollTrigger` + Motion.
- **Sequence:**
  - **Infant Footprints & Protective Hands Motif:** Minimalist line-art infant footprints and protective hands drawn gently via GSAP `strokeDashoffset` on scroll entry.
  - **Sleeping Infant / Pediatric Care Illustration:** Calm, subtle breathing scale (`1.0 -> 1.015`, slow 5s cycle, disabled under reduced motion) reinforcing pediatric serenity.
  - **Professional Milestones & Medical Education Timeline:** A `1px` vertical Sophisticated Purple (`#4E2A5E`) line beside Dr. Roushan Shukla's verified qualifications, clinical experience, and teaching/mentorship milestones draws downward (`scaleY: 0 -> 1`, `transformOrigin: top`) in sync with scroll.
  - **Research & International Publications (Journal Page Reveal):** Publication entries reveal like crisp editorial journal pages (`y: 12 -> 0`, `opacity: 0 -> 1`) with hover border shift to Sophisticated Purple and external DOI link arrow glide.

### Storyboard D: Mission 2040 — "Cleanest, Greenest, Purest Bilaspur" Scroll Narrative
- **Inspiration:** *Every Last Drop* environmental storytelling, simplified for high performance.
- **Tool:** GSAP `ScrollTrigger`.
- **Sequence:**
  1. **Three Pillars Band (`#DDE8D8` Sage):** Clean, Green, Pure pillars reveal in sequence as user enters the band.
  2. **Progress Tracking Bars:** Each verified metric's progress track fills smoothly (`scaleX: 0 -> targetRatio`) once when scrolled into view.
  3. **Verified Impact Counters:** Numeric values count from `0` to their verified DB value over `1.1s` (`power2.out`) on first viewport entry.

### Storyboard E: Gallery Lightbox & Language Switcher
- **Tool:** Motion (`AnimatePresence` & `layoutId`).
- **Language Switcher (`EN | हिं`):** Active state indicator glides smoothly between `EN` and `हिं` (`layoutId="lang-pill"`, `duration: 0.25s`).
- **Gallery Lightbox:** Backdrop fades (`0.2s`), selected photo scales cleanly (`0.96 -> 1.0`), keyboard `Esc` / `ArrowLeft` / `ArrowRight` supported.

---

## 3. Performance & Cleanliness Rules

- GSAP is **never** imported on pages that only need simple CSS or Motion reveals (e.g., `/contact`, `/donate`, `/announcements`, `/health-articles/[slug]`).
- All GSAP instances use `gsap.context()` inside `useEffect` and call `ctx.revert()` on unmount.
- Loading states use calm, static or subtle opacity-pulse warm-ivory/sage skeletons (`src/components/ui/Loading.tsx`)—no jarring shimmer gradients.
