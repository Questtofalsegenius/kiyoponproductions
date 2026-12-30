<div align="center">

<img src="./public/favicon.svg" width="72" height="72" alt="Kiyopon Productions logo" />

# KIYOPON PRODUCTIONS

**No install. No accounts. Just play.**

*Solo indie game studio by **Kiyopon** — building fast, replayable browser games with zero filler.*

<p>
  <a href="https://anidecode.com"><img src="https://img.shields.io/badge/Play-AniDecode-FFE600?style=for-the-badge&labelColor=0A080C" alt="Play AniDecode" /></a>
  <a href="https://warmthecat.com"><img src="https://img.shields.io/badge/Play-Warm_the_Cat-B02E4E?style=for-the-badge&labelColor=FFE4F0" alt="Play Warm the Cat" /></a>
  <a href="https://kiyoponkun.itch.io/warm-the-cat"><img src="https://img.shields.io/badge/itch.io-Warm_the_Cat-FA5C5C?style=for-the-badge&logo=itchdotio&logoColor=white" alt="Warm the Cat on itch.io" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Astro-7.5-5542FF?style=flat-square&logo=astro&logoColor=white" alt="Astro 7.5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-000000?style=flat-square&logo=tailwindcss&logoColor=EDFF66" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
</p>

</div>

---

> *“Growing up playing video games was fun enough — now it's time to level up and make them.”*  
> **— Kiyopon**

<div align="center">
  <img src="./docs/media/hero.gif" width="100%" alt="Warm the Cat animated gameplay loop" />
</div>

---

## Featured Games

### 1. [AniDecode](https://anidecode.com) — `LIVE`
> Daily anime emoji guessing game — crack the 4-emoji cipher and badly explained plot in three strikes or fewer.

- **Modes:** Daily Riddle (UTC), Endless Arcade, 2-Minute Blitz, Live Battle Rooms (Cloudflare Durable Objects), and shareable Friend Ciphers
- **Catalog:** 10,036+ anime titles with instant client-side Fuse.js search
- **Languages:** EN, DE, FR, ID, JA, KO, ZH
- **Stack:** Astro, Tailwind CSS v4, TypeScript, Cloudflare Workers + Durable Objects

<img src="./src/assets/games/anidecode/cover.png" width="100%" alt="AniDecode key art" />

---

### 2. [Warm the Cat](https://warmthecat.com) — `LIVE` *(Android coming soon)*
> Cozy last-in, first-out cat-and-rug logic puzzle — drag to carry her into the sun, tap to yank the rug away, and earn all 180 stars.

- **Play:** [warmthecat.com](https://warmthecat.com) · [kiyoponkun.itch.io/warm-the-cat](https://kiyoponkun.itch.io/warm-the-cat)
- **Features:** Two-verb controls (drag / tap), reactive cat commentary, unlockable cats, full mouse/touch/keyboard support
- **Stack:** Vite 8, TypeScript, Canvas 2D, Tailwind CSS v4, Vitest, Playwright

| Drag — *She rides along* | Tap — *She stays put* |
| :---: | :---: |
| <img src="./docs/media/drag.gif" width="380" alt="Dragging a rug with the cat on top" /> | <img src="./docs/media/tap.gif" width="380" alt="Tapping to yank a rug out from underneath" /> |

---

## Design System & Theme

Modeled on [`DESIGN.md`](./DESIGN.md) with CSS-first **Tailwind CSS v4** (`@theme` + `@utility`):

| Surface / Accent | Hex | Usage |
| :--- | :--- | :--- |
| Light Canvas | `#DFDFF2` | Primary studio canvas & editorial bands |
| Card Surfaces | `#D3D3E5` / `#CDCDE0` | Rounded `14.4px` game showcase cards |
| Void Black | `#000000` | Hero, metrics cards, dark panels & ink |
| Brand Violet | `#5542FF` → `#A294FF` | Footer gradient & brand highlights |
| Lime-Yellow | `#EDFF66` | Primary CTAs & active accents |

**Per-game themed dossiers:**
- `/games/anidecode` — Halftone `#0A080C` black + `#FFE600` yellow + `#FF003C` crimson
- `/games/warm-the-cat` — Cozy `#FFE4F0` blush pink + `#FFFFFF` cards + `#B02E4E` rose-berry

---

## Local Development

```bash
npm install
npm run dev
```

### Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start local Astro dev server |
| `npm run check` | Run `astro check` TypeScript & template diagnostics |
| `npm run build` | Build static site to `./dist` |
| `npm run preview` | Preview production `./dist` locally |

### Contact Form (Hidden Email)

The `/about#contact` form submits to **Web3Forms** so no email address is exposed in the HTML or repo. Add your free access key before deploying:

```bash
PUBLIC_WEB3FORMS_KEY=your_access_key_here
```

---

## Deployment

Configured for **Cloudflare Workers Static Assets** via [`wrangler.jsonc`](./wrangler.jsonc):

```bash
npm run build
npx wrangler deploy
```

---

<div align="center">
  <sub>Built by <strong>Kiyopon</strong> · Astro + Tailwind CSS v4 · Deployed on Cloudflare Workers</sub>
</div>
