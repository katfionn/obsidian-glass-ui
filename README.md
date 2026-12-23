# Obsidian Glass UI — Unified Design System & Component Specification

[![License: MIT](https://img.shields.io/badge/License-MIT-4d8eff.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/Spec-v1.0.0-6366f1.svg)](#)

A dark-first, translucent **Obsidian-Sapphire Glassmorphism** design system and component specification crafted for AI creative studios, multimodal workspaces, and modern web applications.

Synthesizes principles from:
- **Stitch Obsidian-Sapphire Glassmorphism** — deep translucent obsidian surfaces, specular top-edge highlights, zero plastic opacity.
- **Chrome Modern Web Design** — GPU-composited motion, zero-blank-flash transitions, container-aware surfaces, `corner-shape: squircle` progressive enhancement.
- **Tactile Spatial Rhythm** — generous 4px/8px breathing spacing, clear hit-target hierarchy (`42px` default / `36px` compact / `44px+` touch), and uncluttered progressive disclosure.

---

## Repository Structure

```text
obsidian-glass-ui/
├── README.md        # Overview & quick start
├── SPEC.md          # Full component & interaction specification (Tokens, Buttons, Inputs, Popovers, Modals, Tables, Palettes, Skeletons)
├── tokens.css       # Zero-dependency CSS Custom Properties & base component classes
└── LICENSE          # MIT License
```

## Quick Start

Import `tokens.css` before your application stylesheet:

```html
<link rel="stylesheet" href="./tokens.css" />
```

All tokens are prefixed with `--og-*` (with convenient semantic aliases like `--primary`, `--radius-lg`, `--space-4`) so you can adopt them incrementally or override them per theme.

## Design Pillars

1. **Breathable Spacing, Never Cramped**: Every interactive control uses generous horizontal padding (`16px–22px`), clear icon-to-label gaps (`8px`), and minimum `36px–44px` hit targets.
2. **One Unified Surface Language**: Cards, top bars, drawers, popovers, dropdowns, modals, and bottom sheets share the exact same obsidian tint hierarchy, specular hairline border, and smooth squircle corner scale.
3. **Progressive Disclosure Over Form Clutter**: Consolidate secondary controls (aspect ratio, duration, resolution, negative prompt, color palette) into compact summary pills that open floating glass popovers on desktop and bottom sheets on mobile.
4. **Zero-Blank-Flash Performance**: Keep GPU blur passes lightweight (`backdrop-filter: 16px–22px`), never wipe containers to empty before data arrives, and pair stale-while-revalidate caching with structured shimmer skeletons.
