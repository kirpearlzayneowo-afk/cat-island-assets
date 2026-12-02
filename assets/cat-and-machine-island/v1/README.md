# 集合啦！猫与小机岛 · v1

标题 PNG 与 8 枚配套图标，可用于小岛网站的导航和页面装饰。文件路径均以本目录为基准；程序可读取 [manifest.json](manifest.json) 获取尺寸、字节数和 SHA-256。

![集合啦！猫与小机岛](title.png)

| 首页 | 聊天 | 日记 | 相册 |
| --- | --- | --- | --- |
| ![首页](icons/home.png) | ![聊天](icons/chat.png) | ![日记](icons/diary.png) | ![相册](icons/gallery.png) |
| `icons/home.png` | `icons/chat.png` | `icons/diary.png` | `icons/gallery.png` |

| 邮件 | 日历 | 音乐 | 设置 |
| --- | --- | --- | --- |
| ![邮件](icons/mail.png) | ![日历](icons/calendar.png) | ![音乐](icons/music.png) | ![设置](icons/settings.png) |
| `icons/mail.png` | `icons/calendar.png` | `icons/music.png` | `icons/settings.png` |

标题尺寸为 1752 × 897；图标均为 1254 × 1254。请保留纵横比，通过 CSS 控制显示尺寸。图标保留实色圆角底块，透明区域在底块之外；标题外缘同样带透明通道。原图有轻微 alpha 残留，部分底块像素接近不透明，未做二次透明度清理、缩放或压缩。

可打开 [preview.html](preview.html) 检查整套效果、不同底色，以及 32px / 48px 显示效果。[prompts.txt](prompts.txt) 记录各图生成提示词；扩展同套图标时可使用 `icons/home.png` 作为样式参考。

## 在项目中使用

素材发布于公开仓库 [cat-island-assets](https://github.com/kirpearlzayneowo-afk/cat-island-assets)，可直接下载或 clone 后复制本目录。公开原图链接见仓库根目录 [README](../../../README.md) 和 [assets.json](../../../assets.json)。实际网站建议将素材随项目静态资源一起发布；图片地址应指向 PNG 文件，GitHub 的 blob 页面是 HTML 浏览页。

例如，将本目录放在站点的 `public/assets/cat-and-machine-island/v1/` 后：

```html
<img src="/assets/cat-and-machine-island/v1/title.png"
     alt="集合啦！猫与小机岛" style="width: min(100%, 560px); height: auto;">
<img src="/assets/cat-and-machine-island/v1/icons/home.png"
     alt="首页" width="48" height="48">
```

## 来源记录

2026-12-03 使用 Codex 内置 imagegen，按用户提供的标题与手机图标风格参考重新生成。辅助配色和造型参考来自 [lifeodyssey/animal-island-ui-tailwind](https://github.com/lifeodyssey/animal-island-ui-tailwind)，另见该仓库的[图标提示词记录](https://github.com/lifeodyssey/animal-island-ui-tailwind/blob/main/docs/artwork/phone-icons-prompt.txt)。本套 PNG 未从该仓库图集中提取。用户参考截图不包含在本目录中。
