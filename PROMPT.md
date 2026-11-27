# Prompt：参考 Things 3 的 UI 设计一套 Logseq 主题

> 用法：把「正文」整段交给 Claude Code，在本仓库根目录下执行。
> 标注【待确认】的地方是我替你选的默认值，不同意就直接改那一行。

---

## 正文

### 1. 目标

为 Logseq 设计并实现一套主题，视觉语言参考 macOS 上的 Things 3：安静、留白充足、层次靠字重和间距而不是靠线条和色块。做完后我每天用它写日志和管理任务，并且能作为主题插件提交到 Logseq Marketplace。

这是「受 Things 3 启发」的主题，不是像素级复刻：借鉴它的配色关系、间距节奏、控件形态，不使用 Cultured Code 的图标、截图素材；名称里带 Things3，所以 README 和插件描述里要写明这是非官方的第三方主题。

### 2. 运行环境与范围

- 本机 Logseq 版本是 **2.0.2（DB 版）**，以它的真实 DOM 为准。
- 【待确认】只支持 DB graph（`supportsDBOnly: true`），不兼容旧的文件版 0.10.x。
- 【待确认】同时提供浅色和深色两个模式，先把浅色做到位，再做深色。
- 【待确认】纯 CSS 主题，不写 JS 插件逻辑；CSS 做不到的效果先列出来问我，不要自行引入 `@logseq/libs`。
- 主题名 `logseq-things3-theme`，同时用作插件 id、`package.json` 的 `name` 和 GitHub 仓库名。
- GitHub 仓库是 `jianjustin/logseq-things3-theme`（本地 `origin` 已指向它），`package.json` 的 `repository` 和 Marketplace `manifest.json` 的 `repo` 都填这个。
- 【待确认】主题列表里显示的两个条目叫 `Things3 Light` 和 `Things3 Dark`。
- 桌面端 macOS 优先；移动端只保证不坏，不专门优化。

### 3. 参考资料，以及各自借鉴什么

| 资料 | 借鉴什么 | 不要借鉴什么 |
|---|---|---|
| [pengx17/logseq-dev-theme](https://github.com/pengx17/logseq-dev-theme) | 工程组织方式：按区域拆分样式文件（root / views / headings / blocks / markers / popups / queries / theme_light / theme_dark），先定义一层自己的语义变量（它用 `--ct-*`），再映射到 Logseq 的 `--ls-*`；`package.json` 里用 `logseq.themes` 声明主题 | 具体选择器。该仓库最后更新于 2024-08，面向旧的文件版 Logseq，很多选择器在 2.0 里已经失效，每一条都要对着真实 DOM 验证后才能用 |
| [logseq/marketplace](https://github.com/logseq/marketplace) | 上架要求（见第 6 节） | — |
| 一个已支持 DB 版的主题，例如 [hdansou/logseq-inkwell-theme](https://github.com/hdansou/logseq-inkwell-theme) | 2.0 下哪些变量和选择器仍然有效；`themes` 条目带 `mode: light/dark` 的写法；`publish.yml` 打包发布流程 | 它的视觉风格 |
| [colineckert/obsidian-things](https://github.com/colineckert/obsidian-things)（Obsidian 上的 Things 主题，MIT，仍在维护） | 别人已经做过一遍的「Things → 笔记软件」转译，只读 `theme.css`：`COLOR SCHEMES` 一段里浅色、深色两套现成的色板和阴影取值；H2 加细下划线的标题处理；标签胶囊；任务状态的区分方式（待办 / 进行中 / 完成 / 取消 / 已转交 / 已排期各用什么形态和颜色） | Obsidian 专用的选择器（`.markdown-rendered`、`.HyperMD-*`、`.cm-*` 等）在 Logseq 里无效；`obsidian.css` 是基于 Minimal 主题的旧版 V1，不用读；依赖 Style Settings 插件的可配置项；JetBrains Mono 等额外字体 |
| 本机安装的 Things 3 | 配色、间距、圆角、阴影、字号的真实取值，用来校准上面这套色板 | 图标和素材本身 |

### 4. 设计要点：Things 3 → Logseq 的对应关系

颜色、圆角、间距的具体数值不要凭记忆写：以 obsidian-things 的色板为起点，再对本机 Things 3 截图取样（浅色、深色各一组）逐项校准，两者不一致时以 Things 3 实际取样为准。先整理成设计 token 表给我看，表里标明每个值来自哪一边，再动手写样式。

| Things 3 的特征 | 对应的 Logseq 区域 |
|---|---|
| 浅灰侧边栏 + 纯白内容区，两者之间几乎没有分割线 | 左侧边栏、主内容区、顶部栏（顶部栏尽量隐形） |
| 侧边栏条目：小图标 + 文字，选中态是浅色圆角高亮条 | 左侧边栏导航、收藏、最近访问 |
| 内容区定宽居中，四周留白很大 | 页面内容宽度与内边距 |
| 大号粗体页面标题 | 页面标题、日志日期标题 |
| 项目内的分组标题：粗体 + 一条细分隔线 | H1–H3 标题 block |
| 圆角方形复选框，细描边；完成后填充强调色加白色对勾，文字淡化 | DB 版任务的状态（Backlog / Todo / Doing / In Review / Done / Canceled），每种状态要能一眼区分 |
| 标签是低对比度的圆角胶囊 | 标签、页面引用、属性值 |
| 截止日期用红色强调，「今天」用黄色强调 | Deadline / Scheduled 等日期属性 |
| 展开一条待办时，它变成浮起的白色圆角卡片，带柔和阴影 | 正在编辑的 block（能做到多少做多少，做不到就说明原因） |
| Quick Find、弹出菜单：圆角大、阴影柔、背景干净 | 搜索、命令面板、右键菜单、属性弹窗、日期选择器 |
| 系统字体，正文字号偏小而行距舒展 | 全局字体栈用系统字体，中文回退到苹方 |
| 单一蓝色强调色，其余都是灰阶 | 链接、选中态、焦点环、按钮 |
| 深色模式是带一点蓝的深灰，不是纯黑 | 深色模式整体 |

另外要处理的 Logseq 特有元素，Things 里没有对应物，按同一套语言自行设计，并在 token 表里说明取舍：block 圆点和缩进引导线（尽量弱化）、block 引用与嵌入、代码块与行内代码、表格、查询结果、引用块、右侧边栏、图谱视图、白板。

### 5. 工作方式

1. 先读第 3 节列出的参考仓库，再用 Logseq 的开发者工具查看 2.0.2 的真实 DOM 结构和可用的 CSS 变量，列出你打算依赖的变量和选择器。
2. 提取 obsidian-things 的色板，对 Things 3 截图取样校准，产出设计 token 表（颜色、字号、间距、圆角、阴影，浅色和深色各一列）。**到这里停下来让我确认**，之后再写样式。
3. 按区域分文件实现，顺序：全局与变量 → 侧边栏和整体布局 → 标题与正文 → 任务状态 → 标签和属性 → 弹窗类 → 其余元素 → 深色模式。
4. 每完成一个区域，在 Logseq 里以「加载未打包插件」的方式实际加载主题，截图和 Things 3 并排对比，把截图发给我。不能只看 CSS 自认为正确。
5. 优先覆盖变量，其次才写选择器；避免 `!important`，确实需要时在旁边注释原因。

### 6. 工程与上架要求

- 仓库结构：`src/` 放分区域的样式源文件，构建产物是一个（或浅色、深色共用的一个）CSS 文件；构建工具从简，能用原生 CSS 就不引入 Sass。
- `package.json` 必须有 `logseq` 字段：`id`、`title`、`icon`、`themes`（每项含 `name`、`url`、`description`、`mode`）。
- `.github/workflows/publish.yml`：打 tag 发 release 时自动构建并附上 zip 包（Marketplace 要求 release 里除了源码包之外还有一个构建好的 zip）。
- README 提供中英文两份：`README.md` 为英文（Marketplace 面向国际用户，默认展示这份），`README.zh-CN.md` 为简体中文，两份顶部互相链接。内容保持一致：主题是什么、怎么安装、怎么自定义强调色，至少一张实际效果截图。以后改其中一份时必须同步改另一份。
- git commit 信息里禁止添加 `Co-Authored-By` 行，提交只署我自己的名字。
- 准备好提交 Marketplace 用的 `manifest.json`（`title`、`description`、`author`、`repo`、`icon`、`theme: true`、`web`、`supportsDB`、`supportsDBOnly`），放在仓库的 `marketplace/` 目录下备用。**不要替我 fork 仓库或发起 PR**，这一步我自己来。
- 许可证 MIT，在 README 里致谢参考过的项目；如果直接沿用了 obsidian-things 的色值或代码片段，按它的 MIT 许可证保留版权声明。

### 7. 完成标准

- 在 Logseq 2.0.2 里，浅色和深色模式下，以下页面都没有明显的样式破损：日志、普通页面、含各种任务状态的页面、全部页面列表、搜索、设置、右侧边栏打开时。
- 正文与背景的对比度达到 WCAG AA。
- 换一个强调色只需要改一个变量。
- 构建命令能跑通，产物能被 Logseq 作为未打包插件加载。
- 交付时附一份清单：哪些 Things 3 特征已经还原，哪些因为 CSS 限制没做到，哪些是你自行设计的。

### 8. 不做的事

- 不改 Logseq 的交互行为和快捷键。
- 不做 bullet threading（dev-theme 的那个特性）。
- 不引入网络字体和任何远程资源。
- 不为旧版 Logseq 写兼容代码。
