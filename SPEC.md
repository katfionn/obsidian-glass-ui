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


### 2.8 Bespoke Geometric SVG Icon System (`icons.js`)

- **Zero Emojis**: Replace all platform-inconsistent emoji glyphs across navigation, composers, media cards, drawers, and admin hubs with geometric SVG icons (`viewBox="0 0 24 24"`, `stroke-width="1.7"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `stroke="currentColor"`).
- **Size Scale**:
  - `.ui-ico-xs`: `12px × 12px` (chevrons, clear `×`, inline micro badges)
  - `.ui-ico-sm`: `14px × 14px` (buttons, composer pills, card footer actions)
  - `.ui-ico` (default): `15px × 15px` (dropdown items, toolbar controls)
  - `.ui-ico-lg`: `26px × 26px` (video play overlay, empty-state accents)

### 2.9 Viewport-Pinned Composer & Visual Template Picker Modal

- **Transform-Safe Fixed Docking**: Keep fixed bottom composers (`position: fixed; bottom: calc(24px + var(--safe-bottom))`) outside any view container that applies CSS `transform`, and use opacity-only view enter animations (`@keyframes viewEnter { from { opacity: 0 } to { opacity: 1 } }`) so viewport pinning never degrades to document flow.
- **Compact Two-Tab Domain Rail**: Align the vertical left rail (`align-self: start`) with compact padding so there is zero empty vertical dead space above or below the active tabs.
- **Single-Row Top Control Strip**: On desktop (`>= 861px`), enforce `flex-wrap: nowrap` on `.composer-top-strip` with a single authoritative model selector (no duplicate model selectors or wrapping hint text) and no redundant collapse chevron button.
- **Visual Template Picker Modal**: Nest template selection inside each primary domain (Video / Image) via a top-strip trigger pill. Present preset combinations as visual cover cards (`.template-card`, compressed WebP/SVG covers `<= 60KB` each) with ratio/duration badges; selecting a template locks preset parameters and reveals only core input fields (with optional details inside a clean collapsible `<details>` block and zero demo/policy banners).

### 2.10 Aspect-Ratio-Accurate Media Frames & Capability-Gated Actions

- **True Aspect-Ratio Frames**: Never force `aspect-ratio: 16 / 9; object-fit: cover` on mixed-ratio AI outputs. Bind the frame's `aspect-ratio` to the requested ratio and refine to `naturalWidth / naturalHeight` on `onload` with `object-fit: contain` and balanced bounds (`min-height: 200px; max-height: 440px`).
- **Capability-Gated Action Visibility**: For optional model-dependent features (such as brush/canvas mask editing), render **only** the clean action button when the selected model supports it and hide it completely when unsupported—avoid noisy status badges like "✓ Supported" or "Not enabled".
- **Direct Workflow Actions on Cards**: Clicking the media frame itself opens the HD lightbox, freeing card footer slots for high-value next actions (e.g., **Image-to-Video** on generated images, **Download**, and **Copy Prompt**).

## 11. v2.6.0 Component Specifications

### 11.1 Unified Modal & Popover Close Button (`.modal-close-icon-btn`)
- **Geometry**: `34px × 34px` circular hit target (`border-radius: 999px`), centered `16px` stroke-only `×` SVG icon.
- **Surface**: `rgba(255, 255, 255, 0.05)` fill with `1px solid rgba(255, 255, 255, 0.12)` border; hover elevates to `rgba(255, 255, 255, 0.12)` and `#f8fafc` foreground.
- **Rule**: All dialogs, lightboxes, drawers, and floating popovers share this single close control—no mixed text-button (`关闭 ×`) vs. bare-icon close controls.

### 11.2 Media-Overlay Action Buttons (`.media-corner-download-btn` / `.media-corner-edit-btn`)
- **Placement**: Pinned inside `.ai-media-frame` with `10px` corner inset — **top-right** for icon-only download (`.media-corner-download-btn`, `34px` circle, `17px` icon), **bottom-left** for edit pill (`.media-corner-edit-btn`).
- **Surface**: Translucent frosted obsidian (`rgba(8, 12, 24, 0.58)` + `backdrop-filter: blur(12px)`, `1px solid rgba(255, 255, 255, 0.22)`).
- **Card Proportion**: Media containers use `width: fit-content; object-fit: contain` so portrait and landscape cards hug the actual media aspect ratio with zero excess right-hand blank space.

### 11.3 2×3 Scrollable Model Card Popover (`.model-card-popover`)
- **Layout**: `grid-template-columns: repeat(2, minmax(0, 1fr))` with `10px` gap and `max-height: 258px; overflow-y: auto` displaying 3 full card rows (`min-height: 74px`) at a time on desktop (`1` column on viewports `<= 720px`).
- **Card Anatomy**: Top row shows model display name (ellipsis) + active checkmark; bottom metadata row shows provider account label + compact monospace aspect-ratio hint.

### 11.4 Server Pagination Bar (`.og-pagination`)
- **Structure**: Left metadata summary (`共 N 条 · 第 P / T 页`), right button cluster (`上一页`, numbered pages with `…` ellipsis windowing, `下一页`), default `page_size = 15`.
- **Button Tokens**: `min-width: 34px; height: 34px; border-radius: 10px`, active page highlighted with `#2563eb` sapphire fill and `#60a5fa` border; disabled edge buttons at `0.38` opacity.


## 12. v2.7.x Component Specifications

### 12.1 Media Slot Action Bubble & Library Picker Modal (`.media-source-bubble`, `.media-picker-modal`)
- **Action Bubble**: Floating obsidian popover (`background: var(--og-bg-popover)`, `backdrop-filter: blur(var(--blur-popover))`, `border: 1px solid var(--og-border-strong)`, `border-radius: var(--radius-sm)`) anchored above/beside the media slot with two vertical actions (`素材库选取` / `本地上传`), dismissible on outside click or `Escape`.
- **Library Picker Modal**: Matches the Visual Template Picker modal dimensions (`border-radius: var(--radius-xl)`), uses unified `.modal-close-icon-btn`, enforces slot-defined max selection count and strict mode media-type filtering, and preserves SHA-1 deduplicated `created_at` timestamps on local uploads.

### 12.2 Prompt `@` Inline Mention Tag Backdrop (`.composer-prompt-backdrop`, `.prompt-mention-tag`)
- **Mirror Layer**: Transparent-text backdrop aligned pixel-for-pixel behind `.composer-main-textarea` (`z-index: 1` vs textarea `z-index: 2`, synchronized scroll) so inline `@#N_filename...` references render as glowing obsidian-sapphire pills (`rgba(99, 102, 241, 0.30)` with `1px` specular ring for images; emerald tint `.prompt-mention-tag--video` for videos) without disrupting native caret/IME editing.

### 12.3 Two-Step Provider & Billing-Variant Card Grid (`.pe-variant-grid`, `.pe-variant-card`)
- **Layout**: Responsive auto-fill grid (`minmax(240px, 1fr)`, `gap: 8px`) replacing dense dropdowns when selecting a provider's API variant.
- **Card Anatomy**: `border-radius: var(--radius-sm)`, `background: rgba(255, 255, 255, 0.03)`, `border: 1px solid var(--og-border-glass)`, hover `translateY(-1px)`, active sapphire/indigo ring; top row displays variant name + semantic `.pe-bill-badge` pill (`按量付费` sapphire, `专属 MaaS` purple, `订阅计划` emerald, `中转网关` amber), bottom row displays truncated monospace Base URL.

### 12.4 Full-Screen Standalone Server Logs Console (`.slogs-page`, `.slogs-kv-grid`, `.slogs-raw-pre`)
- **Layout**: Dedicated full-viewport admin surface (`/server-log`, `/slogs`, `/server_log`) with top bar title `服务日志` and single right-aligned `返回工作台` ghost button.
- **Dual Inspection Pane**: Left compact status-badged request list (`.slogs-status-pill.ok` / `.err`, red left inset bar on error rows) paired with a right detail drawer toggling between structured key-value cards (`.slogs-kv-grid`, `.slogs-kv-item`) and redacted raw JSON payload view (`.slogs-raw-pre`).
