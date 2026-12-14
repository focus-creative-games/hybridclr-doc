---
title: '介绍'
slug: /business/hotreload-plus/intro
---

# 介绍

**热重载增强版适合既要运行中切换玩法，又要控制活跃模块 CPU 和内存开销的项目。** 它把[热重载版](../reload/intro.md)的程序集热重载、访问控制与[专业增强版](../pro-plus/intro.md)的运行时能力结合在一起。

## 为什么选择热重载增强版

- **退出旧模块、进入新模块时无需重启应用。** 例如，玩家从小游戏 A 退回大厅后，可以进入 B，或在下次进入 A 时使用更新后的代码。
- **兼顾模块退出和运行期间的内存。** [程序集热重载](../features/hotreloadassembly.md)帮助卸载已退出模块；[解释器内存优化与回收](../features/plus-memory.md)则能降低仍在运行的解释代码的内存开销，并回收其中闲置的解释函数。
- **让解释执行更快。** 增强版共享解释器在一加 9R 的 76 项解释执行测试中，速度是社区版的 **2.40 倍**、专业版的 **1.49 倍**。这是解释执行对比，模块切换和卸载收益应按实际项目评估。 [性能测试](../performance-tests.md)

## 使用限制与内存回收

卸载前，旧模块须停止运行，其他模块也须结束对它的依赖。Unity 脚本与序列化类型有兼容性约束，DOTS、析构函数以及会缓存类型信息的库也需要核对。

符合条件的程序集可释放绝大部分元数据。再次加载同一个程序集时，保留的元数据可以复用，重复切换不会让这部分元数据副本一轮轮累加。业务对象、资源和进程内存还受其他生命周期影响。 [查看热重载限制与内存说明](../features/hotreloadassembly.md)

## 核心特性

- [新一代运行时](../features/plus-runtime.md)
- [分级解释执行优化](../features/tiered-ir.md)
- [解释器内存优化与回收](../features/plus-memory.md)
- [完全泛型共享](../features/fullgenericsharing.md)
- [程序集加载优化](../features/assemblyloadoptimization.md)
- [动态热修复](../features/hotfix.md)
- [含解释器堆栈的崩溃日志](../features/crashreport.md)
- [程序集热重载](../features/hotreloadassembly.md)
- [程序集访问控制](../features/accesspolicy.md)

## 实测对比

- [性能测试](../performance-tests.md)
- [内存测试](../memory-tests.md)

[咨询报价与试用](mailto:business@code-philosophy.com)
