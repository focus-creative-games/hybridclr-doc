---
title: 'Memory tests'
---

# Memory tests

**Test platform: Android ARM64 · OnePlus 9R · Android 14**

[View and reproduce the performance and memory tests on GitHub](https://github.com/focus-creative-games/business-vs-community)

Each product loaded the same 37.3 MiB hot-update workload and completed PreJit for 2,050 classes. **Pro Plus process PSS was 39% higher than Community and 55% higher than Pro in this workload**.

Each product ran separately. Community loaded supplemental AOT metadata at T1. Pro and Pro Plus skipped that step. Android's allocated native heap counter was sampled at T0 through T4.

| Metric | Community | Pro | Pro Plus |
| --- | ---: | ---: | ---: |
| T0 · DLL buffered | 15.93 MiB | 15.15 MiB | 14.61 MiB |
| T1 · Supplemental metadata step | 17.11 MiB | 15.15 MiB | 14.60 MiB |
| T2 · Assembly load | 25.49 MiB | 15.28 MiB | 23.03 MiB |
| T3 · PreJit completed | 25.85 MiB | 15.58 MiB | 23.26 MiB |
| T4 · After forced GC | 25.85 MiB | 15.58 MiB | 23.26 MiB |
| Android native heap increase, T4 minus T0 | 9.92 MiB | 0.44 MiB | 8.64 MiB |

| Metric | Community | Pro | Pro Plus |
| --- | ---: | ---: | ---: |
| Process PSS at T4 | 470.2 MiB | 420.7 MiB | 651.4 MiB |

A separate cold launch captured whole-process PSS with `adb shell dumpsys meminfo` after the T4 snapshot and before exit. It includes the player and the loaded test workload. This protocol measures the process footprint and native heap checkpoints. Per-component interpreter allocations and unused-method reclamation require their own measurements. [Android memory tooling](https://developer.android.com/topic/performance/memory/guide/tools-overview)
