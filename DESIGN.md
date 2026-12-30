# Zentry — Verified Design System Spec (`DESIGN.md`)

**Reference:** [Zentry on Awwwards](https://www.awwwards.com/sites/zentry) · [zentry.com](https://zentry.com)  
**Agency:** Resn · **Awards:** SOTD (Aug 28, 2024), SOTM (Aug 2024), Developer Award *(board `#23`)*  
**Jury Score Breakdown (SOTD, board `#23`):** Overall **7.67 / 10** · Design **7.7** (40%) · Usability **7.31** (30%) · Creativity **8.09** (20%) · Content **7.78** (10%) *(Developer sub-scores unavailable due to HTTP 403 on Awwwards)*  
**Sources:** Verified against indexed Awwwards metadata & Resn case study (`zentry-awwwards`, board `#23`) and live headless Chromium CDP inspection of `https://zentry.com` at `1440×900` (`scrollHeight: 14155px`, 9 top-level sections, `©ZENTRY 2025. ALL RIGHTS RESERVED`; `zentry-live`, board `#25`).  
**Note:** Zentry is **not** listed in `opendesignmd.com/api/designs.json`. The live site evolved from its 2024 *"Metagame Layer / Play Economy"* positioning to *"Human-Agentic OS Where Life, AI, and Data Converge"* (`#25`).

> **Scope rule:** Every token below separates **Observed (Live `zentry.com` / Awwwards)** from **Adapted for Kiyopon Productions**. Do not treat community clone tokens or legacy 2024 assumptions as live facts.

---

## 1. Verified Color System

Live `zentry.com` (`#25`) uses a **cool lavender-gray light canvas (`#DFDFF2`)** with **slightly darker lavender-gray cards (`#D3D3E5` / `#CDCDE0`)**, **pure black (`#000000`)** voids/panels, **electric violet (`#5542FF`)** primary brand/gradient energy, and **acid lime-yellow (`#EDFF66`)** accent CTAs.

| Role | Live Token / Var | Observed Hex | Source | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Brand violet (body BG & footer top)** | `--rui-colors-purple` | **`#5542FF`** | `#25` *(live `rgb(85, 66, 255)`)* | Body canvas, violet footer gradient top (`--rui-colors-purple-gradient`: `~#5542FF` → `~#A294FF`) |
| **Primary light canvas** | `--Zentry-White` / `--rui-colors-grey` | **`#DFDFF2`** | `#25` *(live `rgb(223, 223, 242)`)* | Products, Symbiotic World, Metrics, Careers outer margin, light `CONTACT US` CTA fill |
| **Light card surface A** | Product card fill | **`#D3D3E5`** | `#25` *(live `rgb(211, 211, 229)`)* | Products grid rounded containers |
| **Light card surface B** | Product card fill | **`#CDCDE0`** | `#25` *(live `rgb(205, 205, 224)`)* | Secondary/integrated app product cards |
| **Void black (dark canvas)** | Base dark | **`#000000`** | `#23`, `#25` | Hero, preloader `.sting`, Careers inner panel, tall `500K+` metrics card, primary ink on light/violet |
| **Pure white** | Surface / pill | **`#FFFFFF`** | `#25` | Nav pill buttons (`PRODUCTS ▾`, `WHITEPAPER`), `970GB+` metrics card |
| **Deep indigo gradient** | Metrics card top-left | **`#0B0440` → `#000000`** | `#25` | `24B+` Special zAI Parameters bento card |
| **Acid lime-yellow accent** | `--rui-colors-yellow` | **`#EDFF66`** | `#23` *(2024)*, `#25` *(live CSS/SVG)* | `.announcementBanner__cta` and SVG accent fills (not the main hero button fill on current live site) |
| **Muted / secondary text** | Text / disabled strokes | **`#676666`** / `rgba(0,0,0,0.5)` / `rgba(223,223,242,0.4)` | `#25` | Captions, muted footer links (`Zigma ↗`), disabled button outlines |
| **Observed SVG icon accents** | Social/accent fills | **`#25F4EE`**, **`#FE2C55`** | `#25` | Cyan & rose SVG icon fills only (not structural tokens) |
| *Legacy 2024 gallery hexes* | *Historical / non-live* | *`#5724FF`, `#DFDFF0`, `#010101`, `#4FB7DD`, `#8E983F`* | `#23` *(third-party `maxibestof.one`)* | *Documented by 2024 community/clone listings; superseded on live `zentry.com` by `#5542FF`, `#DFDFF2`, `#000000`.* |

### Tailwind CSS v4 `@theme` Mapping (for Kiyopon Productions)
Kiyopon can adopt Zentry's **verified live hexes** while retaining clean semantic names (`--color-zentry-void` etc. for compatibility with existing classes if desired):

```css
@theme {
  /* Verified Live Zentry Palette (#25) */
  --color-zentry-light: #dfdff2;        /* Primary light canvas (--Zentry-White) */
  --color-zentry-card: #d3d3e5;         /* Light product card surface A */
  --color-zentry-card-alt: #cdcde0;     /* Light product card surface B */
  --color-zentry-void: #000000;         /* True black dark canvas & primary ink */
  --color-zentry-white: #ffffff;        /* Nav pill buttons & crisp white card */
  --color-zentry-violet: #5542ff;       /* Live brand violet / footer gradient top */
  --color-zentry-violet-soft: #a294ff;  /* Live footer gradient bottom (approx.) */
  --color-zentry-indigo: #0b0440;       /* Deep indigo metrics gradient start */
  --color-zentry-yellow: #edff66;       /* Announcement / accent lime-yellow */
  --color-zentry-muted: #676666;        /* Secondary gray text */

  /* Open-Source Typography Fallbacks Adapted for Kiyopon Productions */
  --font-display: "Barlow Condensed", "Anton", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Roboto Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --font-sans: var(--font-mono); /* Live zentry.com uses Roboto Mono as its single body/UI workhorse */
}
```

---

## 2. Verified Typography

### Observed on Live `zentry.com` (`#25`)
Live `zentry.com` uses **only two font families** (`document.fonts`):
1. **`ZentryScreamer`** (self-hosted `ZENTRY-Regular.woff2`, adapted from Florian Karsten's **FK Screamer**, `#23`). Declared weight `500`, rendered heavy/condensed uppercase (`-webkit-font-smoothing: antialiased`). Alternate glyphs via `<b>` with `font-feature-settings: "ss01"`.
2. **`Roboto Mono`** (weights **`400`, `500`, `700`**; fallback `"Helvetica Neue", sans-serif`). **Live site uses `Roboto Mono` everywhere for body copy, nav, buttons, captions, and footer columns — no `General Sans`, `Circular Web`, or `Roobert` is loaded.** Uses `font-feature-settings: "ss02"` on `.textBody2–4`.

Root sizing: `html { font-size: 9px }` at `1440px` (scales fluidly with viewport; `1rem = 9px` at `1440px`).

| Live Class / Role | Observed Font | Open-Source Fallback (Kiyopon) | Observed Size (`rem` → `px` @1440) | Weight / Case | Line-Height / Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`H1`)** | `ZentryScreamer` | `Barlow Condensed` (`700–800`) | `180px` computed | `900` visual, uppercase | `lh: 0.82` (`147.6px`), `ls: -0.01em` (`-1.8px`) |
| **`.textTitlePage`** | `ZentryScreamer` | `Barlow Condensed` | `10rem` (`90px`) | uppercase | `lh: 0.80`, `ls: -0.01em` |
| **`.textTitleBig1` / `Big2`** | `ZentryScreamer` | `Barlow Condensed` | `10rem` / `8rem` (`90px` / `72px`) | uppercase | `lh: 0.82`, `ls: -0.01em` |
| **`.textTitleSection` (`H1` Zent/Metrics)** | `ZentryScreamer` | `Barlow Condensed` | `4.8rem` (`108px` computed on Zent/Metrics) | uppercase | `lh: 0.82` (`88.56px`), `ls: -0.01em` (`-1.08px`) |
| **`.textTitleSection2` / `3`** | `ZentryScreamer` | `Barlow Condensed` | `4.8rem` / `4rem` | uppercase | `lh: 0.85` / `0.88`, `ls: -0.01em` |
| **`.textTitleSecondary1` / `2`** | `ZentryScreamer` | `Barlow Condensed` | `3.6rem` / `3.2rem` | uppercase | `lh: 0.82` / `0.85`, `ls: -0.01em` |
| **`.textMenu`** | `ZentryScreamer` | `Barlow Condensed` | `7.8rem` (`70.2px`) | uppercase | `lh: 0.80`, `ls: -0.01em` |
| **`.textBodyBig`** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `2rem` (`18px`) | `500` | `lh: 1.2`, `ls: -0.02em` |
| **`.textBody1` / `Body2`** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `1.4rem` (`12.6px`) | `500` / `400` (`"ss02"`) | `lh: 1.2` |
| **`.textBody3` / `Body4`** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `1.2rem` (`10.8px`) | `400` (`"ss02"`) | `lh: 1.2` |
| **`.textNav`** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `1.2rem` (`10.8px`) | `500`, uppercase | `lh: 1.0`, `ls: 0.04em` |
| **`.textCaption` / `Base`** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `1rem` (`9px`) | `500`, uppercase | `lh: 1.0`, `ls: 0.02em` |
| **`.textCaptionBtn`** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `1rem` (`9px`) | `700`, uppercase | `lh: 1.0`, `ls: 0.02em` |
| **`.textCaptionSmall`** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `0.8rem` (`7.2px`) | `500`, uppercase | `lh: 1.0`, `ls: 0.02em` |
| **Footer columns** | `Roboto Mono` | `Roboto Mono` / `JetBrains Mono` | `19.8px` computed | `400–500` | Crisp wide line spacing |

> **Accessibility adaptation for Kiyopon Productions:** Live `zentry.com` uses `9px–12.6px` mono captions at `1440px` desktop scale. For readability and WCAG comfort on Kiyopon Productions, floor body copy at `0.95rem–1.05rem` (`15–17px`) and micro-labels/buttons at `0.6875rem–0.75rem` (`11–12px`) while preserving the condensed display + monospace pairing.

---

## 3. Exact Layout & Section Polarity Map (Top-to-Bottom)

Observed on live `zentry.com` at `1440×900` (`scrollHeight: 14155px`, `#25`):

| # | Section | Y / Height | Polarity & Surface | Structure & Visual Details |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Hero** (`section.hero`) | `y: 0`, `h: 900px` | **Dark (`#000000`)** | Full-bleed WebGL/Spline particle nebula mesh (iridescent violet/blue/magenta/white). Giant `REDEFINE` / `REALITY` (`180px`, `ZentryScreamer`) flanking left-aligned mono intro. |
| 2 | **Welcome / Intro** (`section.section.nmb`) | `y: 900`, `h: 3047px` | **Light / Dark transition** | Eyebrow `WELCOME TO ZENTRY` + `90px` display headline. 16-column grid (`66.375px × 16`, gap `0 14.4px`) + scroll-driven rounded SVG `clip-path: path(...)` portal frame mask (`.frame__mask`). |
| 3 | **Products Grid** (`section.section`) | `y: 3947`, `h: 2335px` | **Light (`#DFDFF2` outer)** | **Light cards** (`#D3D3E5` / `#CDCDE0`, `radius: 14.4px`): full-width top card `ZDATA` (`1214×428`), 2-col tall cards `ZAI` & `ZTERMINAL` (`591×937`, gap `33.75px`), then sub-heading + 2-col row `RADIANT` & `ZIGMA` (`591×428`). |
| 4 | **Symbiotic World / $ZENT** (`section.section`) | `y: 6282`, `h: 2970px` | **Light (`#DFDFF2`)** | Left-aligned `108px` `#000000` headline, solid black chamfered/SVG-path CTA `ENTER VAULT`, numbered vertical accordion/tabs (`01`, `02`, `03`) with thin vertical progress line. |
| 5 | **Who We Are** (`section.section`) | `y: 9252`, `h: 1085px` | **Light / Dark transition** | Statement band empowering humans & AI. |
| 6 | **Key Metrics Bento** (`section.section`) | `y: 10337`, `h: 1928px` | **Light (`#DFDFF2` outer)** | High-contrast 2-col bento (`.bento__boxes`, `660.6px × 2`, gap `28.8px`, `radius: 7.2px`): top-left `24B+` (`#0B0440` → `#000000` gradient), bottom-left `970GB+` (`#FFFFFF`), right tall `500K+` (`#000000` w/ perspective-warped numerals), plus `WORLD-CLASS BACKERS`. |
| 7 | **Our Partners** (`section.section`) | `y: 12265`, `h: 786px` | **Dark / Light** | 2-col grid (`.partners.gridMain`, `680.4px × 2`, gap `7.2px`) + 16-col sticky subgrid (`70.875px × 16`, gap `0 14.4px`). |
| 8 | **Careers / Join Zentry** (`section.careers`) | `y: 13051`, `h: 629px` | **Light `#DFDFF2` margin (`36px`) → Dark `#000000` panel** | Rounded dark inner panel (`radius: 8px`), centered `JOIN ZENTRY` + `90px` display headline, centered `#DFDFF2` `CONTACT US` button (`#000000` text), flanked by 3 skewed/rotated clipped 3D artwork cards (`clip-path: path(...)`, `8px` radius). |
| 9 | **Footer** (`footer.footer`) | `y: 13681`, `h: 474px` | **Violet gradient (`~#5542FF` → `~#A294FF`)** | **`#000000` text**. Left `ZENTRY` wordmark, 4 columns (`EXPLORE`, `PRODUCTS`, `FOLLOW US`, `RESOURCES`) in `Roboto Mono` (`19.8px`) with diagonal `↗` arrows, muted `Zigma ↗`, bottom legal bar `©ZENTRY 2025. ALL RIGHTS RESERVED` / `PRIVACY POLICY`. |

> **Key correction vs. old `DESIGN.md`:** The real Products/Showcase grid sits on a **light `#DFDFF2` canvas with `#D3D3E5`/`#CDCDE0` cards** (not a dark `#010101` void with `border-white/20`). High-contrast **dark (`#000000`) + indigo (`#0B0440`) + white (`#FFFFFF`)** cards belong in the **Key Metrics Bento** section, and the footer uses a **violet-to-lavender vertical gradient with `#000000` text** (not flat `#5724FF` with light text).

---

## 4. Geometry, Spacing, Borders, Clip-Paths & Components

- **Root Spacing Vars (`#25`):** `--sideMargin: 1.6rem`, `--edgeMargin: var(--sideMargin)`, `--headerMargin: 8rem`.
- **16-Column Subgrid:** Used in Welcome/Intro (`66.375px × 16`, gap `0 14.4px`) and Partners sticky subgrid (`70.875px × 16`, gap `0 14.4px`).
- **Header (`header.nav`, `#25`):**
  - `height: 5.2rem` (`63px` computed @1440), `position: absolute`, `top: 0.5rem`, `left/right: 0.5rem`, transparent background over hero.
  - Left: `ZENTRY` wordmark + **two white SVG-path pill/skewed buttons** (`PRODUCTS ▾`, `WHITEPAPER`).
  - Right: uppercase mono links with diagonal `↗` arrows (`ZTERMINAL ↗`, `ABOUT ↗`, `CONTACT ↗`). Active item has `border: 1px solid; border-radius: 3rem` pill outline.
  - **Scroll behavior:** At `y >= 900`, header gains `.solidBg.isHidden` and slides off-screen (`translateY(-90px)`, `transition: transform 0.5s`).
  - **Mobile:** Resize without reload showed overflow; actual mobile drawer behavior on fresh reload was **unverified** in `#25` (`menuOpen` state exists in DOM).
- **Buttons (`.btnMain`, `#25`):**
  - Height `calc(2.8rem * 1.4)` (`~38–48px`), horizontal padding `calc(height / 2)`.
  - Uses a **custom SVG shape path (`.btnMain__shapePath`)** creating soft pill/parallelogram morphing edges on hover — **not** simple CSS `rounded-full`.
  - Disabled state: transparent fill with `rgba(223, 223, 242, 0.4)` outline stroke.
  - Circular icon buttons (`.btn__circle`): `border-radius: 50%`.
- **Cards & Border-Radius (`#25`):**
  - **Product cards** (`.productGrid__item`, `.subContent__item`): `border-radius: 14.4px` (`1.6rem`), soft tonal fill (`#D3D3E5` / `#CDCDE0`) on `#DFDFF2`.
  - **Metrics bento cards** (`.bento__boxes`): `border-radius: 7.2px` (`0.8rem`), high-contrast fills (`#0B0440→#000000`, `#FFFFFF`, `#000000`).
  - **Careers inner dark panel:** `border-radius: 8px`, framed by `36px` `#DFDFF2` outer margin.
- **Clip-Paths / Portal Masks (`#25`):**
  - Dynamic SVG **`clip-path: path(...)` with rounded `Q` quadratic curves (`8px` radius)** on `.frame__mask` and the 3 skewed/rotated Careers artwork cutouts — smoother than raw unrounded `polygon(...)` cuts.
- **Footer (`footer.footer`, `#25`):**
  - Multi-column (`ZENTRY` wordmark + **4 link columns**: `EXPLORE`, `PRODUCTS`, `FOLLOW US`, `RESOURCES`) over the violet→lavender gradient with **`#000000` ink**, diagonal `↗` external arrows, and bottom legal row.

---

## 5. Motion, Interactions & Sound Toggle

- **Observed Live Stack (`#25`):** Nuxt (`#__nuxt`), **Lenis** smooth scroll, **Spline** 3D/WebGL hero (`3 <canvas>`), `15 <video>` elements, `63 <svg>` elements.
- **Preloader (`.sting`, `#25`):** Full-screen `#000000` overlay with centered electric violet dual-triangle `Z` mark.
- **Button Text Roll (`#25`):** Label text is duplicated 2–3× inside `.btnMain` for a vertical slot-machine rollover on hover.
- **Scroll Choreography (`#23`, `#25`):** Pinned scroll-triggered storytelling, scroll-driven rounded `clip-path: path(...)` portal mask transitions, perspective-warped oversized bento numerals, and sticky 16-column subgrid in Partners.
- **3D Tilt & Magnetic Hover (`#23`):** Noted in the 2024 Resn Awwwards case study (`perspective` tilt, cursor-reactive elements, magnetic interactions).
- **Audio / Sound Toggle — Observed vs. 2024:**
  - **2024 Awwwards entry (`#23`):** Featured dynamic/reactive soundtrack and an audio toggle in the floating nav (`Sound-Audio` tag).
  - **Current live `zentry.com` (`#25`):** **0 `<audio>` elements and NO audio toggle button** (`audioControls: []`).
- **Accessibility & Performance Guardrails (Kiyopon Adaptation):**
  - Respect `prefers-reduced-motion: reduce` (disable tilt, mask scrubbing, rollover motion, and equalizer animation).
  - Skip Spline/heavy WebGL runtime on Kiyopon's static Astro site; achieve depth with high-res WebP art, CSS gradients, rounded SVG `clip-path` masks, and lightweight pointer/scroll micro-interactions.
  - Keep minimum `44×44px` tap targets on nav links, buttons, and toggles.
  - **Contrast checks:** `#000000` on `#DFDFF2` (~15:1), `#000000` on `#EDFF66` (~17:1), `#FFFFFF` on `#000000` (21:1), `#000000` on `#A294FF` (high; check small text against `#5542FF` where white `#FFFFFF` offers stronger small-text contrast than `#000000`).

---

## 6. Observed vs. Adapted for Kiyopon Productions

| Area | Observed on Live `zentry.com` (`#25`) / Awwwards (`#23`) | Adapted for Kiyopon Productions |
| :--- | :--- | :--- |
| **Positioning** | 2025 "Human-Agentic OS" (evolved from 2024 "Metagame Layer") | Independent video game studio ("Playable Worlds & Indie Games") |
| **Framework & Media** | Nuxt + Lenis + Spline 3D WebGL + 15 videos | Static Astro + Tailwind CSS v4 + optimized `astro:assets` WebP art (zero bloat) |
| **Fonts** | `ZentryScreamer` (adapted FK Screamer) + `Roboto Mono` only | `Barlow Condensed` (display) + `Roboto Mono` or `JetBrains Mono` (body/UI/mono) |
| **Type Scale** | Fluid `9px` root; `9px–12.6px` mono captions on desktop | Accessibility-floored `11–12px` micro-labels and `15–17px` body copy |
| **Buttons** | Custom SVG `.btnMain__shapePath` morphing parallelogram/pill | CSS `rounded-full` pills (or optional SVG path hover morph) with vertical text roll |
| **Header** | Absolute, transparent on hero, slides away (`translateY(-90px)`) at `y>=900` | Sticky/floating bar with scrolled surface + mobile drawer |
| **Products / Games Grid** | Light `#DFDFF2` canvas with `#D3D3E5` / `#CDCDE0` rounded (`14.4px`) cards | Choose light tonal grid to match live Zentry, or keep dark bento for game art pop |
| **Audio Toggle** | Present in 2024 Awwwards (`#23`), **removed** on live 2025 site (`#25`) | Optional procedural Web Audio toggle (always muted by default) |
| **Footer** | 4-column mono directory on `#5542FF`→`#A294FF` gradient w/ `#000000` ink | Multi-column directory on violet gradient (check contrast for small links) |

---

## 7. Diff Summary — Corrections Made vs. Previous `DESIGN.md`

1. **Corrected live brand hexes (`#25`):** Replaced 2024 gallery-listed `#5724FF` → **`#5542FF`**, `#DFDFF0` → **`#DFDFF2`**, `#010101` → **`#000000`**, and added real card fills **`#D3D3E5` / `#CDCDE0`**, **`#FFFFFF`**, and **`#0B0440` → `#000000`**. Marked `#4FB7DD`, `#8E983F`, and `#5724FF` as legacy 2024/third-party tokens.
2. **Corrected typography (`#25`):** Removed unverified claims of `General Sans`, `Circular Web`, and `Roobert Medium` being loaded on Zentry. Verified real live fonts are **`ZentryScreamer`** (`ZENTRY-Regular.woff2`, adapted FK Screamer) + **`Roboto Mono`** (`400/500/700`) as the sole body/UI/mono workhorse, with exact `rem`/`px`, `line-height`, and `tracking` values from live CSS classes.
3. **Corrected section order & polarity map (`#25`):** Expanded from 5 summarized bands to the real **9-section live map** (`Hero` → `Welcome/Intro` → `Products Grid` → `Symbiotic World/$ZENT` → `Who We Are` → `Key Metrics Bento` → `Our Partners` → `Careers/Join Zentry` → `Footer`), noting that the **Products grid is light (`#DFDFF2`)**, not dark void.
4. **Corrected footer (`#25`):** Changed from flat `#5724FF` single-row description to the real **violet-to-lavender vertical gradient (`~#5542FF` → `~#A294FF`)** with **4 `Roboto Mono` columns (`EXPLORE`, `PRODUCTS`, `FOLLOW US`, `RESOURCES`)**, diagonal `↗` arrows, and `#000000` ink.
5. **Corrected header, buttons, masks & radii (`#25`):** Replaced generic `rounded-lg` + `#010101/90` scrolled bar with real **`position: absolute` header that hides on scroll down (`translateY(-90px)`)**, two white nav buttons, **SVG-path `.btnMain__shapePath` buttons**, rounded **`clip-path: path(...)` (`Q` curves, `8px` radius)** masks, and exact card radii (`14.4px` products, `7.2px` metrics, `8px` careers panel).
6. **Corrected audio toggle status (`#23` vs `#25`):** Noted explicitly that the iconic 2024 equalizer toggle is **no longer present** on live `zentry.com` (`0 <audio>` elements).
7. **Corrected Awwwards metadata (`#23`):** Clarified that `7.67 / 10` is the **SOTD overall score** (with exact sub-scores Design `7.7`, Usability `7.31`, Creativity `8.09`, Content `7.78`), while Developer sub-scores were unavailable due to HTTP 403.
8. **Recorded live positioning & stack (`#25`):** Noted the 2025 pivot to *"Human-Agentic OS"* and the observed **Nuxt + Lenis + Spline** runtime stack.

---

## 8. Motion & Animation System (Observed `#31` vs. Implemented `#32`)

> **Key live finding (`#31`):** Production `https://zentry.com` (33 CSS files, 83 JS bundles) defines **0 CSS `@keyframes` rules**. All continuous/enter choreography runs via **GSAP timelines + ScrollTrigger + Lenis + exponential damping (`useDamp`) + Rive (`/rive/sting.riv`)**, paired with targeted CSS `transition` rules. Kiyopon (`#32`) replaces those heavy runtimes with pure CSS + lightweight vanilla JS (`rAF` damping, `IntersectionObserver`, `astro:page-load`-safe cleanup).

### 8.1 Verified Easing Tokens (Live `zentry.com` Verbatim vs. CSS Equiv)

```css
:root {
  --ease-expo-out: cubic-bezier(0.19, 1, 0.22, 1);        /* Observed BtnRound + GSAP expo.out */
  --ease-quart-out: cubic-bezier(0.165, 0.84, 0.44, 1);   /* Observed menu/label + GSAP power3/4.out equiv */
  --ease-cubic-out: cubic-bezier(0.215, 0.61, 0.355, 1);  /* Observed Nexus 01/02/03 + nav + power2.out */
  --ease-sine-out: cubic-bezier(0.39, 0.575, 0.565, 1);   /* Observed opacity fades */
  --ease-power2-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);/* CSS equiv for GSAP power2.out */
  --ease-power2-in: cubic-bezier(0.55, 0.085, 0.68, 0.53);/* CSS equiv for GSAP power2.in */
}
```

### 8.2 `@keyframes` Status
- **Observed on live `zentry.com` (`#31`):** **None (`0`)** across all 33 loaded CSS bundles (preloader runs Rive `sting.riv`, scroll choreography runs GSAP ScrollTrigger + `useDamp`, ambient backgrounds use looping `<video>`).
- **Implemented in Kiyopon (`src/styles/utilities.css`, `#32`):** Lightweight CSS `@keyframes` replacing Rive/GSAP:
  - `zentry-sting-top-in` / `zentry-sting-bottom-in`: dual-triangle Z halves converge (`scale 2.8 → 1`, `rotate ±25deg → 0`, `0.85s var(--ease-expo-out)`).
  - `zentry-sting-overlay-out`: `#000000` curtain exit (`0.95s var(--ease-expo-out)`).
  - Existing ambient/audio keyframes (`eq-bounce`, Ken Burns drift) remain gated by `prefers-reduced-motion: reduce`.

### 8.3 Component-by-Component Spec — Observed vs. Implemented

| System | Observed on Live `zentry.com` (`#31`) | Implemented in Kiyopon (`src/`, `#32`) |
| :--- | :--- | :--- |
| **Preloader (`.sting`) & Route Transition** | Fixed `#000` (`z-index: 100`) running Rive state machine `"Sting Loader"` (`/rive/sting.riv`), `2.0s` hold → `.hideBg` → `isLoaded = true`. Route `PageTransiton`: dual-triangle Z halves `scale 5→1, y ∓15%, rotate ±25°→0` (`0.8s expo.out`, `0.1s` delay); exit `0.6s power2.in`. | CSS `.zentry-sting` on initial load only (`window.__zentryStingDone` guard + `animationend`/timeout fallback). Dual-triangle converge (`0.85s var(--ease-expo-out)`) + overlay fade (`0.95s var(--ease-expo-out)`). Hidden immediately on reduced motion. |
| **Header Hide/Show (`.nav`)** | `.solidBg` when `(dir < 0 && scroll > bannerH) \|\| scroll > bannerH + 100`; `.isHidden` when `dir >= 0 && scroll > bannerH`. Transform `translateY(-10rem)`, `transition: transform .5s` (`ease`). `.nav__bg` fades `opacity 0→1` in `.2s`. `.navItem` color `50ms`. | `.zentry-nav` hides via `translateY(-10rem)` at `y >= 900` on scroll down (`transition: transform 0.5s ease`), reveals on scroll up. `.zentry-nav-bg` fades `opacity 0.2s ease` at `y > 60`. Nav links use `50ms` color transition + rounded pill active border. |
| **Nav Hover Pill (`NavBg`)** | GSAP morphs `{top, left, width, height}` in `0.5s power2.out` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`), hides after `0.05s` delay; `border-radius: height / 2`. | Active pill border outline (`border-radius: 3rem`) with `50ms` color transition (`HudHeader.astro`). |
| **Button Rollover (`.btnMain`)** | Dual-layer text/icon (`will-change: transform`). Hover IN: main `alpha→0` (`0.15s`, stagger `0.04s`); rollover `y: 100%→0, alpha: 0→1` (`0.8s expo.out`, stagger `0.04s`, delay `0.1s`). SVG `.btnMain__shapePath` tilts `{x:-0.1, y:-0.8, z:-0.06}` (`0.4s expo.out`), shifts (`0.8s expo.out`), morphs radius `height/1.8 → 4px` (`0.8s expo.out`). Pointer Y-tilt damped `lambda: 4`. `BtnRound` icon: `scale(1.14)`, `0.6s expo.out` (delay `.04s`). | `.zentry-roll-btn` / `.zentry-roll-wrap` / `.zentry-roll-primary` / `.zentry-roll-secondary`: primary fades out (`0.15s`), rollover slides `translate3d(0,100%,0)→0` (`0.8s var(--ease-expo-out)`, `0.08s` delay). `.zentry-roll-arrow`: `translate3d(2px,-2px,0) scale(1.14)` (`0.6s var(--ease-expo-out)`, `0.04s` delay). Pill-to-`8px` chamfer morph (`0.8s var(--ease-expo-out)`). |
| **Scroll-Scrubbed Portal Mask (`.frame__mask`)** | `useCssClipMask` projects 4 quad vertices (`focalLength: 800`) to rounded SVG `clip-path: path(...)` (`Q` curves). Scrub range `[0.2, 0.85]` desktop (`[0.3, 0.85]` mobile), `lerpTransform: 1→0`, rotation `x: 0→0.4, y: 0→-0.4` rad. Enter: tilt `1.2s power4.out`, `y: vh→0` (`1.6s power4.out`), `sc0: 1.2→1` (`1.4s power3.out`). Pointer parallax `lambda: 4 / 6`. | `#zentry-hero-frame` scrubbed via smooth `rAF` exponential lerp (`0.14`) morphing `clip-path: polygon(...)` + `border-radius: 0 → 18px` across hero scroll, with `astro:before-swap` cleanup. Resets cleanly on reduced motion. |
| **Heading / Line Perspective Reveals** | Hero `BigTitle`: `perspective(1000px)`, `origin: center 100% -150px`, word snap `opacity: 1` (stagger `0.1s`), container `rotateX 40→0, rotateY -20→0, rotateZ -10→0, z -100→0` (`1.0s power4.out`). Section `Title`: `origin: 50% 50% -150px`, words `0.01s` (stagger `0.07s`), container `rotateY -50→0, rotateX -20→0` (`1.5s power3.out`); hide `0.5s power2.in` (reverse stagger `0.055s`). `WhoWeAre`: stagger `0.05s`. | `.zentry-reveal`: `perspective(1000px) rotateX(-14deg) rotateY(-8deg) translate3d(0,36px,-40px)` → rest (`opacity 0.55s var(--ease-sine-out)`, `transform 1.05s var(--ease-quart-out)`), configurable via `data-reveal-delay` (ms). Above-the-fold items reveal immediately so nothing sticks hidden. |
| **Card Hover Tilt & Scroll Entry** | `ProductGridItem`: `perspective(500px) rotateX(±3°) rotateY(∓3°)` damped `lambda: 4`, hover press-in `scale 1→0.95` (`1.0s power4.out`), leave reset after `0.5s`. Scroll entry: `opacity 0→1, y 50→0, scale 0.95→1` (`1.0s power2.out`, `start: "top 85%"`). Bento cards: `matrix3d` homography warp on numerals. Careers: 3 clipped frames, damped `lambda: 6`. | Damped `rAF` pointer tilt (`lambda = 4`, `perspective(500px)`, `±3°`, press-in `scale3d(0.985)`), surface/border `0.3s`, card transform `0.9s var(--ease-quart-out)`, inner image hover `scale-105` (`700ms cubic-bezier(0.165, 0.84, 0.44, 1)`). |
| **Numbered Pillars (`01 / 02 / 03`)** | `Nexus`: inactive opacity `.4` → `1`, padding `.8rem→1.6rem`. Content `max-height: 0 → var(--contentHeight)` (`0.5s cubic-bezier(.215, .61, .355, 1)`). Description opacity `0→1` (`0.5s`, delay `.1s`). Progress bar `scaleY(0..1)` scrubbed across 3 sticky `100lvh` bands (click scrolls via Lenis `duration: 1s`). | Accessible `<button aria-expanded>` accordions with smooth `grid-template-rows` expand (`0.5s var(--ease-cubic-out)`), description opacity (`0.5s var(--ease-sine-out)`, `0.1s` delay), inactive opacity `0.45 → 1`, and progress bar `scaleY(0 → 1)` (`0.6s var(--ease-cubic-out)`). |
| **Lenis Smooth Scroll** | `duration: 0.6`, `easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `lerp: 0.1`, `wheelMultiplier: 1`, `smoothTouch: false`, `touchMultiplier: 2`, synced to `gsap.ticker` (`lagSmoothing(0)`). | **Not bundled in Kiyopon** (keeps JS minimal on static Astro). Native browser scrolling paired with damped `rAF` hero/tilt lerps. |

### 8.4 `prefers-reduced-motion` Guardrails
- **Observed on live `zentry.com` (`#31`):** Single CSS guard in `entry.4V1T4xck.css`:
  ```css
  @media (prefers-reduced-motion: no-preference) {
    body { transition: color .5s, background-color .15s ease-out; will-change: color, background; }
  }
  ```
- **Implemented in Kiyopon (`src/`, `#32`):** Full `prefers-reduced-motion: reduce` overrides in `utilities.css` + JS guards across preloader, hero portal scrub, perspective reveals, button rollovers, card tilts, and `01/02/03` accordion — snapping immediately with `opacity: 1` and zero hidden-stuck elements.

### 8.5 Cross-Reference Note (Resn × Zentry, SOTD Aug 2024)
- Live 2025/2026 DOM contains **0 `<audio>` elements** (`#25`), though `BtnMain` JS bundles still retain audio sprite hooks (`UI_generic_button_1` / `UI_generic_click`, `#31`).
- Kiyopon keeps its optional procedural Web Audio toggle **muted by default** (static equalizer height under reduced motion).
