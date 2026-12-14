---
title: '介绍'
slug: /business/reload/intro
---

# 介绍

**热重载版适合需要让玩家在同一次应用会话中切换玩法，或让新模块在下一次进入时生效的项目。** 它在[专业版](../pro/intro.md)的基础上增加了[程序集热重载](../features/hotreloadassembly.md)和[程序集访问控制](../features/accesspolicy.md)。

## 为什么选择热重载版

- **一个大厅，多个玩法。** 小游戏合集可以在玩家离开玩法 A 后卸载其代码模块，再加载玩法 B。玩家下次进入 A 时，可加载已更新的版本，无需重启整个应用。
- **让已退出模块腾出内存。** 对于符合卸载条件的程序集，卸载可以回收大部分程序集元数据。场景、贴图等资源和仍被引用的对象需要独立评估。
- **给可替换模块设定访问边界。** UGC 或第三方玩法模块可以被限制在项目开放的宿主能力范围内，例如只允许访问玩法所需接口。

如果你的项目还需要降低活跃模块的解释执行和内存开销，可对照[热重载增强版](../hotreload-plus/intro.md)。

## 使用限制与内存回收

卸载前，旧模块须停止运行，其他模块也须结束对它的依赖。Unity 脚本与序列化类型有兼容性约束，DOTS、析构函数以及会缓存类型信息的库也需要核对。

符合条件的程序集可释放绝大部分元数据。再次加载同一个程序集时，保留的元数据可以复用，重复切换不会让这部分元数据副本一轮轮累加。业务对象、资源和进程内存还受其他生命周期影响。 [查看热重载限制与内存说明](../features/hotreloadassembly.md)

## 核心特性

- [标准解释执行优化](../features/basicoptimization.md)
- [商业版元数据优化](../features/metadataoptimization.md)
- [代码加固](../features/basicencryption.md)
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
