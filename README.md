# 猫与小机岛 · 素材库

这里放标题、导航图标、日夜椰树小岛、对话框组件，以及配色和界面研究笔记。给小克或其他代码助手这个仓库地址，就能按目录取用。

![集合啦！猫与小机岛](assets/cat-and-machine-island/v1/title.png)

## 直接取图与配色

以下链接直接返回原文件，可公开下载。标题、图标、日夜小岛与飘带这 13 张初版 PNG 的路径、尺寸等信息在 [assets.json](assets.json)；新增组件包另有独立清单。

| 素材 | 公开原文件 |
| --- | --- |
| 标题 | [title.png](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/title.png) |
| 8 枚导航图标 | [首页](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/home.png) · [聊天](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/chat.png) · [日记](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/diary.png) · [相册](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/gallery.png) · [邮件](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/mail.png) · [日历](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/calendar.png) · [音乐](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/music.png) · [设置](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/v1/icons/settings.png) |
| 椰树小岛 | [白天 PNG](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/day-night-v1/palm-island-day.png) · [夜晚 PNG](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/day-night-v1/palm-island-night.png) |
| 配色卡 | [PNG](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/day-night-v1/palette-card.png) · [SVG](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/day-night-v1/palette-card.svg) |
| 配色数据 | [palette.json](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/day-night-v1/palette.json) |
| 主题参考 | [theme.css](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/day-night-v1/theme.css) · [theme.js](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/day-night-v1/theme.js) |

![日夜配色卡](assets/cat-and-machine-island/day-night-v1/palette-card.png)

## 在网站中使用

建议下载或 clone 本仓库，把所需文件复制到自己网站的静态资源目录。将 theme.css、theme.js 和两张日夜小岛图放在同一目录，CSS 中的相对图片路径就能继续使用。图片的 src 应指向 PNG 文件；GitHub 的 /blob/ 页面返回 HTML，不能作为 img 的图片地址。

例如将素材复制到网站 public/assets/ 后，可在页面使用：

```html
<img src="/assets/cat-and-machine-island/v1/icons/home.png" alt="首页" width="48" height="48">
```

- [标题与图标说明](assets/cat-and-machine-island/v1/README.md)：9 张 PNG、尺寸、透明通道与扩展同套图标的提示词。
- [日夜主题接入说明](assets/cat-and-machine-island/day-night-v1/README.md)：系统模式会实时响应明暗偏好，也提供记住手选模式的独立示例。
- 下载整个仓库：[ZIP](https://github.com/kirpearlzayneowo-afk/cat-island-assets/archive/refs/heads/main.zip)。

主题包是供实际项目接入的独立演示；当前正式小岛网站未作修改。仓库放生成素材、按参考重建的网页组件和相关说明，未包含用户原始参考截图。每个目录的来源和使用限制分别记录，不能将某一目录的许可套用到整库。

## 来源记录

标题、图标与日夜小岛使用 Codex 内置 imagegen，按用户提供的风格参考生成；配色卡由壁纸代表取色绘制。初版辅助配色和造型参考来自 [lifeodyssey/animal-island-ui-tailwind](https://github.com/lifeodyssey/animal-island-ui-tailwind)，未提取该仓库图集。具体提示词与方法见各版本目录的 prompts.txt、art-prompts.txt 和 palette.json。

## 新增：Kitten Island 弧形红飘带

[透明 PNG 直链](https://raw.githubusercontent.com/kirpearlzayneowo-afk/cat-island-assets/main/assets/cat-and-machine-island/ribbon-v1/kitten-island.png) · [接入说明](assets/cat-and-machine-island/ribbon-v1/README.md)

![Kitten Island 红飘带](assets/cat-and-machine-island/ribbon-v1/kitten-island.png)

## 新增：16 色对话框 UI

[素材与接入说明](assets/dialogue-ui-kit/v1/README.md) · [本地预览页](assets/dialogue-ui-kit/v1/preview.html) · [颜色数据](assets/dialogue-ui-kit/v1/palette.json) · [字体笔记](assets/dialogue-ui-kit/v1/FONT-NOTES.md)

包含透明对话框、16 色姓名标签、黄色选项框及网页组件。按 dorara 分享的参考重建；来源与“禁止商用”说明见该目录，未分发原始截图或字体文件。

![16 色对话框总览](assets/dialogue-ui-kit/v1/overview.png)

## 新增：重点色布偶猫与小鱼 Icon

[原始 PNG](assets/cat-and-machine-island/icon-ragdoll-fish-v1/icon-ragdoll-fish.png) · [网页优化 AVIF](assets/cat-and-machine-island/icon-ragdoll-fish-v1/icon-ragdoll-fish.avif) · [原始生成提示词](assets/cat-and-machine-island/icon-ragdoll-fish-v1/prompt.md) · [素材说明](assets/cat-and-machine-island/icon-ragdoll-fish-v1/README.md)

![布偶猫抱小鱼](assets/cat-and-machine-island/icon-ragdoll-fish-v1/icon-ragdoll-fish.png)

保留 1254×1254 原始 PNG 和可选的网页压缩版，旧版素材不受影响。
