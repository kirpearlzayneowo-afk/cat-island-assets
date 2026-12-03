# 动森风格对话 UI 素材 · v1

根据用户提供的 9 张 dorara 小红书参考图，整理的网页用 SVG / CSS 风格重建。宽奶油气泡、16 色空白姓名牌、两款黄色选项背景均由代码重新绘制，文字独立留在 HTML 中。

**参考作者：dorara；小红书号：942746568。原图注明“仅交流分享，禁止商用！！”。本整理保留非商用交流分享范围。公开存放不等于可商用，也不构成对原参考、字体或游戏知识产权的开放授权。** 原帖链接未提供，未猜测补写。游戏风格关联《集合啦！动物森友会》/ Nintendo；不主张官方关系或背书。

## 文件

| 内容 | 路径 |
| --- | --- |
| 单文件本地交互预览 | `preview.html` |
| 桌面总览 / 手机预览 | `overview.png` / `preview-mobile.png` |
| 22 个透明 SVG 及对应 PNG | `assets/svg/` / `assets/png/` |
| 16 款空白对话框 | `assets/svg/dialogue-*.svg` |
| 气泡 / 姓名牌蒙版 | `bubble-base.svg` / `nameplate-base.svg`（均位于 assets/svg） |
| 两种选项背景 / 高亮 / 指针 | `option-short.svg` / `option-wide.svg` / `option-highlight.svg` / `pointer.svg`（均位于 assets/svg） |
| 颜色与取样证据 | `palette.json`、`palette.svg`、`palette.png` |
| 颜色变量 / 可变文本组件 | `tokens.css` / `components.css` |
| 字体描述、来源与文件索引 | `FONT-NOTES.md` / `sources.json` / `manifest.json` |

预览页完全内联，不请求外网。直接打开即可；它不依赖外部 CSS 文件。实际项目中应将 `tokens.css`、`components.css` 与 `assets/` 按现有相对目录一起放入站点，通过本地开发服务器或网站提供。部分浏览器的 file:// 安全策略会限制**外置** SVG mask，单文件预览不受该限制。

## 网页使用

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">

<article class="ac-dialogue ac-dialogue--mint">
  <span class="ac-dialogue__name">岛民</span>
  <p>今天也来收集一点喜欢的颜色吧。</p>
  <p>把<span class="ac-dialogue__item">物品</span>和
     <span class="ac-dialogue__person">人名</span>留在可编辑的文字里。</p>
</article>

<div class="ac-options" role="group" aria-label="选一个回答">
  <button class="ac-option" type="button" aria-pressed="true">带我逛逛</button>
  <button class="ac-option" type="button" aria-pressed="false">再待一会</button>
</div>
```

`ac-dialogue--mint` 可换成 palette.json 中 16 个颜色 ID。自定义颜色可用行内样式 `--ac-name-color: #51CEB0; --ac-name-ink: #3F3D31;`。姓名牌会随文字伸展，正文会随容器宽度换行并随段落增高。选项宽版加入 `ac-options--wide`。选中状态由应用更新 `aria-pressed`，预览页附有最简演示脚本；完整应用可按自己的交互语义改为单选组或菜单。

空白 SVG / PNG 适合设计软件叠字；网页中优先使用组件，避免将文字烤进图片。PNG 按 SVG 原尺寸导出，非高清截图放大。所有空白资产外部透明，奶油色为气泡内部填充。姓名牌蒙版为白色路径，背景仍透明；它不是白底贴图。

## 色卡与取样

16 色顺序：图 4 的炭黑；图 5–9 按从上到下各三色。每个样本取姓名牌中心 21 × 21 像素的逐通道中位数。坐标原点为 JPEG 左上角，索引从 0 开始。色名为本次整理命名；完整来源编号、坐标、样本数量、通道范围见 palette.json。JPEG 压缩和截图处理会影响结果，这些值是近似截图色，不是官方设计 token。

1. 炭黑 / charcoal — #3F3D31 — ref-4 (175, 960)
2. 浅米灰 / ash-beige — #CFC9B9 — ref-5 (175, 137)
3. 湖蓝 / blue — #378CDD — ref-5 (175, 516)
4. 雾蓝 / blue-gray — #9EBCC7 — ref-5 (175, 895)
5. 草绿 / green — #359950 — ref-6 (175, 137)
6. 薄荷绿 / mint — #51CEB0 — ref-6 (175, 516)
7. 珊瑚红 / coral-red — #F44E4E — ref-6 (175, 895)
8. 橘色 / orange — #FE854C — ref-7 (175, 137)
9. 浅紫粉 / lavender-pink — #DE99D2 — ref-7 (175, 516)
10. 樱粉 / pink — #FF9FB0 — ref-7 (175, 895)
11. 柠黄 / yellow — #F1CE32 — ref-8 (175, 137)
12. 黄灰 / khaki — #D1C980 — ref-8 (175, 516)
13. 暖灰 / gray — #94908F — ref-8 (175, 895)
14. 深棕 / brown — #593A35 — ref-9 (175, 137)
15. 酒红 / burgundy — #804041 — ref-9 (175, 516)
16. 赭红 / rust — #BE5331 — ref-9 (175, 895)

气泡 `#FFFAE6`、选项 `#FEED9F`、高亮 `#FFC80C`；正文 `#786141`。参考图里的物品青、人名绿、人名橙另外保留为取样 token；示例组件默认使用单独的较深强调色，提高浅底文字的可读性。姓名牌每色配置深色或白色字色；实际小字号使用前仍应按产品字号和背景检查。

## 字体与来源边界

FONT-NOTES.md 逐项记录原作者在图 2 与图 3 中的字体描述。具体版本与授权未经核实，本包不分发字体文件，预览只用系统 fallback。原始参考 JPEG、白色画布、水印、游戏 Logo、人物和咖啡馆照片均未打包。PNG 均从我们写的 SVG 渲染，未对原图去水印、抠图或 AI 重绘。

## 验证与已知限制

- 16 款对话框 + 基础气泡 + 姓名牌蒙版 + 2 款选项 + 高亮 + 通用指针，共 22 组透明 SVG / PNG。
- SVG 不包含外部图片、字体文件或文本节点；PNG 已核对外部透明与中心填色。完整文件哈希见 manifest.json。
- 预览按桌面与手机尺寸渲染，并检查色卡切换、编辑、换行与选项切换。结果见 verification.json。
- 轮廓为人工视觉重建，接近参考中的有机形状，不是原图精确抠图，也不保证与游戏原始 UI 一致。
- CSS mask 在现代浏览器可用，含 -webkit- 前缀；未做旧浏览器兼容承诺。不同设备的系统字体会产生不同字形。

版本日期：2026-12-03。
