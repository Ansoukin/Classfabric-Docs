---
icon: cubes
category:
  - 开发指南
---

# CardKit 控件库

CardKit 是用来搭建卡片面板内容的一组控件。它们位于 `ClassIsland.Core.Controls.Automation` 命名空间，在 XAML 中通过 `ci:` 前缀使用，样式随 `StylesBase.axaml` 一并加载，不需要额外引用。

面板中各控件的排列顺序见[面板排版与样式](./layout.md)。

## EchoBlock

位于面板第一行，用一句大字说明“按当前设置会发生什么”，下方可以附一行次要说明。

| 属性 | 说明 |
| --- | --- |
| `Headline` | 大字，18 号粗体。 |
| `Detail` | 补充说明，12 号次要色，为空时隐藏。 |
| `Level` | `Info` 或 `Error`。`Error` 时标题变为红色，字号改为 15。 |

在代码里可以用 `Echo.Set(headline, detail, level)` 一次设置。文字变化时会通知屏幕阅读器。

## InlineNote

显示在控件下方的一句提示，不含按钮。文字为空时自动隐藏。

使用 `Set(text, level)` 设置，`level` 可以是 `Info`、`Warning` 或 `Error`。`Warning` 和 `Error` 会显示警告图标和对应的颜色。

## NoticeBox

需要用户确认或知晓的提示，可以带按钮。只有一句话、不需要按钮时，请使用 `InlineNote`。

| 属性 | 说明 |
| --- | --- |
| `Text` | 说明文字。 |
| `Level` | 默认为 `Warning`（黄底），也可以是 `Info`（蓝底）或 `Error`（红底）。 |
| `Actions` | 按钮行的内容，通常是 `Spacing="6"` 的水平 `StackPanel`。为空时不占位。 |

## ModeStrip

等宽的一行选项卡，用于“几种互斥的写法”。子项的写法如下：

```xml
<ci:ModeStrip SelectedIndex="{Binding Mode}">
    <TabStripItem>
        <ci:AnimatedIconButton Glyph="{ci:FI TimerRegular}" Text="分钟"
                               Classes="display-role" IsKeepingExpanded="True"/>
    </TabStripItem>
    <!-- ... -->
</ci:ModeStrip>
```

主题、紧凑样式和等宽排布已经内置。不同模式的参数应当各自保留，切换模式时不要清空另一个模式里的输入。

## ChipGroup

自动换行的胶囊列表。控件通过反射读取条目的 `Label` 属性作为显示文字。条目是字符串时直接显示原文，条目没有 `Label` 属性时回退为 `ToString()` 的结果（例如 record 会显示成 `Chip { Value = … }`），请确保绑定的数据类型有 `Label` 属性。

```xml
<ci:ChipGroup ItemsSource="{Binding Presets}" SelectedItem="{Binding Preset}"/>
<ci:ChipGroup ItemsSource="{Binding WeekDays}"
              SelectionMode="Multiple,Toggle" Selection="{Binding DaySelection}"/>
```

单选适合放常用值，点击即设置。多选适合“星期几”这类集合。

## PreviewGrid 与 PreviewCard

用来预览“接下来会发生什么”。`PreviewGrid` 每行固定显示 3 列，没有可调整列数的属性，其中放置 `PreviewCard`。

| `PreviewCard` 属性 | 说明 |
| --- | --- |
| `Caption` | 上方小字，例如日期。 |
| `Value` | 中间大字，例如时间。 |
| `Footnote` | 下方小字，例如“5 分钟后”。 |
| `IsPrimary` | 用强调色描边，标出最近的一项。 |

```xml
<ci:PreviewGrid ItemsSource="{Binding Next}">
    <ci:PreviewGrid.ItemTemplate>
        <DataTemplate>
            <ci:PreviewCard Caption="{Binding Date}" Value="{Binding Time}"
                            Footnote="{Binding Relative}" IsPrimary="{Binding IsFirst}"/>
        </DataTemplate>
    </ci:PreviewGrid.ItemTemplate>
</ci:PreviewGrid>
```

## CardFooter

顶部带分隔线的底栏，左侧放操作，右侧放信息。

```xml
<ci:CardFooter>
    <ci:CardFooter.Leading>
        <!-- 按钮，水平 StackPanel -->
    </ci:CardFooter.Leading>
    <ci:CardFooter.Trailing>
        <!-- 表达式、复制按钮等 -->
    </ci:CardFooter.Trailing>
</ci:CardFooter>
```

## DurationBox

由数值、单位和常用值胶囊组合而成的时长输入框。`Value` 以 `BaseUnit` 为单位；输入为空或不是数字时，`Value` 为 `NaN`，输入框保持用户输入的原文。`Units` 决定可以选择的单位（`DurationUnit` 包含秒、分钟、小时），`Presets` 是常用值列表，以基准单位计。

控件本身不会截断范围，范围校验需要由编辑器完成：越界时不写回设置，并用 `InlineNote` 或 `EchoBlock` 说明原因。

## SliderBox

滑块与数字框同步显示。属性有 `Value`、`Minimum`、`Maximum` 和 `Suffix`。拖动时只更新 `Value`，不会重建控件。

## PathBox

选择文件、文件夹或保存位置的输入框。左侧的文本框可以直接输入，右侧是“浏览”按钮。对话框通过 `PlatformServices.FilePickerService` 打开，与应用中其他选取文件的位置保持一致，在需要书签的平台上同样适用。

| 属性 | 说明 |
| --- | --- |
| `Path` | 当前路径，默认双向绑定。 |
| `Kind` | `File`（默认）、`Folder` 或 `SaveFile`。 |
| `Title` | 选取对话框的标题。 |
| `Watermark` | 文本框为空时的提示文字。 |
| `BrowseText` | 浏览按钮上的文字，默认为“浏览…”。 |
| `FileTypes` | 文件类型过滤，仅 `Kind` 为 `File` 时使用，是代码属性，不能在 XAML 中绑定。 |

```xml
<ci:PathBox Kind="Folder" Title="选择目标文件夹" Watermark="目标文件夹路径"
            Path="{Binding DestinationPath}"/>
```

控件不检查路径是否存在或是否可写，这需要由编辑器完成。路径无效时，按[处理无效输入](./card-editor.md#处理无效输入)的规则处理。

## 原生控件

CardKit 只提供原生控件没有的部分。下面这些需求，请直接使用 Avalonia 和 FluentAvalonia 自带的控件，它们的外观由主题决定，不需要额外设置样式。仓库中已有大量用法，可以作为参考。

| 需求 | 使用的控件 | 要点 |
| --- | --- | --- |
| 数值 | `NumericUpDown` | 宽度取 130，用 `FormatString="0"` 控制小数位，设置 `Minimum` 和 `Maximum`。 |
| 时间 | `TimePicker` | `SelectedTime` 的类型是 `TimeSpan?`，`UseSeconds` 控制是否显示秒。最小宽度由资源 `TimePickerThemeMinWidth` 决定，需要调整时设置该资源。 |
| 日期 | `CalendarDatePicker` | 通过 `SelectedDate` 读写。 |
| 多个日期 | `MultipleDateSelector` | 位于 `ClassIsland.Core.Controls`，用于选择若干个日期。 |
| 颜色 | `ColorPicker` | `Color` 双向绑定，并设置 `AutomationProperties.Name`。 |
| 开关 | `ToggleSwitch` | 用于两种状态的开关。 |
| 几种互斥的写法 | `ModeStrip` | 2 到 5 项。 |
| 常用值 | `ChipGroup` | 点击即设置。 |
| 选项很多的单选 | `ComboBox` | 项数超过 5 个时使用。 |
| 滑块 | `SliderBox` | 带数字框，见上文。 |
| 路径 | `PathBox` | 见上文。 |

录制热键可以使用应用层的 `HotkeyRecorderControl`（位于 `ClassIsland.Controls.TriggerSettingsControls`）。它属于应用层，插件无法引用。

## 样式类名

| 类名 | 用于 | 效果 |
| --- | --- | --- |
| `StackPanel.card-stack` | 面板根节点 | 纵向间距取令牌 `CardGap`。 |
| `TextBlock.card-hint` | 次要说明 | 60% 不透明度，13 号，自动换行。 |
| `TextBlock.card-caption` | 小字标签 | 60% 不透明度，12 号。 |
| `TextBlock.card-invalid` | 错误标题 | 15 号粗体，错误色。 |
| `Separator.card` | 分隔线 | 上下各 4 的外边距。 |
