---
title: '分级解释执行优化'
---

import AndroidPerformanceChart from '@site/src/components/AndroidPerformanceChart';

# 分级解释执行优化

降低高频热更新代码的 CPU 开销，适用于数值运算、字段访问和频繁调用。76 项解释执行用例合计，专业增强版 速度是社区版的 2.40 倍、Pro 的 1.49 倍。

## 适用场景

功能选择时可优先看最接近项目热点的分类。高频调用、数值计算和排序的收益幅度不同，综合倍率也会随用例权重变化。

<AndroidPerformanceChart />

[三版本性能对比](../performance-tests.md)
