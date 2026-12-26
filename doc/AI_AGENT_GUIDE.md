# Obsidian Glass UI — AI Agent 调用协议与约束手册

本文档面向 **AI 编程助手 / Agent（Gemini、Claude Code、Cursor、Windsurf 等）**。在为采用 Obsidian Glass UI 的项目编写或修改前端页面时，AI 必须严格遵循本协议，避免风格漂移、硬编码颜色或破坏布局性能。

---

## 1. AI 接入时的必读读取顺序

在修改任何 UI 代码前，AI 应按以下顺序读取本仓库：
1. `tokens.css` — 获取全部权威 CSS 变量（`--og-*`、`--space-*`、`--radius-*`、`--ease-*`）。
2. `doc/MOTION_CATALOG.md` — 确认可用动效与性能红线。
3. 对应分类的 `styles/components/*.css`（含 `*.ext.css` 管理台扩展）或 `adapters/react/index.ts` — 优先复用现成类名与 React 组件，禁止重复造轮子。
4. 若需新增库内不存在的组件，必须遵循 `doc/COMPONENT_ADAPTATION_GUIDE.md`。

---

## 2. 给 AI 的开箱即用 System Prompt 片段

用户可直接将以下指令复制到项目规则文件（如 `CLAUDE.md` / `.cursorrules` / 系统提示词）中：

```markdown
本项目严格遵循 Obsidian Glass UI（黑曜石-蓝宝石毛玻璃）设计规范：
1. 颜色、间距、圆角、模糊度与缓动曲线必须全部引用 `tokens.css` 中的 `--og-*` / `--space-*` / `--radius-*` / `--ease-*` 变量，禁止硬编码塑料感纯黑/纯白背景或任意杂色。
2. 优先复用 `styles/components/*.css`（含 `*.ext.css`）已有类名，或在 React 项目中直接调用 `adapters/react/` 组件（`OgCard`、`OgButton`、`OgSelect`、`OgModal`、`OgTable`、`OgAdminShell` 等）。
3. 严禁在 UI 控件、导航、按钮中使用 Emoji，全部图标必须通过 `icons.js` + `icons.ext.js` 或 `<OgIcon />`（`viewBox="0 0 24 24"`, `stroke-width="1.7"`, `currentColor`）渲染。
4. 严禁在包含 `position: fixed` 子元素（如底部悬浮输入框）的视图容器上施加 CSS `transform` 动画；视图切换仅使用 `viewEnter`（纯 `opacity`）。
5. 环境光效 `filter: blur(...)` 严禁超过 `32px`；常规卡片 `backdrop-filter: blur(16px)`，浮层/弹窗 `blur(22px)`。
6. 所有弹窗、抽屉、浮层统一使用 `.modal-close-icon-btn`（React 中为 `<OgButton variant="close" />`）圆形图标关闭按钮，严禁混用文字关闭按钮。
7. 新增自定义组件时，必须按照 `doc/COMPONENT_ADAPTATION_GUIDE.md` 适配并同步回 `obsidian-glass-ui` 仓库。
```

---

## 3. 组件与样式快速映射表（AI 决策查表）

| 需求场景 | CSS 优先复用文件 | 推荐类名 | React 适配组件（`adapters/react`） |
| :--- | :--- | :--- | :--- |
| 玻璃容器 / 嵌套子卡 / 浮层 | `styles/base/surfaces.css` | `.glass-card`, `.glass-subcard`, `.glass-popover` | `OgCard`, `OgSubcard`, `OgPopover` |
| 主/次/危险/图标/关闭按钮 / 版本角标 | `buttons.css` + `buttons-badges.ext.css` | `.btn-primary`, `.btn-ghost`, `.btn-danger`, `.btn-icon`, `.modal-close-icon-btn`, `.og-version-badge` | `OgButton`, `OgVersionBadge` |
| 媒体四角悬浮操作 | `styles/components/buttons.css` | `.media-corner-download-btn`, `.media-corner-edit-btn` | `OgButton` (`mediaDownload` / `mediaEdit`) |
| 分段切换 / 胶囊 / 状态标 / 筛选条 | `badges-pills.css` + `buttons-badges.ext.css` | `.cap-groups`, `.group-pill`, `.pill-badge`, `.pe-bill-badge`, `.og-status-dot`, `.og-filter-bar` | `OgBadge`, `OgBillingBadge`, `OgSegmentedControl`, `OgFilterBar` |
| 输入框 / 下拉 / 开关 / 上传 / `@` 高亮 / 提示框 | `forms-inputs.css` + `forms-inputs.ext.css` | `.glass-input`, `.og-select-trigger`, `.og-checkbox`, `.og-switch`, `.og-dropzone`, `.og-tag-input`, `.og-callout`, `.prompt-mention-tag` | `OgInput`, `OgSelect`, `OgSearchInput`, `OgSecretInput`, `OgSwitch`, `OgFileDropzone`, `OgTagInput`, `OgCallout` |
| 弹窗 / 抽屉 / 气泡 / Tooltip / Toast / 头像菜单 | `popovers-modals.css` + `popovers-modals.ext.css` | `.modal-dialog`, `.modal-dialog--drawer`, `.slot-action-bubble`, `.at-slot-popover`, `.og-tooltip-bubble`, `.og-toast`, `.og-user-popover` | `OgModal`, `OgConfirmModal`, `OgMenu`, `OgActionBubble`, `OgTooltip`, `OgToast`, `OgAvatarMenu` |
| 模型/变体/素材库/模板/色板卡片 | `styles/components/cards-grids.css` | `.model-card-grid`, `.pe-variant-grid`, `.media-lib-grid`, `.template-card`, `.palette-card` | `OgModelCardGrid`, `OgVariantCardGrid`, `OgMediaLibraryGrid`, `OgTemplateCardGrid`, `OgPaletteCardGrid` |
| 管理台壳层 / 侧栏 / 面包屑 / Tabs / 步进器 / 折叠 | `navigation-shells.css` + `admin-shells-cards.ext.css` | `.split-oval-pill`, `.domain-rail`, `.og-pagination`, `.og-admin-sidebar`, `.og-breadcrumb`, `.og-tabs`, `.og-stepper`, `.og-accordion` | `OgAdminShell`, `OgPagination`, `OgBreadcrumb`, `OgTabs`, `OgStepper`, `OgAccordion` |
| KPI / 设置磁贴 / 登录卡 / 空态 / 时间线 / 双栏 | `styles/components/admin-shells-cards.ext.css` | `.og-kpi-grid`, `.og-hub-grid`, `.og-login-card`, `.og-empty-box`, `.og-timeline`, `.og-split-workspace` | `OgKpiCard`, `OgSettingsHubCard`, `OgLoginCard`, `OgEmptyState`, `OgTimeline`, `OgSplitWorkspace` |
| 对话瀑布流 / 原比例媒体框 | `styles/components/media-waterfall.css` | `.turn-pair`, `.user-bubble`, `.ai-media-card`, `.ai-media-frame` | `OgChatTurn`, `OgMediaCard` |
| 数据表格 / 结构化 KV / 代码块 / 原始日志 | `tables-logs.css` + `buttons-badges.ext.css` | `.glass-table`, `.slogs-table`, `.slogs-kv-grid`, `.slogs-raw-pre`, `.og-code-block` | `OgTable`, `OgKvGrid`, `OgCodeBlock` |
| 骨架屏 / 加载器 / 进度条 / 光球 / Eco 降级 | `transitions.css` + `motion-admin.ext.css` | `.pane-fade-in`, `.drawer-slide-in`, `.shimmer-layer`, `.og-spinner`, `.og-progress-bar--determinate`, `body.eco-mode` | `OgAmbientBackdrop`, `useOgEcoMode`, `OgSpinner`, `OgShimmer`, `OgProgressBar` |

---

## 4. AI 严禁触犯的 6 条红线

1. **禁止引入浅色白底或实心塑料灰卡片**：所有卡片必须保持黑曜石半透明玻璃质感与 `inset 0 1px 0 var(--og-border-specular)` 顶部高光边。
2. **禁止使用 Emoji 充当 UI 图标**：任何新增按钮、标签、空状态均不得写 `🎨`、`⚙️`、`❌` 等字符，必须调用 `icons.js` / `icons.ext.js` 或 `<OgIcon />`。
3. **禁止破坏 `position: fixed` 锚定**：视图切换容器禁止加 `transform` / `filter` / `perspective`。
4. **禁止强行裁切混合比例媒体**：AI 生成图/视频展示框禁止写死 `aspect-ratio: 16/9; object-fit: cover`，必须使用 `width: fit-content; object-fit: contain` 并根据真实宽高比适配。
5. **禁止切换数据时清空整个面板造成白屏/黑屏闪烁**：异步刷新必须使用 `.shimmer-layer` 骨架屏或 SWR 缓存。
6. **禁止绕过移动端触控最小尺寸**：移动端主操作按钮不得低于 `44px` 高度，输入框字号不得低于 `16px`。

---

## 5. AI 提交前 30 秒自检清单

- [ ] 是否复用了 `tokens.css` 变量而无杂散硬编码色值？
- [ ] 是否零 Emoji、全部图标统一走 `icons.js` / `icons.ext.js` 或 `<OgIcon />`？
- [ ] 新增浮层/弹窗是否使用 `.modal-close-icon-btn` 且支持点击空白处和 `Escape` 关闭？
- [ ] 是否验证了 `<= 860px` 移动端响应式布局不溢出、不触发 iOS 缩放？
- [ ] 是否遵守了 `prefers-reduced-motion: reduce` 与 `blur <= 32px` 性能预算？
