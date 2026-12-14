---
title: 'Differential Hybrid Execution (DHE)'
slug: /business/differentialhybridexecution
---

# Differential Hybrid Execution (DHE)

**DHE lets eligible methods shipped with the app retain native AOT performance when they are unchanged by a hot update, while changed or added logic can be delivered through the update.** Ultimate and Ultimate Plus provide this capability for projects that ship frequent code updates and have tight CPU and frame-time budgets.

## What it solves

Suppose an action game updates an event screen and reward rules while its combat loop, collision calculations, and frequently called AI logic stay much the same. Eligible combat hot spots can keep their original native performance while players get the new event logic. If the update also rewrites a core combat method, overall performance should be evaluated with that change in place.

| Project need | Benefit |
| --- | --- |
| Gameplay with a strict frame budget | Unchanged hot spots can retain native performance, reducing the impact of content updates on frame time. |
| Frequent changes to selected business logic | Teams can ship new events, UI, or rules while preserving native performance in other frequently executed code. |
| Several shipped app builds in circulation | Multiple app builds can receive the same latest hot-update content. How much native performance each retains depends on its differences from that update. |

## When to choose it

The overall gain depends on **whether the update changes CPU hot spots**. A small number of changed methods can matter if they account for a large share of execution time. Compare frame time and CPU hot spots for both a typical content update and a representative update that changes core gameplay. The [interpreter performance tests](../performance-tests.md) describe the interpreter path. A dedicated end-to-end DHE comparison is pending.

For unloading and replacing complete gameplay modules in the same app session, see [Assembly hot reload](./hotreloadassembly.md).

[Ultimate](../ultimate/intro.md) · [Ultimate Plus](../ultimate-plus/intro.md)
