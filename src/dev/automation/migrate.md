---
icon: arrows-left-right
category:
  - 开发指南
---

# 从旧版设置控件迁移

旧版的设置控件继承 `TriggerSettingsControlBase<T>` 或 `ActionSettingsControlBase<T>`，每个控件需要自己绘制头部按钮、展开箭头和面板外框。新版把这些工作交给了步骤行，控件只写面板里的内容。

## 对现有插件的影响

没有实现 `ICardEditor` 的旧控件仍然可以正常使用，步骤行会把它们当作普通的行内控件显示，插件不需要为此修改。

`ClassIsland.Core` 中的类型对插件可见，因此对已有类型只增不改：不会给已有的构造函数增加可选参数，需要时会增加重载或新的特性。列表层的 `TriggerSettingsControl` 和 `ActionControl` 保留了类名和公开属性（`Triggers`、`UsePanelPicker`、`ActionSet`），插件里引用它们的代码无需修改。

## 迁移一个设置控件

1. 把基类改为 `TriggerEditorBase<T>` 或 `ActionEditorBase<T>`，并在 XAML 的根节点上写 `x:TypeArguments`。
2. 把原先在构造函数中读取 `Settings` 的初始化代码，移到 `OnSettingsAttached()` 中。
3. 删除自行构造的摘要按钮、遍历可视树查找宿主槽位的代码，以及面板外框，改为设置 `Card.Summary`、`Card.Glyph` 和 `Card.IsInvalid`。
4. 把面板内容改用 [CardKit](./cardkit.md) 中的控件，并按照[面板排版与样式](./layout.md)的顺序排列。
5. 运行[检查脚本](./tools.md)，并在示例画廊中确认显示效果。

## 示例：定时触发

定时触发是最先迁移的编辑器。迁移前，它需要自己构造摘要按钮（约 45 行），遍历可视树寻找头部槽位，找不到时显示一个回退按钮，面板外框、五组本地样式，以及模式选项卡、胶囊列表、预览卡、提示框和底栏的布局，也都写在控件里。

迁移后：

- 摘要按钮、外框和展开状态交给步骤行。控件只设置 `Card.Summary`、`Card.Glyph`、`Card.IsInvalid`，并把 `Card.IsExpanded` 转给视图模型。
- 内容改用 CardKit：回声用 `EchoBlock`，模式条用 `ModeStrip`，三处胶囊用 `ChipGroup`，预览用 `PreviewGrid` 和 `PreviewCard`，提示用 `NoticeBox`，底栏用 `CardFooter`。
- 本地样式只保留 `.part` 一组，因为逐段解释表达式是定时触发独有的，不适合放进通用控件。

界面文件的行数从 335 行减少到约 220 行，代码后置文件里与头部相关的代码全部删除。
