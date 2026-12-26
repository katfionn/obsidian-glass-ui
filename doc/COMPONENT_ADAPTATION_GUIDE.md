# 新组件适配指南（Component Adaptation Guide）

当业务需要新增一个 **Obsidian Glass UI** 尚未收录的新组件（例如：时间轴、音频波形条、多步骤向导、拖拽上传区等），请严格按以下 6 步进行适配，确保新组件与现有黑曜石视觉体系浑然一体。

---

## 第 1 步：确定组件所属层级与归档文件

先判断新组件的职责，放入对应的模块文件（或新增独立文件并在 `obsidian-glass.css` 中 `@import`）：

| 组件类型 | 归档目录 / 文件 |
| :--- | :--- |
| 材质背景 / 表面特效 | `styles/base/surfaces.css` |
| 新关键帧 / 过渡动效 | `styles/motion/keyframes.css` + `styles/motion/transitions.css` |
| 按钮 / 悬浮操作 | `styles/components/buttons.css` |
| 状态标 / 胶囊 / 分段切换 | `styles/components/badges-pills.css` |
| 表单 / 输入 / 选择 / 编辑器 | `styles/components/forms-inputs.css` |
| 浮层 / 气泡 / 弹窗 / 抽屉 | `styles/components/popovers-modals.css` |
| 卡片 / 网格选择面板 | `styles/components/cards-grids.css` |
| 导航 / 顶栏 / 分页 / 页面壳 | `styles/components/navigation-shells.css` |
| 媒体流 / 播放器 / 对话气泡 | `styles/components/media-waterfall.css` |
| 表格 / 日志 / 监控检视器 | `styles/components/tables-logs.css` |

---

## 第 2 步：强制 Token 映射（禁止手写裸值）

编写新组件 CSS 时，按以下标准映射视觉属性：

1. **表面层级选型**
   - 普通页面内卡片：`background: var(--og-bg-card); backdrop-filter: blur(var(--blur-card)) saturate(145%); box-shadow: var(--shadow-card);`
   - 卡片内部嵌套模块：`background: var(--og-bg-subcard);`（不再叠加 `backdrop-filter`，节省 GPU）
   - 悬浮在内容之上的菜单/气泡/弹窗：`background: var(--og-bg-popover); backdrop-filter: blur(var(--blur-popover)) saturate(165%); border-color: var(--og-border-strong); box-shadow: var(--shadow-popover);`
   - 表单输入区域：`background: var(--og-bg-input);`
2. **圆角嵌套公式（同心圆角原则）**
   - 外层容器圆角 `R_outer` 与内层子项圆角 `R_inner` 应满足 `R_inner ≈ R_outer - padding`：
     - 外层 `--radius-xl (26px)` → 内层 `--radius-md (16px)`
     - 外层 `--radius-lg (22px)` → 内层 `--radius-sm (12px)`
     - 外层 `--radius-sm (12px)` → 内层 `8px` 或 `--radius-xs (10px)`
   - 若为大圆角组件，顺手加入 `styles/base/reset.css` 的 `@supports (corner-shape: squircle)` 列表。
3. **间距与字号**
   - 所有内边距和间距必须是 `4px / 8px` 网格（`var(--space-1)` ~ `var(--space-8)`）。
   - 数字、时间、代码、URL、ID 必须加 `.mono-num` 或使用 `var(--og-font-mono)`。

---

## 第 3 步：补齐四态交互与键盘无障碍

每个可交互组件必须显式定义以下 5 种状态：

```css
.og-my-widget {
  border: 1px solid var(--og-border-glass);
  background: rgba(255, 255, 255, 0.035);
  color: var(--og-text-primary);
  border-radius: var(--radius-sm);
  transition:
    border-color var(--dur-fast) ease,
    background var(--dur-fast) ease,
    transform var(--dur-fast) var(--ease-spring-snappy),
    box-shadow var(--dur-fast) ease;
}

/* 1. Hover */
.og-my-widget:hover:not(:disabled) {
  border-color: var(--og-border-strong);
  background: rgba(77, 142, 255, 0.09);
  transform: translateY(-1px);
}

/* 2. Active / Pressed */
.og-my-widget:active:not(:disabled) {
  transform: translateY(0) scale(0.98);
}

/* 3. Selected / Current */
.og-my-widget.active,
.og-my-widget[aria-selected="true"] {
  border-color: var(--og-primary);
  background: var(--og-primary-soft);
  box-shadow: 0 0 0 2px rgba(77, 142, 255, 0.24);
}

/* 4. Focus Visible (Keyboard A11y) */
.og-my-widget:focus-visible {
  outline: none;
  border-color: rgba(77, 142, 255, 0.80);
  box-shadow: 0 0 0 3.5px rgba(77, 142, 255, 0.22);
}

/* 5. Disabled */
.og-my-widget:disabled,
.og-my-widget[aria-disabled="true"] {
  opacity: 0.48;
  cursor: not-allowed;
  transform: none;
}
```

---

## 第 4 步：图标、关闭按钮与空状态适配

- **图标**：若 `icons.js` 缺少所需图标，按统一规范新增一个 `24×24` viewBox、无填充（`fill="none"`）、`stroke="currentColor"`、`stroke-width="1.7"` 的路径，**禁止使用 Emoji 或彩色位图**。
- **关闭按钮**：任何弹窗/浮层/抽屉的右上角关闭按钮统一直接复用 `.modal-close-icon-btn`。
- **加载态**：禁止空白等待；在异步加载时使用 `.shimmer-layer` 骨架屏或 `.og-spinner`。

---

## 第 5 步：移动端响应式适配

每个新组件必须在底部补充 `@media (max-width: 860px)`（或 `720px`）断点规则：
- 多列网格降级为 1 列或 2 列。
- 浮层气泡 / 弹窗在移动端自动贴底并留出 `var(--safe-bottom)`。
- 主要点击热区不小于 `44px × 44px`。

---

## 第 6 步：同步文档与发布清单

适配完新组件后，必须完成以下同步：
1. 在 `obsidian-glass.css` 中确认新样式已被引入。
2. 在 `SPEC.md` 中补充该组件的几何规格与交互规则。
3. 在 `doc/AI_AGENT_GUIDE.md` 的「组件快速映射表」中登记新类名，确保 AI 后续会自动复用它。
4. 推送至 `obsidian-glass-ui` 仓库 `main` 分支。
