---
title: 'Introduction'
slug: /business/ultimate-plus/intro
---

# Introduction

**Ultimate Plus is for projects that need native speed in unchanged hot spots and faster execution for logic that changes.** With [DHE](../features/differentialhybridexecution.md), eligible unchanged methods retain **100% of their native AOT performance**. Code that needs interpretation benefits from the [Pro Plus](../pro-plus/intro.md) interpreter and its memory improvements.

## Why choose Ultimate Plus

- **Retain native performance in unchanged hot spots.** Eligible combat, simulation, and other frequently executed methods can stay on native AOT after event, UI, or rule updates.
- **Run changed or added interpreted logic faster.** When a hot update touches a CPU hot spot, its interpreted code runs on the Plus interpreter. Across 76 physical-device interpreter cases, the Plus interpreter ran **2.40×** as fast as Community and **1.49×** as fast as Pro. Overall project gains depend on which hot spots change. [Performance tests](../performance-tests.md)
- **Manage interpreter memory after updates.** Plus includes [interpreter memory optimizations and reclamation](../features/plus-memory.md). Several shipped app builds can receive the same update, with native coverage varying by how each app build differs from it.

## Core features

- [Next-generation runtime](../features/plus-runtime.md)
- [Tiered interpreter optimization](../features/tiered-ir.md)
- [Interpreter memory and reclamation](../features/plus-memory.md)
- [Full generic sharing](../features/fullgenericsharing.md)
- [Assembly loading optimization](../features/assemblyloadoptimization.md)
- [Live hotfixes](../features/hotfix.md)
- [Crash reports with interpreter stacks](../features/crashreport.md)
- [Differential Hybrid Execution (DHE)](../features/differentialhybridexecution.md)

## Benchmark results

- [Performance tests](../performance-tests.md)
- [Memory tests](../memory-tests.md)

[Business inquiries](mailto:business@code-philosophy.com)
