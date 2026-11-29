---
title: 'Performance tests'
---

import AndroidPerformanceChart from '@site/src/components/AndroidPerformanceChart';

# Performance tests

**Test platform: Android ARM64 · OnePlus 9R · Android 14**

[View and reproduce the performance and memory tests on GitHub](https://github.com/focus-creative-games/business-vs-community)

The three APKs ran on OnePlus 9R (LE2100), Android 14, with Unity 2022.3.62f3 and IL2CPP Release. The test assemblies matched across products at the method IL level.

Each product ran in a separate launch. Cases use five warm-up iterations and five timed iterations by default. Results use the middle timed value. Totals sum those values and reflect the mix of this suite.

Grouped speedup is the Community sum of case medians divided by the corresponding edition's sum. Values below 1× indicate longer times than Community. Hover over a row for its measured time.

Pro, HotReload, and Ultimate share the same interpreter and deliver the same interpretation performance under the same workload and settings. Pro Plus, HotReload Plus, and Ultimate Plus likewise share the Plus interpreter. With DHE in Ultimate or Ultimate Plus, unchanged functions eligible for the AOT path execute their original native code at AOT performance. The charts show interpreter execution only. [How DHE works](./features/differentialhybridexecution.md)

## Performance overview

The suite covers 76 interpreter test cases.

<AndroidPerformanceChart english />

| Workload | Community | Pro | Pro Plus | Pro Plus speedup vs. Community |
| --- | ---: | ---: | ---: | ---: |
| All 76 interpreter cases | 30,430 ms | 18,829 ms | 12,677 ms | 2.40× |
| Numeric computation · mixed int arithmetic | 320 ms | 114 ms | 85 ms | 3.76× |
| Data access · int instance fields | 127 ms | 66 ms | 49 ms | 2.59× |
| Function calls · direct call with a Vector3 argument | 170 ms | 138 ms | 13 ms | 13.08× |
| CRC32 | 7,123 ms | 3,356 ms | 1,913 ms | 3.72× |
| Segmented prime sieve | 9,218 ms | 5,098 ms | 2,800 ms | 3.29× |
| QuickSort | 264 ms | 177 ms | 94 ms | 2.81× |

## Numeric arithmetic

<AndroidPerformanceChart section="arithmetic" english />

## Field access and related operations

<AndroidPerformanceChart section="dataAccess" english />

## Function calls and inlining

<AndroidPerformanceChart section="calls" english />

## Application workloads and sorting

<AndroidPerformanceChart section="workloads" english />
