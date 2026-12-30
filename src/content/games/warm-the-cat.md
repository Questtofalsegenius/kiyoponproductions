---
title: "Warm the Cat"
codeName: "KP-02"
tagline: "Cozy cat-and-rug logic puzzle — drag to carry her into the sun, tap to yank the rug away, and earn all 180 stars."
genre:
  - Puzzle
  - Cozy
  - Spatial Logic
platform:
  - Web
  - itch.io
status: "live"
stack:
  - Vite 8
  - TypeScript
  - Canvas 2D
  - Tailwind CSS v4
  - Vitest
  - Playwright
featured: true
order: 2
accent: "cyan"
cover: "../../assets/games/warm-the-cat/cover.png"
coverAlt: "Warm the Cat key art showing an orange tabby cat resting near stacked rugs and a patch of sunlight"
screenshots:
  - src: "../../assets/games/warm-the-cat/home.png"
    alt: "Warm the Cat title screen with room selector and cat wardrobe"
  - src: "../../assets/games/warm-the-cat/room.png"
    alt: "Warm the Cat standard rug-sliding puzzle room in progress"
  - src: "../../assets/games/warm-the-cat/hard.png"
    alt: "Warm the Cat late-game multi-rug puzzle room"
  - src: "../../assets/games/warm-the-cat/wardrobe.png"
    alt: "Warm the Cat wardrobe showing unlockable cats"
playUrl: "https://warmthecat.com"
releaseYear: 2026
features:
  - "180 stars to collect across handcrafted puzzle rooms"
  - "Two-verb controls: drag a rug to carry, tap to yank"
  - "Reactive cat commentary on questionable moves"
  - "Unlockable cats in the wardrobe"
  - "Full keyboard, mouse, and touch controls"
  - "Play free in any browser — Android & CrazyGames coming soon"
---

## What Is Warm the Cat?

**Warm the Cat** is a cozy spatial logic puzzle created by Kiyopon around one simple goal: get a sleepy cat into the single warm patch of sunlight on the floor. Every room obeys a **last in, first out (LIFO)** rug rule — the order you move and remove rugs matters far more than speed.

There are no timers punishing you. The cat quietly tracks your moves and reacts when you overthink a simple room.

## Core Mechanics

- **Drag to carry** — Slide a rug across the room to move the cat along with whatever rests on top of it.
- **Tap to yank** — Pull a rug cleanly out from underneath without dragging the upper stack along.
- **Stack order matters** — Because rugs overlap like a real stack, clearing a path often takes thinking two or three layers ahead.

## What's Live Right Now

- **Web build live at [warmthecat.com](https://warmthecat.com)** — open in any desktop or mobile browser with no account and no install.
- **180 stars** to earn across handcrafted rooms, paired with unlockable cats and reactive judging lines.
- **Coming soon:** Android (Capacitor) and CrazyGames portal builds are in progress.

## Under the Hood

Warm the Cat is built with **Vite 8**, **TypeScript**, and a custom **HTML5 Canvas 2D** renderer for smooth 60 fps dragging and rug physics. Logic rules are tested with **Vitest**, and UI flows are verified with **Playwright**.

## Quick Facts

| Detail | Info |
| --- | --- |
| **Developer** | Kiyopon |
| **Status** | Live on Web (Android coming soon) |
| **Play Online** | [warmthecat.com](https://warmthecat.com) · [itch.io](https://kiyoponkun.itch.io/warm-the-cat) |
| **Platforms** | Web (Desktop & Mobile Browser), itch.io (Android coming soon) |
| **Progress** | 180 stars to collect |

## FAQ

**Is Warm the Cat playable right now?**  
Yes. Play the live web build free at [warmthecat.com](https://warmthecat.com) with no download or sign-up.

**Is an Android app available yet?**  
Not yet — the Android version is coming soon. Right now the game runs smoothly in mobile browsers with built-in touch controls.
