# 提交到 Logseq Marketplace

本目录是向 [logseq/marketplace](https://github.com/logseq/marketplace) 提交插件时要用的两个文件，平时不参与构建：

- `manifest.json`：marketplace 的包描述
- `icon.png`：与 `../assets/icon.png` 相同（256×256）；改了图标记得两处一起更新

## 步骤

1. **先发 release**。marketplace 安装时下载的是 GitHub release 里附带的 zip，不是源码：
   - 确认 `package.json` 的 `version` 与 `CHANGELOG.md` 已更新，`themes/things3.css` 已重新构建并提交（`npm run build`，CI 的 `node build.mjs --check` 会把关）
   - 打 tag 并推送：`git tag v0.1.0 && git push origin v0.1.0`
   - `.github/workflows/publish.yml` 会校验 tag 与版本一致、跑测试、打包 `logseq-things3-theme-<version>.zip` 并创建 release
   - 到 Releases 页确认 zip 已附上，下载解压后用 Load unpacked plugin 试装一次
2. **fork** `logseq/marketplace`。
3. 在 fork 里新建目录 `packages/logseq-things3-theme/`（目录名即插件 id，全小写，须与 `package.json` 的 `logseq.id` 一致），只放这两个文件：
   - `manifest.json`
   - `icon.png`
4. 提交并向 `logseq/marketplace` 的默认分支开 PR，按 PR 模板填写仓库地址并勾选清单。

## PR 模板清单逐项对照

> 以下清单按 marketplace PR 模板的内容整理（凭记忆归纳，提交时以模板实际文字为准）。

| 模板要求 | 本项目对应 |
| --- | --- |
| 插件的 GitHub 仓库地址 | https://github.com/jianjustin/logseq-things3-theme |
| 合法的 `package.json` | 根目录 `package.json`：含 `logseq.id`、`title`、`icon`、两个 `themes` 条目；`npm test` 会检查 id 与 name 一致、主题文件与图标存在 |
| 用于 GitHub release 的有效 CI 构建流程 | `.github/workflows/publish.yml`（tag `v*` 触发，产出 zip 并上传 release） |
| 一个包含构建好的 zip 包的 release | 第 1 步完成后，Releases 页的 `logseq-things3-theme-<version>.zip` |
| 清晰的 README，最好带图片或 GIF 展示；建议有英文说明 | `README.md`（英文）+ `README.zh-CN.md`；**提交前必须把 `assets/screenshots/light.png`、`dark.png` 补上**，否则 README 里是坏图 |
| LICENSE 文件 | 根目录 `LICENSE`（MIT，附 obsidian-things 的第三方许可声明） |

## manifest 字段说明

- `title` / `description` / `author` / `repo`：必填事实信息；`repo` 必须与 `package.json` 的 `repository` 指向同一仓库
- `icon`：相对本目录的文件名
- `theme: true`：纯主题包
- `web: true`：Web 版也能用（纯 CSS，无原生依赖）
- `supportsDB: true`、`supportsDBOnly: true`：只支持 DB graph
- 故意不写 `effect`：纯主题不执行任何代码，marketplace 要求非必要不开启
