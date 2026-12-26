# Obsidian Glass UI 调用指南（开发者 & 用户）

本文档说明如何在任意原生 HTML/CSS/JS、React、Vue 或 Svelte 项目中引入并调用 **Obsidian Glass UI**（黑曜石-蓝宝石毛玻璃设计系统）。

---

## 1. 两种引入方式

### 方式 A：一键全量引入（推荐新项目）

直接引入根目录的 `obsidian-glass.css` 和 `icons.js`，自动按正确层叠顺序加载 **Token → Base → Motion → Components**：

```html
<link rel="stylesheet" href="/obsidian-glass-ui/obsidian-glass.css" />
<script defer src="/obsidian-glass-ui/icons.js"></script>
```

### 方式 B：按需分层引入（推荐已有项目增量接入）

**必须最先引入 `tokens.css`**，再按需挑取动效和组件样式文件：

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

<!-- 4. 组件库（按需） -->
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/buttons.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/badges-pills.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/forms-inputs.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/popovers-modals.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/cards-grids.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/navigation-shells.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/media-waterfall.css" />
<link rel="stylesheet" href="/obsidian-glass-ui/styles/components/tables-logs.css" />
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

### 2.2 统一弹窗与关闭按钮（Desktop 居中 / Mobile 自动转底部 Sheet）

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

### 2.3 统一几何 SVG 图标调用（严禁使用 Emoji）

```js
// 通过全局工具渲染统一 1.7px 线宽、currentColor 继承的几何图标
const iconSvg = window.ObsidianGlassIcons.svg("sparkles", "ui-ico-sm");
button.innerHTML = `${iconSvg}<span>开始生成</span>`;
```

图标尺寸规范：
- `.ui-ico-xs` (`12px`)：微标、下拉箭头、移除 `×`
- `.ui-ico-sm` (`14px`)：按钮、胶囊控件、卡片底栏
- `.ui-ico` (`15px`)：下拉菜单项、工具栏默认
- `.ui-ico-md` (`18px`)：独立图标按钮、空状态
- `.ui-ico-lg` (`26px`)：播放浮层、大图标占位

### 2.4 背景环境光（可选，GPU `blur <= 32px` 预算内）

```html
<div class="ambient-bg" aria-hidden="true">
  <div class="ambient-orb ambient-orb--scatter"></div>
  <div class="ambient-orb ambient-orb--diffuse"></div>
  <div class="ambient-orb ambient-orb--move-breathe"></div>
  <div class="ambient-orb ambient-orb--fixed-breathe"></div>
</div>
```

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
