<!-- Editing one README? Update the other too: README.md (English) and README.zh-CN.md (简体中文) must stay in sync. -->

# Things3 Theme for Logseq

English | [简体中文](README.zh-CN.md)

A calm, light-and-dark theme for Logseq DB graphs, inspired by the look of Things 3: quiet greys, one blue accent, soft floating cards and rounded-square checkboxes.

> **Unofficial third-party theme, not affiliated with or endorsed by Cultured Code.**
> It is inspired by Things 3 and contains none of its code, icons or other assets.

![Things3 Light](assets/screenshots/light.png)

![Things3 Dark](assets/screenshots/dark.png)

## Requirements

- Logseq **2.0.x**
- **DB graphs only.** File-based (Markdown) graphs are not supported.

The theme is pure CSS: no JavaScript, no remote resources, no web fonts.

## Install

**From the Marketplace**

1. Open Logseq → `...` → **Plugins** → **Marketplace** → **Themes**.
2. Search for **Things3 Theme** and install it.

**From a release zip**

1. Download `logseq-things3-theme-<version>.zip` from [Releases](https://github.com/jianjustin/logseq-things3-theme/releases) and unzip it.
2. In Logseq, turn on **Settings → Advanced → Developer mode**.
3. Open **Plugins** (shortcut `t p`) → **Load unpacked plugin** and choose the unzipped folder.

**Pick the theme**

Open Logseq's theme picker (shortcut `t i`) and choose **Things3 Light** or **Things3 Dark**. Logseq remembers one theme per mode, so pick Things3 Light while in light mode and Things3 Dark while in dark mode; its own light/dark toggle (`t t`) then switches between them.

## Custom accent colour

Add this to Logseq's `custom.css` (**Settings → General → Edit custom.css**):

```css
/* Both modes */
html[data-theme][data-color] {
  --t3-accent-hsl: 152 60% 30%;
}

/* Dark mode only (optional, usually a lighter tone) */
html[data-theme="dark"][data-color] {
  --t3-accent-hsl: 152 50% 60%;
}
```

The value **must be a bare HSL triplet** (`H S% L%`, no `hsl()`, no hex). Logseq's built-in components read the accent as `hsl(var(--primary))`, and the theme sets `--primary` straight from `--t3-accent-hsl`; CSS cannot turn a hex colour back into a bare triplet. Every other accent shade (hover, soft fills, selection, focus ring, done checkboxes) is derived from this one value.

Keep the accent readable: aim for a contrast of at least 4.5:1 against the page background.

## Development

Requires Node.js 20 or newer. There are no dependencies to install.

```sh
npm run build     # concatenate src/ into themes/things3.css
npm test          # structural checks and contrast tests (node --test)
npm run package   # test, build, and zip into dist/ for a release
```

`themes/things3.css` is generated but committed, because Logseq reads the repository folder directly when the plugin is loaded unpacked. Edit `src/`, never the generated file; CI runs `node build.mjs --check` to catch a stale build.

To try changes, load the repository folder as an unpacked plugin, run `npm run build`, and reload the theme.

| File | What it holds |
| --- | --- |
| `src/tokens/light.css` | Light design tokens (`--t3-*`) on `:root` |
| `src/tokens/dark.css` | Dark design tokens under `html[data-theme="dark"]` |
| `src/root.css` | Maps `--t3-*` onto Logseq's variables (`--lx-*`, `--ls-*`, shui tokens such as `--primary`), font stack, page background, selection |
| `src/layout.css` | App shell: left sidebar, invisible header, centred page column, right sidebar |
| `src/text.css` | Page and journal titles, headings, body text, links, quotes, the floating card of the block being edited |
| `src/tasks.css` | Task status checkboxes (Backlog, Todo, Doing, In Review, Done, Canceled), faded done tasks, priorities |
| `src/refs.css` | Tags, page references, embeds, property panel, date pills, overdue dates |
| `src/popups.css` | Search and command palette, menus, popovers, tooltips, dialogs, settings, date picker, buttons and inputs |
| `src/misc.css` | Bullets and indent guides, inline code and code blocks, tables, queries, linked references, highlights, scrollbars, graph controls |
| `src/dark.css` | Dark-mode-only adjustments |

Releases: bump `version` in `package.json`, update `CHANGELOG.md`, then push a tag `v<version>`. The publish workflow builds the zip and attaches it to a GitHub release.

## Acknowledgements

- [pengx17/logseq-dev-theme](https://github.com/pengx17/logseq-dev-theme) for the project layout of a Logseq theme plugin.
- [hdansou/logseq-inkwell-theme](https://github.com/hdansou/logseq-inkwell-theme) for lessons on theming Logseq DB builds and for the build and release workflow.
- [colineckert/obsidian-things](https://github.com/colineckert/obsidian-things) for the starting point of the palette and shadows. Used under the MIT License, Copyright (c) 2020-2021 Stephan Ango (@kepano); see [LICENSE](LICENSE).

## License

[MIT](LICENSE) © 2026 jianjustin
