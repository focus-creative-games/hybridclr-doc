---
title: '解释器内存优化与回收'
---

import AndroidMemoryChart from '@site/src/components/AndroidMemoryChart';

# 解释器内存优化与回收

降低大型热更新程序集的运行时内存开销，并支持回收闲置解释函数占用的内存，适用于多个模块轮流活跃的项目。一加 9R 的实测负载下，专业增强版 的进程 PSS 较社区版低 21.1%，较 Pro 低 11.7%。详表同时给出回收后的实测与估算。

## 适用场景

区分程序集加载后的内存、热点运行期间的峰值和模块闲置后的占用。回收后的收益还受设备和其他运行时内存影响，评估时可关注业务阶段切换后的进程 PSS。

<AndroidMemoryChart />

[三版本内存对比](../memory-tests.md)
