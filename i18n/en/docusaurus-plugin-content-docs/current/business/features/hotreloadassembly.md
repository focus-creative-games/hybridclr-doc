---
title: 'Assembly hot reload'
slug: /business/reload/hotreloadassembly
---

# Assembly hot reload

**Assembly hot reload lets a running app unload a C# module and load it again or replace it with a newer version.** HotReload and HotReload Plus provide this capability. A gameplay mode or feature can have its own hot-update assembly and its own lifetime within an app session.

## What it solves

Consider a mini-game collection. A player leaves Game A, returns to the lobby, and enters Game B. The app can unload Game A's assembly and load Game B's assembly. If Game A has an update, the player can get the updated module on their next visit while staying in the same app session.

| Project need | Benefit |
| --- | --- |
| Mini-game collections or modular apps | Games can enter and leave independently. Unloading an inactive module can reclaim assembly memory and help manage memory across repeated switches. |
| Live events or replaceable features | Teams can replace event or gameplay modules and let updated behavior take effect at a suitable point in the player's session. |
| UGC or extensible gameplay | Teams can load and unload replaceable code modules and use access control to restrict which host capabilities those modules can call. |

## When to choose it

Hot reload works at the **whole-assembly level**. It fits projects that need to retire an old module and switch to a replacement. For a focused change to an existing method, see [Live hotfixes](./hotfix.md). For retaining native performance in CPU-heavy code after an update, see [Differential Hybrid Execution](./differentialhybridexecution.md).

## Compatibility limits

- **Active code and dependencies.** The old module must finish executing. Other code must stop using its objects and methods. An assembly still required by another active module cannot be unloaded independently.
- **Unity scripts and serialization.** In 9.x, `MonoBehaviour`, `ScriptableObject`, and serializable types had specific limits. For existing `MonoBehaviour` scripts, Unity event or message methods could change their bodies, but those methods could not be added or removed. Persisting same-named script types had to keep their serialized field names. Generic scripts and scripts inheriting generic types were unsupported. Custom field types from unloadable assemblies had to be serializable, and `List<T>` fields were unsupported when their element type came from an unloadable assembly.
- **Cached types.** Serialization and reflection libraries can retain old type information. Their compatibility depends on the library and workload.
- **Known boundaries.** The 9.x product documents incompatibility with DOTS and restrictions on finalizers, including generic types with finalizers that refer to unloadable types. Confirm the exact compatibility of the target edition before committing to it.

## How much memory can be reclaimed?

The 9.x documentation reported that most tested assemblies could release **over 99% of their metadata memory**. Some Unity-referenced script and serialized type metadata and shared generic metadata can remain. During repeated load/unload cycles for the same assembly, retained metadata can be reused. That retained portion does not need to grow by another copy on each cycle. Process memory also includes gameplay objects, assets, and caches, which can remain live independently.

A 10.x cycle test should compare post-load and post-unload assembly metadata and process PSS for both editions over repeated cycles. The 9.x figure is historical, and comparable 10.x measurements are pending.

[HotReload](../reload/intro.md) · [HotReload Plus](../hotreload-plus/intro.md) · [Assembly access control](./accesspolicy.md)
