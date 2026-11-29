---
title: '介绍'
description: '我们提供多种高端商业版本及可灵活定制的技术服务，满足游戏项目在各种应用场景下的需求。'
slug: /business/intro
---

import AndroidPerformanceChart from '@site/src/components/AndroidPerformanceChart';

# 介绍

我们提供多种高端商业版本及可灵活定制的技术服务，满足游戏项目在各种应用场景下的需求。

## 核心特性

- [Tier 分级 IR 与解释执行优化](./features/tiered-ir.md)对热点代码应用更深入的优化，适合关注热更新 CPU 开销的项目。
- [运行时内存优化](./features/plus-memory.md)压缩解释函数体和元数据，并支持回收无用解释函数。
- [代码安全](./features/code-security.md)。Plus 产品提供增强版 Obfuz，并支持自定义 DLL 元数据与解释器指令集。
- **[程序集热重载](./features/hotreloadassembly.md)** 由 **HotReload 和 HotReload Plus** 提供，支持在运行中卸载和替换程序集。
- **[差分混合执行（DHE）](./features/differentialhybridexecution.md)** 由 **Ultimate 和 Ultimate Plus** 提供，让符合条件的未改动函数继续执行 AOT 原生代码。

## 产品对比

HybridCLR 提供六款商业产品。可按项目的运行时预算、程序集生命周期和执行方式选择。

| 能力 | 社区版 | [Pro](./pro/intro.md) | [HotReload](./reload/intro.md) | [Ultimate](./ultimate/intro.md) | [Pro Plus](./pro-plus/intro.md) | [HotReload Plus](./hotreload-plus/intro.md) | [Ultimate Plus](./ultimate-plus/intro.md) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 解释执行 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [完全泛型共享](./features/fullgenericsharing.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [程序集加载速度优化](./features/assemblyloadoptimization.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Hotfix 动态热修复](./features/hotfix.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [含解释器堆栈的崩溃日志](./features/crashreport.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [新一代的Runtime架构](./features/plus-runtime.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [标准解释性能优化](./features/basicoptimization.md) | — | 旧实现 | 旧实现 | 旧实现 | 由分级 IR 接替 | 由分级 IR 接替 | 由分级 IR 接替 |
| [Tier 分级 IR](./features/tiered-ir.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [元数据优化](./features/metadataoptimization.md) | — | 旧实现 | 旧实现 | 旧实现 | 见 Plus 内存优化 | 见 Plus 内存优化 | 见 Plus 内存优化 |
| [解释器内存优化](./features/plus-memory.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [解释函数内存回收](./features/plus-memory.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [代码安全](./features/code-security.md) | — | [旧实现](./features/basicencryption.md) | 旧实现 | 旧实现 | 增强版 Obfuz | 增强版 Obfuz | 增强版 Obfuz |
| [程序集访问控制](./features/accesspolicy.md) | — | — | ✓ | — | — | ✓ | — |
| **[程序集热重载](./features/hotreloadassembly.md)** | — | — | **独有** | — | — | **独有** | — |
| **[差分混合执行（DHE）](./features/differentialhybridexecution.md)** | — | — | — | **独有** | — | — | **独有** |

**独有**表示该能力只由对应产品系列提供。程序集热重载为 HotReload 系列独有，DHE 为 Ultimate 系列独有。**旧实现**表示原商业产品使用的技术，Plus 的对应能力见表中链接。

三个 Plus 产品共用[新运行时、解释器和代码保护能力](./features/plus-runtime.md)。报价和试用请[联系商务](#联系我们)。

### 价格标准

商业版报价与授权咨询，请发邮件至 [business@code-philosophy.com](mailto:business@code-philosophy.com)。

|版本|价格（人民币）|描述|
|-|-|-|
|社区版|0|无限期使用|
|专业版|邮件咨询商务|买断一个项目的使用权，同时包含2年技术支持，提供2年代码更新|
|热重载版|邮件咨询商务|买断一个项目的使用权，同时包含2年技术支持，提供2年代码更新|
|旗舰版|邮件咨询商务|买断一个项目的使用权，同时包含2年技术支持，提供2年代码更新|

## 实测数据

**测试平台为 Android ARM64，设备为一加 9R。**

在一加 9R 上，**Pro Plus 的 76 项解释执行用例合计耗时较社区版降低约 58%，较专业版降低约 33%**。

专业版、HotReload 和 Ultimate 共用同一套解释器，在相同负载和配置下的解释执行性能一致。Pro Plus、HotReload Plus 和 Ultimate Plus 也共用同一套 Plus 解释器。Ultimate 和 Ultimate Plus 使用 DHE 时，符合 AOT 执行条件的未修改函数直接执行原生代码，性能与原生 AOT 一致。下图衡量的是解释执行路径。 [了解 DHE](./features/differentialhybridexecution.md)

<AndroidPerformanceChart />

合计按原 84 项跑测中保留的 76 项重算，三款产品均排除 `AOTCallbacks` 和 `AOTPropertyOps`。

测试使用 Android ARM64、Unity 2022.3.62f3 和 IL2CPP Release，测量预热后的解释执行。各用例取计时中值，合计为各用例中值之和。详见 [性能测试](./performance-tests.md)。

### PreJit 与 GC 后的 T4 进程内存

三款产品加载相同的 37.3 MiB 热更新负载，并完成 2,050 个类的 PreJit。**该负载下，Pro Plus 的进程 PSS 较社区版高约 39%，较专业版高约 55%**。

| 指标 | 社区版 | 专业版 | Pro Plus |
| --- | ---: | ---: | ---: |
| T4 进程 PSS | 470.2 MiB | 420.7 MiB | 651.4 MiB |
| Android 原生堆增量（T4 − T0） | 9.92 MiB | 0.44 MiB | 8.64 MiB |

PSS 反映整个测试进程的驻留内存。原生堆行来自另一次启动的 Android 堆计数。详见[内存测试](./memory-tests.md)。

## 企业技术支持

企业技术支持仅面向商业版客户，以下服务在约定的技术服务期内提供。

### 技术支持内容

- Bug标准响应及解决，包含一对一远程协助指导，大多数可复现bug会在2-7天内修复或者提供规避方案
- 解决一些特殊的平台兼容性问题
- 支持一些当前未支持的版本（不含2018及更早的版本）
- 优化指导
- 其他服务

## 联系我们

请使用贵公司的**公司邮箱**向邮箱`business@code-philosophy.com`发起咨询，以QQ或者126邮箱之类个人发起的邮件会被忽略，敬请谅解。
