---
icon: wrench
category:
  - 开发指南
---

# 自定义面板与头部

[CardKit](./cardkit.md) 覆盖了大多数场景。如果您的条目需要不同的头部或容器，可以按照本文的方式逐级自定义。级别越高，需要自己负责的部分越多，因此请先确认 CardKit 中确实没有合适的控件。如果多个编辑器都需要同一个控件，更好的做法是把它补充到 CardKit 中。

## 四个级别

| 级别 | 做法 | 步骤行仍会提供 | 需要自行负责 |
| --- | --- | --- | --- |
| 1 | 使用 CardKit，自行调整组合方式 | 头部、折叠、外框、失败提示、读屏名称 | 数据校验 |
| 2 | 继承 `…EditorBase`，使用 `Card.HeaderContent` 和 `Card.Frameless` | 头部框架、折叠、失败提示 | 头部内容、容器样式、数据校验 |
| 3 | 不实现 `ICardEditor`，作为普通行内控件 | 行的结构、类型下拉、删除按钮 | 全部内容，包括状态和失败处理 |
| 4 | 继承 `AutomationStepRow`，或在应用里覆盖它的模板 | 契约和列表 | 头部结构、折叠、无障碍 |

## 第 2 级：自定义头部和容器

下面的例子使用 `Card.HeaderContent` 在头部放置自定义内容，并通过 `Card.Frameless` 让步骤行不再绘制面板外框，由控件自己的容器负责：

```csharp title="CardEditorCustom.cs"
public CardEditorCustom()
{
    Card.Glyph = char.ConvertFromUtf32((int)FluentIconKind.WrenchRegular);
    Card.Summary = "自定义示例";                      // 必须写，折叠态和读屏会用到
    Card.HeaderContent = new StackPanel { /* 多个小标签 */ };
    Card.Frameless = true;                            // CUSTOM: 自行绘制容器
    Content = new Border { /* 自定义容器，颜色使用主题资源 */ };
}
```

完整的示例是 `ClassIsland/Controls/Automation/Gallery/CardEditorCustom.cs`。

## 在自定义控件中使用主题和面板

自定义控件需要套用主题资源时，请在构造函数中设置 `Theme`。在样式的 `Setter` 里用 `DynamicResource` 设置 `Theme` 不会生效，因为它在资源字典就绪之前求值。

```csharp
this[!ThemeProperty] = new DynamicResourceExtension("ChipListBoxTheme");
```

`DynamicResourceExtension` 位于 `Avalonia.Markup.Xaml.MarkupExtensions` 命名空间。CardKit 中的 `ChipGroup` 使用 `ChipListBoxTheme`，`ModeStrip` 使用 `TabStripStyle`。

为 `ItemsControl` 指定 `ItemsPanel` 时，不能把控件实例直接放进 `ItemsPanelTemplate`，这样写能够通过编译，运行时却会崩溃。请在 XAML 中声明面板，或者使用每次都会创建新实例的模板，例如 `FuncTemplate<Panel?>`。

## 使用第 2 级及以上写法的要求

为了保证自定义的界面在不同主题和旧存档下仍然可用，请满足下面几点：

1. 仍然实现 `ICardEditor`，并设置 `Card.Summary`。折叠状态下的显示和屏幕阅读器都依赖它。
2. 颜色只使用主题资源，在深色和浅色主题下都检查一遍。
3. 无效的值不写回设置，打开条目时不改写已有的值。
4. 在不符合[检查工具](./tools.md)规则的行末尾，写上 `CUSTOM: 原因` 注释。检查工具会跳过这一行，评审时可以直接看到原因。
5. 在示例画廊里确认过外观，并且 `check-editors.py` 没有报错。

## 缺少控件时

需要的控件在 CardKit 和[原生控件](./cardkit.md#原生控件)中都找不到时，请按下面的顺序处理：

1. 先确认 Avalonia 和 FluentAvalonia 是否已经提供，仓库里也可能已有类似的用法，不要重复实现。
2. 确实没有时，直接在自己的编辑器里编写，颜色只用主题资源，并满足下文的要求。
3. 第二个编辑器也需要同样的控件时，把它提升为 CardKit 控件：放在 `ClassIsland.Core/Controls/Automation/`，在示例画廊中加一个示例，在组件清单中登记，并在 CardKit 文档中补充说明。`ClassIsland.Core` 的类型对插件可见，只能新增，不能修改已有类型的签名。

## 第 4 级：模板部件

覆盖 `AutomationStepRow` 的模板时，程序依赖下面两个部件名，修改名字会导致功能失效：

| 部件名 | 类型 | 作用 |
| --- | --- | --- |
| `PART_Summary` | `Button` | 摘要头，点击后切换展开 |
| `PART_Body` | `Border` | 面板外框，`:card` 伪类会给它应用样式 |

`PART_Glyph`、`PART_SummaryText` 和 `PART_HeaderContent` 只用于样式，可以修改。步骤行会维护 `:card`、`:expanded`、`:invalid`、`:frameless` 和 `:fault` 这几个伪类，可以直接在样式中使用。

## 使用 AI 编码代理

使用 AI 编码代理开发时，同样适用上面的级别和要求，详见[使用 AI 编码代理开发](./ai-agent.md)。
