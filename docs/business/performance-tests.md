---
title: '性能测试'
---

import AndroidPerformanceChart from '@site/src/components/AndroidPerformanceChart';

# 性能测试

**测试平台为 Android ARM64，设备为一加 9R，系统为 Android 14。**

[在 GitHub 查看并复现性能与内存测试](https://github.com/focus-creative-games/business-vs-community)

使用一加 9R（LE2100）、Android 14、Unity 2022.3.62f3 和 IL2CPP Release。三款产品的测试程序集在方法 IL 层面一致。

每款产品独立启动一次。每项用例默认预热五次、计时五次。表中单项采用计时中值，套件合计为中值之和，反映该套件的负载构成。

分类加速比为社区版该组用例的耗时中值之和除以对应版本的合计。低于 1× 表示耗时高于社区版。悬停在条目上可查看原始耗时。

Pro、HotReload 和 Ultimate 共用同一套解释器，在相同负载和配置下的解释执行性能一致。Pro Plus、HotReload Plus 和 Ultimate Plus 也共用同一套 Plus 解释器。Ultimate 和 Ultimate Plus 使用 DHE 时，符合 AOT 执行条件的未修改函数直接执行原生代码，性能与原生 AOT 一致。下图衡量的是解释执行路径。 [了解 DHE](./features/differentialhybridexecution.md)

## 性能总览

本次测试包含 76 项解释执行用例。

<AndroidPerformanceChart />

| 用例 | 社区版 | Pro | Pro Plus | Pro Plus 相对社区版 |
| --- | ---: | ---: | ---: | ---: |
| 76 个解释执行用例合计 | 30,430 ms | 18,829 ms | 12,677 ms | 2.40 倍 |
| 数值计算 · int 混合运算 | 320 ms | 114 ms | 85 ms | 3.76 倍 |
| 数据访问 · int 实例字段 | 127 ms | 66 ms | 49 ms | 2.59 倍 |
| 函数调用 · 直接调用并传入 Vector3 | 170 ms | 138 ms | 13 ms | 13.08 倍 |
| CRC32 | 7,123 ms | 3,356 ms | 1,913 ms | 3.72 倍 |
| 分段素数筛 | 9,218 ms | 5,098 ms | 2,800 ms | 3.29 倍 |
| 快速排序 | 264 ms | 177 ms | 94 ms | 2.81 倍 |

## 数值运算

<AndroidPerformanceChart section="arithmetic" />

## 字段访问及相关操作

<AndroidPerformanceChart section="dataAccess" />

## 函数调用与内联

<AndroidPerformanceChart section="calls" />

## 综合负载与排序

<AndroidPerformanceChart section="workloads" />
