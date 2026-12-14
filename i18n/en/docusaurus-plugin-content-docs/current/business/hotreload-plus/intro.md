---
title: 'Introduction'
slug: /business/hotreload-plus/intro
---

# Introduction

**Choose HotReload Plus when you need to switch gameplay modules within an app session and also reduce CPU and memory overhead in active modules.** It combines the assembly hot reload and access control of [HotReload](../reload/intro.md) with the runtime improvements of [Pro Plus](../pro-plus/intro.md).

## Why choose HotReload Plus

- **Switch modules without restarting the app.** For example, players can leave Game A for the lobby, enter Game B, or get updated Game A code on their next visit.
- **Manage memory during and after gameplay.** [Assembly hot reload](../features/hotreloadassembly.md) helps unload outgoing modules. [Interpreter memory optimizations and reclamation](../features/plus-memory.md) reduce memory overhead while interpreted code is active and reclaim memory from idle interpreted methods.
- **Run interpreted code faster.** Across 76 interpreter cases on OnePlus 9R, the shared Plus interpreter ran **2.40×** as fast as Community and **1.49×** as fast as Pro. These timings cover interpreter execution. Assess module switching and unloading with your own workload. [Performance tests](../performance-tests.md)

## Compatibility and unloading

The outgoing module must stop running, and remaining modules must no longer depend on it. Unity scripts and serialized types have compatibility constraints. DOTS, finalizers, and libraries that cache type information also require compatibility checks.

Unloading an eligible assembly can reclaim most of its metadata memory. Retained metadata can be reused when the same assembly is loaded again, so repeating that cycle does not itself accumulate additional copies of the retained metadata. App assets, objects, and process memory have their own lifetimes. [Hot reload compatibility and memory](../features/hotreloadassembly.md)

## Core features

- [Next-generation runtime](../features/plus-runtime.md)
- [Tiered interpreter optimization](../features/tiered-ir.md)
- [Interpreter memory and reclamation](../features/plus-memory.md)
- [Full generic sharing](../features/fullgenericsharing.md)
- [Assembly loading optimization](../features/assemblyloadoptimization.md)
- [Live hotfixes](../features/hotfix.md)
- [Crash reports with interpreter stacks](../features/crashreport.md)
- [Assembly hot reload](../features/hotreloadassembly.md)
- [Assembly access control](../features/accesspolicy.md)

## Benchmark results

- [Performance tests](../performance-tests.md)
- [Memory tests](../memory-tests.md)

[Business inquiries](mailto:business@code-philosophy.com)
