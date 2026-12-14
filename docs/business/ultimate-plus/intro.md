---
title: '介绍'
slug: /business/ultimate-plus/intro
---

# 介绍

**旗舰增强版面向既要保住未改动热点的原生性能，又要让改动代码跑得更快的项目。** 热更新后，符合条件且未改动的方法通过 [DHE](../features/differentialhybridexecution.md) 保持 **100% 的原生 AOT 执行性能**。需要解释执行的部分还可获得[专业增强版](../pro-plus/intro.md)的性能和内存收益。

## 为什么选择旗舰增强版

- **保留未改动热点的原生性能。** 活动、UI 或规则更新后，符合条件的战斗、模拟和其他高频方法仍可使用原生 AOT 执行。
- **让改动或新增的解释逻辑也更快。** 更新涉及 CPU 热点时，进入解释执行的部分使用增强版解释器。其 76 项真机解释执行测试合计达到社区版的 **2.40 倍**、专业版的 **1.49 倍**。项目整体收益取决于改动对热点的影响。 [性能测试](../performance-tests.md)
- **同时评估更新后的内存预算。** 增强版提供[解释器内存优化与回收](../features/plus-memory.md)。多个主包可接收同一份热更新内容，团队可根据各主包与目标更新的差异评估性能。

## 核心特性

- [新一代运行时](../features/plus-runtime.md)
- [分级解释执行优化](../features/tiered-ir.md)
- [解释器内存优化与回收](../features/plus-memory.md)
- [完全泛型共享](../features/fullgenericsharing.md)
- [程序集加载优化](../features/assemblyloadoptimization.md)
- [动态热修复](../features/hotfix.md)
- [含解释器堆栈的崩溃日志](../features/crashreport.md)
- [差分混合执行（DHE）](../features/differentialhybridexecution.md)

## 实测对比

- [性能测试](../performance-tests.md)
- [内存测试](../memory-tests.md)

[咨询报价与试用](mailto:business@code-philosophy.com)
