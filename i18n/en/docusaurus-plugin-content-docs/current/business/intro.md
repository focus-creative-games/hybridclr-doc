---
title: 'Introduction'
description: 'Compare HybridCLR commercial products, review measured performance and memory, and find technical support and licensing information.'
slug: /business/intro
---

import AndroidPerformanceChart from '@site/src/components/AndroidPerformanceChart';

# Introduction

HybridCLR offers commercial products and technical services for different game development needs.

## Core features

- [Tiered IR and interpreter optimization](./features/tiered-ir.md) gives hot code deeper optimization passes.
- [Runtime memory optimizations](./features/plus-memory.md) reduce memory used by interpreter function bodies and metadata, and support reclamation of unused interpreter code.
- [Code security](./features/code-security.md) in Plus products includes enhanced Obfuz, custom DLL metadata, and a customizable interpreter instruction set.
- **[Assembly hot reload](./features/hotreloadassembly.md)** is exclusive to **HotReload and HotReload Plus**. It lets projects unload and replace assemblies at runtime.
- **[Differential Hybrid Execution (DHE)](./features/differentialhybridexecution.md)** is exclusive to **Ultimate and Ultimate Plus**. Eligible unchanged functions continue to execute as native AOT code.

## Compare products

HybridCLR offers six commercial products. Choose based on your runtime budget, assembly lifecycle, and execution model.

| Feature | Community | [Pro](./pro/intro.md) | [HotReload](./reload/intro.md) | [Ultimate](./ultimate/intro.md) | [Pro Plus](./pro-plus/intro.md) | [HotReload Plus](./hotreload-plus/intro.md) | [Ultimate Plus](./ultimate-plus/intro.md) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Interpreter execution | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Full generic sharing](./features/fullgenericsharing.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Faster assembly loading](./features/assemblyloadoptimization.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Runtime hotfixes](./features/hotfix.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Crash logs with interpreter stack traces](./features/crashreport.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [New runtime architecture](./features/plus-runtime.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Standard interpreter optimization](./features/basicoptimization.md) | — | Previous implementation | Previous implementation | Previous implementation | Replaced by tiered IR | Replaced by tiered IR | Replaced by tiered IR |
| [Tiered IR](./features/tiered-ir.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Metadata optimization](./features/metadataoptimization.md) | — | Previous implementation | Previous implementation | Previous implementation | See Plus memory optimizations | See Plus memory optimizations | See Plus memory optimizations |
| [Interpreter memory optimizations](./features/plus-memory.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Interpreter function memory reclamation](./features/plus-memory.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Code security](./features/code-security.md) | — | [Previous implementation](./features/basicencryption.md) | Previous implementation | Previous implementation | Enhanced Obfuz | Enhanced Obfuz | Enhanced Obfuz |
| [Assembly access control](./features/accesspolicy.md) | — | — | ✓ | — | — | ✓ | — |
| **[Assembly hot reload](./features/hotreloadassembly.md)** | — | — | **Exclusive** | — | — | **Exclusive** | — |
| **[Differential Hybrid Execution (DHE)](./features/differentialhybridexecution.md)** | — | — | — | **Exclusive** | — | — | **Exclusive** |

**Exclusive** indicates that only the named product family offers the feature. Assembly hot reload is exclusive to the HotReload family, and DHE is exclusive to the Ultimate family. **Previous implementation** identifies the technology used by the original commercial products. The table links to the corresponding Plus capabilities.

The three Plus products share a [new runtime and interpreter architecture](./features/plus-runtime.md). For pricing and trial access, [contact the commercial team](#contact-us).

### Pricing

For commercial pricing and licensing, email [business@code-philosophy.com](mailto:business@code-philosophy.com).

| Product | Price (RMB) | Terms |
| --- | --- | --- |
| Community | Free | Unlimited use |
| Pro | Contact sales | Perpetual license for one project, including two years of technical support and code updates |
| HotReload | Contact sales | Perpetual license for one project, including two years of technical support and code updates |
| Ultimate | Contact sales | Perpetual license for one project, including two years of technical support and code updates |

## Test results

**Test platform: Android ARM64 · OnePlus 9R**

On OnePlus 9R, **Pro Plus cut the combined time of 76 interpreter cases by 58% vs. Community and 33% vs. Pro**.

Pro, HotReload, and Ultimate share the same interpreter and deliver the same interpretation performance under the same workload and settings. Pro Plus, HotReload Plus, and Ultimate Plus likewise share the Plus interpreter. With DHE in Ultimate or Ultimate Plus, unchanged functions eligible for the AOT path execute their original native code at AOT performance. The charts show interpreter execution only. [How DHE works](./features/differentialhybridexecution.md)

<AndroidPerformanceChart english />

The suite covers 76 interpreter test cases.

The suite uses warmed-up execution on Android ARM64, Unity 2022.3.62f3, and IL2CPP Release. Each row uses the middle timed value, and the total sums those values. See the [Performance tests](./performance-tests.md).

### Process memory after full PreJit and reclamation

Each Release APK ran three cold launches on OnePlus 9R with the same 37.3 MiB hot-update workload. The table shows measured median process PSS.

| Checkpoint | Community | Pro | Pro Plus |
| --- | ---: | ---: | ---: |
| After full PreJit and forced GC (measured) | 469.09 MiB | 419.58 MiB | 370.33 MiB |
| After near-complete reclamation (measured) | — | — | 382.93 MiB |

Assuming all reclaimed Tier 0 slab memory returns to Android, estimated Pro Plus process PSS is **323.83 MiB** after 50% reclamation, **295.93 MiB** after 80%, and **277.33 MiB** after near-complete reclamation. See the [Memory tests](./memory-tests.md).

## Enterprise technical support

Enterprise technical support is available to commercial customers during the agreed support period.

### Support services

- Bug triage and resolution, including one-on-one remote assistance. Most reproducible bugs are fixed within two to seven days or receive a workaround.
- Help resolving platform compatibility issues.
- Support for selected Unity versions outside the current support range, excluding Unity 2018 and earlier.
- Optimization guidance.
- Other technical services.

## Contact us

Please contact [business@code-philosophy.com](mailto:business@code-philosophy.com) from your company email account. We handle commercial inquiries sent from company addresses.
