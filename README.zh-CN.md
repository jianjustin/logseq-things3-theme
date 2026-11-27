<!-- 改了一份 README？另一份也要同步：README.md（英文）与 README.zh-CN.md（简体中文）内容须保持一致。 -->

# Things3 Theme for Logseq

[English](README.md) | 简体中文

一款为 Logseq DB graph 设计的安静的浅色 / 深色主题，外观参考 Things 3：素净的灰阶、单一蓝色强调色、柔和的浮起卡片和圆角方形复选框。

> **非官方第三方主题，与 Cultured Code 无任何关联，也未获其认可。**
> 本主题仅在视觉上受 Things 3 启发，不包含其任何代码、图标或其他素材。

![Things3 Light](assets/screenshots/light.png)

![Things3 Dark](assets/screenshots/dark.png)

## 要求

- Logseq **2.0.x**
- **仅支持 DB graph**，不支持基于文件（Markdown）的 graph。

主题是纯 CSS：没有 JavaScript，不加载任何远程资源，不使用网络字体。

## 安装

**从 Marketplace 安装**

1. 打开 Logseq → `...` → **Plugins** → **Marketplace** → **Themes**。
2. 搜索 **Things3 Theme** 并安装。

**从 release zip 安装**

1. 在 [Releases](https://github.com/jianjustin/logseq-things3-theme/releases) 下载 `logseq-things3-theme-<version>.zip` 并解压。
2. 在 Logseq 中打开 **Settings → Advanced → Developer mode**。
3. 打开 **Plugins**（快捷键 `t p`）→ **Load unpacked plugin**，选择解压出的目录。

**选择主题**

打开 Logseq 的主题选择器（快捷键 `t i`），选择 **Things3 Light** 或 **Things3 Dark**。Logseq 会为浅色、深色模式各记住一个主题：在浅色模式下选 Things3 Light，在深色模式下选 Things3 Dark，之后用 Logseq 自带的浅色 / 深色切换（`t t`）即可在两者间切换。

## 自定义强调色

在 Logseq 的 `custom.css`（**Settings → General → Edit custom.css**）中加入：

```css
/* 浅色、深色都生效 */
html[data-theme][data-color] {
  --t3-accent-hsl: 152 60% 30%;
}

/* 仅深色（可选，通常取更亮的色调） */
html[data-theme="dark"][data-color] {
  --t3-accent-hsl: 152 50% 60%;
}
```

取值**必须是裸 HSL 三元组**（`H S% L%`，不要写 `hsl()`，也不能用 hex）。Logseq 内置组件以 `hsl(var(--primary))` 的形式读取强调色，主题直接用 `--t3-accent-hsl` 给 `--primary` 赋值；而 CSS 无法把 hex 颜色转回裸三元组。其余所有强调色变体（hover、浅色填充、选区、焦点环、已完成复选框）都由这一个值派生。

请保证强调色可读：与页面背景的对比度建议不低于 4.5:1。

## 开发

需要 Node.js 20 或更高版本，无需安装任何依赖。

```sh
npm run build     # 把 src/ 拼接成 themes/things3.css
npm test          # 结构检查与对比度测试（node --test）
npm run package   # 测试、构建，并在 dist/ 下打出发布用 zip
```

`themes/things3.css` 是生成物但需要提交入库，因为以未打包插件方式加载时 Logseq 直接读取仓库目录。只改 `src/`，不要手改生成文件；CI 会运行 `node build.mjs --check` 检查产物是否过期。

调试方法：把仓库目录作为未打包插件加载，修改后运行 `npm run build`，再重新加载主题。

| 文件 | 职责 |
| --- | --- |
| `src/tokens/light.css` | 浅色设计 token（`--t3-*`），写在 `:root` |
| `src/tokens/dark.css` | 深色设计 token，写在 `html[data-theme="dark"]` |
| `src/root.css` | 把 `--t3-*` 映射到 Logseq 变量（`--lx-*`、`--ls-*`、`--primary` 等 shui token），字体栈、页面底色、选区 |
| `src/layout.css` | 应用框架：左侧边栏、隐形顶栏、居中定宽的内容列、右侧边栏 |
| `src/text.css` | 页面与日志标题、各级标题、正文、链接、引用块、正在编辑的 block 的浮起卡片 |
| `src/tasks.css` | 任务状态复选框（Backlog、Todo、Doing、In Review、Done、Canceled）、已完成任务淡化、优先级 |
| `src/refs.css` | 标签、页面引用、嵌入、属性面板、日期胶囊、过期日期 |
| `src/popups.css` | 搜索与命令面板、菜单、popover、tooltip、对话框、设置页、日期选择器、按钮与输入框 |
| `src/misc.css` | 圆点与缩进引导线、行内代码与代码块、表格、查询、反向链接、高亮、滚动条、图谱控件 |
| `src/dark.css` | 仅深色模式需要的调整 |

发布：修改 `package.json` 的 `version`，更新 `CHANGELOG.md`，然后推送 tag `v<version>`。发布工作流会打出 zip 并附加到 GitHub release。

## 致谢

- [pengx17/logseq-dev-theme](https://github.com/pengx17/logseq-dev-theme)：Logseq 主题插件的工程组织方式。
- [hdansou/logseq-inkwell-theme](https://github.com/hdansou/logseq-inkwell-theme)：为 Logseq DB 版做主题的经验，以及构建与发布流程。
- [colineckert/obsidian-things](https://github.com/colineckert/obsidian-things)：色板与阴影的起点。依据 MIT 许可证使用，Copyright (c) 2020-2021 Stephan Ango (@kepano)，详见 [LICENSE](LICENSE)。

## 许可证

[MIT](LICENSE) © 2026 jianjustin
