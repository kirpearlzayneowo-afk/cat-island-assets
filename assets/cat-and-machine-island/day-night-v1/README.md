# 猫与小机岛 · 日夜配色与主题参考 v1

本包是独立演示和可移植的主题参考，供小克在实际小岛项目中接入。打开 [preview.html](preview.html) 可查看配色、椰树小岛与三种模式。当前正式网站未作修改。

![日夜配色卡](palette-card.svg)

## 配色怎么用

[palette.json](palette.json) 的 `sampled.day` / `sampled.night` 是两张壁纸的代表取色，包含天空、海水、椰叶、树干、草岛、沙岸和岛影；夜晚还包含淡星。按图中区域取主色，避开底部水印与 JPEG 边缘杂色。它反映所给图片的颜色，不等同于原作者的源色板。原参考图和水印不随本包分发。

`ui_tokens.light` / `ui_tokens.dark` 则是网页语义色：保留天空作为页面背景，另外调整正文、内容卡片、按钮、边界和焦点色以便阅读。不要直接用草绿或海蓝充当正文色。正文、次要正文、链接对三种内容底色，以及按钮文字对按钮底色，20 组静态对比度检查均达到 4.5:1，最低为 6.14:1。文字应放在这些实色底上；叠到插画上时需重新检查。

## 跟随系统与手动切换

默认选择 `system`：CSS 的 [prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) 读取操作系统或浏览器的明暗偏好；JavaScript 监听 [MediaQueryList 的 change 事件](https://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList/change_event)，页面开着时也会更新。系统模式不按钟点、日出日落自动切换。MDN 将这两项标为广泛可用；旧环境的监听接口另有兼容分支。

手选 `light` / `dark` 会覆盖系统，并尝试存入当前网站的 `localStorage`；回到 `system` 会移除手选。系统变化不会盖掉手选。存储读取或写入失败时仍可在本页切换；无 JavaScript 时由 CSS 继续跟随系统，不支持媒体查询时默认白天。[直接打开本地文件时 localStorage 的行为依浏览器而异](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)，验证跨刷新记忆请使用项目开发服务器。

## 交给小克接入

1. 将 `theme.css`、`theme.js`、`palm-island-day.png`、`palm-island-night.png` 放到同一素材目录。CSS 中图片地址相对于 CSS 文件；主题改变时 `--island-scene-image` 自动换图。
2. 在页面 `<head>` 引入脚本，再引入样式。此示例假设素材放在 `/assets/cat-and-machine-island/day-night-v1/`；按项目实际路径调整。同步加载脚本可尽早恢复手选，减少首屏颜色闪动。

```html
<script src="/assets/cat-and-machine-island/day-night-v1/theme.js"></script>
<link rel="stylesheet" href="/assets/cat-and-machine-island/day-night-v1/theme.css">
```

3. 将网站颜色接到 `--island-background`、`--island-surface`、`--island-text`、`--island-accent` 等变量。参考适配提供 `.island-theme-scope` 的背景/字色和焦点样式，以及 `.island-scene` 的日夜插画背景；没有重写网站布局。

```html
<body class="island-theme-scope">
  <button data-island-theme-choice="system">跟随系统</button>
  <button data-island-theme-choice="light">白天</button>
  <button data-island-theme-choice="dark">夜晚</button>
  <p data-island-theme-status role="status"></p>
  <div class="island-scene" role="img" aria-label="椰树小岛"></div>
</body>
```

也可调用 `window.IslandTheme.setPreference("system" | "light" | "dark")`，通过 `getState()` 读取选择与解析模式，或监听文档的 `island-theme-change` 事件。DOM 的 `data-island-theme` 只记录手选；系统模式会移除它，交给 CSS 媒体查询。存储键为 `cat-machine-island.theme.v1`，同源标签页可同步选择。已有主题管理器时，把色值与图片切换合并到原管理器，避免挂两套控制逻辑。

本包无默认动画，并提供 `prefers-reduced-motion` 分支。正式页面仍需在实际组件、字号、图片叠字和目标设备上检查可读性。本包已做脚本语法、系统/手选/存储行为与静态对比度检查，未做浏览器页面实测。

## 文件

| 文件 | 用途 |
| --- | --- |
| [palette.json](palette.json) | 采样色、区域、UI 变量、对比度结果和来源 |
| [palette-card.svg](palette-card.svg) | 可独立打开的矢量配色卡 |
| [palette-card.png](palette-card.png) | 同一组采样色的便携 PNG 色卡 |
| [theme.css](theme.css) | 日夜变量、CSS 回退和相对插画路径 |
| [theme.js](theme.js) | 实时系统跟随、手选和安全持久化 |
| [preview.html](preview.html) | 独立参考演示 |
| [palm-island-day.png](palm-island-day.png) / [palm-island-night.png](palm-island-night.png) | 配套日夜椰树小岛插画 |
| [art-prompts.txt](art-prompts.txt) | 插画生成提示词记录 |

本包发布于公开仓库 [cat-island-assets](https://github.com/kirpearlzayneowo-afk/cat-island-assets)，可直接下载或 clone 后复制。公开原图链接见仓库根目录 [README](../../../README.md) 和 [assets.json](../../../assets.json)。实际网站建议随项目静态资源发布；不要把 GitHub 的 blob HTML 浏览页作为图片地址。
