---
title: ProfilerApi
---

# ProfilerApi

Community Edition `com.code-philosophy.hybridclr` 10.0.0 (`b3221f1`), with the matching runtime. Runtime types are in `HybridCLR` (`HybridCLR.Runtime`).

Use `ProfilerApi` to inspect HybridCLR's own metadata, interpreted method, and translation metrics. Use Unity's memory tools or platform tooling for total process memory and PSS. Availability is set at runtime build time by `HYBRIDCLR_INTERNAL_PROFILER`. Check `IsSupported()` in the target IL2CPP Player before sampling.

## Static methods

| Signature | Behavior |
| --- | --- |
| `bool IsSupported()` | Whether profiling was compiled into the runtime. Returns `false` in Editor |
| `void ResetAll()` | Clears recorded statistics. Use in an isolated measurement phase |
| `int GetCounterCount()` | Number of counter definitions for a snapshot. Returns 0 in Editor |
| `ProfilerCounterValue[] CaptureSnapshot(bool scanLive)` | Structured snapshot. Pass `true` to rescan live interpreted methods. Editor returns an empty array |
| `string CaptureSnapshotJson(bool scanLive)` | JSON snapshot. Editor returns `{}` |
| `long GetCounter(ProfilerCounterId id)` | Reads a primary value. Unknown or disabled counters can return 0 |
| `long GetCounterAux(ProfilerCounterId id)` | Reads an auxiliary value, such as the longest timing sample in nanoseconds |
| `long GetTimingExclusive(ProfilerCounterId id)` | Reads cumulative nanoseconds excluding nested timing scopes |
| `long GetImiLiveSlabBytes()` | Live interpreted method slab bytes |
| `long GetPeImageBytes()` | Current PE image bytes |
| `string FormatSummary(bool scanLive = false)` | Formats a diagnostic summary or returns an unsupported message |

## Reading a snapshot

`ProfilerCounterValue` contains `ushort Id`, `byte Domain`, `byte Kind`, `long Value`, and `long Aux`. Interpret the group with `ProfilerDomain`, and the measurement with `ProfilerCounterKind`. A `Gauge` is a current value, `MonotonicBytes` and `MonotonicCount` are cumulative, `TimingNs` is cumulative nanoseconds, and `TimingCount` is the number of samples. Use `ProfilerCounterId` to look up rows. JSON may include runtime counters without a named member in the managed enum, so allow unknown IDs.

| Counter | What to compare |
| --- | --- |
| `PeImageBytes`, `ImageCount` | PE image bytes and image count |
| `LoadImageTimeNs`, `LoadImageCount` | Cumulative image loading time and sample count |
| `ImiLiveCount`, `ImiLiveCodeBytes`, `ImiLiveSlabBytes` | Live interpreted method count, instruction bytes, and slab bytes |
| `TransformTimeNs`, `TransformCount` | Cumulative translation time and sample count |
| `MachineStateBytes`, `LocallocBytes` | Interpreter machine state and localloc memory in bytes |

For a live scan, read the values from the returned snapshot. Subsequent individual getters read their current counters. Use the same sampling method when comparing checkpoints. Some enum members, including `HotfixCount` and `HotfixInvalidateMethods`, are present in the C# package without a counter definition in the matching Community runtime. Use the returned snapshot to see which counters the build actually exposes. See [Memory and GC](../guide/performance/memory.md) for a sampling workflow.
