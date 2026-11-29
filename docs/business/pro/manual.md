---
title: '手册'
description: '专业版的安装步骤，以及完全泛型共享、代码加固、元数据优化等特性的使用入口。'
slug: /business/pro/manual
---

# 手册

## 安装

:::tip
自v8.6.0版本起libil2cpp目录已经被包含到com.code-philosophy.hybridclr包中。
:::

- 将`pro-{version}`解压后，把`com.code-philosophy.hybridclr`放到项目Packages目录下
- 打开 `HybridCLR/Installer`，点击`Install`会直接从`Data~/libil2cpp`目录复制libil2cpp，直接完成安装

![installer](/img/hybridclr/ultimate-installer.jpg)

## 使用

- 开启完全泛型共享参见 [完全泛型共享](../features/fullgenericsharing.md)
- 代码加密参见 [代码加固](../features/basicencryption.md)
- 元数据优化参见 [元数据优化](../features/metadataoptimization.md)
- 其他用法与社区版本完全相同