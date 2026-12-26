# Obsidian Glass UI — 动效与环境光全目录（Motion Catalog）

本库所有动效均拆分为 3 个独立模块，全部基于 **GPU 合成属性（`transform` / `opacity`）** 实现，避免触发布局重排（Reflow）。

- `styles/motion/keyframes.css` — 关键帧定义
- `styles/motion/ambient-lights.css` — 四类环境光效
- `styles/motion/transitions.css` — 工具类、`@starting-style` 过渡、骨架屏与加载器

---

## 1. 缓动曲线与时长令牌（定义于 `tokens.css`）

| Token | 曲线 / 数值 | 适用场景 |
| :--- | :--- | :--- |
| `--ease-spring` | `cubic-bezier(0.22, 1, 0.36, 1)` | 面板入场、弹窗弹出、抽屉滑入（柔和减速） |
| `--ease-spring-snappy` | `cubic-bezier(0.32, 0.72, 0, 1)` | 按钮悬停/按压、选项卡切换、气泡弹出（干脆利落） |
| `--ease-spring-pop` | `cubic-bezier(0.34, 1.36, 0.64, 1)` | 激活胶囊微弹、选中徽章反馈（轻微过冲） |
| `--dur-fast` | `140ms` | 微交互：hover、active、focus ring、菜单项高亮 |
| `--dur-base` | `220ms` | 中交互：视图淡入、弹窗弹出、气泡显隐 |
| `--dur-slow` | `320ms` | 大面板：移动端底部 Sheet 滑入、登录卡片入场 |

---

## 2. 关键帧清单（`styles/motion/keyframes.css`）

| 关键帧名 | 动画属性 | 工具类 / 宿主组件 | 关键说明 |
| :--- | :--- | :--- | :--- |
| `viewEnter` | 仅 `opacity` | `.pane-fade-in` | **Transform-Safe 铁律**：严禁加 `transform`，防止破坏内部 `position: fixed` 悬浮底栏 |
| `surfaceRise` | `opacity` + `translateY(8px) scale(0.992)` | `.surface-rise-in` | 独立卡片、列表项错峰入场 |
| `modal-spring-in` | `opacity` + `translateY(12px) scale(0.965)` | `.modal-dialog`（桌面端） | 居中弹窗弹簧入场 |
| `sheet-spring-open` | `opacity` + `translateY(28px)` | `.modal-dialog`（移动端 `<=860px`） | 底部 Sheet 顺滑上滑 |
| `gs-pop-down` / `gs-pop-up` | `opacity` + `translateY(±6px) scale(0.97)` | `.pop-down-in` / `.pop-up-in` | 下拉菜单、气泡浮层方向性展开 |
| `login-card-enter` | `opacity` + `translateY(16px) scale(0.975)` | 登录主卡片 | 首屏仪式感入场 |
| `glass-shimmer` | `translateX(-100% → 100%)` | `.shimmer-layer::after` | 零白屏骨架屏扫光 |
| `og-spin` | `rotate(360deg)` | `.og-spinner` | 圆形加载旋转器 |
| `op-indeterminate` | `translateX(-110% → 260%)` | `.og-progress-bar--indeterminate` | 不确定进度条流动光带 |

---

## 3. 环境光效体系（`styles/motion/ambient-lights.css`）

通过多层低模糊径向渐变（严格控制在 **`filter: blur(28px)` <= 32px 预算**）营造深海蓝宝石空间层次，避免高半径高斯模糊导致移动端掉帧：

1. **散射光 `.ambient-orb--scatter`**（`rt-scatter-flow`, 26s）：左上角大面积弥散蓝紫光晕。
2. **漫反射 `.ambient-orb--diffuse`**（`rt-diffuse-wash`, 32s）：右下角宽幅柔和环境基底光。
3. **游移呼吸 `.ambient-orb--move-breathe`**（`rt-move-breathe`, 24s）：缓慢游走并伴随呼吸式明暗律动。
4. **定点呼吸 `.ambient-orb--fixed-breathe`**（`rt-fixed-breathe`, 14s）：空间锚定型轻柔脉冲光斑。

---

## 4. 交互微动效规范

- **按钮物理按压**：Hover `translateY(-1px)`，Active `translateY(0) scale(0.975)`，Disabled 禁止一切位移与阴影抬升。
- **卡片微抬升**：可点击选择卡片（`.model-card-tile`, `.pe-variant-card`, `.media-lib-card`, `.template-card`）Hover 抬升 `1px–2px` 并点亮 `--og-border-strong`。
- **指针追光镜面（`.glass-specular-interactive`）**：在容器上监听 `pointermove` 写入 `--mx` / `--my` 百分比或像素坐标即可获得柔和镜面反光。
- **系统级无障碍降级**：当用户开启系统“减弱动态效果”时，`prefers-reduced-motion: reduce` 自动停止环境光动画并将过渡时间压缩至 `0.01ms`。
