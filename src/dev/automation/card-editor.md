---
icon: id-card
category:
  - 开发指南
---

# 卡片编辑器

卡片编辑器是指实现了 `ICardEditor` 接口的设置控件。它负责告诉步骤行“收起时显示什么”“内容是否有效”，步骤行则负责绘制头部、展开箭头和面板外框。本文介绍这个约定的细节。

## ICardEditor 与 CardState

```csharp
public interface ICardEditor
{
    CardState Card { get; }
    void EnsureAttached() { }   // 默认实现为空，由步骤行调用
}
```

`EnsureAttached()` 是带有默认实现的接口方法。继承基类时不需要关心它；自行实现 `ICardEditor`、不继承基类的控件也不受影响。

`CardState` 是一个支持属性通知的对象，由设置控件写入，步骤行读取。

| 属性 | 说明 |
| --- | --- |
| `Summary` | 收起时头部显示的一句话。请写用户的意图，例如“每天 08:00”，不要写表达式。 |
| `Glyph` | 头部图标，值为 Fluent 图标的字形字符串。 |
| `IsInvalid` | 内容是否无效。无效时头部显示为红色。 |
| `IsExpanded` | 面板是否展开，默认收起。点击头部时由步骤行修改。 |
| `HeaderContent` | 自定义头部内容，用于替代摘要文字，详见[自定义面板与头部](./custom.md)。 |
| `Frameless` | 为 `true` 时，步骤行不绘制面板外框，详见[自定义面板与头部](./custom.md)。 |
| `Fault` | 控件加载失败的原因，一般由基类写入，无需手动设置。 |

属性值没有变化时不会触发通知，因此可以放心地在同一个方法里反复赋值。

## 基类

通常不需要自己实现 `ICardEditor`，继承下面的基类即可：

| 基类 | 用于 |
| --- | --- |
| `TriggerEditorBase<T>` | 触发器的设置控件 |
| `ActionEditorBase<T>` | 行动的设置控件 |

它们分别继承自 `TriggerSettingsControlBase<T>` 和 `ActionSettingsControlBase<T>`，获取实例、反序列化设置等原有逻辑没有改变。

::: warning
程序通过控件类的直接基类来获取设置类型，因此您的类必须直接继承 `TriggerEditorBase<T>` 或 `ActionEditorBase<T>`，中间不能再插入自定义的泛型基类。
:::

## 生命周期

1. 用户添加条目，或者存档中包含这个条目时，程序创建设置控件，并反序列化出设置对象。
2. 步骤行取得设置控件后，立即调用它的 `EnsureAttached()`，基类据此调用 `OnSettingsAttached()`。因此面板收起时，摘要也已经设置好，不需要等到用户展开。
3. 控件进入可视树时，基类同样会调用 `EnsureAttached()`。同一个设置对象只会执行一次 `OnSettingsAttached()`，先到的调用执行，后到的调用跳过。
4. 收起的面板不参与渲染，控件不在可视树中。需要随可视树启停的资源，例如定时器，请分别在 `OnAttachedToVisualTree` 和 `OnDetachedFromVisualTree` 中处理，不要放进 `OnSettingsAttached()`。
5. 用户更换条目类型时，旧控件会被丢弃，新控件重新从第 1 步开始。

在构造函数中，`Settings` 的值是 `null`，请不要在构造函数里读取它。

## 同步展开状态

大多数编辑器不需要关心 `Card.IsExpanded`。如果您的视图模型也维护了一个展开状态，可以在构造函数中订阅 `Card.PropertyChanged`，把变化转给视图模型，再在视图模型变化时回写到 `Card`。属性值相同时不会触发通知，所以不会形成循环。

新添加的条目如果需要用户立刻填写，可以在 `OnSettingsAttached()` 中把 `Card.IsExpanded` 设为 `true`。

## 处理无效输入

用户输入的内容无效时，请按下面的方式处理：

- 不要把无效值写回设置对象，保持上一次的有效值。
- 设置 `Card.IsInvalid = true`，并在 `Card.Summary` 中写明原因。
- 在面板的 `EchoBlock` 中使用 `Error` 级别，说明应该如何修改。
- 输入框中保留用户输入的原文，不要替用户改回。

打开存档里已有的条目时，只读取，不改写。存档中可能有写法特殊但仍然可以运行的值（例如用户手动输入的 cron 表达式），展开面板时必须原样保留，只有用户操作了控件才可以写回。

读取设置会触发控件的变更事件，进而写回设置。可以像上一节的示例那样，用一个 `_loading` 标志屏蔽初始化阶段触发的写回。

## 错误处理

`OnSettingsAttached()` 由基类的 `try/catch` 包裹。抛出异常时，基类会调用 `OnSettingsAttachFailed(Exception)`，默认的行为是把异常写入跟踪输出，并设置 `Card.Fault`。此时步骤行会在头部显示红色的“加载失败”和原因，并隐藏面板，其他条目不受影响。如果需要自定义处理，例如写入日志服务，可以重写 `OnSettingsAttachFailed`。

设置控件在创建时抛出异常，则会在对应的行内显示一条错误提示，写明条目 ID 和异常信息，不会影响整个自动化设置页。

::: warning
下面这些情况的异常不会被程序捕获，需要您在代码中自行处理：

- 事件处理函数中抛出的异常，例如 `Click`、`ValueChanged`，尤其是解析用户输入的位置。
- 异步代码和后台任务中抛出的异常。
- 控件在 `OnAttachedToVisualTree` 之后的初始化代码里抛出的异常。
:::
