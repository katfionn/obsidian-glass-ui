# Obsidian Glass UI Component Specification (v1.0.0)

This specification defines the unified visual tokens, spacing rhythm, component anatomy, interaction states, and performance budgets for **AIVeo3 Studio** and compatible Obsidian-Sapphire web applications.

---

## 1. Design Tokens

### 1.1 Color & Glass Surface Hierarchy

| Token | Value | Usage |
|---|---|---|
| `--bg-deep` | `#060913` | Canvas / viewport root background |
| `--surface` | `#0b0e15` | Solid dark fallback surface |
| `--bg-card` | `rgba(13, 20, 36, 0.34)` | Standard glass cards, waterfall AI cards, admin panels |
| `--bg-subcard` | `rgba(16, 22, 38, 0.48)` | Nested sub-cards, KPI cells, code/log kv tiles |
| `--bg-popover` | `rgba(12, 17, 32, 0.86)` | Elevated floating menus, dropdowns, modals, settings popovers |
| `--bg-input` | `rgba(9, 14, 26, 0.72)` | Text inputs, textareas, upload slots |
| `--border-glass` | `rgba(148, 163, 184, 0.16)` | Default hairline border for cards and controls |
| `--border-strong` | `rgba(177, 198, 249, 0.28)` | Hover, active, and elevated modal borders |
| `--border-specular` | `rgba(255, 255, 255, 0.20)` | Top-edge inset specular reflection (`inset 0 1px 0`) |
| `--primary` | `#4d8eff` | Primary brand action & focus ring |
| `--primary-soft` | `rgba(77, 142, 255, 0.16)` | Active pill tint & subtle selection fill |
| `--accent-indigo` | `#6366f1` | Gradient pair for primary CTA buttons |
| `--text-primary` | `#e6e9f2` | Headings, primary labels, active values |
| `--text-secondary` | `#a6abba` | Descriptions, metadata, inactive tab labels |
| `--text-muted` | `#727785` | Placeholders, timestamps, secondary hints |
| `--success` / `--warning` / `--danger` | `#22c55e` / `#f59e0b` / `#ef4444` | Semantic status pills and alerts |

### 1.2 Spacing & Rhythm Scale (4px / 8px Base Grid)

| Token | Value | Typical Application |
|---|---|---|
| `--space-1` | `4px` | Micro badge internal padding, segmented control outer inset |
| `--space-2` | `8px` | Icon-to-label gap inside buttons, tight chip gaps |
| `--space-3` | `12px` | Inline toolbar gaps, form grid gaps, compact card padding |
| `--space-4` | `16px` | Standard button horizontal padding (sm), form stack gap, section gap |
| `--space-5` | `20px` | Standard button horizontal padding (md), card padding |
| `--space-6` | `24px` | Modal padding, desktop panel padding, waterfall turn spacing |
| `--space-8` | `32px` | Login card padding, empty-state vertical breathing room |

### 1.3 Smooth Corner Radius Scale (`corner-shape: squircle`)

All rounded surfaces declare `corner-shape: squircle` inside `@supports (corner-shape: squircle)` with organic fallback radii:

| Token | Value | Usage |
|---|---|---|
| `--radius-xs` | `10px` | Extra-small buttons (`btn-xs`), menu options, micro tags |
| `--radius-sm` | `12px` | Small buttons (`btn-sm`), icon buttons, compact pills |
| `--radius-md` | `16px` | Default buttons (`btn-md`), inputs, textareas, dropdown triggers |
| `--radius-lg` | `22px` | Glass cards, waterfall bubbles, sub-panels |
| `--radius-xl` | `26px` | Modals, floating composer dock, popovers, drawers |
| `--radius-pill` | `9999px` | Capsule toggles, split top-bar pills, status badges |

### 1.4 Typography

- **Display / Headings**: `"Wix Madefor Display", "Instrument Sans", "PingFang SC", sans-serif` (`letter-spacing: -0.02em`)
- **UI Body**: `"Instrument Sans", -apple-system, "PingFang SC", sans-serif` (`14px`, `line-height: 1.55`)
- **Numeric / Monospace**: `"Spline Sans Mono", ui-monospace, monospace` (`font-variant-numeric: tabular-nums`)

### 1.5 Motion & Easing

- `--ease-spring`: `cubic-bezier(0.22, 1, 0.36, 1)` — panel entrances, popover reveals, drawer slides (`220ms–320ms`)
- `--ease-spring-snappy`: `cubic-bezier(0.32, 0.72, 0, 1)` — tab indicators, button hover/press (`140ms–180ms`)
- `--ease-spring-pop`: `cubic-bezier(0.34, 1.36, 0.64, 1)` — active pill pop, badge feedback (`220ms`)

---

## 2. Component Specifications

### 2.1 Buttons (`.btn-primary`, `.btn-ghost`, `.btn-icon`, `.btn-danger`)

| Size | Class | Height | Horizontal Padding | Font Size | Icon Gap | Radius |
|---|---|---|---|---|---|---|
| Large (CTA) | `.btn-lg` | `48px` | `24px` | `15px` | `10px` | `16px` |
| Default | *(base)* | `42px` | `20px` | `13.5px` | `8px` | `14px` |
| Small | `.btn-sm` | `36px` | `15px` | `12.5px` | `6px` | `12px` |
| Extra Small | `.btn-xs` | `30px` | `12px` | `12px` | `5px` | `10px` |
| Icon Only | `.btn-icon` | `40px × 40px` | `0` | `16px` | — | `12px` |

**Interaction Rules**:
- Hover: `translateY(-1px)` + elevated border/glow (`150ms var(--ease-spring-snappy)`).
- Active: `translateY(0) scale(0.975)` for crisp physical depression.
- Disabled: `opacity: 0.48`, `pointer-events: none` or `cursor: not-allowed`, zero hover lift.
- Mobile (`<= 860px`): Primary action buttons enforce `min-height: 44px`.

### 2.2 Pills, Segmented Controls & Chips

- **Segmented Group (`.cap-groups`)**: `padding: 4px`, `gap: 4px`, `border-radius: var(--radius-pill)`, subtle glass track.
- **Group Pill (`.group-pill`)**: `min-height: 34px`, `padding: 6px 15px`, `font-size: 13px`, `font-weight: 600`.
- **Action Pill (Composer Toolbar Pills)**: `height: 38px`, `padding: 0 14px`, `gap: 8px`, `border-radius: var(--radius-pill)`, `background: rgba(255, 255, 255, 0.06)`, `border: 1px solid var(--border-glass)`.
- **Status Badges (`.pill-badge`)**: `padding: 3px 10px`, `font-size: 11.5px`, `font-weight: 600`, `border-radius: var(--radius-pill)`.

### 2.3 Inputs, Textareas & Visual Upload Slots

- **Text Input (`.glass-input`)**: `min-height: 46px`, `padding: 12px 16px`, `font-size: 14px`, `border-radius: 14px`.
- **Textarea (`.glass-textarea`)**: `min-height: 108px`, `padding: 14px 16px`, `line-height: 1.6`, `border-radius: 16px`.
- **Focus Ring**: `border-color: rgba(77, 142, 255, 0.80)` + `box-shadow: 0 0 0 3.5px rgba(77, 142, 255, 0.20)`.
- **Compact Media Upload Slot (`.media-slot-chip`)**: `min-height: 44px`, `padding: 6px 14px`, `border-radius: 14px`, dashed border when empty, live `28×28` thumbnail + clear `×` when filled.

### 2.4 Menus, Dropdowns & Floating Popovers

- **Portal Rendering**: All dropdown menus and composer popovers render above clipping ancestors (`z-index: 90–140`) with `background: var(--bg-popover)` and `backdrop-filter: blur(22px) saturate(165%)`.
- **Menu Container**: `padding: 8px`, `border-radius: 18px`, `gap: 4px`, `box-shadow: 0 24px 64px rgba(0, 0, 0, 0.58)`.
- **Menu Item**: `min-height: 40px`, `padding: 9px 13px`, `border-radius: 11px`, `gap: 10px`.
- **Settings Popover**: Consolidates Aspect Ratio (visual frame icons), Duration (segmented pills + slider), Resolution, and Toggles into a single `360px–420px` floating card on desktop or full-width bottom sheet on mobile.

### 2.5 Color Palette Picker ("调色盘 / 色卡")

- **Trigger Pill**: Standard `38px` capsule pill (`🎨 调色盘`). When a palette is selected, the pill background morphs into the palette's signature gradient with a clear `×` button.
- **Popover Panel**:
  - Top tabs: `所有配色` | `我的配色`
  - Custom creator: `+ 新增配色方案` (palette name + 5 HEX color pickers, persisted to `localStorage`)
  - Preset grid: 3-column visual cards (`.palette-card`), each displaying an atmospheric gradient preview above a 6-swatch color strip and Chinese/English title.

### 2.6 Modals & Mobile Bottom Sheets

- **Backdrop**: `background: rgba(4, 6, 13, 0.72)`, `backdrop-filter: blur(8px)`.
- **Dialog (`.modal-dialog`)**: `padding: 24px 26px`, `gap: 18px`, `border-radius: 26px`.
- **Header / Footer**: `gap: 12px`, clear visual separation, primary action right-aligned.
- **Mobile Sheet (`<= 860px`)**: Docks to bottom edge (`border-radius: 26px 26px 0 0`), `padding-bottom: calc(20px + var(--safe-bottom))`, scrollable body with `max-height: 82dvh`.

### 2.7 Data Tables & Skeletons

- **Tables (`.glass-table`)**: `th, td { padding: 13px 16px; }`, `font-size: 13px`, subtle row hover highlight `rgba(255, 255, 255, 0.035)`.
- **Zero-Blank-Flash Skeletons**: Never wipe a content pane to empty during network fetches. Render structured `.skeleton-card` / `.skeleton-row` blocks powered by `.shimmer-layer` (keeping stable container height) and pair with in-memory Stale-While-Revalidate (SWR) caching.

---

## 3. Performance & Anti-Flash Budget

1. **Ambient Background**: Keep `filter: blur(...)` on animated ambient orbs `<= 32px` (use multi-stop radial/conic gradients for soft feathering instead of `100px+` Gaussian blurs).
2. **Backdrop Filter Discipline**: Use `blur(16px)` for standard in-flow cards and `blur(22px)` for elevated popovers/modals.
3. **No Full-Viewport ViewTransition Snapshots on Async Views**: Use lightweight GPU-only CSS enter animations (`opacity` + `translateY(6px)`) instead of `document.startViewTransition` when switching async data views.
4. **SWR + Fingerprinted Diffing**: Serve cached view data immediately (`0ms`), revalidate silently in the background, and skip DOM rebuilds when the data fingerprint is unchanged.
