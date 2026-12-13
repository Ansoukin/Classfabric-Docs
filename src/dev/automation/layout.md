---
icon: table-columns
category:
  - 开发指南
---

# 面板排版与样式

卡片展开后显示的面板，内部的排列顺序是固定的，间距、颜色和字号也都有统一的取值。遵守这些约定，不同的触发器和行动在外观上才会保持一致。

## 排列顺序

面板中的内容按下面的顺序从上到下排列，没有的部分直接跳过：

```plaintext
1  回声      EchoBlock
2  模式条    ModeStrip            只有几种互斥写法时才有
3  参数      参数行               文字、控件、文字，水平间距 8
4  常用值    ChipGroup
5  提示      InlineNote 或 NoticeBox
6  预览      PreviewGrid          最多 3 张
7  底栏      CardFooter
```

可以参考 `ClassIsland/Controls/Automation/Gallery/CardEditorRecipe.axaml`，这是一个完整的示例，新建编辑器时可以复制后删减。

## 参数行

参数行由说明文字和输入控件组成，水平间距为 8，文字垂直居中，数字框的宽度使用 130。

```xml
<StackPanel Orientation="Horizontal" Spacing="8">
    <TextBlock Text="每" VerticalAlignment="Center"/>
    <NumericUpDown Width="130" Minimum="1" Maximum="59" FormatString="0"/>
    <TextBlock Text="分钟触发一次" VerticalAlignment="Center"/>
</StackPanel>
```

一行放不下时，可以改为纵向堆叠。

## 设计令牌

令牌定义在 `AutomationStyles.axaml` 的 `Styles.Resources` 中，使用 `DynamicResource` 引用。请不要把数值直接写在编辑器里，需要调整时修改令牌，所有卡片就会一起变化。

| 键 | 值 | 用于 |
| --- | --- | --- |
| `CardGap` | 8 | 面板内组件的纵向间距 |
| `CardPadding` | 12 | 面板外框的内边距 |
| `CardCornerRadius` | 4 | 面板外框和预览卡的圆角 |
| `CardHintFontSize` | 13 | 次要说明 |
| `CardCaptionFontSize` | 12 | 小字标签 |

组件之间使用 `card-stack`（间距 8）。同一行里的控件使用 `Spacing="8"`，按钮之间使用 `Spacing="4"` 或 `6`。

## 颜色

颜色只使用主题资源，这样在深色、浅色和高对比度主题下才能正常显示。请不要在编辑器里写 `#5B9DFF` 这类十六进制颜色。

| 用途 | 资源 |
| --- | --- |
| 面板底色 | `ComboBoxBackground` |
| 面板描边 | `ComboBoxBorderBrush` |
| 强调文字、可点击的摘要 | `AccentTextFillColorPrimaryBrush` |
| 强调描边 | `AccentFillColorDefaultBrush` |
| 错误文字、错误描边 | `SystemFillColorCriticalBrush` |
| 错误底色 | `SystemFillColorCriticalBackgroundBrush` |
| 警告底色 | `InfoBarWarningSeverityBackgroundBrush` |
| 说明底色 | `InfoBarInformationalSeverityBackgroundBrush` |
| 次要文字 | `TextFillColorSecondaryBrush`，或设置 `Opacity="0.6"` |

## 字号与图标

| 用途 | 字号 |
| --- | --- |
| 回声标题 | 18 粗体（错误状态为 15） |
| 预览大字 | 16 粗体 |
| 次要说明 | 13 |
| 小字标签、预览小字 | 12 |
| 正文 | 默认 |

图标可以使用 `{ci:FI 图标名}` 或 `FluentIconKind`。头部图标通过 `Card.Glyph` 设置，只需要设置一次，不会随状态变化。

## 本地化与无障碍

新增的界面文字请放入资源文件，不要硬编码在代码里。

为了让屏幕阅读器和键盘用户可以正常使用，还需要注意：

- `EchoBlock` 与 `InlineNote` 的文字变化会通知屏幕阅读器，无需额外处理。
- `NumericUpDown` 旁边的文字标签不会自动成为它的名称，需要时请设置 `AutomationProperties.Name`。
- 不要只用颜色表示“无效”，请同时给出文字说明。
- 摘要按钮是普通按钮，可以用 Tab 聚焦，用空格和回车展开。自定义控件需要保证 Tab 顺序与视觉顺序一致。
- 窗口缩到约 420 像素宽时，面板不应出现横向滚动条。
