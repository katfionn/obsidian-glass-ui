# Obsidian Glass UI — Unified Design System & Component Specification

[![License: MIT](https://img.shields.io/badge/License-MIT-4d8eff.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/Spec-v1.1.0-6366f1.svg)](#)

A dark-first, translucent **Obsidian-Sapphire Glassmorphism** design system, geometric SVG icon kit, and component specification crafted for AI creative studios, multimodal workspaces, and modern web applications.

Synthesizes principles from:
- **Obsidian-Sapphire Glassmorphism** — deep translucent obsidian surfaces, specular top-edge highlights, zero plastic opacity.
- **Chrome Modern Web Design** — GPU-composited motion, zero-blank-flash transitions, container-aware surfaces, `corner-shape: squircle` progressive enhancement.
- **Tactile Spatial Rhythm** — generous 4px/8px breathing spacing, clear hit-target hierarchy (`42px` default / `36px` compact / `44px+` touch), and uncluttered progressive disclosure.

---

## Repository Structure

```text
obsidian-glass-ui/
├── README.md        # Overview & quick start
├── SPEC.md          # Full component, icon & interaction specification (v1.1.0)
├── tokens.css       # Zero-dependency CSS Custom Properties, icon & base component classes
├── icons.js         # Zero-dependency geometric SVG icon kit (1.7px stroke, currentColor)
└── LICENSE          # MIT License
```

## Quick Start

Import `tokens.css` and `icons.js` before your application stylesheet and scripts:

```html
<link rel="stylesheet" href="./tokens.css" />
<script defer src="./icons.js"></script>
```

Render crisp geometric icons inline without emojis:

```js
button.innerHTML = `${window.ObsidianGlassIcons.svg("sparkles", "ui-ico-sm")}<span>Generate</span>`;
```

All tokens are prefixed with `--og-*` (with semantic aliases like `--primary`, `--radius-lg`, `--space-4`) so you can adopt them incrementally or override them per theme.

## Design Pillars

1. **Breathable Spacing, Never Cramped**: Every interactive control uses generous horizontal padding (`16px–22px`), clear icon-to-label gaps (`8px`), and minimum `36px–44px` hit targets.
2. **Unified Geometric Iconography (Zero Emojis)**: All navigation, composer, card, and admin icons share a single `24×24` viewBox, `1.7px` rounded stroke, and `currentColor` inheritance.
3. **Progressive Disclosure Over Form Clutter**: Consolidate secondary controls (aspect ratio, duration, negative prompt, color palette) into a single-row top strip and floating popovers/modals, with visual template cards that hide redundant preset dropdowns.
4. **Zero-Blank-Flash & Transform-Safe Viewport Pinning**: Never trap `position: fixed` docks inside `transform`-animated view ancestors; pair opacity-only view transitions with SWR caching and aspect-ratio-accurate media frames.
