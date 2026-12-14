---
title: 'Memory tests'
---

import AndroidMemoryChart from '@site/src/components/AndroidMemoryChart';

# Memory tests

**Test platform: Android ARM64 · OnePlus 9R · Android 14**

Each edition ran three cold launches with the same 37.3 MiB hot-update workload and full PreJit for 2,050 classes. The table includes measured and estimated process PSS. Measured values are medians from Android `dumpsys meminfo`.

<AndroidMemoryChart english />

| Checkpoint | Tier 0 interpreter memory reclaimed | Community | Pro | Pro Plus |
| --- | ---: | ---: | ---: | ---: |
| After full PreJit and forced GC (measured) | 0% | 469.09 MiB | 419.58 MiB | 370.33 MiB |
| After near-complete reclamation (measured) | Near-complete | — | — | 382.93 MiB |
| All freed memory returned to Android (estimated) | 50% | — | — | 323.83 MiB |
| All freed memory returned to Android (estimated) | 80% | — | — | 295.93 MiB |
| All freed memory returned to Android (estimated) | Near-complete | — | — | 277.33 MiB |


Estimates assume that reclaimed Tier 0 interpreter memory returns in full to the operating system, with other memory usage held constant. The near-complete scenario is approximate.

**Measured reduction.** After full PreJit and forced GC, Pro Plus process PSS was **21.1%** lower than Community and **11.7%** lower than Pro.

**Measured after reclamation.** Pro Plus process PSS after near-complete reclamation was 382.93 MiB, **3.4% higher** than its 370.33 MiB pre-reclamation baseline.

**Estimated reduction.** The three reclamation scenarios yield estimated reductions of **12.6%, 20.1%, and 25.1%**, respectively, relative to measured Pro Plus PSS before reclamation (370.33 MiB). Relative to measured Community and Pro PSS, the estimated reduction ranges are **31.0%–40.9%** and **22.8%–33.9%**, respectively.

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
