---
icon: fa-solid fa-download
category:
  - 使用指南
tag:
  - 应用
  - 安装
---

# 安装与开始

本文将介绍如何安装与开始使用 ClassFabric。

## 检查系统需求

首先，确保您的设备满足以下任意一条系统要求：

- Windows 10 及以上版本的系统，x86_64 或 ARM 架构，且安装了[.NET 10.0 桌面运行时](https://dotnet.microsoft.com/zh-cn/download/dotnet/10.0)
- macOS Big Sur 11 或更高版本
- Debian 10（或其衍生版本）或更高版本，使用 X11 显示服务（不支持 Wayland）

::: note 对 Windows 7 系统的支持
由于 Windows 7 已于 2020 年 1 月 14 日结束支持，ClassFabric 不再支持在 Windows 7 上运行。建议您升级到受支持的操作系统，以获得更好的性能与安全性。对于在不受支持的系统上运行 ClassFabric 时出现的任何问题，我们将不提供技术支持。
:::

除此以外，您的设备还需满足以下推荐性要求：

- 4GB 及以上的运行内存

ClassFabric 的部分功能只在部分平台上可用，详细可见文章[平台功能](./appendix/platforms.md)。

## 下载应用本体

::: note 高级

如果您想体验最新功能，可以前往 [GitHub Releases](https://github.com/Ansoukin/ClassFabric/releases) 下载测试版本。如果您想自行构建 ClassFabric，请参考[开发文档](../dev/get-started/development.md)。
:::

您可以通过以下渠道下载 ClassFabric。

- [**ClassFabric 官网（推荐）**](https://cf.ansoukin.top/download)
- [GitHub Releases 最新正式版](https://github.com/Ansoukin/ClassFabric/releases/latest)
- [GitHub Releases 全部版本（包含测试版，不建议在正式生产环境下使用）](https://github.com/Ansoukin/ClassFabric/releases)

Windows 版本分为“依赖框架”和“含运行时”两种构建。“依赖框架”版本需要先安装 .NET 10.0 桌面运行时，“含运行时”版本已包含运行时。

## 安装应用

:::: tabs

@tab Windows / Linux 便携版

下载完成后，将软件压缩包解压到一个**独立的文件夹（运行路径不能有中文 [^2]）**，运行软件即可开始使用。

解压时请不要解压到网盘同步文件夹、【下载】文件夹中，否则可能会出现**文件无法读写、文件丢失**等问题。

::: tip
本软件会在该文件夹中储存所有配置。在配置完成后，您可以直接将该文件夹带到学校使用。
:::

@tab macOS 安装版（.pkg）

ClassFabric for Mac 采用 .pkg 安装包的形式分发，您在打开安装包后根据指引即可完成安装。

@tab Linux 安装版（.deb）

ClassFabric for Linux 采用 .deb 安装包的形式分发，您在打开安装包后根据指引即可完成安装。在部分系统（如统信 UOS 上）您可能需要启用开发者模式才能从 .deb 包安装 ClassFabric。

您也可以使用以下命令安装 ClassFabric:

``` bash
sudo apt install ./你实际下载的文件名.deb
```

@tab Windows 7（不支持）

ClassFabric 2 不支持在 Windows 7 上运行。

::::

## 遇到问题？

如果安装时遇到问题，请参阅[常见问题](./faq/faq.md#安装时)文章。如果问题无法解决，您可以[在社区求助](../community/README.md)。

## 开始使用

首次启动时，会有一个简短的欢迎向导来引导您完成本软件的基本设置，并展示软件的一些基本操作。

您也可以观看[入门教程视频](https://www.bilibili.com/video/BV1fA4m1A7uZ/)来快速上手本软件。如果您要进一步了解本软件，您可以继续阅读本文档。

[^1]: Windows 7 生命周期策略：<https://learn.microsoft.com/zh-cn/lifecycle/products/windows-7>。Windows 7 ESU 结束支持于 2023/1/10。
[^2]: 可能会导致应用在更新时卡住无法更新。
