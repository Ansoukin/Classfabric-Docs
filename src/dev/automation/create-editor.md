---
icon: wand-magic-sparkles
category:
  - 开发指南
---

# 创建设置控件

本文以一个“经过若干分钟后提醒”的行动为例，介绍如何编写它的设置控件。触发器的写法与此相同，只需要把基类换成 `TriggerEditorBase<T>`。

## 判断是否需要做成卡片

设置控件有两种形态。参数简单的条目，例如等待时长、音量、主题，直接显示为一行控件即可。参数较复杂的条目，则显示为“头部摘要加展开面板”的卡片，由用户点击后展开编辑。

如果您的条目满足下面五项中的两项以上，建议做成卡片：

1. 值不直观，用户看不出填写后会发生什么。
2. 需要预览或校验，用户才敢确认。
3. 有几个相互关联的参数，或者有几种互斥的写法。
4. 内容是一个列表或一段序列。
5. 填错的代价较高，例如删除文件、关机。

只满足一项或都不满足的，写成普通的行内控件就可以了。本文接下来介绍卡片的写法。

## 编写设置类

设置类保存用户填写的内容，会被序列化到存档中。如果您已经有设置类，可以跳过这一步。

```csharp title="RemindSettings.cs"
public class RemindSettings : ObservableRecipient
{
    private int _minutes = 5;

    public int Minutes
    {
        get => _minutes;
        set => SetProperty(ref _minutes, value);
    }
}
```

::: warning
设置类的属性名和默认值在发布后不应再修改，旧存档会按属性名反序列化。
:::

## 编写设置控件

设置控件需要直接继承 `ActionEditorBase<TSettings>`，其中 `TSettings` 是上一步的设置类。

```csharp title="RemindActionSettingsControl.axaml.cs" hl_lines="1 12-18"
public partial class RemindActionSettingsControl : ActionEditorBase<RemindSettings>
{
    private bool _loading;

    public RemindActionSettingsControl()
    {
        InitializeComponent();
        Minutes.ValueChanged += (_, _) => OnMinutesEdited();
    }

    // Settings 在这里才可以使用，每个设置对象只会调用一次
    protected override void OnSettingsAttached()
    {
        Card.Glyph = char.ConvertFromUtf32((int)FluentIconKind.AlertRegular);
        _loading = true;
        Minutes.Value = Settings.Minutes;
        _loading = false;
        Refresh();
    }

    private void OnMinutesEdited()
    {
        if (_loading) return;
        if (Minutes.Value is >= 1 and <= 1440)
            Settings.Minutes = (int)Minutes.Value;
        Refresh();
    }

    private void Refresh()
    {
        var ok = Minutes.Value is >= 1 and <= 1440;
        Card.IsInvalid = !ok;
        Card.Summary = ok ? $"{Settings.Minutes} 分钟后提醒" : "请填写 1 到 1440 之间的分钟数";
        Echo.Set(ok ? $"{Settings.Minutes} 分钟后提醒" : "分钟数无效");
    }
}
```

有几点需要注意：

- 在构造函数中读取 `Settings` 得到的是 `null`，初始化界面的代码应当写在 `OnSettingsAttached` 中。
- `Card.Summary` 是控件收起时显示在头部的一句话，请写用户的意图（例如“每天 08:00”），不要写表达式。
- 用户输入的值无效时，不要写回设置对象，而是设置 `Card.IsInvalid`，并在面板里说明原因。
- 图标名以图标库中实际存在的为准，可以在 `ClassIsland.Core.Icons` 中搜索。

## 编写界面

面板只需要写内容，不需要绘制外框、摘要按钮或展开箭头，这些由步骤行提供。

```xml title="RemindActionSettingsControl.axaml"
<ci:ActionEditorBase x:Class="ClassIsland.Controls.ActionSettingsControls.RemindActionSettingsControl"
                     x:TypeArguments="models:RemindSettings"
                     xmlns="https://github.com/avaloniaui"
                     xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
                     xmlns:ci="http://classisland.tech/schemas/xaml/core"
                     xmlns:models="clr-namespace:ClassIsland.Models.Actions">
    <StackPanel Classes="card-stack">
        <ci:EchoBlock x:Name="Echo"/>
        <StackPanel Orientation="Horizontal" Spacing="8">
            <TextBlock Text="经过" VerticalAlignment="Center"/>
            <NumericUpDown x:Name="Minutes" Width="130" Minimum="1" Maximum="1440" FormatString="0"/>
            <TextBlock Text="分钟后提醒" VerticalAlignment="Center"/>
        </StackPanel>
    </StackPanel>
</ci:ActionEditorBase>
```

`EchoBlock` 是 [CardKit](./cardkit.md) 中的控件，用来在面板第一行显示“按当前设置会发生什么”。面板内部各部分的排列顺序见[面板排版与样式](./layout.md)。

## 注册设置控件

注册方式与其他行动相同。在应用中，于 `App.Services.xaml.cs` 里添加：

```csharp
services.AddAction<RemindAction, RemindActionSettingsControl>();
```

在插件中，则在[插件入口类](../plugins/plugin-base.md)的 `Initialize` 方法里注册。

## 使用脚本生成骨架

仓库中提供了生成脚本，可以一次生成上面的两个文件。在仓库根目录运行：

```bash
python tools/automation/new-editor.py action RemindActionSettingsControl RemindSettings
```

触发器把 `action` 换成 `trigger` 即可。生成的文件里带有 `TODO` 标记，填写后就是完整的设置控件。已存在的同名文件不会被覆盖。

完成之后，请运行[检查工具](./tools.md)，并在示例画廊里查看显示效果。
