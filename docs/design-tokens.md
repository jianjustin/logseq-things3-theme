# 设计 Token 表（待确认）

> 状态：**草案，等你确认后再写样式**。
> 来源标记：**T3** = 本机 Things 3（3.23.4）截图取样；**OT** = colineckert/obsidian-things `theme.css`（v2.2.6）；**LS** = Logseq 2.0.2 运行时默认值；**自定** = 我按同一视觉语言自行设计；**调** = 以 T3/OT 为基础、为满足 WCAG AA 微调过。
> 取样方法：后台截取 Things 窗口（Color LCD 配置文件），用 `sips` 转 sRGB 后读像素；文字/细线取「核心像素」（排除抗锯齿边缘）。截图存放在会话临时目录，不入库。
> 对比度：均按 WCAG 2.x 公式计算，正文类要求 ≥ 4.5。

## 1. 颜色

### 1.1 背景与层级

| Token | 用途（Logseq 区域） | 浅色 | 来源 | 深色 | 来源 | 备注 |
|---|---|---|---|---|---|---|
| `--t3-bg` | 主内容区、页面 | `#ffffff` | T3 = OT | `#25262b` | T3 | OT 深色 `#1c2127` 偏青、偏暗，与 Things 不符，弃用 |
| `--t3-bg-sidebar` | 左侧边栏、右侧边栏底色 | `#f6f6f8` | T3（OT `#f6f7f8` 几乎相同） | `#2a2b2f` | T3 | Things 深色的侧边栏**比内容区亮**；OT 相反（`#181c20`），以 T3 为准 |
| `--t3-bg-elevated` | 展开/编辑中的 block 卡片、弹窗、菜单 | `#ffffff` | T3 | `#333439` | T3（近似） | 深色卡片取自全屏放大截图，色彩管线与其他截图差约 4 级，已按差值校正 |
| `--t3-bg-dim` | 卡片展开时卡片外的内容区 | `#fafafc` | T3 | `#222327` | T3（近似） | 只用于编辑中 block 周围（可选） |
| `--t3-bg-hover` | 侧边栏条目 hover、列表行 hover | `#ebedf1` | 自定 | `#323337` | 自定 | 取 bg-sidebar 与 bg-selected 的中点；Things 本身几乎无 hover 态 |
| `--t3-bg-selected` | 侧边栏选中条、选中行 | `#dfe3e9` | T3（OT hover `#e2e5e9` 接近） | `#3b3c40` | T3 | 带一点蓝的浅灰，是 Things 的标志性选中态 |
| `--t3-bg-subtle` | 行内代码、代码块、表格斑马纹、引用块底 | `#f4f5f7` | 调（OT 行内代码 `#eceef1` 偏重，提亮） | `#2e2f34` | 自定 | Things 无对应物 |
| `--t3-bg-block-selected` | 多选 block 的高亮底 | `#e4ecfb` | 自定（强调色 12% 叠加白） | `#2f3a4f` | 自定 | 替代 LS 默认 `#c0e6fd`（饱和过高） |

### 1.2 文字

| Token | 用途 | 浅色 | 对比度 | 来源 | 深色 | 对比度 | 来源 |
|---|---|---|---|---|---|---|---|
| `--t3-text` | 正文、block 文本 | `#121214` | 18.7 | T3 | `#e7e8eb` | 12.3 | T3（展开卡片正文） |
| `--t3-text-strong` | 页面标题、日志标题、H1–H3 | `#111215` | 18.8 | T3 | `#ffffff` | 15.1 | T3 |
| `--t3-text-secondary` | 侧边栏条目文字、属性值 | `#37383b` | 10.9（在侧边栏底上） | T3 | `#d7d7da` | 9.9 | T3 |
| `--t3-text-muted` | 元信息：日期、计数、`Linked references`、属性键 | `#6e6e73` | 5.1 | 调（T3 实测 `#828285` 仅 3.8，加深） | `#a9aaae` | 6.5 | T3 |
| `--t3-text-faint` | 不承载信息的装饰：`[[ ]]` 括号、占位符、完成任务的文字 | `#a0a0a2` | 2.6 | T3（`##` 符号色） | `#727377` | 3.2 | T3 |

> `--t3-text-faint` 低于 AA 是刻意的：只用在装饰符号、占位符和**已完成任务的文字**上（Things 本身就是这样淡化完成项的，WCAG 对"非活动"内容不作要求）。正文、可点击文字一律用上面三级。

### 1.3 强调色（换强调色只改这一个变量）

| Token | 用途 | 浅色 | 对比度 | 来源 | 深色 | 对比度 | 来源 |
|---|---|---|---|---|---|---|---|
| `--t3-accent` | 链接、页面引用、选中态、焦点环、按钮、完成复选框填充 | `#2f6fd6` | 4.8（白底）/ 白字在其上 4.8 | 调（T3 取样区间 `#2760b5`–`#3563a7`；OT `#4c8ce6` 白底只有 3.4，弃用） | `#78a6ef` | 6.1 | T3 |
| `--t3-accent-hover` | 链接 hover | 由 `--t3-accent` 用 `color-mix()` 加深 12% | — | 自定 | 用 `color-mix()` 提亮 15% | — | 自定 |
| `--t3-accent-soft` | 标签胶囊底、选区、焦点环外圈 | `color-mix(in srgb, var(--t3-accent) 12%, transparent)` | — | 自定 | 同左，18% | — | 自定 |

**写法**：强调色以 HSL 三元组存放，即 `--t3-accent-hsl: 217 67% 51%`（浅色）/ `217 79% 70%`（深色），其余全部派生：`--t3-accent: hsl(var(--t3-accent-hsl))`，hover / soft / 选区 / 焦点环 / 完成复选框用 `color-mix()`，Logseq 内置组件用的 `--primary`、`--ring`（必须是裸三元组）直接等于它。之所以不用 hex：Logseq 以 `hsl(var(--primary))` 消费 shui 变量，CSS 无法把 hex 转回裸三元组，用 hex 就得改两处。

用户自定义只需在 Logseq 的 `custom.css` 写一行（深色想单独调再加一行）：

```css
html[data-theme][data-color] { --t3-accent-hsl: 152 60% 36%; }
```

Logseq 设置里的 accent color 会被主题强调色覆盖（Things 是单一蓝色）。

### 1.4 语义色

| Token | 用途 | 浅色 | 对比度 | 来源 | 深色 | 对比度 | 来源 |
|---|---|---|---|---|---|---|---|
| `--t3-red` | Deadline、过期日期、错误 | `#d62a55` | 4.9 | 调（T3 `today` 标记 `#e62f5e` 为 4.3，略加深；OT `#e4374b` 偏橙） | `#f0587a` | 4.6 | 调（T3 `#e74365` 为 3.9，提亮） |
| `--t3-yellow` | 「今天」星标、Scheduled 图标 | `#f4d018` | 仅作图形 | T3（Today 星标） | `#f4d01b` | 10.0 | T3 |
| `--t3-yellow-text` | Scheduled 日期文字（放在浅黄胶囊里） | `#8a6d00` on `#fdf6d3` | 4.5 | 自定 | `#f4d01b` on `rgba(244,208,27,.12)` | ≥ 9 | 自定 |
| `--t3-orange` | In Review 状态 | `#d96c00` | — | OT | `#e9973f` | — | OT |
| `--t3-green` | （备用：成功提示） | `#0cb54f` | — | OT | `#44cf6e` | — | OT |
| `--t3-purple` | （备用：图谱节点等） | `#876be0` | — | OT | `#a882ff` | — | OT |
| `--t3-badge` | 计数徽标（若用到） | `#ff4e77` | 图形 | T3 | `#d73257` | 图形 | T3 |

### 1.5 线条与边框

| Token | 用途 | 浅色 | 来源 | 深色 | 来源 |
|---|---|---|---|---|---|
| `--t3-divider` | H1–H3 下方细线、`Linked references` 分隔、日志之间分隔 | `#e9e9eb`（1px） | T3（项目分组标题下的线）；OT 用 2px `#ebedf0`，改 1px 跟随 T3 | `#45464a` | T3 |
| `--t3-hairline` | 侧边栏与内容区之间 | `#f0f0f2`（1px，几乎看不见） | T3（实测 `#f3f3f5`–`#f4f4f6`，稍加深以防屏幕差异） | `#222329` | T3 |
| `--t3-border` | 输入框、表格边框、代码块描边 | `#e4e5e8` | 自定（介于 divider 与 checkbox 描边之间） | `#3d3e43` | 自定 |
| `--t3-checkbox-border` | 未完成任务复选框描边 | `#c3c3c3` | T3 | `#6b6c70` | T3 |
| `--t3-guideline` | block 缩进引导线 | `#ededf0` | 自定（尽量弱化） | `#2f3035` | 自定 |
| `--t3-bullet` | block 圆点 | `#c9cacd` | 自定（T3 无对应物，取 faint 再提亮） | `#55565b` | 自定 |

### 1.6 实现阶段新增的 token

| Token | 浅色 | 深色 | 原因 |
|---|---|---|---|
| `--t3-bg-menu-hover` | `#ebedf1` | `#45464a` | 深色下 `--t3-bg-hover` 比弹层底色还暗，菜单高亮会看不见，弹层需要单独一级 |
| `--t3-accent-softer` | 强调色 7% | 强调色 10% | 更浅一级的强调色底（引用 hover 等） |
| `--t3-red-soft` | 红 10% | 红 14% | 过期日期胶囊底 |
| `--t3-yellow-soft` | `#fdf6d3` | `rgba(244,208,27,.12)` | 日期选择器「今天」等黄色底 |
| `--t3-mark` | `#fff3b0` | `rgba(244,208,27,.28)` | `==高亮==` 底色 |
| `--t3-scrim` | `rgba(0,0,0,.18)` | `rgba(0,0,0,.45)` | 对话框遮罩 |
| `--t3-c-*` | — | — | 各灰色的裸 HSL 三元组副本，供 shadcn 变量使用 |

另外 shadcn 的 `--accent` 映射为灰色 hover 底，而非强调色：Logseq 用它做 `hover:bg-accent` 和日历「今天」的底色；`--primary` / `--ring` 才直接等于 `var(--t3-accent-hsl)`。

## 2. 字体与字号

| Token | 值 | 来源 / 说明 |
|---|---|---|
| `--t3-font` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", sans-serif` | 自定：系统字体 + 中文回退苹方（不引入网络字体；替换 LS 默认 Inter） |
| `--t3-font-mono` | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` | 自定 |
| `--t3-text-size` | `15px` | 调：T3 默认文字约 14px，Logseq 正文需要更长时间阅读，取 15px；LS 默认 16px |
| `--t3-line-height` | `1.65` | 自定：「字号偏小、行距舒展」 |
| `--t3-page-title-size` | `30px` / 字重 700 | T3：Things 列表标题（Anytime、Upcoming）约为正文 1.9 倍，粗体；LS 默认 36px / 500 |
| `--t3-journal-title-size` | `26px` / 700 | 自定：日志流里每天一个标题，略小于页面标题 |
| H1 / H2 / H3（block） | `22px / 18px / 16px`，字重 700 / 700 / 600；H1–H2 下方 1px `--t3-divider`，H3 无线 | T3：项目内分组标题 = 粗体 + 细线；OT 只给 H2 加线，扩展到 H1 |
| H4–H6 | `15px`，字重 600，H6 用 `--t3-text-muted` | 自定（OT 给 H3–H5 上彩色，与「单一强调色」冲突，弃用） |
| 元信息字号 | `13px` | T3（`2 days left`、侧边栏计数约 13px） |
| 侧边栏条目 | `14px` / 字重 500 | T3 |

## 3. 间距

| Token | 值 | 来源 / 说明 |
|---|---|---|
| `--t3-content-max-width` | `760px` | 自定：Things 内容列在宽窗口下约 700–760px；LS 默认 960px（宽模式 1440px） |
| `--t3-content-padding-x` | `48px` | T3：内容区左边距 ≈ 48px（窗口 651px 宽时实测） |
| `--t3-content-padding-top` | `56px` | 自定：顶部栏隐形后补足留白 |
| 侧边栏条目高度 | `26px`（T3 实测 24px，Logseq 条目带图标，略放宽） | 调 |
| 侧边栏条目间距 | `0`（行距即节奏），分组之间 `16px` | T3 |
| 侧边栏内边距 | 左右 `10px` | T3 |
| block 行高 / 行间距 | 每行 ≈ 28px（15px × 1.65 + 3px） | T3：待办行距 28px |
| 分组标题上方 | `28px`；标题下方线与首行 `8px` | T3 |

## 4. 圆角

| Token | 值 | 来源 / 用途 |
|---|---|---|
| `--t3-radius-xs` | `4px` | 复选框（12px 方框配 3–4px 圆角，T3 实测）、行内代码、标签 |
| `--t3-radius-sm` | `6px` | 侧边栏选中条（T3 实测约 6px）、按钮、输入框 |
| `--t3-radius-md` | `10px` | 编辑中 block 卡片、代码块、属性面板（T3 展开卡片约 10px；OT `--radius-l` 10px） |
| `--t3-radius-lg` | `12px` | 搜索 / 命令面板、对话框、右键菜单、日期选择器（「圆角大」） |
| 标签胶囊 | `999px` | T3：标签为全圆角胶囊 |

## 5. 阴影

| Token | 浅色 | 深色 | 来源 / 用途 |
|---|---|---|---|
| `--t3-shadow-card` | `0 0 0 1px rgba(0,0,0,.06), 0 2px 6px rgba(0,0,0,.05), 0 8px 24px rgba(0,0,0,.06)` | `0 0 0 1px rgba(255,255,255,.06), 0 2px 8px rgba(0,0,0,.35)` | T3：展开卡片外缘 1px `#dedfe1` + 约 5px 柔和衰减；编辑中 block |
| `--t3-shadow-popup` | OT `--shadow-s`：`0 1px 2px rgba(0,0,0,.028), 0 3.4px 6.7px rgba(0,0,0,.042), 0 15px 30px rgba(0,0,0,.07)` + `0 0 0 1px rgba(0,0,0,.05)` | OT 深色 `--shadow-s`（`.121/.179/.3`）+ `0 0 0 1px rgba(255,255,255,.07)` | OT；右键菜单、下拉、popover、日期选择器 |
| `--t3-shadow-modal` | OT `--shadow-l`：`0 1.8px 7.3px rgba(0,0,0,.071), 0 6.3px 24.7px rgba(0,0,0,.112), 0 30px 90px rgba(0,0,0,.2)` | 同左 + 1px 白 7% 描边 | OT；搜索 / 命令面板、对话框 |

## 6. 任务状态（DB 版 status）

Logseq 2.0.2 真实 DOM 中，状态图标是 `span.ls-icon-<Status>.ui__icon` 里的内联 SVG。类名：`ls-icon-Backlog`、`ls-icon-Todo`、`ls-icon-InProgress50`（Doing）、`ls-icon-InReview`、`ls-icon-Done`、`ls-icon-Cancelled`（Todo、Done 已在真实 DOM 确认，其余来自 inkwell 主题，实现时在测试页上确认）。方案：隐藏原 SVG，用 `::before` 画方框，对勾等符号用 `mask-image` + 内联 data URI SVG（本地，不属于远程资源）。完成态文字淡化靠 `.ls-block:has(.ls-icon-Done)`（Chromium 148 支持 `:has()`）。

| 状态 | 形态 | 颜色 | 文字 | 来源 |
|---|---|---|---|---|
| Backlog | 圆角方框，1.5px **虚线**描边 | `--t3-checkbox-border` | 正常 | 自定（Things 无对应；Someday 意味） |
| Todo | 圆角方框（14px，圆角 4px），1.5px 实线描边 | `--t3-checkbox-border` | 正常 | T3 |
| Doing | 方框描边为强调色，**左半填充**强调色 | `--t3-accent` | 正常 | OT（`[/]` 左半填充） |
| In Review | 方框描边为橙色，中心一个小圆点 | `--t3-orange` | 正常 | 自定 |
| Done | 方框**填满强调色** + 对勾（浅色白勾；深色用 `--t3-bg` 色的勾，因为白色在 `#78a6ef` 上对比度只有 2.5） | `--t3-accent` | `--t3-text-faint`，无删除线 | T3（Things 完成即蓝底白勾、文字变淡）+ OT（完成不加删除线） |
| Canceled | 方框填灰 + 白色 × | `--t3-checkbox-border` | `--t3-text-faint` + 1px 删除线 | T3（取消项为灰色 ×）+ OT（取消才有删除线） |

## 7. 日期属性

2.0.2 的实际情况（源码 + 运行时核实）：Deadline、Scheduled 默认显示在 block 下方的胶囊 `.bottom-property-pill` 里，**胶囊上没有属性名标记**；过期的日期值外层有 `div.overdue`；**「今天」没有任何类名**，只是文字换成本地化的 Today。

| 场景 | 处理 | 来源 |
|---|---|---|
| 所有日期胶囊（Deadline / Scheduled 不区分） | 低对比胶囊：`--t3-bg-subtle` 底，`--t3-text-muted` 字，全圆角，去掉内置的 1px 描边 | T3（Things 的日期是安静的灰色元信息） |
| 过期（`.overdue`） | 文字 `--t3-red`，胶囊底换成 `color-mix(--t3-red 10%)` | T3（截止日期红色强调） |
| 今天 | **纯 CSS 做不到黄色强调**：DOM 里没有区分「今天」的类，CSS 也不能比较日期。只能靠 `:has()` 去匹配文字，而 CSS 没有文本选择器。需要 JS 才能实现，按你的要求先列出、不做 | — |
| 日期选择器里的「今天」 | `[data-today=true]` 有标记，可做：黄色描边圆 + 粗体 | T3 黄色 |

## 8. Logseq 特有元素（Things 无对应物，自定）

| 元素 | 处理 |
|---|---|
| block 圆点 | 5px，`--t3-bullet`；有折叠子块时外加 `--t3-bg-selected` 圆环（替代 LS 默认的灰色大圆） |
| 缩进引导线 | 1px `--t3-guideline`，hover 所在 block 时才加深到 `--t3-divider` |
| 页面引用 `[[ ]]` | 文字 `--t3-accent`，括号 `--t3-text-faint`（或隐藏，取决于你在 Logseq 里的「显示括号」设置） |
| 标签 `#tag` | 胶囊：`--t3-bg-subtle` 底 + `--t3-text-muted` 字（对比度浅 4.65 / 深 5.75），13px，全圆角；hover 时换成 `--t3-accent-soft` 底 + `--t3-accent` 字。**实现阶段调整**：原定强调色胶囊，实机上每条任务都带 `#Task`，满屏蓝色胶囊太抢眼，改回 PROMPT 要求的「低对比度胶囊」，也更接近 Things 的灰色标签 |
| block 引用 / 嵌入 | 引用：文字下方 1px 虚线下划线；嵌入：`--t3-bg-subtle` 底 + `--t3-radius-md`，左侧不加粗边 |
| 行内代码 / 代码块 | `--t3-bg-subtle` 底，`--t3-font-mono`，代码块 `--t3-radius-md`、1px `--t3-border` |
| 表格 | 只保留横线（`--t3-divider`），表头字重 600、`--t3-text-muted` |
| 查询结果 | 外框去掉，查询标题按 H3 处理 |
| 引用块 | 左侧 3px `--t3-divider` 竖线 + `--t3-text-secondary`，无底色 |
| 右侧边栏 | 底色 `--t3-bg-sidebar`，每个面板做成 `--t3-bg` 卡片 + `--t3-radius-md` |
| 编辑中的 block | `--t3-bg-elevated` + `--t3-shadow-card` + `--t3-radius-md`，内边距 8px 12px（详见实现阶段说明能做到的程度） |
| 图谱视图 | 只调背景和工具栏控件；画布是 pixi.js（WebGL），节点和连线颜色 CSS 管不到 |
| 白板 | **2.0.2 已移除白板**（路由里没有，残留 CSS 不再生效），不做 |

## 9. 打算依赖的 Logseq 变量与选择器

依据三方面：运行时 DOM（重启 Logseq 后用调试端口读取，标「运行时」）、2.0.2 安装包里 `style.css` 和由 sourcemap 还原的源码（标「源码」）、inkwell 主题在 2.0.1 上验证过的做法（标「inkwell」）。

### 9.1 级联策略

- 插件主题以 `<link>` 追加在 `<head>` 末尾，位于内置 `style.css` 之后；内置样式是 Tailwind v4，大部分规则在 `@layer` 里。主题不放进任何 layer，因此能直接压过 layer 内的规则。只有约 3300 条不在 layer 里的规则需要拼特异性。（源码）
- 内置的 `--ls-*` 定义在 `html[data-theme=X][data-color=logseq]` 上，特异性 0,2,1。选了其他强调色时，变量会定义在 `body` 上。所以主题的映射统一写在 `html[data-theme][data-color], html[data-theme][data-color] body` 上。（源码 + inkwell）
- 内置样式的取值普遍是回退链 `var(--lx-gray-NN, var(--ls-*, hsl(var(--shadcn))))`，`--lx-*` 优先。所以三层都要覆盖：`--lx-gray-01…12` / `--lx-accent-01…12`、`--ls-*`、shadcn 三元组。（源码）
- 一个 CSS 文件同时服务两种模式。浅色 token 写在 `:root`，深色写在 `html[data-theme="dark"]`。`package.json` 把同一个文件注册两次，分别标 `mode: light` 和 `mode: dark`。（源码 + inkwell）

### 9.2 变量

| 层 | 变量 | 作用 |
|---|---|---|
| Logseq 灰阶 | `--lx-gray-01`（页面底）、`-02`（侧栏、右栏、代码块）、`-03`（反链、表头、cmdk 提示栏）、`-04`（侧栏 hover/选中）、`-04-alpha`（引导线、折叠圆点外圈）、`-05`（hr、滚动条）、`-06`（行内代码底、h1/h2 底线）、`-08`（圆点）、`-10/-11`（次要文字、代码字色）、`-12`（正文、标题） | 回退链第一位 |
| Logseq 强调 | `--lx-accent-03/04-alpha`（引用 hover 底、cmdk 高亮描边）、`-11`（链接、页面引用、标签）、`-12`（链接 hover） | 回退链第一位 |
| shadcn（裸 HSL 三元组） | `--background --foreground --card --popover(-foreground) --primary(-foreground) --secondary --muted(-foreground) --accent(-foreground) --border --input --ring --destructive`、`--radius` | 对话框、菜单、按钮、日期选择器 |
| 经典 `--ls-*` | `--ls-primary/secondary/tertiary/quaternary-background-color`、`--ls-primary/secondary-text-color`、`--ls-title-text-color`、`--ls-link-(ref-)text(-hover)-color`、`--ls-tag-text-color`、`--ls-border-color`、`--ls-secondary/tertiary-border-color`、`--ls-guideline-color`、`--ls-block-bullet(-border)-color`、`--ls-selection-background/text-color`、`--ls-block-highlight-color`、`--ls-page-inline-code-(bg-)color`、`--ls-page-blockquote-(bg-/border-)color`、`--ls-page-mark-(bg-)color`、`--ls-a-chosen-bg`、`--ls-menu-hover-color`、`--ls-active-primary-color` | 兜底与少数直接读取处 |
| 尺寸 | `--ls-font-family`（字体只能经此改，内置规则带 `!important`）、`--ls-page-text-size`、`--ls-page-title-size`、`--ls-main-content-max-width(-wide)` | — |
| 其他 | `main.theme-container-inner { --left-sidebar-bg-color }` | 左侧栏底色只能在此处覆盖 |

### 9.3 选择器

| 区域 | 选择器 | 来源 |
|---|---|---|
| 根 / 模式 | `html[data-theme=light\|dark][data-color]`、`body`；深色 `html` 底色写死 `#161616`，需覆盖 | 运行时 + 源码 |
| 顶部栏 | `#head.cp__header`（本身无背景，sticky）、`.cp__header .r` 按钮 | 运行时 + 源码 |
| 左侧栏 | `.left-sidebar-inner.as-container`（底色、右边线）、`.sidebar-navigations a.item(:hover\|.active)`、`.sidebar-content-group-inner > .hd`、`li.favorite-item / li.recent-item > a.link-item` | 运行时 + 源码 |
| 内容区 | `#main-content-container`、`.cp__sidebar-main-content`、`.ls-page-blocks` | 运行时 + 源码 |
| 页面标题 / 日志 | `.ls-page-title-container`（标题本身是 block，需让 `.block-content` 继承字号）、`#journals .journal-item` | 运行时 + 源码 |
| block | `.ls-block(.selected)`、`.bullet-container:not(.typed-list) .bullet`、`.bullet-container.bullet-closed`、`a.block-control .rotating-arrow`、`.block-children`（引导线，内置带 `!important`）、`.block-children-left-border` | 运行时 + 源码 |
| 标题 block | `.ls-block :is(h1…h6).as-heading`、编辑态 `.editor-inner textarea.h1…h6` | 源码 + inkwell |
| 编辑中 block | `.ls-block:has(> .block-main-container .editor-wrapper)`（`.ls-block` 本身无编辑态类） | 源码 |
| 任务状态 | `.positioned-properties.block-left .ls-icon-{Backlog\|Todo\|InProgress50\|InReview\|Done\|Cancelled}`；完成淡化 `.ls-block:has(> .block-main-container .block-left .ls-icon-Done)` | 运行时（Todo/Done）+ 源码 |
| 引用 / 标签 | `span.page-reference > .bracket + a.page-ref`、`a.page-ref.broken`、`a.tag`、`.block-tags .block-tag` | 运行时 + 源码 |
| 属性 | `.ls-properties-area .property-pair[data-property-title]`、`a.property-k`、`.property-value-inner`；胶囊 `.positioned-properties.block-below .bottom-property-pill`；过期 `.overdue` | 源码 |
| 搜索 / 命令面板 | `.ui__dialog-content.ls-dialog-cmdk`、`.cp__cmdk`、`input.cp__cmdk-search-input`、`[data-cmdk-item][data-kb-highlighted]`、`.cp__cmdk > .hints` | 源码 + inkwell |
| 菜单 / 弹层 | `.ui__dropdown-menu-content`、`.ui__context-menu-content`、`.ui__popover-content`、`.ui__select-content`、`.ui__tooltip-content`、`#custom-context-menu`、`.menu-links-wrapper .menu-link(.chosen)`、`#ui__ac-inner`；菜单高亮色要在这些元素自身上重设 `--muted`/`--accent` | 源码 + inkwell |
| 对话框 | `.ui__dialog-overlay`、`.ui__dialog-content`；设置页 `.ui__dialog-content[label=app-settings]`、`#settings aside` | 源码 |
| 日期选择器 | `.ui__calendar [data-today=true] > button`、`[data-focused=true] > button` | 源码 |
| 代码 | `:not(pre) > code`、`.ls-code-editor-wrap`、`.CodeMirror.cm-s-lsradix` / `.cm-s-solarized` | 源码 |
| 表格 / 查询 | `.classic-table`、`.query-table`、`.ls-table .ls-table-header-cell / .ls-table-row`、`.custom-query` | 源码 |
| 引用块 | `blockquote.ls-blockquote`、`.block-content-or-editor-wrap[data-node-type=quote]` | 源码 + inkwell |
| 右侧栏 | `.cp__right-sidebar-inner`、`.sidebar-item.color-level`、`.cp__right-sidebar-topbar` | 运行时 + 源码 |
| 图谱 | `#global-graph`、`.graph-toolbar-button`（画布本身不可控） | 源码 |

不使用：`data-radix-*`、`.tippy-*`、`.ui__modal*`、`.block-ref`、`.journal-title`、`.done/.canceled`、`.marker-switch`、`.block-properties`、`html.light`、`.tl-*`（白板）。这些在 2.0.2 里都已失效。

### 9.4 预计需要 `!important` 的地方（会逐条注释原因）

`.block-children` 引导线颜色（内置带 `!important`）、圆点 hover 色（同）、`.cp__cmdk-search-input` 字号（内置用 `text-xl` 工具类）、CodeMirror 背景（CM5 主题自带）。
