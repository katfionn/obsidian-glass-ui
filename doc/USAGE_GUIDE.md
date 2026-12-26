# Obsidian Glass UI 调用指南（开发者 & 用户）

本文档说明如何在任意原生 HTML/CSS/JS、React、Vue 或 Svelte 项目中引入并调用 **Obsidian Glass UI**（黑曜石-蓝宝石毛玻璃设计系统）。

---

## 1. 三种引入方式

### 方式 A：一键全量引入（HTML / 原生项目推荐）

直接引入根目录的 `obsidian-glass.css`、`icons.js` 和 `icons.ext.js`，自动按正确层叠顺序加载 **Token → Base → Motion → Components → Admin Extension**：

```html
<link rel="stylesheet" href="/obsidian-glass-ui/obsidian-glass.css" />
<script defer src="/obsidian-glass-ui/icons.js"></script>
<script defer src="/obsidian-glass-ui/icons.ext.js"></script>
```

### 方式 B：按需分层引入（已有项目增量接入）

**必须最先引入 `tokens.css`**，再按需挑取动效、基础组件或管理台扩展样式文件（`*.ext.css`）：

```html
<!-- 1. 核心令牌（必选） -->
<link rel="stylesheet" href="/obsidian-glass-ui/tokens.css" />

<!-- 2. 基础与玻璃材质（按需） -->
<link rel="stylesheet" href="/obsidian-glass-ui/styles/base/reset.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/base/surfaces.css" />

<!-- 3. 动效库（按需） -->
<link rel="stylesheet" href="/obsidian-glass-ui/styles/motion/keyframes.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/motion/ambient-lights.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/motion/transitions.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/motion/motion-admin.ext.css" />

<!-- 4. 组件库与管理台扩展（按需） -->
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/buttons.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/buttons-badges.ext.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/badges-pills.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/forms-inputs.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/forms-inputs.ext.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/popovers-modals.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/popovers-modals.ext.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/cards-grids.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/admin-shells-cards.ext.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/navigation-shells.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/media-waterfall.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/tables-logs.css" />
```

### 方式 C：React + TypeScript 零依赖适配层

`adapters/react/` 仅依赖 `react` 与 `react-dom`，无 Tailwind、Lucide 或其他 UI 库依赖，覆盖全部基础组件与管理台扩展组件：

```tsx
import 'obsidian-glass-ui/obsidian-glass.css';
import {
  OgAmbientBackdrop,
  OgAdminShell,
  OgButton,
  OgSelect,
  OgModal,
  OgTable,
  OgKpiCard,
  useOgEcoMode,
} from 'obsidian-glass-ui/adapters/react';

export function Dashboard() {
  const [ecoMode, setEcoMode] = useOgEcoMode();
  return (
    <>
      <OgAmbientBackdrop cursorGlow />
      <OgButton variant="primary" onClick={() => setEcoMode(!ecoMode)}>
        {ecoMode ? '关闭省电模式' : '开启省电模式'}
      </OgButton>
    </>
  );
}
```

---

## 2. 常用组件调用示例

### 2.1 玻璃卡片 + 按钮 + 语义徽章

```html
<section class="glass-card pane-fade-in" style="padding: var(--space-5);">
  <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: var(--space-4);">
    <h3>任务面板</h3>
    <span class="pill-badge pill-success">运行正常</span>
  </div>
  <div style="display:flex; gap: var(--space-3);">
    <button class="btn-primary" type="button">开始生成</button>
    <button class="btn-ghost" type="button">查看日志</button>
    <button class="btn-danger btn-sm" type="button">停止</button>
  </div>
</section>
```

### 2.2 统一弹窗与抽屉（Desktop 居中/右侧滑出 / Mobile 自动转底部 Sheet）

```html
<div class="modal-backdrop">
  <div class="modal-dialog" role="dialog" aria-modal="true">
    <div class="modal-header">
      <h3>选择素材</h3>
      <button class="modal-close-icon-btn" type="button" aria-label="关闭">
        <!-- 使用 icons.js 注入 close 图标 -->
      </button>
    </div>
    <div class="media-lib-grid">...</div>
    <div class="modal-footer">
      <button class="btn-ghost" type="button">取消</button>
      <button class="btn-primary" type="button">确认填入</button>
    </div>
  </div>
</div>
```

> 右侧滑出抽屉可复用 `.modal-backdrop--drawer` 与 `.modal-dialog--drawer`（宽抽屉为 `.modal-dialog--drawer-lg`），React 中直接使用 `<OgModal variant="drawer" />`。

### 2.3 统一几何 SVG 图标调用（严禁使用 Emoji）

```js
// icons.ext.js 加载后会自动将 16 枚管理台图标并入 window.ObsidianGlassIcons.PATHS（共 52 枚）
const iconSvg = window.ObsidianGlassIcons.svg("sparkles", "ui-ico-sm");
button.innerHTML = `${iconSvg}<span>开始生成</span>`;
```

图标尺寸规范：
- `.ui-ico-xs` (`12px`)：微标、下拉箭头、移除 `×`
- `.ui-ico-sm` (`14px`)：按钮、胶囊控件、卡片底栏
- `.ui-ico` (`15px`)：下拉菜单项、工具栏默认
- `.ui-ico-md` (`18px`)：独立图标按钮、空状态
- `.ui-ico-lg` (`26px`)：播放浮层、大图标占位

### 2.4 背景环境光与 Eco 低性能降级模式

```html
<div class="ambient-bg" aria-hidden="true">
  <div class="ambient-orb ambient-orb--scatter"></div>
  <div class="ambient-orb ambient-orb--diffuse"></div>
  <div class="ambient-orb ambient-orb--move-breathe"></div>
  <div class="ambient-orb ambient-orb--fixed-breathe"></div>
</div>
```

低配设备或需要极致流畅度时，为 `document.body` 添加 `.eco-mode` 类（或调用 React `useOgEcoMode()`），自动关闭毛玻璃滤镜与光球动画，切换为纯色深蓝黑曜石高对比模式。

---

## 3. 主题色与局部覆写

所有核心变量均以 `--og-*` 命名，支持在业务样式表中安全覆写（无需修改库源码）：

```css
:root {
  --og-primary: #3b82f6;
  --og-accent-indigo: #7c3aed;
  --blur-card: 14px;
}
```

---

## 4. 移动端与无障碍内建支持

- `<= 860px` 自动将 `.modal-dialog` 转化为贴底圆角 Bottom Sheet，并计入 `var(--safe-bottom)` 安全区。
- `<= 860px` 自动将 `.glass-input` / `.glass-textarea` 字号提升至 `16px`，避免 iOS Safari 聚焦自动缩放。
- 所有动效均内建 `@media (prefers-reduced-motion: reduce)` 自动降级保护。
