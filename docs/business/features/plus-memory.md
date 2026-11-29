---
title: 'Plus 运行时内存优化'
---

# Plus 运行时内存优化

Plus 压缩解释函数体与 `InterpMethodInfo` 函数头，并优化 IL2CPP 运行时容器的内存占用。无用解释函数支持回收，评估时应在相同负载下记录回收前后的内存。Ultimate Plus 还可通过 DHE 直接调用 AOT 实现，这部分函数无需分配解释函数体。对比报告按程序集加载、PreJit、GC 后及回收前后分阶段采样，并记录 DLL 大小和节省字节数。

[内存测试](../memory-tests.md)
