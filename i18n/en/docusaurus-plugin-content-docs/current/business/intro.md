---
title: 'Introduction'
description: 'Compare HybridCLR commercial products, review measured performance and memory, and find technical support and licensing information.'
slug: /business/intro
---

import AndroidPerformanceChart from '@site/src/components/AndroidPerformanceChart';

# Introduction

HybridCLR offers commercial products and technical services for different game development needs.

## Which edition fits your project?

### Pro family — More headroom for hot-update code

- **[Pro](./pro/intro.md)** fits teams already shipping with Community whose interpreted code is taking up frame time or whose assembly loading is slowing startup. It improves execution and assembly loading and reduces metadata memory. Across 76 interpreter cases on OnePlus 9R, Pro ran **1.62×** as fast as Community.
- **[Pro Plus](./pro-plus/intro.md)** builds on Pro with the shared Plus upgrades. It gives hot-updated combat rules, gameplay scripts, and data processing more CPU and memory headroom in mobile projects.

### HotReload family — Change game modes within the same session

- **[HotReload](./reload/intro.md)** fits mini-game collections, UGC, and replaceable game modes. A player can leave Game A, return to the lobby, and enter Game B. The app can unload Game A’s assembly and offer an updated version on the next visit. Eligible assemblies can release most of their metadata on unload, and [access control](./features/accesspolicy.md) can limit which host functions a UGC module can call. [Compatibility and memory reclamation](./features/hotreloadassembly.md)
- **[HotReload Plus](./hotreload-plus/intro.md)** builds on HotReload with the same shared Plus upgrades. It fits projects that switch modes frequently and also need to lower CPU or memory overhead in the active mode.

### Ultimate family — Keep unchanged hot spots running at native speed

- **[Ultimate](./ultimate/intro.md)** is for projects with strict performance requirements. [Differential Hybrid Execution (DHE)](./features/differentialhybridexecution.md) preserves **100% of native AOT performance** for eligible methods that remain unchanged after an update. Overall performance can stay close to native when an event, UI, or rule update leaves combat, physics, or AI hot spots intact. Ultimate also includes commercial code hardening and memory optimization.
- **[Ultimate Plus](./ultimate-plus/intro.md)** builds on Ultimate with the same shared Plus upgrades. It fits projects that update core gameplay frequently. Eligible unchanged methods retain native speed, and updated logic that needs interpretation runs faster on the Plus interpreter.

## The same runtime upgrades in all three Plus editions

Pro Plus, HotReload Plus, and Ultimate Plus each build on their corresponding commercial edition and share the same [new runtime](./features/plus-runtime.md), [tiered interpreter optimization](./features/tiered-ir.md), and [interpreter memory optimization and reclamation](./features/plus-memory.md). Choose the edition family by the capabilities your project needs, then consider Plus based on its CPU and memory budgets.

Across the same 76 interpreter cases on OnePlus 9R, the Plus interpreter ran **2.40×** as fast as Community and **1.49×** as fast as Pro. In the separate memory test, Pro Plus process PSS was **370.33 MiB**, **21.1%** below Community and **11.7%** below Pro. [Performance tests](./performance-tests.md) · [Memory tests](./memory-tests.md)

## Compare products

HybridCLR offers six commercial products. Choose based on your runtime budget, assembly lifecycle, and execution model.

| Feature | Community | [Pro](./pro/intro.md) | [HotReload](./reload/intro.md) | [Ultimate](./ultimate/intro.md) | [Pro Plus](./pro-plus/intro.md) | [HotReload Plus](./hotreload-plus/intro.md) | [Ultimate Plus](./ultimate-plus/intro.md) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Interpreter execution | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Full generic sharing](./features/fullgenericsharing.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Faster assembly loading](./features/assemblyloadoptimization.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Runtime hotfixes](./features/hotfix.md) | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [New runtime architecture](./features/plus-runtime.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Standard interpreter optimization](./features/basicoptimization.md) | — | Previous implementation | Previous implementation | Previous implementation | Replaced by tiered IR | Replaced by tiered IR | Replaced by tiered IR |
| [Tiered IR](./features/tiered-ir.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Metadata optimization](./features/metadataoptimization.md) | — | Previous implementation | Previous implementation | Previous implementation | See Plus memory optimizations | See Plus memory optimizations | See Plus memory optimizations |
| [Interpreter memory optimizations](./features/plus-memory.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Interpreter function memory reclamation](./features/plus-memory.md) | — | — | — | — | ✓ | ✓ | ✓ |
| [Code security](./features/code-security.md) | — | [Previous implementation](./features/basicencryption.md) | Previous implementation | Previous implementation | Pending implementation | Pending implementation | Pending implementation |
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
| After 50% Tier 0 reclamation (estimated) | — | — | 323.83 MiB |
| After 80% Tier 0 reclamation (estimated) | — | — | 295.93 MiB |
| After near-complete Tier 0 reclamation (estimated) | — | — | 277.33 MiB |

**Estimated PSS reduction across the three Tier 0 reclamation scenarios:** 31.0%–40.9% vs. Community, 22.8%–33.9% vs. Pro, and 12.6%–25.1% vs. the measured Pro Plus baseline before reclamation.

Estimates assume all reclaimed Tier 0 interpreter memory returns to Android. See the [Memory tests](./memory-tests.md).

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
