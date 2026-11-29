---
title: '内存测试'
---

import AndroidMemoryChart from '@site/src/components/AndroidMemoryChart';

# 内存测试

**测试平台为 Android ARM64，设备为一加 9R，系统为 Android 14。**

[在 GitHub 查看并复现性能与内存测试](https://github.com/focus-creative-games/business-vs-community)

三版各冷启动 3 次，加载相同的 37.3 MiB 热更新负载，并对 2,050 个类执行全量 PreJit。下表汇总进程 PSS，实测值为 Android `dumpsys meminfo` 的三轮中位数。

<AndroidMemoryChart />

| 检查点 | Tier 0 slab 回收比例 | 社区版 | 专业版 | 专业增强版 |
| --- | ---: | ---: | ---: | ---: |
| 全量 PreJit 和强制 GC 后（实测） | 0% | 469.09 MiB | 419.58 MiB | 370.33 MiB |
| 近全量回收后（实测） | 近全量 | — | — | 382.93 MiB |
| 假设回收内存全数归还系统（估算） | 50% | — | — | 323.83 MiB |
| 假设回收内存全数归还系统（估算） | 80% | — | — | 295.93 MiB |
| 假设回收内存全数归还系统（估算） | 近全量 | — | — | 277.33 MiB |

Pro Plus 在 T4 的 **131,074** 个解释函数均为 Tier 0，解释函数 slab 共占 **92.99 MiB**。随后执行空闲回收，已发布的 slab 降至 **0.00 MiB**，三轮中最多剩 **1** 个函数未完成释放，回收后等待 3 秒再采样。实测 PSS 包含 Unity Player、测试负载及分配器仍驻留的页面。

估算以每轮全量 Tier 0 时的 PSS 为基线，按解释函数 slab 的字节扣除对应回收量，再取中位数。该模型假定释放的字节等量降低进程 PSS，其余开销保持基线水平。近全量一行以已发布 slab 的减少量近似，少量待释放函数按实际计数保留。

**实测降幅。** 全量 PreJit 和强制 GC 后，专业增强版的进程 PSS 比社区版低 **21.1%**，比专业版低 **11.7%**。

**估算降幅。** 假设回收的 slab 内存全部归还系统，以专业增强版全量 Tier 0 的实测 PSS 为基线，回收 50%、80% 和近全量后的 PSS 分别预计降低 **12.6%**、**20.1%** 和 **25.1%**。

### Android 原生堆

社区版在 T1 加载 AOT 补充元数据，Pro 和 Pro Plus 跳过此步骤。下表为 Android 原生堆已分配字节数的中位数，T4 − T0 为同一轮差值的中位数。

| 检查点 | 社区版 | 专业版 | 专业增强版 |
| --- | ---: | ---: | ---: |
| T0 · DLL 已读入缓冲区 | 15.32 MiB | 14.35 MiB | 13.95 MiB |
| T1 · 补充元数据步骤完成 | 16.48 MiB | 14.31 MiB | 13.95 MiB |
| T2 · 程序集加载完成 | 24.86 MiB | 14.39 MiB | 22.31 MiB |
| T3 · 全量 PreJit 完成 | 25.24 MiB | 14.51 MiB | 22.34 MiB |
| T4 · 强制 GC 后 | 25.24 MiB | 14.50 MiB | 22.49 MiB |
| T4 − T0 | 9.91 MiB | 0.17 MiB | 8.54 MiB |
