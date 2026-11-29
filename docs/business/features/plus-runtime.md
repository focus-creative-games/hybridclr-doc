---
title: 'Plus 运行时架构'
---

# Plus 运行时架构

Plus 重构了 Runtime，明确各组件职责和边界。问题定位可沿着程序集加载、方法转换和解释执行的路径展开，便于维护和排查异常。三个 Plus 产品共享同一套解释器，运行时改进随产品提供。

[性能测试](../performance-tests.md)与[内存测试](../memory-tests.md)
