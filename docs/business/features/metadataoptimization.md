---
title: '商业版元数据优化'
slug: /business/metadataoptimization
---

# 商业版元数据优化

Pro、HotReload 和 Ultimate 优化热更新元数据的内存占用，适合程序集较多、内存预算紧张的项目。收益取决于程序集和实际负载。

## 适用场景

对于多个大型热更新程序集同时存活的项目，优先看代表性场景全部加载后的内存。真机报告的进程 PSS 包含引擎与测试负载，元数据分项需要单独测量。

[三版本内存对比](../memory-tests.md)
