---
title: 'Introduction'
slug: /business/ultimate/intro
---

# Introduction

**Ultimate is built for projects with strict performance requirements.** With [DHE](../features/differentialhybridexecution.md), eligible methods unchanged by a hot update retain **100% of their native AOT performance**. If an update leaves the main CPU hot spots intact, overall performance can stay close to native while it delivers new features. Ultimate also includes the code protection and memory optimizations of [Pro](../pro/intro.md).

## Why choose Ultimate

- **Keep core gameplay fast while updating events and rules.** For example, an update to event UI and reward rules can leave eligible unchanged combat loops, collision calculations, and AI hot spots on native execution.
- **Deliver the same latest update to several app builds.** Older and newer clients can coexist. Each retains native execution according to its differences from the target update.
- **Assess performance risk before shipping.** Check whether changes touch methods that consume significant CPU time, then test the frame budget with representative updates. The overall benefit varies with changes to hot paths.

See [Ultimate Plus](../ultimate-plus/intro.md) if your CPU hot spots also change frequently and need faster interpreted execution.

## Core features

- [Standard interpreter optimization](../features/basicoptimization.md)
- [Commercial metadata optimization](../features/metadataoptimization.md)
- [Code hardening](../features/basicencryption.md)
- [Full generic sharing](../features/fullgenericsharing.md)
- [Assembly loading optimization](../features/assemblyloadoptimization.md)
- [Live hotfixes](../features/hotfix.md)
- [Crash reports with interpreter stacks](../features/crashreport.md)
- [Differential Hybrid Execution (DHE)](../features/differentialhybridexecution.md)

## Benchmark results

- [Performance tests](../performance-tests.md)
- [Memory tests](../memory-tests.md)

[Business inquiries](mailto:business@code-philosophy.com)
