# Obsidian Glass UI — Unified Design System, Motion & Component Library

[![License: MIT](https://img.shields.io/badge/License-MIT-4d8eff.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/Spec-v2.1.0-6366f1.svg)](#)

A dark-first, translucent **Obsidian-Sapphire Glassmorphism** design system, modular motion & component CSS library, geometric SVG icon kit, zero-dependency React + TypeScript adapter, and AI-ready UX specification crafted for AI creative studios, multimodal workspaces, enterprise admin consoles, and modern web applications.

---

## Repository Structure

```text
obsidian-glass-ui/
├── README.md                                  # Overview, quick start & directory index
├── SPEC.md                                    # Full visual & component specification
├── tokens.css                                 # Core design tokens (--og-* + semantic aliases) & icon utilities
├── icons.js                                   # Zero-dependency geometric SVG icon kit (36 base icons, 1.7px stroke)
├── icons.ext.js                               # Admin & console SVG icon extension (+16 icons, auto-merges into ObsidianGlassIcons)
├── obsidian-glass.css                         # One-line master bundle (@import all base + motion + components + admin ext)
├── obsidian-glass-admin.ext.css               # Enterprise admin & controls CSS extension bundle
├── styles/
│   ├── base/
│   │   ├── reset.css                          # Base typography, dark scrollbars, squircle progressive enhancement
│   │   └── surfaces.css                       # Translucent obsidian glass cards, popovers & specular sheen
│   ├── motion/
│   │   ├── keyframes.css                      # GPU-composited @keyframes (transform-safe viewEnter, springs, shimmer)
│   │   ├── ambient-lights.css                 # 4-archetype volumetric ambient lights (<= 32px blur budget)
│   │   ├── transitions.css                    # Reveal utilities, @starting-style, shimmer, spinners, reduced-motion
│   │   └── motion-admin.ext.css               # Drawer springs, CSS Grid accordion, determinate progress, cursor orb, Eco mode
│   └── components/
│       ├── buttons.css                        # Primary/ghost/danger/icon buttons, unified modal close, media corner overlays
│       ├── buttons-badges.ext.css             # Compact/active icon buttons, version badge, extended semantic pills, filter bar, code block
│       ├── badges-pills.css                   # Segmented controls, composer pills, status & billing-mode badges
│       ├── forms-inputs.css                   # Glass inputs/textareas, media upload slots, @ mention highlight backdrop
│       ├── forms-inputs.ext.css               # Custom glass select, search/secret inputs, checkbox/radio/switch/range, dropzone, tag input, callouts
│       ├── popovers-modals.css                # Modals, mobile bottom sheets, slot action bubbles, @ slot picker
│       ├── popovers-modals.ext.css            # Slide-over drawers, confirm modals, danger menu items, tooltips, toasts, avatar menu
│       ├── cards-grids.css                    # 2x3 model cards, billing-variant cards, media library, templates, palettes
│       ├── admin-shells-cards.ext.css         # Admin sidebar/header, tab strips, breadcrumbs, tabs, stepper, KPI/hub/login/empty/timeline/split workspace
│       ├── navigation-shells.css              # Split oval top-bar pill, domain rail, pagination bar, full-screen console
│       ├── media-waterfall.css                # Conversational waterfall, collapsible prompts, aspect-accurate media frames
│       └── tables-logs.css                    # Glass tables, sticky log tables, structured KV grids, raw JSON viewer
├── adapters/
│   └── react/                                 # Zero-dependency React + TypeScript adapter (react & react-dom only)
│       ├── index.ts                           # Unified barrel export
│       ├── OgIcon.tsx                         # 52 geometric SVG icons (36 base + 16 admin)
│       ├── OgSurface.tsx                      # OgCard, OgSubcard, OgPopover (pointer specular sheen)
│       ├── OgButton.tsx                       # OgButton (all variants + loading), OgVersionBadge
│       ├── OgBadge.tsx                        # OgBadge, OgBillingBadge, OgLogStatusPill, OgSegmentedControl, OgComposerPill, OgFilterBar
│       ├── OgInput.tsx                        # Inputs, search/secret, checkbox/radio/switch/range, dropzone, tag input, callouts, mention tags
│       ├── OgSelect.tsx                       # Portal-based dark glass select (options prop or <option>/<optgroup> children)
│       ├── OgModal.tsx                        # OgModal (dialog/drawer/drawer-lg), OgConfirmModal, OgMenu, OgActionBubble, OgTooltip, OgToast, OgAvatarMenu
│       ├── OgNavigation.tsx                   # OgSplitOvalPill, OgDomainRail, OgPagination, OgBreadcrumb, OgTabs, OgStepper, OgAccordion, OgAdminShell
│       ├── OgDataDisplay.tsx                  # OgTable, OgKvGrid, OgCodeBlock, OgKpiCard, OgSettingsHubCard, media/model/template/palette grids, OgTimeline, OgLoginCard
│       └── OgFeedbackMotion.tsx               # OgAmbientBackdrop, useOgEcoMode, OgSpinner, OgShimmer, OgProgressBar
├── doc/
│   ├── USAGE_GUIDE.md                         # 开发者与用户调用指南（CSS 全量/按需引入、React 适配层、主题覆盖、图标调用）
│   ├── AI_AGENT_GUIDE.md                      # AI Agent 调用协议、System Prompt 模板、6 条红线与自检表
│   ├── MOTION_CATALOG.md                      # 动效全目录（曲线、时长、环境光、性能红线与降级规则）
│   └── COMPONENT_ADAPTATION_GUIDE.md          # 新组件适配指南（Token 映射、四态交互、响应式与提交流程）
└── LICENSE                                    # MIT License
```

---

## Quick Start

### Option 1: Full Bundle (HTML / Vanilla JS)

```html
<link rel="stylesheet" href="./obsidian-glass.css" />
<script defer src="./icons.js"></script>
<script defer src="./icons.ext.js"></script>
```

### Option 2: Modular / On-Demand Import

Always import `tokens.css` first, then pick only the motion and component stylesheets you need:

```html
<link rel="stylesheet" href="./tokens.css" />
<link rel="stylesheet" href="./styles/base/surfaces.css" />
<link rel="stylesheet" href="./styles/motion/keyframes.css" />
<link rel="stylesheet" href="./styles/components/buttons.css" />
<link rel="stylesheet" href="./styles/components/cards-grids.css" />
```

### Option 3: React + TypeScript Adapter

```tsx
import 'obsidian-glass-ui/obsidian-glass.css';
import {
  OgAmbientBackdrop,
  OgButton,
  OgSelect,
  OgModal,
  OgTable,
  useOgEcoMode,
} from 'obsidian-glass-ui/adapters/react';
```

---

## Documentation Index (`/doc`)

- **[USAGE_GUIDE.md](./doc/USAGE_GUIDE.md)** — 面向用户与前端开发者的完整调用示例（含纯 CSS、管理台扩展与 React 适配层用法）。
- **[AI_AGENT_GUIDE.md](./doc/AI_AGENT_GUIDE.md)** — 面向 AI 助手/Agent 的调用协议、可直接粘贴的 System Prompt 约束模板与类名/组件速查表。
- **[MOTION_CATALOG.md](./doc/MOTION_CATALOG.md)** — 全量动效关键帧、弹簧曲线、环境光与 GPU 性能红线说明。
- **[COMPONENT_ADAPTATION_GUIDE.md](./doc/COMPONENT_ADAPTATION_GUIDE.md)** — 如何将全新业务组件按 Obsidian Glass 规范适配进本库。
- **[SPEC.md](./SPEC.md)** — 完整设计规范（含 v1.0–v2.7.x 全部组件几何与交互细则）。
