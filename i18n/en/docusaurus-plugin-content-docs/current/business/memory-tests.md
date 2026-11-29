---
title: 'Memory tests'
---

import AndroidMemoryChart from '@site/src/components/AndroidMemoryChart';

# Memory tests

**Test platform: Android ARM64 · OnePlus 9R · Android 14**

[View and reproduce the performance and memory tests on GitHub](https://github.com/focus-creative-games/business-vs-community)

Each edition ran three cold launches with the same 37.3 MiB hot-update workload and full PreJit for 2,050 classes. The table includes measured and estimated process PSS. Measured values are medians from Android `dumpsys meminfo`.

<AndroidMemoryChart english />

| Checkpoint | Tier 0 slab bytes reclaimed | Community | Pro | Pro Plus |
| --- | ---: | ---: | ---: | ---: |
| After full PreJit and forced GC (measured) | 0% | 469.09 MiB | 419.58 MiB | 370.33 MiB |
| After near-complete reclamation (measured) | Near-complete | — | — | 382.93 MiB |
| All freed memory returned to Android (estimated) | 50% | — | — | 323.83 MiB |
| All freed memory returned to Android (estimated) | 80% | — | — | 295.93 MiB |
| All freed memory returned to Android (estimated) | Near-complete | — | — | 277.33 MiB |

At T4, all **131,074** interpreted methods in Pro Plus were Tier 0, with **92.99 MiB** of method slab allocations. After idle reclamation, published slabs fell to **0.00 MiB**, with at most **one** method still awaiting release across the three launches. T5 was captured after a three-second wait. Measured process PSS covers the Unity Player, the test workload, and allocator pages still resident in the process.

The model subtracts the selected share of Tier 0 slab bytes from each launch's full Tier 0 PSS and takes the median. It assumes that each freed byte reduces process PSS by the same amount and holds other costs at the baseline. The near-complete row approximates bytes freed from the drop in published slab bytes. A small number of methods may still be pending release.

**Measured reduction.** After full PreJit and forced GC, Pro Plus process PSS was **21.1%** lower than Community and **11.7%** lower than Pro.

**Estimated reduction.** If all reclaimed slab memory returns to Android, process PSS is projected to fall by **12.6%**, **20.1%**, and **25.1%** after 50%, 80%, and near-complete reclamation, respectively, relative to measured Pro Plus PSS at full Tier 0.

### Android native heap

Community loaded supplemental AOT metadata at T1. Pro and Pro Plus skipped that step. The table shows median Android native heap allocation. T4 minus T0 is the median of paired differences.

| Checkpoint | Community | Pro | Pro Plus |
| --- | ---: | ---: | ---: |
| T0 · DLL buffered | 15.32 MiB | 14.35 MiB | 13.95 MiB |
| T1 · Supplemental metadata step complete | 16.48 MiB | 14.31 MiB | 13.95 MiB |
| T2 · Assembly loaded | 24.86 MiB | 14.39 MiB | 22.31 MiB |
| T3 · Full PreJit complete | 25.24 MiB | 14.51 MiB | 22.34 MiB |
| T4 · After forced GC | 25.24 MiB | 14.50 MiB | 22.49 MiB |
| T4 − T0 | 9.91 MiB | 0.17 MiB | 8.54 MiB |
