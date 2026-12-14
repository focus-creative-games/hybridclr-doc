---
title: '介绍'
slug: /business/ultimate/intro
---

# 介绍

**旗舰版主要面向有严格性能要求的项目。** 通过[差分混合执行（DHE）](../features/differentialhybridexecution.md)，热更新后，符合条件且未改动的方法仍保持 **100% 的原生 AOT 执行性能**。当更新避开主要 CPU 热点时，应用整体有机会保持接近原生的性能，同时交付新玩法和规则。旗舰版还包含[专业版](../pro/intro.md)的代码加固和内存优化。

## 为什么选择旗舰版

- **更新活动和规则时，保留核心玩法的性能。** 例如，只改活动界面和结算规则时，符合条件且未改动的战斗循环、碰撞计算和 AI 热点仍可走原生执行。
- **多个主包可以接收同一份最新更新。** 旧客户端与新客户端可并存，各自能保留多少原生执行取决于与目标更新的差异。
- **更新前就能判断性能风险。** 重点查看改动有没有命中占用大量 CPU 时间的方法，再用代表性更新检验帧预算。整体收益随热点改动而变化。

如果热点本身经常更新，需要同时提升这些方法的解释执行性能，可对照[旗舰增强版](../ultimate-plus/intro.md)。

## 核心特性

- [标准解释执行优化](../features/basicoptimization.md)
- [商业版元数据优化](../features/metadataoptimization.md)
- [代码加固](../features/basicencryption.md)
- [完全泛型共享](../features/fullgenericsharing.md)
- [程序集加载优化](../features/assemblyloadoptimization.md)
- [动态热修复](../features/hotfix.md)
- [含解释器堆栈的崩溃日志](../features/crashreport.md)
- [差分混合执行（DHE）](../features/differentialhybridexecution.md)

## 实测对比

- [性能测试](../performance-tests.md)
- [内存测试](../memory-tests.md)

[咨询报价与试用](mailto:business@code-philosophy.com)
