---
icon: screwdriver-wrench
category:
  - 开发指南
---

# 检查工具与示例画廊

仓库中提供了生成脚本、检查脚本和示例画廊，帮助您在提交之前发现问题。这些脚本需要 Python 3。

## 检查脚本

在仓库根目录运行：

```bash
python tools/automation/check-editors.py
```

脚本会扫描设置控件的 `.axaml` 和 `.axaml.cs` 文件，对照下面的规则报告问题。以 `E` 开头的是错误，必须修复；以 `W` 开头的是警告，请自行判断。

| 编号 | 级别 | 检查内容 |
| --- | --- | --- |
| R1 | E | 硬编码的颜色，例如 `#5B9DFF`、`Color.FromRgb`。 |
| R2 | E | 遍历可视树查找宿主槽位，例如 `PART_HeaderHost`。 |
| R3 | E | 过大的外边距。 |
| R4 | W | 自行构造摘要按钮（`BuildSummaryButton`）。 |
| R5 | W | 自行绘制使用面板底色和描边的 `Border`。 |
| R6 | W | 直接写字号。 |
| R7 | E | 在构造函数中读取 `Settings`。 |
| R8 | E | 泛型基类缺少 `x:TypeArguments`。 |
| R9 | E | 在样式的 `Setter` 里用 `DynamicResource` 设置 `Theme`，这样不会生效。 |
| R10 | W | `x:Name` 与 CardKit 控件的类名相同，代码后置中会被解析为类型名（CS0120）。 |
| R11 | W | 使用图标裸码点，容易取到相邻区段的相似图标，请改用图标名。 |

在确有必要的行末尾写上 `CUSTOM: 原因` 注释，可以让脚本跳过这一行，详见[自定义面板与头部](./custom.md)。脚本是基于文本匹配的，可能出现漏报和误报，它不能代替人工评审。

## 图标

图标请使用 `FluentIconKind` 的枚举名，不要使用裸码点。映射表是 `ClassIsland.Core/Assets/Fonts/FluentSystemIcons-Resizable.json`，键名 `ic_fluent_<name>_20_regular` 对应枚举成员 `<Name>Regular`，例如 `ic_fluent_error_circle_20_filled` 对应 `ErrorCircleFilled`。在 XAML 中用 `{ci:FI 枚举名}`，在代码中用 `FluentIconKind.枚举名`。

## 生成脚本

`tools/automation/new-editor.py` 会根据模板生成设置控件的骨架，用法见[创建设置控件](./create-editor.md#使用脚本生成骨架)。

## 示例画廊

`CardKitGallery` 把每个 CardKit 控件和两个示例编辑器放在同一个页面里，不需要启动自动化设置页就可以查看，也方便检查深色与浅色主题和窄窗口下的显示。

画廊位于开发者门户（`DevPortalWindow`）的“卡片基建”选项卡中。示例包括：

- `CardEditorRecipe`：标准写法，只使用 CardKit。
- `CardEditorCustom`：自定义头部内容和无外框容器，对应[自定义面板与头部](./custom.md)。

## 提交前自查

不同的触发器和行动都需要手动检查下面几项：

1. 打开自动化设置页，触发器行和行动行的删除、类型下拉和拖动都正常。
2. 添加您的条目，头部显示图标、摘要和展开箭头，并与删除按钮、类型下拉在同一行。
3. 点击展开，面板左缘与行边框对齐，再点击收起。
4. 把参数改成无效值，摘要变红，设置对象里保持上一次的有效值，改回后恢复正常。
5. 打开存档里已有的同类条目，展开时不改写原有的值。
6. 更换条目类型再换回来，没有残留状态，也没有异常。
7. 在深色和浅色主题下各检查一遍。
8. 窗口缩到约 420 像素宽，没有横向滚动条。
9. 只用 Tab、空格和回车就可以展开并完成编辑。

## 常见问题

| 现象 | 可以检查 |
| --- | --- |
| 摘要按钮点击无响应 | 是否在其他位置也写了头部按钮并遮挡了摘要按钮，步骤行的模板是否被覆盖。 |
| 构造函数中读取 `Settings` 出错 | 把初始化代码移到 `OnSettingsAttached()` 中。 |
| 面板出现双重外框 | 使用了自己的外框，但没有设置 `Card.Frameless = true`。 |
