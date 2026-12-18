---
name: "永夜列车「无尽号」"
description: "第一人称像素解谜游戏的车厢、物件与乘务界面。"
colors:
  gold: "#f5d493"
  brass: "#e9c181"
  brass-lit: "#ffdb97"
  brass-ink: "#291907"
  jade: "#a2e2c6"
  paper: "#f2cf93"
  paper-ink: "#402516"
  ink: "#0c1220"
  line: "#a37e4c"
  snow: "#fff5de"
  pale: "#ffeac1"
  dim: "#c6b695"
  soft: "#c9d1d5"
  copy: "#ece9e0"
typography:
  display:
    fontFamily: "\"Train Serif\", \"Noto Serif CJK SC\", \"STZhongsong\", \"Songti SC\", \"SimSun\", serif"
    fontSize: "clamp(24px,2.05vw,40px)"
    fontWeight: 720
    lineHeight: 1.23
    letterSpacing: ".15em"
  headline:
    fontFamily: "\"Train Serif\", \"Noto Serif CJK SC\", \"STZhongsong\", \"Songti SC\", \"SimSun\", serif"
    fontSize: "clamp(26px,2.22vw,38px)"
    fontWeight: 650
    lineHeight: 1.34
    letterSpacing: ".095em"
  title:
    fontFamily: "\"Train Serif\", \"Noto Serif CJK SC\", \"STZhongsong\", \"Songti SC\", \"SimSun\", serif"
    fontSize: "clamp(18px,1.56vw,31px)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: ".13em"
  narration:
    fontFamily: "\"Train Serif\", \"Noto Serif CJK SC\", \"STZhongsong\", \"Songti SC\", \"SimSun\", serif"
    fontSize: "clamp(18px,1.46vw,28px)"
    fontWeight: 550
    lineHeight: 1.5
    letterSpacing: ".105em"
  body:
    fontFamily: "\"Noto Sans SC\", \"Microsoft YaHei\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "clamp(15px,1.12vw,18px)"
    fontWeight: 400
    lineHeight: 1.9
    letterSpacing: ".045em"
  label:
    fontFamily: "\"Train Serif\", \"Noto Serif CJK SC\", \"STZhongsong\", \"Songti SC\", \"SimSun\", serif"
    fontSize: "clamp(14px,1.08vw,20px)"
    fontWeight: 550
    lineHeight: 1.32
    letterSpacing: ".13em"
  hint:
    fontFamily: "\"Noto Sans SC\", \"Microsoft YaHei\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "clamp(13px,1vw,19px)"
    fontWeight: 450
    lineHeight: 1.5
    letterSpacing: ".095em"
  action:
    fontFamily: "\"Noto Sans SC\", \"Microsoft YaHei\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 550
    lineHeight: 1.25
    letterSpacing: ".08em"
  action-main:
    fontFamily: "\"Noto Sans SC\", \"Microsoft YaHei\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: ".08em"
  time:
    fontFamily: "\"Train Serif\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(19px,1.44vw,30px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: ".07em"
rounded:
  paper: "2px"
  switch: "11px"
  round: "50%"
spacing:
  frame: "8px"
  edge: "clamp(23px,3vw,54px)"
  section-gap: "clamp(18px,2.8vw,43px)"
  pad: "clamp(24px,3.45vw,75px)"
components:
  button-primary:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.brass-ink}"
    typography: "{typography.action-main}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.brass-lit}"
  button-outline:
    textColor: "{colors.gold}"
    typography: "{typography.action}"
    padding: "12px 24px"
  button-plain:
    textColor: "{colors.gold}"
    typography: "{typography.action}"
  button-plain-hover:
    textColor: "{colors.snow}"
  button-round:
    textColor: "{colors.pale}"
    rounded: "{rounded.round}"
    size: "clamp(40px,3.03vw,56px)"
  button-tool:
    textColor: "{colors.pale}"
    typography: "{typography.label}"
  station:
    textColor: "{colors.snow}"
    typography: "{typography.title}"
    padding: "3px 15px"
  station-hover:
    textColor: "{colors.gold}"
  locator:
    size: "clamp(23px,1.87vw,38px)"
    rounded: "{rounded.round}"
  locator-target:
    size: "clamp(32px,2.39vw,48px)"
  ticket-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
    padding: "3cqw"
    rounded: "{rounded.paper}"
    width: "100%"
  drum:
    width: "75px"
    padding: "0 5px"
  switch-track:
    width: "38px"
    height: "21px"
    rounded: "{rounded.switch}"
    padding: "3px"
  panel:
    padding: "{spacing.frame}"
    textColor: "{colors.snow}"
---

# 永夜列车「无尽号」界面设计

## Overview

**设计主题「灯下的夜班列车」**

车窗外的风景向后退，车厢里的实物留在玩家手边。先看清灯下的纸票、桌面的茶杯和门边的检票器，再从物件附近的亮点找到可以调查的地方。

窗外的颜色随气候变化。车内始终用黄铜细线标明位置，用宋体写下眼前的见闻。打开手记或拿起车票时，窗外的景色停下来，纸面上的号码与文字成为视线的落点。

**视觉特征**

- 像素布景分层移动，界面文字和图标保持清晰。
- 菱形标车厢位置，圆环里的四角星标可调查的实物。
- 物件近看保留票孔、印章、刻度和字样，玩家能直接核对。

## Colors

### 主色

黄铜金用于图标、线索和引导。主要操作用铜牌底色配深棕刻字，悬停时换成亮铜色。暗铜线连接站点，也用于次要分隔。

### 状态与实物

**黄铜与玉绿。** 黄铜色提示玩家可以做什么，浅玉绿配合勾号确认记录已经写入。

旧票纸和票面棕墨用于车票、托运单与行李牌。纸张上的斜纹、弯折处的亮带和朱红印记随实物缩放。

### 中性色

墨蓝衬托标记和状态消息。雪白用于车厢名与旁白，暖象牙白用于车名、标题和工具。近看说明用纸白，补充说明用雾灰，物件出处和重访状态用浅褐灰。

## Typography

本地可变宋体 Train Serif 负责车名、车厢名、物件标题和旁白。说明与操作使用中文黑体，优先 Noto Sans SC，其次为微软雅黑、苹方及系统无衬线字体。时间和票号优先使用 Train Serif，数字按等宽排列。

**旁白与指引。** 宋体描述眼前发生的事，下面的黑体短句给出一个可执行的动作。

主车名字距略宽于车厢名和工具名称。正文用较松的行距容纳中文标点，短按钮用紧凑行高。票面字号随实物容器宽度变化，车号、座号比单位字大。

## Layout

- **车厢。** 布景以同一张画布（768 × 448）定位窗外远景、近景和车内物件。画面占满视口高度，超宽屏将游戏区域居中，宽度上限为视口高度的 2.02 倍。周边控件让开屏幕安全区。
- **方向与工具。** 顶部中间显示当前位置，左右边缘中段用于换厢。底部两组工具之间保留旁白和指引。仅实际按钮响应点击，让周围的物件仍可调查。
- **窄屏。** 画面超出可视宽度时，拖动布景或点按下方轨道标记定位实物。横向移动超过 6 像素后按拖动处理，松手不调查。窄屏竖向布局将车厢名移到车名下方，把旁白移到工具上方。键盘焦点移到画外物件时，视野跟随物件。
- **浮层。** 提示与设置、手记与行囊、普通近看、失物柜、车厢图依次采用不同宽度上限（518、710、860、932、1100 像素）。关闭按钮留在右上方，长文在框内滚动。
- **重排。** 车厢图按车号顺序排六列，宽度不超过 940 像素时改为三列，不超过 690 像素时改为两列。近看时实物在左、说明在右，后一个断点改为上下排列。低矮横屏（高度不超过 530 像素）恢复左右两栏和六列车厢图。

## Elevation & Depth

布景由远到近绘制，关闭画布平滑。列车经过窗外近景，车内桌椅保持稳定。边缘渐暗，文字用两层暗影压住背景亮部。发光范围最大的调查点对应当前引导目标。

**近看实物。** 压暗并虚化车厢，阴影沿实物轮廓落下，纸面和刻度保持清楚。

打开浮层时暂停布景，遮罩使用轻度模糊（5 像素）。换厢时画面由暗转亮，近看面板从下方轻微上移。游戏内的“减少动态效果”会停用场景动态、过渡和光圈动画。

## Shapes

面板外沿是一圈细铜线，向内再收一道淡线，上角嵌小菱形。操作按钮用直角，主按钮有内描边。圆形用于声音、设置、关闭按钮和调查光环。车票只有轻微圆角，主票与副券用虚线隔开，打孔露出深色。

## Components

- **车厢定位。** 点车厢名可打开车厢图。细轨上空心菱形表示未到访，暗金实心表示已到访，当前车厢的菱形更大、更亮。横向平移轨道单独显示画面范围和物件位置。
- **调查点。** 点击物件或其标记都可近看。悬停或键盘聚焦时放大星标、显示名称，靠近顶部的名称放到标记下方。已看过的标记缩小、变暗并停止扩散，名称旁出现勾号。
- **车票。** 主票与副券按宽度分栏（79% 和 21%）。票面向左倾斜（6°），在近看、行囊和检票器里保留同一版式与编号。
- **操作按钮。** 实色按钮用于“继续调查”等主要动作，描边按钮用于并列选择或返回，文字按钮用于跳转或追加提示。按下时略微变暗，禁用时降低不透明度。键盘聚焦通常显示外移的浅色轮廓。
- **检票器。** 两个独立转轮分别输入十位与个位。亮框标明当前位。可按数字键、点箭头或点转轮数字，输错时在轮下原位显示核对提示。
- **手记与行囊。** 手记条目以车号开头，行囊条目以实物缩略图开头。重新打开记录时，返回按钮指向原列表。弹窗打开时焦点落在标题，退出后尽可能回到原控件。

## Do's and Don'ts

### 应当

- 让物件和它的调查范围一起移动，用窄屏拖动与键盘逐项核对。
- 让已查看的物件仍可重读，关闭闪光后保留悬停和焦点反馈。
- 用“所在车厢”“查看权限”等文字说明地图状态，配合亮边或锁形图标。

### 避免

- 不要把点击范围缩到发光的小星上。
- 不要给像素布景套用图片平滑，也不要让说明文字跟着像素化。
- 不要把车号和座号的区别只写在提示里，票面上要保留“车”和“座”。
