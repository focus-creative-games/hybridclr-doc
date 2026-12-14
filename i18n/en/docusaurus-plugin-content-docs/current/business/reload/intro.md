---
title: 'Introduction'
slug: /business/reload/intro
---

# Introduction

**Choose HotReload when players need to switch game modes in the same app session or get an updated module the next time they enter it.** It adds [assembly hot reload](../features/hotreloadassembly.md) and [assembly access control](../features/accesspolicy.md) to the [Pro](../pro/intro.md) feature set.

## Why choose HotReload

- **One lobby, multiple games.** A mini-game collection can unload Game A’s code when a player leaves it and then load Game B. On their next visit to Game A, players can get the updated module without restarting the app.
- **Reclaim memory as modules leave.** Unloading an eligible assembly can reclaim most of its metadata memory. Scenes, textures, and objects still referenced by the app need separate evaluation.
- **Limit host access for replaceable modules.** UGC or third-party gameplay modules can be restricted to the host capabilities the project makes available to them.

See [HotReload Plus](../hotreload-plus/intro.md) if the active modules also need lower interpreter CPU and memory overhead.

## Compatibility and unloading

The outgoing module must stop running, and remaining modules must no longer depend on it. Unity scripts and serialized types have compatibility constraints. DOTS, finalizers, and libraries that cache type information also require compatibility checks.

Unloading an eligible assembly can reclaim most of its metadata memory. Retained metadata can be reused when the same assembly is loaded again, so repeating that cycle does not itself accumulate additional copies of the retained metadata. App assets, objects, and process memory have their own lifetimes. [Hot reload compatibility and memory](../features/hotreloadassembly.md)

## Core features

- [Standard interpreter optimization](../features/basicoptimization.md)
- [Commercial metadata optimization](../features/metadataoptimization.md)
- [Code hardening](../features/basicencryption.md)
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
